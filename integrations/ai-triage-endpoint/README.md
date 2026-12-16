# Endpoints opcionais (IA e e-mail)

O site funciona **sem** este endpoint: por padrão a demonstração roda em modo local
(`assets/js/config.js` → `provider: 'local'`), com roteiro e respostas pré-aprovadas.

Este diretório é um exemplo isolado para quando você quiser que as **dúvidas abertas** do visitante
sejam respondidas por um modelo de IA. A triagem estruturada (perguntas e botões) continua
determinística no navegador; o modelo só responde perguntas livres, dentro das regras de cada
cenário definidas no servidor (`api/triage.js`).

## Como ligar

1. Publique esta pasta como um projeto serverless (ex.: um projeto Vercel com *Root Directory*
   `integrations/ai-triage-endpoint`) ou copie `api/triage.js` para a pasta `api/` do projeto que
   hospeda o site.
2. Configure as variáveis de ambiente **no painel da hospedagem**:
   - `ANTHROPIC_API_KEY` — obrigatória.
   - `ANTHROPIC_MODEL` — opcional (padrão `claude-opus-5-5`; para menor custo por conversa, avalie `claude-haiku-5-5`).
   - `ALLOWED_ORIGIN` — opcional, ex.: `https://www.wisertech.com.br`.
3. Em `assets/js/config.js` (`WISER_AI_CONFIG`), troque para:
   ```js
   provider: 'remote',
   endpoint: '/api/triage'   // ou a URL completa do endpoint publicado
   ```

Se o endpoint falhar, demorar mais que `timeoutMs` ou devolver algo fora do formato,
o widget volta sozinho para as respostas locais. Nenhuma chave fica no navegador.

## Contrato

`POST /api/triage`

```json
{ "scenario": "advocacia", "question": "Vou ganhar a causa?",
  "collected": { "Assunto": "Trabalhista" }, "history": [] }
```

Resposta: `{ "reply": "…", "kind": "info" | "guard" }`

Cenários aceitos: `wisertech` (dúvidas sobre o serviço), `advocacia`, `saude`, `marcenaria`, `projetos`.
As regras de cada um ficam no servidor, em `api/triage.js`.

---

# Envio do resumo da proposta por e-mail

Sem configuração, o link "Prefere receber o resumo por e-mail?" abre o aplicativo de e-mail do
visitante (`mailto:`) já endereçado a `WISER_CONTACT.email`, com o resumo no corpo.

Para disparar o e-mail pelo servidor (`api/proposal-email.js`, via [Resend](https://resend.com)):

1. Publique esta pasta como descrito acima (o mesmo projeto serve os dois endpoints).
2. Variáveis de ambiente no painel da hospedagem:
   - `RESEND_API_KEY` — obrigatória.
   - `EMAIL_FROM` — remetente com domínio verificado no Resend, ex.: `WiserTech <propostas@wisertech.com.br>`.
   - `EMAIL_TO` — caixa que recebe os pedidos.
   - `SEND_VISITOR_COPY` — opcional, `true` para enviar o resumo também ao visitante.
     Por padrão só a WiserTech recebe (com "responder para" apontando ao visitante), o que impede
     o uso do endpoint para mandar e-mails a terceiros.
   - `ALLOWED_ORIGIN` — opcional, restringe CORS.
3. Em `assets/js/config.js`, preencha `WISER_PROPOSAL_CONFIG.emailEndpoint: '/api/proposal-email'`.

Se o endpoint falhar, o site volta sozinho para o `mailto:`. Para outro provedor (SES, SendGrid, SMTP),
troque só a função `sendMail()`.

`POST /api/proposal-email` → `{ "email": "...", "name": "...", "city": "...", "lines": ["Segmento: ...", "..."], "website": "" }`
Resposta: `{ "ok": true, "visitorCopy": false }`
