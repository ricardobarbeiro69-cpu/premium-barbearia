# Premium Barbearia — Sistema Web Completo

Sistema profissional e escalável para gerenciamento de barbearia com landing page, agendamento via WhatsApp, programa de indicação e painel administrativo.

## 📋 Visão Geral

A **Premium Barbearia** é uma solução completa que integra:

- **Landing Page Premium**: Apresentação da marca com identidade visual sofisticada
- **Verificação de Elegibilidade**: Sistema inteligente para validar clientes novos
- **Agendamento via WhatsApp**: Integração direta com WhatsApp Business
- **Programa de Indicação**: Sistema completo de referência com cartões personalizados
- **Painel Administrativo**: Gerenciamento completo de clientes, agendamentos e indicações
- **Banco de Dados Persistente**: MySQL com Drizzle ORM

## 🎨 Identidade Visual

### Paleta de Cores
- **Azul Marinho**: `#054D9F` - Cor primária
- **Ciano**: `#5EB8B6` - Cor secundária (destaque)
- **Dourado**: `#FFD700` - Cor de acento (CTAs)
- **Branco**: `#F5F5F5` - Texto principal
- **Azul Escuro**: `#0A1428` - Fundo

### Tipografia
- **Títulos**: Playfair Display (serif elegante)
- **Corpo**: Sistema de fontes padrão (sans-serif moderno)

### Componentes Visuais
- Botões com gradientes dourado e ciano
- Cards premium com efeito hover
- Dividers elegantes com gradiente
- Animações suaves (fade-up, pulse)
- Ícones Lucide React

## 🚀 Funcionalidades Principais

### 1. Landing Page
- Hero section com logo e CTA
- Seção de serviços com ícones
- Verificação de elegibilidade com máscara de telefone
- Rodapé com informações de contato

### 2. Verificação de Elegibilidade
- Validação de telefone em tempo real
- Consulta ao banco de dados
- Mensagens personalizadas (elegível/não elegível)
- Botão "Agendar Horário" para clientes elegíveis

### 3. Agendamento
- Formulário com campos: nome, telefone, indicador (opcional)
- Geração automática de link WhatsApp
- Mensagem pré-formatada e profissional
- Redirecionamento para WhatsApp Business

### 4. Programa de Indicação
- Link único por indicador: `/indicacao/:slug`
- Página personalizada para indicados
- Formulário com nome, telefone e comentário opcional
- Vínculo automático indicador/indicado
- Upload de PDF para cartão de indicação

### 5. Painel Administrativo
- **Dashboard**: Métricas em tempo real
- **Elegibilidade**: Gestão de solicitações com filtros
- **Agendamentos**: Tabela com busca e filtros
- **Indicações**: Ranking de indicadores e lista de indicados
- **Clientes**: Gestão completa de base de dados

## 🛠️ Stack Tecnológico

### Frontend
- **React 19** com TypeScript
- **Vite** para build otimizado
- **Tailwind CSS 4** com customizações
- **Radix UI** para componentes acessíveis
- **Wouter** para roteamento
- **React Hook Form** para formulários
- **Framer Motion** para animações

### Backend
- **Express.js** para servidor
- **tRPC** para API type-safe
- **Drizzle ORM** para banco de dados
- **MySQL 2** para conexão
- **Zod** para validação

### Banco de Dados
- **MySQL** (TiDB compatível)
- **Tabelas**: users, clientes, solicitacoes, indicadores, indicados

## 📁 Estrutura do Projeto

```
premium-barbearia/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx          # Landing page
│   │   │   ├── Agendar.tsx       # Agendamento
│   │   │   ├── Indicacao.tsx     # Programa de indicação
│   │   │   ├── Admin.tsx         # Painel administrativo
│   │   │   └── NotFound.tsx
│   │   ├── components/
│   │   │   ├── Navbar.tsx        # Navegação
│   │   │   ├── ui/               # Componentes Radix UI
│   │   │   └── ErrorBoundary.tsx
│   │   ├── lib/
│   │   │   └── trpc.ts           # Cliente tRPC
│   │   ├── App.tsx               # Roteador
│   │   └── index.css             # Estilos globais
│   └── public/
│       └── logos/                # Logos da marca
├── server/
│   ├── db.ts                     # Funções de banco de dados
│   ├── routers.ts                # Rotas tRPC
│   └── _core/                    # Configuração Manus
├── drizzle/
│   └── schema.ts                 # Schema do banco
├── shared/
│   └── types.ts                  # Tipos compartilhados
└── package.json
```

