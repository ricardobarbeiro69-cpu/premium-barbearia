# Quick Start — Premium Barbearia

## ⚡ Início Rápido

### 1. Instalação (2 minutos)
```bash
cd /home/ubuntu/premium-barbearia
pnpm install
```

### 2. Configurar Banco de Dados (5 minutos)
```bash
# Editar .env com suas credenciais
DATABASE_URL=mysql://user:password@localhost:3306/premium_barbearia

# Executar migrações
pnpm db:push
```

### 3. Iniciar Desenvolvimento (1 minuto)
```bash
pnpm dev
```

Acesse: `http://localhost:5173`

### 4. Fazer Build (3 minutos)
```bash
pnpm build
```

Arquivos gerados em `dist/`

## 📁 Estrutura Rápida

```
premium-barbearia/
├── client/src/
│   ├── pages/          # Páginas principais
│   ├── components/     # Componentes reutilizáveis
│   └── index.css       # Estilos globais
├── server/             # Backend (tRPC)
├── drizzle/            # Schema do banco
└── dist/               # Build final
```

## 🎨 Customizar Cores

Editar `client/src/index.css`:
```css
:root {
  --color-navy: #054D9F;      /* Azul Marinho */
  --color-cyan: #5EB8B6;      /* Ciano */
  --color-gold: #FFD700;      /* Dourado */
}
```

## 📱 Testar Responsividade

```bash
# Chrome DevTools
- F12 → Toggle Device Toolbar (Ctrl+Shift+M)
- Testar em mobile (375px) e desktop (1920px)
```

## 🔧 Comandos Úteis

```bash
pnpm dev          # Desenvolvimento
pnpm build        # Build
pnpm start        # Produção
pnpm db:push      # Migrações
pnpm test         # Testes
pnpm format       # Formatação
```

## 🌐 URLs Principais

- Landing: `http://localhost:5173/`
- Agendar: `http://localhost:5173/agendar`
- Admin: `http://localhost:5173/admin`
- Indicação: `http://localhost:5173/indicacao/:slug`

## 📝 Editar Textos

### Landing Page
`client/src/pages/Home.tsx` - Linhas 1-50

### Agendamento
`client/src/pages/Agendar.tsx` - Linhas 1-30

### Admin
`client/src/pages/Admin.tsx` - Linhas 1-50

## 🚀 Deploy Rápido

```bash
# 1. Build
pnpm build

# 2. Fazer upload em produção
# (Usar plataforma Manus ou seu servidor)

# 3. Configurar variáveis de ambiente
DATABASE_URL=...
OWNER_OPEN_ID=...

# 4. Pronto!
```

## 🆘 Troubleshooting

### Erro: "Cannot find module"
```bash
pnpm install
```

### Erro: "Database connection refused"
- Verificar `DATABASE_URL` em `.env`
- Verificar se MySQL está rodando

### Logo não aparece
- Verificar `client/public/logos/`
- Verificar nomes dos arquivos

### WhatsApp não abre
- Verificar número em `Agendar.tsx` e `Indicacao.tsx`
- Testar link manualmente

## 📚 Documentação Completa

- `README.md` - Documentação detalhada
- `DEPLOYMENT.md` - Guia de deployment
- `BRAND_GUIDE.md` - Identidade visual
- `PROJECT_SUMMARY.md` - Resumo do projeto

## 💡 Dicas

1. **Usar DevTools**: F12 para debug
2. **Verificar Console**: Erros aparecem no console
3. **Testar Mobile**: Sempre testar em celular
4. **Backup**: Fazer backup do banco antes de atualizar
5. **Logs**: Verificar logs para erros

## 🎯 Próximos Passos

1. ✅ Instalar dependências
2. ✅ Configurar banco de dados
3. ✅ Testar em desenvolvimento
4. ✅ Customizar conforme necessário
5. ✅ Fazer build final
6. ✅ Deploy em produção

---

**Pronto para começar? Execute:**
```bash
pnpm install && pnpm dev
```

**Dúvidas? Consulte:**
- README.md
- DEPLOYMENT.md
- BRAND_GUIDE.md
