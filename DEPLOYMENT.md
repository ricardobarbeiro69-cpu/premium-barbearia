# Guia de Deployment — Premium Barbearia

## 🚀 Deployment na Plataforma Manus

### Pré-requisitos
- Conta na plataforma Manus
- Banco de dados MySQL configurado
- Variáveis de ambiente definidas

### Passos

#### 1. Preparar o Build
```bash
pnpm install
pnpm build
```

#### 2. Configurar Variáveis de Ambiente

No painel Manus, adicionar:

```env
DATABASE_URL=mysql://user:password@host:3306/database_name
OWNER_OPEN_ID=seu_id_openid
NODE_ENV=production
```

#### 3. Deploy
```bash
# Fazer upload dos arquivos
# Ou usar CLI do Manus
manus deploy
```

#### 4. Verificar Status
- Acessar URL da aplicação
- Testar landing page
- Testar agendamento
- Testar painel admin

## 📊 Banco de Dados

### Criar Banco de Dados
```sql
CREATE DATABASE premium_barbearia;
USE premium_barbearia;
```

### Executar Migrações
```bash
pnpm db:push
```

### Backup
```bash
mysqldump -u user -p premium_barbearia > backup.sql
```

## 🔧 Configuração Avançada

### Customizar Número WhatsApp
Editar em:
- `client/src/pages/Agendar.tsx` - linha com `whatsappNumber`
- `client/src/pages/Indicacao.tsx` - linha com `whatsappNumber`

### Customizar Cores
Editar `client/src/index.css`:
```css
:root {
  --color-navy: #054D9F;
  --color-cyan: #5EB8B6;
  --color-gold: #FFD700;
}
```

### Customizar Textos
- Landing page: `client/src/pages/Home.tsx`
- Agendamento: `client/src/pages/Agendar.tsx`
- Admin: `client/src/pages/Admin.tsx`

## 📱 Testar em Produção

### Checklist
- [ ] Landing page carrega corretamente
- [ ] Logo exibe sem erros
- [ ] Verificação de elegibilidade funciona
- [ ] Agendamento redireciona para WhatsApp
- [ ] Programa de indicação funciona
- [ ] Painel admin acessível
- [ ] Banco de dados conectado
- [ ] Notificações funcionam

### Testes de Performance
```bash
# Lighthouse
pnpm lighthouse

# Bundle size
pnpm build --analyze
```

## 🐛 Troubleshooting

### Erro de Conexão ao Banco
```
Error: connect ECONNREFUSED
```
**Solução**: Verificar `DATABASE_URL` e credenciais

### Logo não carrega
```
Error: 404 /logos/logo-main.png
```
**Solução**: Verificar se arquivos estão em `client/public/logos/`

### WhatsApp não abre
**Solução**: Verificar número de telefone e encoding da mensagem

### Admin não acessível
**Solução**: Verificar `OWNER_OPEN_ID` e autenticação

## 📈 Monitoramento

### Logs
```bash
# Ver logs em tempo real
tail -f /var/log/premium-barbearia.log
```

### Métricas
- Acessar dashboard admin
- Verificar total de clientes
- Verificar agendamentos pendentes

## 🔄 Atualizações

### Fazer Update
```bash
git pull origin main
pnpm install
pnpm build
# Fazer deploy novamente
```

### Backup Antes de Atualizar
```bash
mysqldump -u user -p premium_barbearia > backup_$(date +%Y%m%d).sql
```

## 🛡️ Segurança

### Checklist de Segurança
- [ ] DATABASE_URL não exposto em código
- [ ] OWNER_OPEN_ID configurado
- [ ] HTTPS habilitado
- [ ] Backup automático configurado
- [ ] Logs monitorados
- [ ] Rate limiting ativo

### Senhas e Credenciais
- Nunca commitar `.env`
- Usar variáveis de ambiente
- Rotacionar credenciais periodicamente

## 📞 Suporte

Para problemas:
1. Verificar logs
2. Validar configurações
3. Testar conexão ao banco
4. Contatar suporte Manus

---

**Última atualização**: 2026-05-07
