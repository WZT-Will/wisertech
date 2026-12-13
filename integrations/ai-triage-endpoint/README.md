# Endpoint opcional da triagem com IA

O site funciona **sem** este endpoint: por padrão a demonstração roda em modo local
(`assets/js/ai-triage/config.js` → `provider: 'local'`), com roteiro e respostas pré-aprovadas.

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
3. Em `assets/js/ai-triage/config.js`, troque para:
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
