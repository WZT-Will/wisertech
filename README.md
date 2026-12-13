# wisertech
Página principal do projeto Wiser Tech

Site estático (HTML + Tailwind via CDN), sem etapa de build. Duas áreas na mesma página:
**WiserTech** (landing pages, IA e TI) e **Yser 3D Lab** (impressão 3D e cartões NFC + Link to Me).

## Estrutura

```
index.html                       marcação das duas áreas, SEO e metadados
assets/css/site.css              estilos próprios (WiserTech, Yser e acessibilidade)
assets/js/tailwind.config.js     cores e animações do Tailwind
assets/js/main.js                abas WiserTech/Yser, menu mobile, links diretos (#yser, #demo-ia…)
assets/js/yser-simulator.js      simulador do Cartão NFC + Link to Me (Yser 3D Lab)
assets/js/ai-triage/             demonstração de pré-atendimento com IA
  config.js                      modo local/remoto e endpoint (sem chaves aqui)
  scenarios.js                   perguntas, respostas e limites éticos por nicho
  providers.js                   respostas locais ou via endpoint de IA
  widget.js                      interface do chat e resumo para o WhatsApp
integrations/ai-triage-endpoint/ endpoint opcional para ligar a demo a um modelo de IA
```

Para testar localmente, sirva a pasta com qualquer servidor estático (ex.: `npx serve .`)
e abra `http://localhost:3000`. Links diretos: `/#yser` abre o Yser 3D Lab, `/#demo-ia` a demonstração.
