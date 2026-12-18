# Serviço do botão de WhatsApp

Cloudflare Worker que confere a verificação do Turnstile e só então devolve o link do WhatsApp.
O número nunca aparece no site nem neste repositório.

## Publicar (uma vez)

1. No painel da Cloudflare, abra **Turnstile** e crie um widget:
   - Domínios: `alanlisboa.pro` (e `localhost`, se quiser testar no computador)
   - Modo: **Managed**
   - Guarde a **chave do site** e a **chave secreta**.
2. Nesta pasta, rode:

   ```bash
   npx wrangler login
   npx wrangler secret put TURNSTILE_SECRET   # cole a chave secreta
   npx wrangler secret put WHATSAPP_NUMBER    # o número, só dígitos, com 55 e DDD
   npx wrangler deploy
   ```

   O `deploy` mostra o endereço do serviço, algo como `https://alanlisboa-whatsapp.SEU-USUARIO.workers.dev`.
3. Em `src/config.ts`, preencha `whatsapp.servico` com esse endereço e `whatsapp.chaveSite` com a chave do site.
   Depois rode `npm run build`, faça o commit e o push. O botão só aparece com os dois campos preenchidos.

## Testar no computador

Crie `worker/.dev.vars` (já ignorado pelo Git) com as chaves de teste da Cloudflare, que sempre passam:

```
TURNSTILE_SECRET=1x0000000000000000000000000000000AA
WHATSAPP_NUMBER=5500000000000
ALLOWED_ORIGINS=http://localhost:8080
ALLOWED_HOSTNAMES=
```

Rode `npx wrangler dev` aqui e, no site, use a chave de site de teste `1x00000000000000000000AA`
com `servico: "http://localhost:8787"`.
