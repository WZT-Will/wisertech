/*
 * Gera as páginas locais por profissão (lavras/<profissao>/index.html), a página-índice
 * (lavras/index.html) e o sitemap.xml a partir de dados.mjs.
 *
 * Uso, na raiz do repositório:  node tools/paginas-locais/gerar.mjs
 * O site continua sem etapa de build: os HTML gerados são versionados e publicados como estão.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, nichos } from './dados.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const hoje = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = (o) => JSON.stringify(o, null, 4).replace(/</g, '\\u003c');
const wa = (texto) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;
const local = `${site.cidadeBase}-${site.uf}`;
const urlDe = (caminho) => `${site.url}/${caminho}`;

const areaServida = site.cidades.map((c) => ({
    '@type': 'City', name: c, containedInPlace: { '@type': 'State', name: 'Minas Gerais' }
}));
const prestador = {
    '@type': 'ProfessionalService', name: 'WiserTech', url: `${site.url}/`,
    telephone: site.telefone, image: `${site.url}/assets/img/wisertech-monograma.jpg`
};

function cabecalho() {
    return `
    <header class="fixed top-4 inset-x-0 z-50 max-w-7xl mx-auto px-4 sm:px-6">
        <nav class="glass-panel rounded-full px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shadow-2xl border border-white/10" aria-label="Principal">
            <a href="/" class="flex items-center space-x-3 shrink-0" aria-label="WiserTech — página inicial">
                <img src="/assets/img/wisertech-simbolo.svg" alt="" width="45" height="28" class="w-[45px] h-7 shrink-0">
                <span>
                    <span class="brand-wordmark text-lg">Wiser<span class="brand-tech">Tech</span></span>
                    <span class="text-[10px] block text-gray-400 -mt-1 font-mono tracking-wider">SITES, IA & LAB</span>
                </span>
            </a>
            <div class="hidden md:flex items-center gap-6 text-sm text-gray-300">
                <a href="/${site.pasta}/" class="hover:text-white">Profissões atendidas</a>
                <a href="/#diagnostico" class="hover:text-white">Montar proposta</a>
            </div>
            <a href="${wa('Olá! Vim pelo site da WiserTech.')}" target="_blank" rel="noopener" class="inline-flex items-center space-x-2 border border-white/15 bg-white/5 text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-white/10 transition" aria-label="Falar no WhatsApp">
                <i class="fa-brands fa-whatsapp text-base text-emerald-400" aria-hidden="true"></i>
                <span class="hidden sm:inline">WhatsApp</span>
            </a>
        </nav>
    </header>`;
}

function rodape() {
    const links = nichos.map((n) => `<li><a href="/${site.pasta}/${n.slug}/" class="hover:text-white">Sites para ${esc(n.publico)}</a></li>`).join('\n                    ');
    return `
    <footer class="border-t border-white/10 bg-slate-950/80">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            <div class="lg:col-span-2 max-w-sm">
                <p class="flex items-center gap-3"><img src="/assets/img/wisertech-simbolo.svg" alt="" width="51" height="32" class="w-[51px] h-8"><span class="brand-wordmark text-xl">Wiser<span class="brand-tech">Tech</span></span></p>
                <p class="mt-3 text-slate-400 leading-relaxed">Landing pages, pré-atendimento com IA, automações e suporte de TI. Lavras-MG e atendimento digital em todo o Brasil.</p>
                <a href="https://wa.me/${site.whatsapp}" target="_blank" rel="noopener" class="mt-4 inline-flex items-center gap-2 text-slate-200 hover:text-white">
                    <i class="fa-brands fa-whatsapp text-emerald-400" aria-hidden="true"></i>(31) 97509-5497
                </a>
            </div>
            <nav aria-label="Profissões atendidas" class="lg:col-span-2">
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-400">Sites por profissão em ${esc(site.cidadeBase)}</p>
                <ul class="mt-3 grid sm:grid-cols-2 gap-2 text-slate-400">
                    ${links}
                </ul>
            </nav>
        </div>
        <div class="border-t border-white/5">
            <p class="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-xs text-slate-400">
                &copy; <span id="footer-year">2026</span> WiserTech & Yser 3D Lab.
                <a href="/" class="ml-2 underline hover:text-white">Página inicial</a>
                <a href="/privacidade.html" class="ml-2 underline hover:text-white">Política de privacidade</a>
                <a href="#" data-cookie-preferences hidden class="ml-2 underline hover:text-white">Preferências de cookies</a>
            </p>
        </div>
    </footer>`;
}

function documento({ titulo, descricao, caminho, schemas, corpo }) {
    const url = urlDe(caminho);
    const ld = schemas.map((s) => `    <script type="application/ld+json">\n${json(s)}\n    </script>`).join('\n');
    return `<!DOCTYPE html>
<!-- Gerado por tools/paginas-locais/gerar.mjs a partir de dados.mjs. Edite lá e gere de novo. -->
<html lang="pt-BR" class="dark scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(titulo)}</title>
    <meta name="description" content="${esc(descricao)}">
    <link rel="canonical" href="${url}">
    <meta name="theme-color" content="#080c14">
    <meta name="color-scheme" content="dark">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:site_name" content="WiserTech">
    <meta property="og:title" content="${esc(titulo)}">
    <meta property="og:description" content="${esc(descricao)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${site.url}/assets/img/wisertech-logo.jpg">
    <meta name="twitter:card" content="summary">
    <link rel="icon" type="image/svg+xml" href="/assets/img/favicon.svg">
    <link rel="apple-touch-icon" href="/assets/img/wisertech-monograma.jpg">
${ld}

    <script src="https://cdn.tailwindcss.com"></script>
    <script src="/assets/js/tailwind.config.js"></script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" media="print" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"></noscript>
    <link rel="stylesheet" href="/assets/css/site.css">
</head>
<body class="bg-grid antialiased text-gray-200">
    <a href="#conteudo" class="skip-link">Pular para o conteúdo</a>
${cabecalho()}

    <main id="conteudo" class="pt-28">
${corpo}
    </main>
${rodape()}

    <script src="/assets/js/config.js" defer></script>
    <script src="/assets/js/analytics.js" defer></script>
</body>
</html>
`;
}

function trilha(itens) {
    const ol = itens.map(([nome, href], i) => i === itens.length - 1
        ? `<li aria-current="page" class="text-slate-300">${esc(nome)}</li>`
        : `<li><a href="${href}" class="hover:text-white">${esc(nome)}</a></li><li aria-hidden="true">/</li>`).join('');
    return `<nav aria-label="Você está em" class="text-xs text-slate-400"><ol class="flex flex-wrap gap-2">${ol}</ol></nav>`;
}

function schemaTrilha(itens) {
    return {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: itens.map(([nome, href], i) => ({
            '@type': 'ListItem', position: i + 1, name: nome, item: `${site.url}${href}`
        }))
    };
}

const cidadesHtml = () => site.cidades.map((c) => `<li class="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-sm text-slate-300">${esc(c)}</li>`).join('\n                    ');

const passos = [
    ['Diagnóstico', 'Uma conversa sobre como os clientes chegam hoje, as perguntas que mais se repetem e o que a página precisa resolver.'],
    ['Textos aprovados por você', 'Escrevemos para o seu público e dentro das regras do seu conselho. Nada vai ao ar sem a sua aprovação.'],
    ['Publicação e Perfil no Google', 'Página no ar com domínio em seu nome, dados estruturados e o Perfil da Empresa apontando para ela.']
];

function paginaNicho(n) {
    const caminho = `${site.pasta}/${n.slug}/`;
    const titulo = `Site para ${n.publico} em ${local} | WiserTech`;
    const itensTrilha = [['WiserTech', '/'], [`Sites em ${site.cidadeBase}`, `/${site.pasta}/`], [`Sites para ${n.publico}`, `/${caminho}`]];
    const msg = `Olá! Vi a página de sites para ${n.publico} em ${site.cidadeBase} e quero um diagnóstico.`;
    const outros = nichos.filter((o) => o.slug !== n.slug)
        .map((o) => `<li><a href="/${site.pasta}/${o.slug}/" class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] text-sm text-slate-300 hover:text-white hover:border-white/20"><i class="fa-solid ${o.icone} text-cyan-300 text-xs" aria-hidden="true"></i>${esc(o.nome)}</a></li>`)
        .join('\n                    ');

    const schemas = [
        {
            '@context': 'https://schema.org', '@type': 'Service',
            name: `Criação de site para ${n.publico} em ${local}`,
            serviceType: 'Criação de sites e landing pages',
            description: n.descricao,
            url: urlDe(caminho),
            provider: prestador,
            areaServed: areaServida,
            audience: { '@type': 'Audience', audienceType: n.publicoLongo }
        },
        {
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: n.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
        },
        schemaTrilha(itensTrilha)
    ];

    const corpo = `
        <section data-track-place="topo-${n.slug}" class="px-4 sm:px-6 max-w-6xl mx-auto pt-8 pb-16 sm:pt-12 sm:pb-20">
            ${trilha(itensTrilha)}
            <div class="mt-8 max-w-3xl">
                <p class="w-eyebrow mb-5"><i class="fa-solid ${n.icone} mr-2" aria-hidden="true"></i>${esc(n.nome)} · ${esc(local)}</p>
                <h1 class="text-[2.1rem] leading-[1.12] sm:text-5xl font-bold tracking-tight text-white">${esc(n.h1)}</h1>
                <p class="mt-6 text-lg text-slate-300 leading-relaxed">${esc(n.lead)}</p>
                <div class="mt-8 flex flex-col sm:flex-row gap-3">
                    <a href="${wa(msg)}" target="_blank" rel="noopener" class="w-btn-primary"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i>Pedir diagnóstico pelo WhatsApp</a>
                    ${n.demo
        ? `<a href="${n.demo}" target="_blank" rel="noopener" class="w-btn-secondary">Ver uma demonstração <i class="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true"></i></a>`
        : `<a href="/#diagnostico" class="w-btn-secondary">Montar proposta no site <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i></a>`}
                </div>
            </div>
        </section>

        <section id="desafios" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-6xl mx-auto">
                <p class="w-eyebrow mb-3">O que costuma travar</p>
                <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-2xl">O que ${esc(n.publico)} em ${esc(site.cidadeBase)} mais enfrentam sem um site próprio</h2>
                <ul class="mt-10 grid md:grid-cols-3 gap-5">
                    ${n.dores.map((d) => `<li class="w-card p-6 text-[15px] text-slate-300 leading-relaxed">${esc(d)}</li>`).join('\n                    ')}
                </ul>
            </div>
        </section>

        <section id="entregas" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-6xl mx-auto">
                <p class="w-eyebrow mb-3">O que entra no seu site</p>
                <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white max-w-2xl">Uma página feita para o seu nicho, não um modelo genérico</h2>
                <div class="mt-10 grid sm:grid-cols-2 gap-5">
                    ${n.entregas.map(([t, d]) => `<article class="w-card p-6 sm:p-7">
                        <h3 class="text-lg font-semibold text-white flex items-center gap-3"><i class="fa-solid fa-check w-check" aria-hidden="true"></i>${esc(t)}</h3>
                        <p class="mt-2 text-[15px] text-slate-400 leading-relaxed">${esc(d)}</p>
                    </article>`).join('\n                    ')}
                </div>
                <p class="mt-6 text-sm text-slate-400">Em todos os projetos: página feita primeiro para o celular, botões de WhatsApp, telefone e rota no mapa, domínio registrado em seu nome e HTTPS.</p>
            </div>
        </section>

        <section id="triagem" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14">
                <div>
                    <p class="w-eyebrow mb-3">Pré-atendimento com IA</p>
                    <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">O que o assistente pergunta antes do WhatsApp</h2>
                    <p class="mt-4 text-lg text-slate-400 leading-relaxed">Você recebe um resumo organizado, e o atendimento começa do ponto certo.</p>
                    <ol class="mt-8 space-y-3">
                        ${n.triagem.map((q, i) => `<li class="w-card p-5 flex gap-4"><span class="text-sm font-mono text-cyan-300">0${i + 1}</span><span class="text-[15px] text-slate-200">${esc(q)}</span></li>`).join('\n                        ')}
                    </ol>
                </div>
                <div class="w-card p-6 sm:p-8 border-amber-400/20 self-start">
                    <h3 class="text-lg font-semibold text-white flex items-center gap-2"><i class="fa-solid fa-shield-halved text-amber-300" aria-hidden="true"></i>Dentro das regras do ${esc(n.conselho)}</h3>
                    <p class="mt-3 text-[15px] text-slate-300 leading-relaxed">${esc(n.conformidade)}</p>
                    <ul class="mt-5 space-y-2.5 text-[15px] text-slate-300">
                        ${n.limites.map((l) => `<li class="flex gap-3"><i class="fa-solid fa-shield text-amber-300 text-sm mt-1" aria-hidden="true"></i>${esc(l)}</li>`).join('\n                        ')}
                    </ul>
                    <p class="mt-5 text-xs text-slate-400 leading-relaxed">A revisão final do conteúdo é sempre do profissional responsável, que responde perante o seu conselho.</p>
                </div>
            </div>
        </section>

        <section id="processo" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-6xl mx-auto">
                <p class="w-eyebrow mb-3">Como trabalhamos</p>
                <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">Do diagnóstico à página no ar</h2>
                <ol class="mt-10 grid md:grid-cols-3 gap-5">
                    ${passos.map(([t, d], i) => `<li class="w-card p-6">
                        <span class="text-sm font-mono text-cyan-300">0${i + 1}</span>
                        <h3 class="mt-3 font-semibold text-white">${esc(t)}</h3>
                        <p class="mt-2 text-[15px] text-slate-400 leading-relaxed">${esc(d)}</p>
                    </li>`).join('\n                    ')}
                </ol>
            </div>
        </section>

        <section id="faq" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-3xl mx-auto">
                <p class="w-eyebrow mb-3">Dúvidas frequentes</p>
                <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">Site para ${esc(n.publico)}: o que mais perguntam</h2>
                <div class="mt-10 divide-y divide-white/5 border-y border-white/5">
                    ${n.faq.map(([q, a]) => `<details class="w-faq py-5">
                        <summary class="flex items-start justify-between gap-6 text-white font-medium text-[17px]">${esc(q)}<i class="fa-solid fa-plus w-faq-icon text-slate-400 mt-1" aria-hidden="true"></i></summary>
                        <p class="mt-3 text-[15px] text-slate-400 leading-relaxed">${esc(a)}</p>
                    </details>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section id="regiao" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10">
                <div>
                    <p class="w-eyebrow mb-3">Lavras e região</p>
                    <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white">Atendimento presencial na região e digital em todo o Brasil</h2>
                    <ul class="mt-6 flex flex-wrap gap-2">
                    ${cidadesHtml()}
                    </ul>
                </div>
                <div>
                    <p class="w-eyebrow mb-3">Outras profissões</p>
                    <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white">Também criamos sites para</h2>
                    <ul class="mt-6 flex flex-wrap gap-2">
                    ${outros}
                    </ul>
                </div>
            </div>
        </section>

        <section id="contato" data-track-place="contato-${n.slug}" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-3xl mx-auto text-center">
                <h2 class="text-3xl sm:text-4xl font-bold tracking-tight text-white">Vamos montar a página do seu ${n.slug === 'advogados' || n.slug === 'contadores' ? 'escritório' : n.slug === 'veterinarios' ? 'atendimento veterinário' : 'consultório'}?</h2>
                <p class="mt-4 text-lg text-slate-400 leading-relaxed">Prazo e investimento são confirmados depois do diagnóstico, numa proposta fechada.</p>
                <div class="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                    <a href="${wa(msg)}" target="_blank" rel="noopener" class="w-btn-primary"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i>Pedir diagnóstico pelo WhatsApp</a>
                    <a href="/#diagnostico" class="w-btn-secondary">Montar proposta no site</a>
                </div>
            </div>
        </section>`;

    return { caminho, html: documento({ titulo, descricao: n.descricao, caminho, schemas, corpo }) };
}

function paginaIndice() {
    const caminho = `${site.pasta}/`;
    const titulo = `Sites para profissionais e negócios em ${local} | WiserTech`;
    const descricao = `Landing pages com pré-atendimento por IA para advogados, dentistas, psicólogos, fisioterapeutas, contadores e veterinários em ${local}, dentro das regras de cada conselho.`;
    const itensTrilha = [['WiserTech', '/'], [`Sites em ${site.cidadeBase}`, `/${caminho}`]];
    const cards = nichos.map((n) => `<a href="/${site.pasta}/${n.slug}/" class="w-card p-6 sm:p-7 block group">
                        <span class="w-icon" aria-hidden="true"><i class="fa-solid ${n.icone}"></i></span>
                        <h2 class="mt-4 text-lg font-semibold text-white">Sites para ${esc(n.publico)}</h2>
                        <p class="mt-2 text-[15px] text-slate-400 leading-relaxed">Dentro das regras do ${esc(n.conselho)}.</p>
                        <span class="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">Ver como funciona <i class="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i></span>
                    </a>`).join('\n                    ');
    const schemas = [
        {
            '@context': 'https://schema.org', '@type': 'CollectionPage', name: titulo, description: descricao, url: urlDe(caminho),
            about: { ...prestador, areaServed: areaServida },
            hasPart: nichos.map((n) => ({ '@type': 'WebPage', name: `Site para ${n.publico} em ${local}`, url: urlDe(`${site.pasta}/${n.slug}/`) }))
        },
        schemaTrilha(itensTrilha)
    ];
    const corpo = `
        <section data-track-place="topo-lavras" class="px-4 sm:px-6 max-w-6xl mx-auto pt-8 pb-16 sm:pt-12">
            ${trilha(itensTrilha)}
            <div class="mt-8 max-w-3xl">
                <p class="w-eyebrow mb-5">Lavras-MG e região</p>
                <h1 class="text-[2.1rem] leading-[1.12] sm:text-5xl font-bold tracking-tight text-white">Sites para profissionais e negócios em Lavras.</h1>
                <p class="mt-6 text-lg text-slate-300 leading-relaxed">Profissões regulamentadas têm regras próprias de publicidade. Cada página abaixo mostra o que entra no site, o que o assistente pergunta antes do WhatsApp e os limites do conselho de classe.</p>
            </div>
            <div class="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    ${cards}
            </div>
            <p class="mt-8 text-[15px] text-slate-400">Comércio, prestadores de serviço e outros segmentos também: <a href="https://demos.wisertech.com.br/" target="_blank" rel="noopener" class="text-cyan-300 hover:text-cyan-200 underline underline-offset-4">veja as demonstrações</a> ou <a href="/#diagnostico" class="text-cyan-300 hover:text-cyan-200 underline underline-offset-4">monte sua proposta</a>.</p>
        </section>

        <section id="regiao" class="w-section w-divider px-4 sm:px-6">
            <div class="max-w-6xl mx-auto">
                <p class="w-eyebrow mb-3">Cidades atendidas</p>
                <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-white">Presencial em Lavras e região, digital em todo o Brasil</h2>
                <ul class="mt-6 flex flex-wrap gap-2">
                    ${cidadesHtml()}
                </ul>
                <a href="${wa('Olá! Vim pela página de sites em Lavras e quero um diagnóstico.')}" target="_blank" rel="noopener" class="mt-10 w-btn-primary"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i>Pedir diagnóstico pelo WhatsApp</a>
            </div>
        </section>`;
    return { caminho, html: documento({ titulo, descricao, caminho, schemas, corpo }) };
}

function sitemap(caminhos) {
    const urls = ['', 'privacidade.html', ...caminhos]
        .map((c) => `    <url><loc>${urlDe(c)}</loc><lastmod>${hoje}</lastmod></url>`).join('\n');
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

const paginas = [paginaIndice(), ...nichos.map(paginaNicho)];
for (const { caminho, html } of paginas) {
    const arquivo = join(raiz, caminho, 'index.html');
    mkdirSync(dirname(arquivo), { recursive: true });
    writeFileSync(arquivo, html);
    console.log('gerado', caminho + 'index.html');
}
writeFileSync(join(raiz, 'sitemap.xml'), sitemap(paginas.map((p) => p.caminho)));
console.log('gerado sitemap.xml');
