# wisertech
Página principal do projeto Wiser Tech

Site estático (HTML + Tailwind via CDN), sem etapa de build. Duas áreas na mesma página:
**WiserTech** (landing pages, IA e TI) e **Yser 3D Lab** (impressão 3D e cartões NFC + Link to Me).

## Estrutura

```
index.html                       marcação das duas áreas, SEO e metadados
assets/css/site.css              estilos próprios (WiserTech, Yser e acessibilidade)
assets/js/config.js              contatos (WhatsApp, e-mail), endpoints e modo da IA (sem chaves aqui)
assets/js/tailwind.config.js     cores e animações do Tailwind
assets/js/main.js                abas WiserTech/Yser, menu mobile, links diretos (#yser, #diagnostico…)
assets/js/yser-simulator.js      simulador do Cartão NFC + Link to Me (Yser 3D Lab)
assets/js/proposal/              bloco "Diagnóstico": configurador por nicho
  niches.js                      nichos, conselhos, módulos e entregáveis recomendados (só dados)
  configurator.js                passos, escopo recomendado, envio ao WhatsApp e por e-mail
  hub.js                         alterna entre "Montar proposta" e "Tirar dúvidas ou testar IA"
assets/js/ai-triage/             assistente de IA (segunda aba do mesmo bloco)
  scenarios.js                   dúvidas sobre a WiserTech e cenários de triagem por nicho
  providers.js                   respostas locais ou via endpoint de IA
  widget.js                      interface do chat e resumo para o WhatsApp
integrations/ai-triage-endpoint/ endpoints opcionais: IA (api/triage.js) e e-mail (api/proposal-email.js)
```

Para testar localmente, sirva a pasta com qualquer servidor estático (ex.: `npx serve .`)
e abra `http://localhost:3000`. Links diretos: `/#yser` abre o Yser 3D Lab,
`/#diagnostico` o configurador e `/#demo-ia` a aba do assistente de IA.

## Ligar a IA real ou o envio de e-mail

Tudo funciona sem backend: a IA responde em modo local e o e-mail usa `mailto:`.
Para ligar serviços reais, veja `integrations/ai-triage-endpoint/README.md` e ajuste `assets/js/config.js`.
