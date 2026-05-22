import { and, desc, eq, like, or, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  Cliente,
  Indicado,
  Indicador,
  InsertCliente,
  InsertIndicado,
  InsertIndicador,
  InsertSolicitacao,
  InsertUser,
  Solicitacao,
  clientes,
  indicados,
  indicadores,
  solicitacoes,
  users,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ─── Users ────────────────────────────────────────────────────────────────────

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;

  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  const textFields = ["name", "email", "loginMethod"] as const;

  for (const field of textFields) {
    const value = user[field];
    if (value === undefined) continue;
    const normalized = value ?? null;
    values[field] = normalized;
    updateSet[field] = normalized;
  }

  if (user.lastSignedIn !== undefined) {
    values.lastSignedIn = user.lastSignedIn;
    updateSet.lastSignedIn = user.lastSignedIn;
  }
  if (user.role !== undefined) {
    values.role = user.role;
    updateSet.role = user.role;
  } else if (user.openId === ENV.ownerOpenId) {
    values.role = "admin";
    updateSet.role = "admin";
  }

  if (!values.lastSignedIn) values.lastSignedIn = new Date();
  if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();

  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ─── Clientes ────────────────────────────────────────────────────────────────

export async function checkElegibilidade(telefone: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  const normalizedPhone = telefone.replace(/\D/g, "");
  const result = await db
    .select({ id: clientes.id })
    .from(clientes)
    .where(eq(clientes.telefone, normalizedPhone))
    .limit(1);
  return result.length === 0; // elegível se NÃO existe no banco
}

export async function getAllClientes(): Promise<Cliente[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(clientes).orderBy(desc(clientes.createdAt));
}

export async function createCliente(data: InsertCliente): Promise<void> {
  const db = await getDb();
  if (!db) return;
  const normalized = { ...data, telefone: data.telefone.replace(/\D/g, "") };
  await db.insert(clientes).values(normalized);
}

export async function updateCliente(
  id: number,
  data: Partial<InsertCliente>
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  if (data.telefone) data.telefone = data.telefone.replace(/\D/g, "");
  await db.update(clientes).set(data).where(eq(clientes.id, id));
}

export async function deleteCliente(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.delete(clientes).where(eq(clientes.id, id));
}

export async function searchClientes(query: string): Promise<Cliente[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(clientes)
    .where(
      or(
        like(clientes.nome, `%${query}%`),
        like(clientes.telefone, `%${query.replace(/\D/g, "")}%`)
      )
    )
    .orderBy(desc(clientes.createdAt));
}

// ─── Solicitações ─────────────────────────────────────────────────────────────

export async function createSolicitacao(data: InsertSolicitacao): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  const normalized = {
    ...data,
    telefone: data.telefone.replace(/\D/g, ""),
    indicadorTelefone: data.indicadorTelefone
      ? data.indicadorTelefone.replace(/\D/g, "")
      : undefined,
  };
  const result = await db.insert(solicitacoes).values(normalized);
  return (result as unknown as { insertId: number }).insertId;
}

export async function getAllSolicitacoes(filters?: {
  status?: string;
  search?: string;
}): Promise<Solicitacao[]> {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(solicitacoes).$dynamic();

  const conditions = [];
  if (filters?.status && filters.status !== "todos") {
    conditions.push(
      eq(
        solicitacoes.status,
        filters.status as Solicitacao["status"]
      )
    );
  }
  if (filters?.search) {
    conditions.push(
      or(
        like(solicitacoes.nome, `%${filters.search}%`),
        like(solicitacoes.telefone, `%${filters.search.replace(/\D/g, "")}%`)
      )
    );
  }

  if (conditions.length > 0) {
    query = query.where(and(...conditions));
  }

  return query.orderBy(desc(solicitacoes.createdAt));
}

export async function updateSolicitacaoStatus(
  id: number,
  status: Solicitacao["status"]
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(solicitacoes).set({ status }).where(eq(solicitacoes.id, id));
}

// ─── Indicadores ──────────────────────────────────────────────────────────────

