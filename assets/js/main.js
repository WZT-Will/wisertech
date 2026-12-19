/*
 * Navegação compartilhada: alternância entre WiserTech e Yser 3D Lab,
 * menu mobile e links diretos (ex.: /#yser, /#demo-ia, /#simulator-section).
 */
(function () {
    const TITLES = {
        wiser: 'WiserTech | Landing pages de alta conversão e IA para negócios · Lavras-MG',
        yser: 'Yser 3D Lab | Impressão 3D e Cartões NFC + QR Code · WiserTech'
    };
    const NAV_ACTIVE = {
        wiser: 'px-5 py-2 rounded-full transition-all duration-300 flex items-center space-x-2 bg-white/10 text-white font-semibold shadow-sm',
        yser: 'px-5 py-2 rounded-full transition-all duration-300 flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 font-semibold shadow-sm'
    };
    const NAV_IDLE = 'px-5 py-2 rounded-full transition-all duration-300 flex items-center space-x-2 text-gray-400 hover:text-white';

    function showView(tab) {
        const views = { wiser: document.getElementById('view-wiser'), yser: document.getElementById('view-yser') };
        const navs = { wiser: document.getElementById('nav-wiser'), yser: document.getElementById('nav-yser') };
        Object.keys(views).forEach(function (key) {
            const active = key === tab;
            if (views[key]) views[key].classList.toggle('hidden', !active);
            if (navs[key]) {
                navs[key].className = active ? NAV_ACTIVE[key] : NAV_IDLE;
                navs[key].setAttribute('aria-pressed', String(active));
            }
        });
        document.title = TITLES[tab] || document.title;
    }

    /* Mantém a assinatura original usada pelos botões (onclick="switchTab('yser')") */
    window.switchTab = function (tab) {
        showView(tab);
        if (window.wiserTrack) window.wiserTrack('site_tab', { aba: tab === 'yser' ? 'yser_3d_lab' : 'wisertech' });
        if (history.replaceState) history.replaceState(null, '', tab === 'yser' ? '#yser' : location.pathname + location.search);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.toggleMobileMenu = function () {
        const menu = document.getElementById('mobile-menu');
        const btn = document.getElementById('mobile-menu-btn');
        if (!menu) return;
        menu.classList.toggle('hidden');
        menu.classList.toggle('flex');
        if (btn) btn.setAttribute('aria-expanded', String(!menu.classList.contains('hidden')));
    };

    /* Descobre a qual site pertence uma âncora e abre a aba certa antes de rolar */
    function routeHash() {
        const id = decodeURIComponent((location.hash || '').slice(1));
        if (!id) return;
        if (id === 'yser') { showView('yser'); window.scrollTo(0, 0); return; }
        const target = document.getElementById(id);
        if (!target) return;
        const inYser = !!target.closest('#view-yser');
        const inWiser = !!target.closest('#view-wiser');
        if (inYser || inWiser) {
            showView(inYser ? 'yser' : 'wiser');
            requestAnimationFrame(function () { target.scrollIntoView(); });
        }
    }

    window.addEventListener('hashchange', routeHash);
    document.addEventListener('DOMContentLoaded', function () {
        routeHash();
        const year = document.getElementById('footer-year');
        if (year) year.textContent = String(new Date().getFullYear());
    });
})();
