import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Clientes cadastrados (usados para verificar elegibilidade)
export const clientes = mysqlTable("clientes", {
  id: int("id").autoincrement().primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  telefone: varchar("telefone", { length: 20 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Cliente = typeof clientes.$inferSelect;
export type InsertCliente = typeof clientes.$inferInsert;

// Solicitações de agendamento
export const solicitacoes = mysqlTable("solicitacoes", {
  id: int("id").autoincrement().primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  telefone: varchar("telefone", { length: 20 }).notNull(),
  indicadorNome: varchar("indicadorNome", { length: 255 }),
  indicadorTelefone: varchar("indicadorTelefone", { length: 20 }),
  status: mysqlEnum("status", ["pendente", "elegivel", "nao_elegivel", "confirmado", "cancelado"])
    .default("pendente")
    .notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Solicitacao = typeof solicitacoes.$inferSelect;
export type InsertSolicitacao = typeof solicitacoes.$inferInsert;

// Indicadores (clientes que possuem link único de indicação)
export const indicadores = mysqlTable("indicadores", {
  id: int("id").autoincrement().primaryKey(),
  nome: varchar("nome", { length: 255 }).notNull(),
  telefone: varchar("telefone", { length: 20 }).notNull(),
  identificadorUnico: varchar("identificadorUnico", { length: 32 }).notNull().unique(),
  cardPdfUrl: text("cardPdfUrl"),
  ativo: int("ativo").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Indicador = typeof indicadores.$inferSelect;
export type InsertIndicador = typeof indicadores.$inferInsert;

// Indicados (clientes que chegaram via link de indicação)
export const indicados = mysqlTable("indicados", {
  id: int("id").autoincrement().primaryKey(),
  indicadorId: int("indicadorId").notNull(),
  nomeIndicado: varchar("nomeIndicado", { length: 255 }).notNull(),
  telefoneIndicado: varchar("telefoneIndicado", { length: 20 }).notNull(),
  comentario: text("comentario"),
  status: mysqlEnum("status", ["pendente", "convertido"]).default("pendente").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Indicado = typeof indicados.$inferSelect;
export type InsertIndicado = typeof indicados.$inferInsert;