export async function createIndicador(data: InsertIndicador): Promise<Indicador> {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  const normalized = { ...data, telefone: data.telefone.replace(/\D/g, "") };
  await db.insert(indicadores).values(normalized);
  const result = await db
    .select()
    .from(indicadores)
    .where(eq(indicadores.identificadorUnico, data.identificadorUnico))
    .limit(1);
  return result[0];
}

export async function getIndicadorBySlug(slug: string): Promise<Indicador | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(indicadores)
    .where(and(eq(indicadores.identificadorUnico, slug), eq(indicadores.ativo, 1)))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllIndicadores(): Promise<Indicador[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(indicadores).orderBy(desc(indicadores.createdAt));
}

export async function updateIndicador(
  id: number,
  data: Partial<InsertIndicador>
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  if (data.telefone) data.telefone = data.telefone.replace(/\D/g, "");
  await db.update(indicadores).set(data).where(eq(indicadores.id, id));
}

export async function deleteIndicador(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(indicadores).set({ ativo: 0 }).where(eq(indicadores.id, id));
}

// ─── Indicados ────────────────────────────────────────────────────────────────

export async function createIndicado(data: InsertIndicado): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("DB unavailable");
  const normalized = {
    ...data,
    telefoneIndicado: data.telefoneIndicado.replace(/\D/g, ""),
  };
  await db.insert(indicados).values(normalized);
}

export async function getIndicadosByIndicador(indicadorId: number): Promise<Indicado[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(indicados)
    .where(eq(indicados.indicadorId, indicadorId))
    .orderBy(desc(indicados.createdAt));
}

export async function getAllIndicados(): Promise<Indicado[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(indicados).orderBy(desc(indicados.createdAt));
}

export async function updateIndicadoStatus(
  id: number,
  status: Indicado["status"]
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(indicados).set({ status }).where(eq(indicados.id, id));
}

// ─── Dashboard Metrics ────────────────────────────────────────────────────────

export async function getDashboardMetrics() {
  const db = await getDb();
  if (!db)
    return {
      totalClientes: 0,
      totalSolicitacoes: 0,
      totalIndicadores: 0,
      totalIndicados: 0,
      solicitacoesPendentes: 0,
      indicadosPendentes: 0,
    };

  const [
    [{ count: totalClientes }],
    [{ count: totalSolicitacoes }],
    [{ count: totalIndicadores }],
    [{ count: totalIndicados }],
    [{ count: solicitacoesPendentes }],
    [{ count: indicadosPendentes }],
  ] = await Promise.all([
    db.select({ count: sql<number>`count(*)` }).from(clientes),
    db.select({ count: sql<number>`count(*)` }).from(solicitacoes),
    db.select({ count: sql<number>`count(*)` }).from(indicadores).where(eq(indicadores.ativo, 1)),
    db.select({ count: sql<number>`count(*)` }).from(indicados),
    db
      .select({ count: sql<number>`count(*)` })
      .from(solicitacoes)
      .where(eq(solicitacoes.status, "pendente")),
    db
      .select({ count: sql<number>`count(*)` })
      .from(indicados)
      .where(eq(indicados.status, "pendente")),
  ]);

  return {
    totalClientes: Number(totalClientes),
    totalSolicitacoes: Number(totalSolicitacoes),
    totalIndicadores: Number(totalIndicadores),
    totalIndicados: Number(totalIndicados),
    solicitacoesPendentes: Number(solicitacoesPendentes),
    indicadosPendentes: Number(indicadosPendentes),
  };
}

export async function getRankingIndicadores() {
  const db = await getDb();
  if (!db) return [];
  const allIndicadores = await db
    .select()
    .from(indicadores)
    .where(eq(indicadores.ativo, 1))
    .orderBy(desc(indicadores.createdAt));

  const allIndicadosList = await db.select().from(indicados);

  return allIndicadores.map((ind) => {
    const meus = allIndicadosList.filter((i) => i.indicadorId === ind.id);
    const convertidos = meus.filter((i) => i.status === "convertido").length;
    return {
      ...ind,
      totalIndicacoes: meus.length,
      totalConvertidos: convertidos,
    };
  });
}
