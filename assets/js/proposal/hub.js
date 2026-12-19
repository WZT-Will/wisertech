/*
 * Bloco de diagnóstico: alterna entre "Montar proposta" e "Tirar dúvidas ou testar IA".
 * Um único componente na página (sem widgets flutuantes concorrendo).
 * Links para #demo-ia abrem a aba da IA; links para #diagnostico abrem o configurador.
 */
(function () {
    const hub = document.getElementById('wiser-hub');
    if (!hub) return;
    const tabs = Array.prototype.slice.call(hub.querySelectorAll('[role="tab"][data-mode]'));

    function show(mode, focusTab) {
        tabs.forEach(function (tab) {
            const active = tab.dataset.mode === mode;
            tab.setAttribute('aria-selected', String(active));
            tab.tabIndex = active ? 0 : -1;
            const panel = document.getElementById(tab.getAttribute('aria-controls'));
            if (panel) panel.hidden = !active;
            if (active && focusTab) tab.focus();
        });
    }

    tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () {
            show(tab.dataset.mode);
            if (window.wiserTrack) window.wiserTrack('hub_tab', { aba: tab.dataset.mode });
        });
        tab.addEventListener('keydown', function (e) {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            e.preventDefault();
            const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
            show(next.dataset.mode, true);
        });
    });

    function fromHash() {
        const id = (location.hash || '').slice(1);
        if (id === 'demo-ia') show('ia');
        else if (id === 'diagnostico') show('proposta');
    }

    /* Clique em link para a âncora atual não dispara hashchange: trata aqui também */
    document.addEventListener('click', function (e) {
        const a = e.target.closest && e.target.closest('a[href="#demo-ia"], a[href="#diagnostico"]');
        if (a) show(a.getAttribute('href') === '#demo-ia' ? 'ia' : 'proposta');
    });

    window.addEventListener('hashchange', fromHash);
    fromHash();
    window.WiserHub = { show: show };
})();
