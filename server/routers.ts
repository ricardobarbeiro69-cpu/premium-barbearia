import { TRPCError } from "@trpc/server";
import { nanoid } from "nanoid";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import {
  checkElegibilidade,
  createCliente,
  createIndicado,
  createIndicador,
  createSolicitacao,
  deleteCliente,
  deleteIndicador,
  getAllClientes,
  getAllIndicados,
  getAllIndicadores,
  getAllSolicitacoes,
  getDashboardMetrics,
  getIndicadorBySlug,
  getRankingIndicadores,
  searchClientes,
  updateCliente,
  updateIndicador,
  updateIndicadoStatus,
  updateSolicitacaoStatus,
} from "./db";

// Admin guard middleware
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Acesso restrito ao administrador." });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ─── Elegibilidade (público) ─────────────────────────────────────────────
  elegibilidade: router({
    verificar: publicProcedure
      .input(z.object({ telefone: z.string().min(10) }))
      .mutation(async ({ input }) => {
        const elegivel = await checkElegibilidade(input.telefone);
        return { elegivel };
      }),
  }),

  // ─── Agendamentos (público) ───────────────────────────────────────────────
  agendamento: router({
    criar: publicProcedure
      .input(
        z.object({
          nome: z.string().min(2),
          telefone: z.string().min(10),
          indicadorNome: z.string().optional(),
          indicadorTelefone: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const id = await createSolicitacao({
          nome: input.nome,
          telefone: input.telefone,
          indicadorNome: input.indicadorNome ?? null,
          indicadorTelefone: input.indicadorTelefone ?? null,
          status: "pendente",
        });

        // Notificar dono
        await notifyOwner({
          title: "Novo Agendamento — PREMIUM Barbearia",
          content: `Cliente: ${input.nome} | Tel: ${input.telefone}${
            input.indicadorNome ? ` | Indicado por: ${input.indicadorNome}` : ""
          }`,
        });

        return { success: true, id };
      }),
  }),

  // ─── Indicação (público) ──────────────────────────────────────────────────
  indicacao: router({
    getBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const indicador = await getIndicadorBySlug(input.slug);
        if (!indicador) throw new TRPCError({ code: "NOT_FOUND", message: "Link inválido." });
        return { nome: indicador.nome };
      }),

    registrar: publicProcedure
      .input(
        z.object({
          slug: z.string(),
          nomeIndicado: z.string().min(2),
          telefoneIndicado: z.string().min(10),
          comentario: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const indicador = await getIndicadorBySlug(input.slug);
        if (!indicador) throw new TRPCError({ code: "NOT_FOUND", message: "Link inválido." });

        await createIndicado({
          indicadorId: indicador.id,
          nomeIndicado: input.nomeIndicado,
          telefoneIndicado: input.telefoneIndicado,
          comentario: input.comentario ?? null,
          status: "pendente",
        });

        // Notificar dono
        await notifyOwner({
          title: "Nova Indicação — PREMIUM Barbearia",
          content: `Indicado: ${input.nomeIndicado} | Tel: ${input.telefoneIndicado} | Indicador: ${indicador.nome}`,
        });

        return {
          success: true,
          nomeIndicador: indicador.nome,
          nomeIndicado: input.nomeIndicado,
        };
      }),
  }),

  // ─── Admin: Dashboard ─────────────────────────────────────────────────────
  admin: router({
    dashboard: adminProcedure.query(async () => {
      return getDashboardMetrics();
    }),

    // Solicitações
    solicitacoes: router({
      listar: adminProcedure
        .input(
          z.object({
            status: z.string().optional(),
            search: z.string().optional(),
          })
        )
        .query(async ({ input }) => {
          return getAllSolicitacoes({ status: input.status, search: input.search });
        }),

      atualizarStatus: adminProcedure
        .input(
          z.object({
            id: z.number(),
            status: z.enum(["pendente", "elegivel", "nao_elegivel", "confirmado", "cancelado"]),
          })
        )
        .mutation(async ({ input }) => {
          await updateSolicitacaoStatus(input.id, input.status);
          return { success: true };
        }),
    }),

    // Clientes
    clientes: router({
      listar: adminProcedure.query(async () => getAllClientes()),

      buscar: adminProcedure
        .input(z.object({ query: z.string() }))
        .query(async ({ input }) => searchClientes(input.query)),

      criar: adminProcedure
        .input(z.object({ nome: z.string().min(2), telefone: z.string().min(10) }))
        .mutation(async ({ input }) => {
          await createCliente({ nome: input.nome, telefone: input.telefone });
          return { success: true };
        }),

      editar: adminProcedure
        .input(
          z.object({
            id: z.number(),
            nome: z.string().min(2).optional(),
            telefone: z.string().min(10).optional(),
          })
        )
        .mutation(async ({ input }) => {
          const { id, ...data } = input;
          await updateCliente(id, data);
          return { success: true };
        }),

      excluir: adminProcedure
        .input(z.object({ id: z.number() }))
        .mutation(async ({ input }) => {
          await deleteCliente(input.id);
          return { success: true };
        }),
    }),

    // Indicadores
    indicadores: router({
      listar: adminProcedure.query(async () => getAllIndicadores()),

      ranking: adminProcedure.query(async () => getRankingIndicadores()),

      criar: adminProcedure
        .input(z.object({ nome: z.string().min(2), telefone: z.string().min(10) }))
        .mutation(async ({ input }) => {
          const slug = nanoid(8);
          const indicador = await createIndicador({
            nome: input.nome,
            telefone: input.telefone,
            identificadorUnico: slug,
            ativo: 1,
          });
          return { success: true, indicador };
        }),

      editar: adminProcedure
        .input(
          z.object({
            id: z.number(),
            nome: z.string().min(2).optional(),
            telefone: z.string().min(10).optional(),
            cardPdfUrl: z.string().optional(),
            ativo: z.number().optional(),
          })
        )
        .mutation(async ({ input }) => {
          const { id, ...data } = input;
          await updateIndicador(id, data);
          return { success: true };
        }),

      excluir: adminProcedure
        .input(z.object({ id: z.number() }))
        .mutation(async ({ input }) => {
          await deleteIndicador(input.id);
          return { success: true };
        }),
    }),

    // Indicados
    indicados: router({
      listar: adminProcedure.query(async () => getAllIndicados()),

      atualizarStatus: adminProcedure
        .input(
          z.object({
            id: z.number(),
            status: z.enum(["pendente", "convertido"]),
          })
        )
        .mutation(async ({ input }) => {
          await updateIndicadoStatus(input.id, input.status);
          return { success: true };
        }),
    }),
  }),
});

export type AppRouter = typeof appRouter;
