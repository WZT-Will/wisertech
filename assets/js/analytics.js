/*
 * Medição de acessos: Google Analytics 4 + Microsoft Clarity, com consentimento (LGPD).
 *
 * - Os IDs ficam em window.WISER_ANALYTICS (config.js). ID vazio = ferramenta desligada.
 * - GA4 usa o Consent Mode v2: antes do "Aceitar", só envia sinais anônimos, sem cookies.
 *   Depois do "Aceitar", passa a usar cookies e mede visitantes, sessões e origem completas.
 * - Clarity (gravação de sessões e mapa de calor) só carrega depois do "Aceitar".
 * - A escolha fica salva no navegador; o link "Preferências de cookies" no rodapé reabre o aviso.
 * - Outros scripts registram eventos com window.wiserTrack('nome_do_evento', { parametros }).
 */
(function () {
    const base = window.WISER_ANALYTICS || {};
    /* Em localhost nada é enviado (não polui as métricas): os eventos só aparecem no console */
    const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';
    const cfg = isLocal
        ? { debug: true, gaMeasurementId: '', clarityProjectId: '', localPreview: !!(base.gaMeasurementId || base.clarityProjectId) }
        : base;
    const STORAGE_KEY = 'wiser-consent-v1';
    let clarityLoaded = false;

    function readConsent() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }
    function saveConsent(value) {
        try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* navegação privada */ }
    }

    /* ---------- Google Analytics 4 ---------- */
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;

    if (cfg.gaMeasurementId) {
        const granted = readConsent() === 'granted';
        gtag('consent', 'default', {
            analytics_storage: granted ? 'granted' : 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        gtag('js', new Date());
        gtag('config', cfg.gaMeasurementId);
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.gaMeasurementId);
        document.head.appendChild(s);
    }

    /* ---------- Microsoft Clarity ---------- */
    function loadClarity() {
        if (clarityLoaded || !cfg.clarityProjectId) return;
        clarityLoaded = true;
        window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(cfg.clarityProjectId);
        document.head.appendChild(s);
        window.clarity('consent');
    }

    /* ---------- API de eventos para o resto do site ---------- */
    window.wiserTrack = function (name, params) {
        if (cfg.debug && window.console) console.info('[analytics]', name, params || {});
        if (cfg.gaMeasurementId) gtag('event', name, params || {});
        if (clarityLoaded && window.clarity) window.clarity('event', name);
    };

    /* Seção da página onde o clique aconteceu (ex.: "diagnostico", "faq", "rodape") */
    function placeOf(node) {
        if (node.closest('footer')) return 'rodape';
        if (node.closest('header, nav')) return 'cabecalho';
        const section = node.closest('section[id], [data-track-place]');
        if (!section) return 'pagina';
        return section.getAttribute('data-track-place') || section.id;
    }

    /* Cliques em WhatsApp e e-mail, em qualquer ponto da página */
    document.addEventListener('click', function (e) {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || a.getAttribute('aria-disabled') === 'true') return;
        const href = a.getAttribute('href') || '';
        const origin = a.getAttribute('data-track-origin') || placeOf(a);
        if (href.indexOf('wa.me/') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
            window.wiserTrack('whatsapp_click', { origem: origin });
        } else if (href.indexOf('mailto:') === 0) {
            window.wiserTrack('email_click', { origem: origin });
        }
    }, true);

    /* ---------- Aviso de cookies ---------- */
    function applyConsent(value) {
        saveConsent(value);
        if (cfg.gaMeasurementId) gtag('consent', 'update', { analytics_storage: value });
        if (value === 'granted') loadClarity();
        else if (clarityLoaded && window.clarity) window.clarity('consent', false);
    }

    function buildBanner() {
        const box = document.createElement('div');
        box.id = 'cookie-banner';
        box.className = 'cookie-banner glass-panel';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-live', 'polite');
        box.setAttribute('aria-label', 'Aviso de cookies');
        box.hidden = true;

        const p = document.createElement('p');
        p.className = 'cookie-banner__text';
        const tools = [];
        if (base.gaMeasurementId) tools.push('Google Analytics');
        if (base.clarityProjectId) tools.push('Microsoft Clarity');
        p.textContent = 'Usamos cookies de medição' + (tools.length ? ' (' + tools.join(' e ') + ')' : '') +
            ' para entender como o site é usado e melhorá-lo. Nenhum dado é usado para anúncios. ';
        const more = document.createElement('a');
        more.href = 'privacidade.html';
        more.className = 'cookie-banner__link';
        more.textContent = 'Política de privacidade';
        p.appendChild(more);

        const actions = document.createElement('div');
        actions.className = 'cookie-banner__actions';
        const reject = document.createElement('button');
        reject.type = 'button';
        reject.className = 'w-btn-secondary cookie-banner__btn';
        reject.textContent = 'Recusar';
        const accept = document.createElement('button');
        accept.type = 'button';
        accept.className = 'w-btn-primary cookie-banner__btn';
        accept.textContent = 'Aceitar';

        function choose(value) {
            applyConsent(value);
            box.hidden = true;
            window.wiserTrack('consent_choice', { escolha: value === 'granted' ? 'aceitou' : 'recusou' });
        }
        reject.addEventListener('click', function () { choose('denied'); });
        accept.addEventListener('click', function () { choose('granted'); });

        actions.appendChild(reject);
        actions.appendChild(accept);
        box.appendChild(p);
        box.appendChild(actions);
        document.body.appendChild(box);
        return box;
    }

    function init() {
        if (!cfg.gaMeasurementId && !cfg.clarityProjectId && !cfg.localPreview) return;
        const banner = buildBanner();
        const saved = readConsent();
        if (saved === 'granted') loadClarity();
        if (!saved) banner.hidden = false;

        document.querySelectorAll('[data-cookie-preferences]').forEach(function (link) {
            link.hidden = false;
            link.addEventListener('click', function (e) {
                e.preventDefault();
                banner.hidden = false;
                const first = banner.querySelector('button');
                if (first) first.focus();
            });
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
