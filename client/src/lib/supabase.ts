import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Types para as tabelas
export interface Cliente {
  id: string;
  telefone: string;
  nome: string;
  email?: string;
  created_at: string;
  updated_at: string;
}

export interface Agendamento {
  id: string;
  cliente_id: string;
  servico_id: string;
  profissional_id?: string;
  data_hora: string;
  status: string;
  forma_pagamento?: string;
  notas?: string;
  created_at: string;
  updated_at: string;
}

export interface Servico {
  id: string;
  nome: string;
  descricao?: string;
  preco: number;
  duracao_minutos: number;
  created_at: string;
  updated_at: string;
}

export interface Profissional {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
  foto_url?: string;
  especialidades?: string;
  ativo: boolean;
  created_at: string;
  updated_at: string;
}
