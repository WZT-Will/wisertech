# wisertech
Página principal do projeto Wiser Tech

Site estático (HTML + Tailwind via CDN), sem etapa de build. Duas áreas na mesma página:
**WiserTech** (landing pages, IA e TI) e **Yser 3D Lab** (impressão 3D e cartões NFC + Link to Me).

## Estrutura

```
index.html                       marcação das duas áreas, SEO e metadados
privacidade.html                 política de privacidade (LGPD), linkada no rodapé e no aviso de cookies
assets/css/site.css              estilos próprios (WiserTech, Yser e acessibilidade)
assets/js/config.js              contatos, endpoints, modo da IA e IDs de medição (sem chaves aqui)
assets/js/analytics.js           Google Analytics 4 + Microsoft Clarity, aviso de cookies e eventos de conversão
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
lavras/                          páginas locais por profissão (SEO local), GERADAS: não edite à mão
  index.html                     índice "Sites para profissionais e negócios em Lavras"
  <profissao>/index.html         advogados, dentistas, psicologos, fisioterapeutas, contadores, veterinarios
tools/paginas-locais/            gerador das páginas locais
  dados.mjs                      textos de cada profissão, cidades atendidas e contatos
  gerar.mjs                      monta lavras/**/index.html e sitemap.xml
sitemap.xml, robots.txt          mapa do site para o Google (o sitemap também é gerado)
```

## Páginas locais por profissão

Os textos ficam em `tools/paginas-locais/dados.mjs`. Depois de editar (ou para incluir uma profissão),
gere de novo na raiz do repositório e faça commit dos HTML gerados:

```
node tools/paginas-locais/gerar.mjs
```

O site continua sem etapa de build na Vercel: o gerador roda só na sua máquina.

Para testar localmente, sirva a pasta com qualquer servidor estático (ex.: `npx serve .`)
e abra `http://localhost:3000`. Links diretos: `/#yser` abre o Yser 3D Lab,
`/#diagnostico` o configurador e `/#demo-ia` a aba do assistente de IA.

## Ligar a IA real ou o envio de e-mail

Tudo funciona sem backend: a IA responde em modo local e o e-mail usa `mailto:`.
Para ligar serviços reais, veja `integrations/ai-triage-endpoint/README.md` e ajuste `assets/js/config.js`.

## Medição de acessos

`assets/js/analytics.js` carrega o Google Analytics 4 e o Microsoft Clarity com os IDs de `WISER_ANALYTICS`
(em `config.js`) e mostra o aviso de cookies (LGPD). Antes do "Aceitar", o GA4 só recebe sinais anônimos,
sem cookies, e o Clarity não carrega. Em `localhost` nada é enviado: os eventos aparecem só no console.

Eventos enviados: `whatsapp_click` e `email_click` (com a seção de origem), `site_tab`, `hub_tab`,
`proposal_start`, `proposal_built`, `proposal_email`, `ai_scenario`, `ai_question` (sem o texto digitado),
`ai_triage_complete` e `consent_choice`. Para registrar outro: `window.wiserTrack('nome', { parametros })`.