## 🔧 Instalação e Setup

### Pré-requisitos
- Node.js 18+
- pnpm 10+
- MySQL 8+ (ou TiDB)

### Passos de Instalação

1. **Instalar dependências**
```bash
pnpm install
```

2. **Configurar variáveis de ambiente**
Criar arquivo `.env` na raiz:
```env
DATABASE_URL=mysql://user:password@localhost:3306/premium_barbearia
OWNER_OPEN_ID=seu_open_id_aqui
```

3. **Configurar banco de dados**
```bash
pnpm db:push
```

4. **Iniciar desenvolvimento**
```bash
pnpm dev
```

5. **Build para produção**
```bash
pnpm build
pnpm start
```

## 📊 Banco de Dados

### Tabelas

#### `users`
- Usuários do sistema (admin/user)
- Autenticação via OpenID
- Roles para controle de acesso

#### `clientes`
- Clientes cadastrados
- Usado para verificar elegibilidade
- Telefone único

#### `solicitacoes`
- Solicitações de agendamento
- Status: pendente, elegível, não_elegível, confirmado, cancelado

#### `indicadores`
- Clientes com link de indicação
- Identificador único (slug)
- URL do PDF do cartão

#### `indicados`
- Clientes que chegaram via indicação
- Vínculo com indicador
- Comentário opcional

## 🔐 Segurança

- **Autenticação**: OpenID com role-based access control
- **Validação**: Zod no frontend e backend
- **Sanitização**: Inputs normalizados (telefone, etc)
- **Rotas Protegidas**: Procedures admin requerem autenticação
- **CORS**: Configurado para ambiente Manus

## 📱 Responsividade

- **Mobile-first**: Design otimizado para celular
- **Breakpoints**: sm (640px), md (1024px), lg (1280px)
- **Touch-friendly**: Botões grandes e inputs espaçosos
- **Viewport**: Meta tags configuradas

## 🌐 Integração WhatsApp

### Número
**(69) 99251-4387**

### Fluxo
1. Cliente preenche formulário
2. Sistema gera link WhatsApp com mensagem pré-formatada
3. Cliente redirecionado para conversa no WhatsApp
4. Dados salvos no banco para follow-up

### Mensagem Padrão
```
Olá! Meu nome é [NOME].

Gostaria de agendar um horário para meu primeiro corte.

Fui indicado por [INDICADOR] - Telefone: [TELEFONE].
```

## 📈 Métricas e Analytics

Dashboard exibe:
- Total de clientes
- Agendamentos pendentes
- Indicadores ativos
- Taxa de conversão
- Indicados convertidos

## 🚢 Deployment

### Manus Platform
```bash
pnpm build
```

Arquivos gerados:
- `dist/public/` - Frontend estático
- `dist/index.js` - Backend Node.js

### Variáveis de Ambiente Necessárias
- `DATABASE_URL`: Conexão MySQL
- `OWNER_OPEN_ID`: ID do proprietário (admin)
- `NODE_ENV`: production/development

## 🧪 Testes

```bash
pnpm test
```

Testes incluem:
- Rotas tRPC
- Lógica de elegibilidade
- Validação de formulários

## 📝 Documentação de APIs

### tRPC Endpoints

#### Público
- `elegibilidade.verificar` - Verifica elegibilidade
- `agendamento.criar` - Cria agendamento
- `indicacao.obter` - Obtém dados do indicador
- `indicacao.criar` - Cria indicado

#### Admin (Protegido)
- `admin.dashboard` - Métricas
- `admin.solicitacoes.*` - Gestão de solicitações
- `admin.clientes.*` - Gestão de clientes
- `admin.indicadores.*` - Gestão de indicadores
- `admin.indicados.*` - Gestão de indicados

## 🎯 Próximos Passos

1. **Configurar banco de dados** com credenciais reais
2. **Testar fluxo de agendamento** com WhatsApp
3. **Customizar textos e imagens** conforme necessário
4. **Configurar notificações** ao proprietário
5. **Deploy em produção** na plataforma Manus

## 📞 Suporte

Para dúvidas ou problemas:
- Verificar logs do servidor
- Consultar documentação do Manus
- Validar configurações de banco de dados

## 📄 Licença

MIT © 2026 Premium Barbearia

---

**Desenvolvido com ❤️ para Premium Barbearia**
