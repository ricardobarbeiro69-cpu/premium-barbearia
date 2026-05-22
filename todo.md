# PREMIUM Barbearia — TODO

## Banco de Dados & Backend
- [x] Schema: tabelas clientes, solicitacoes, indicadores, indicados
- [x] Migração SQL aplicada
- [x] Helpers de DB (db.ts)
- [x] Rotas tRPC: elegibilidade, agendamentos, indicação, clientes, admin
- [x] Notificações ao dono (novo agendamento, nova indicação)

## Landing Page
- [x] Tema premium (CSS: azul marinho, preto, dourado, branco, tipografia)
- [x] Seção Hero com CTA
- [x] Seção Serviços
- [x] Seção Depoimentos
- [x] Seção CTA / Chamada para desconto
- [x] Componente de verificação de elegibilidade (máscara telefone BR)
- [x] Rodapé profissional

## Agendamento WhatsApp
- [x] Página /agendar com formulário (nome, telefone, indicador opcional)
- [x] Geração automática de link WhatsApp com mensagem pré-formatada
- [x] Redirecionamento para WhatsApp (69) 99251-4387

## Programa de Indicação
- [x] Geração de identificador único por indicador
- [x] Página pública /indicacao/:slug
- [x] Formulário de cadastro do indicado
- [x] Vínculo automático indicador/indicado
- [x] Mensagem WhatsApp pré-formatada para indicados

## Painel Administrativo
- [x] Rota /admin protegida (role admin)
- [x] Dashboard com métricas (agendamentos, indicações, clientes)
- [x] Gestão de elegibilidade (listar, criar, editar, marcar status)
- [x] Gestão de agendamentos (tabela com filtros)
- [x] Gestão de indicações (ranking indicadores, lista indicados, recompensas)
- [x] Gestão de clientes (listagem completa)

## Testes
- [x] Testes vitest para rotas principais
