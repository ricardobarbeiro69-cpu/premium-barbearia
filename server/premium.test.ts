import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import { COOKIE_NAME } from "../shared/const";
import type { TrpcContext } from "./_core/context";

// Mock db module
vi.mock("./db", () => ({
  checkElegibilidade: vi.fn(),
  createSolicitacao: vi.fn(),
  createIndicado: vi.fn(),
  getIndicadorBySlug: vi.fn(),
  getAllClientes: vi.fn(),
  getDashboardMetrics: vi.fn(),
  getRankingIndicadores: vi.fn(),
  getAllSolicitacoes: vi.fn(),
  getAllIndicados: vi.fn(),
  getAllIndicadores: vi.fn(),
  updateSolicitacaoStatus: vi.fn(),
  updateIndicadoStatus: vi.fn(),
  createCliente: vi.fn(),
  updateCliente: vi.fn(),
  deleteCliente: vi.fn(),
  searchClientes: vi.fn(),
  createIndicador: vi.fn(),
  updateIndicador: vi.fn(),
  deleteIndicador: vi.fn(),
}));

vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

import * as db from "./db";
import * as notification from "./_core/notification";

type AuthUser = NonNullable<TrpcContext["user"]>;

function makeCtx(role: "user" | "admin" = "user"): TrpcContext {
  const clearedCookies: unknown[] = [];
  const user: AuthUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };
  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {
      clearCookie: (_name: string, _opts: unknown) => clearedCookies.push({ _name, _opts }),
    } as TrpcContext["res"],
  };
}

function makePublicCtx(): TrpcContext {
  return {
    user: undefined,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: vi.fn() } as unknown as TrpcContext["res"],
  };
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
describe("auth.logout", () => {
  it("clears session cookie and returns success", async () => {
    const clearedCookies: { name: string; options: Record<string, unknown> }[] = [];
    const ctx: TrpcContext = {
      user: {
        id: 1, openId: "u1", email: "u@e.com", name: "U", loginMethod: "manus",
        role: "user", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date(),
      },
      req: { protocol: "https", headers: {} } as TrpcContext["req"],
      res: {
        clearCookie: (name: string, options: Record<string, unknown>) => {
          clearedCookies.push({ name, options });
        },
      } as TrpcContext["res"],
    };
    const caller = appRouter.createCaller(ctx);
    const result = await caller.auth.logout();
    expect(result).toEqual({ success: true });
    expect(clearedCookies[0]?.name).toBe(COOKIE_NAME);
  });
});

// ─── Elegibilidade ────────────────────────────────────────────────────────────
describe("elegibilidade.verificar", () => {
  beforeEach(() => vi.clearAllMocks());

  it("returns elegivel=true when phone not in DB", async () => {
    vi.mocked(db.checkElegibilidade).mockResolvedValue(true);
    const caller = appRouter.createCaller(makePublicCtx());
    const result = await caller.elegibilidade.verificar({ telefone: "69992514387" });
    expect(result.elegivel).toBe(true);
  });

  it("returns elegivel=false when phone exists in DB", async () => {
    vi.mocked(db.checkElegibilidade).mockResolvedValue(false);
    const caller = appRouter.createCaller(makePublicCtx());
    const result = await caller.elegibilidade.verificar({ telefone: "69992514387" });
    expect(result.elegivel).toBe(false);
  });
});

// ─── Agendamento ──────────────────────────────────────────────────────────────
describe("agendamento.criar", () => {
  beforeEach(() => vi.clearAllMocks());

  it("creates solicitacao and notifies owner", async () => {
    vi.mocked(db.createSolicitacao).mockResolvedValue(42);
    const caller = appRouter.createCaller(makePublicCtx());
    const result = await caller.agendamento.criar({
      nome: "João Silva",
      telefone: "69992514387",
    });
    expect(result.success).toBe(true);
    expect(result.id).toBe(42);
    expect(notification.notifyOwner).toHaveBeenCalledWith(
      expect.objectContaining({ title: expect.stringContaining("Agendamento") })
    );
  });
});

// ─── Indicação ────────────────────────────────────────────────────────────────
describe("indicacao.getBySlug", () => {
  beforeEach(() => vi.clearAllMocks());

  it("returns indicador name for valid slug", async () => {
    vi.mocked(db.getIndicadorBySlug).mockResolvedValue({
      id: 1, nome: "Carlos", telefone: "69999999999",
      identificadorUnico: "abc123", cardPdfUrl: null, ativo: 1, createdAt: new Date(),
    });
    const caller = appRouter.createCaller(makePublicCtx());
    const result = await caller.indicacao.getBySlug({ slug: "abc123" });
    expect(result.nome).toBe("Carlos");
  });

  it("throws NOT_FOUND for invalid slug", async () => {
    vi.mocked(db.getIndicadorBySlug).mockResolvedValue(undefined);
    const caller = appRouter.createCaller(makePublicCtx());
    await expect(caller.indicacao.getBySlug({ slug: "invalid" })).rejects.toThrow();
  });
});

// ─── Admin Guard ──────────────────────────────────────────────────────────────
describe("admin procedures", () => {
  beforeEach(() => vi.clearAllMocks());

  it("throws FORBIDDEN for non-admin user", async () => {
    const caller = appRouter.createCaller(makeCtx("user"));
    await expect(caller.admin.dashboard()).rejects.toThrow("Acesso restrito");
  });

  it("returns metrics for admin user", async () => {
    vi.mocked(db.getDashboardMetrics).mockResolvedValue({
      totalClientes: 10, totalSolicitacoes: 5, totalIndicadores: 3,
      totalIndicados: 8, solicitacoesPendentes: 2, indicadosPendentes: 4,
    });
    const caller = appRouter.createCaller(makeCtx("admin"));
    const result = await caller.admin.dashboard();
    expect(result.totalClientes).toBe(10);
  });
});
