# Rodrigues Modas - Deploy Railway (Atualizado)

## Problema Identificado e Solucionado

O Railway estava executando apenas o backend porque o `vite build` estava criando arquivos em `dist/public`, mas o servidor Express espera os arquivos em `server/public`.

## Solução

Criado script personalizado `build-railway.js` que:
1. Builda o frontend com Vite
2. Copia os arquivos para `server/public`
3. Builda o backend com esbuild

## Deploy no Railway

### 1. Configurações no Railway Dashboard

**Build Command:** `node build-railway.js`
**Start Command:** `npm start`

**Variáveis de Ambiente:**
```
NODE_ENV=production
```

### 2. PostgreSQL
- Adicione PostgreSQL service
- As variáveis DATABASE_URL são criadas automaticamente

### 3. Deploy
1. Conecte o repositório GitHub
2. Configure os comandos acima
3. Deploy automático

## Scripts Disponíveis

- `npm run dev` - Desenvolvimento local
- `node build-railway.js` - Build para Railway
- `npm start` - Produção (serve frontend + backend)

## Estrutura Pós-Build

```
server/public/          # Frontend buildado (servido pelo Express)
dist/index.js          # Backend bundled
```

O Express está configurado para:
- Servir arquivos estáticos de `server/public`
- API routes em `/api/*`
- SPA fallback para routes não encontradas

## Verificação

Após deploy, acesse a URL do Railway. Você deve ver:
- Frontend React funcionando
- API endpoints respondendo
- Navegação SPA funcionando
- WhatsApp checkout operacional

## Contato

WhatsApp: +55 85 99180-2352
Email: contact.rodriguesmoda@gmail.com