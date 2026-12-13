/*
 * Yser 3D Lab — Simulador do Cartão NFC + Link to Me.
 * Lógica original extraída do index.html, sem alterações de comportamento.
 */
let currentTheme = 'emerald';
let currentCardFormat = 'large'; // 'large' (120x80) or 'standard' (85x54)
let isCardFlipped = false;

function setCardFormat(format) {
    currentCardFormat = format;
    const btnLarge = document.getElementById('btn-size-large');
    const btnStandard = document.getElementById('btn-size-standard');
    const btnFlip = document.getElementById('btn-flip-card');
    const frontQrWrapper = document.getElementById('front-qr-wrapper');
    const formatLabel = document.getElementById('card-format-label');
    const formatExp = document.getElementById('format-explanation');
    const card3d = document.getElementById('card-3d-element');

    // Reset flip state
    isCardFlipped = false;
    if (card3d) card3d.classList.remove('rotate-y-180');
    const flipBtnText = document.getElementById('flip-btn-text');
    if (flipBtnText) flipBtnText.innerText = "Virar para o Verso";

    if (format === 'large') {
        if (btnLarge) btnLarge.className = "p-2.5 rounded-xl bg-emerald-500/20 border-2 border-emerald-500 text-left transition";
        if (btnStandard) btnStandard.className = "p-2.5 rounded-xl bg-slate-900 border border-white/10 text-left transition hover:border-white/30";
        
        if (card3d) {
            card3d.className = "card-ratio-large transition-all duration-500 transform-style-3d relative";
        }

        if (btnFlip) {
            btnFlip.classList.add('hidden');
            btnFlip.classList.remove('inline-flex');
        }
        if (frontQrWrapper) frontQrWrapper.classList.remove('hidden');

        if (formatLabel) formatLabel.innerText = "FORMATO GRANDE (120x80mm)";
        if (formatExp) formatExp.innerHTML = "Exibindo formato <strong>120mm x 80mm</strong> (QR Code 60x60mm na Metade Frontal).";
    } else {
        if (btnStandard) btnStandard.className = "p-2.5 rounded-xl bg-emerald-500/20 border-2 border-emerald-500 text-left transition";
        if (btnLarge) btnLarge.className = "p-2.5 rounded-xl bg-slate-900 border border-white/10 text-left transition hover:border-white/30";
        
        if (card3d) {
            card3d.className = "card-ratio-standard transition-all duration-500 transform-style-3d relative";
        }

        if (btnFlip) {
            btnFlip.classList.remove('hidden');
            btnFlip.classList.add('inline-flex');
        }
        if (frontQrWrapper) frontQrWrapper.classList.add('hidden');

        if (formatLabel) formatLabel.innerText = "FORMATO CONVENCIONAL (85x54mm)";
        if (formatExp) formatExp.innerHTML = "Exibindo formato <strong>85mm x 54mm</strong> (QR Code 50x50mm no Verso). Use o botão acima para virar.";
    }

    updateLinkToMe();
}

function toggleCardFlip() {
    const card3d = document.getElementById('card-3d-element');
    const flipBtnText = document.getElementById('flip-btn-text');
    
    isCardFlipped = !isCardFlipped;
    if (isCardFlipped) {
        if (card3d) card3d.classList.add('rotate-y-180');
        if (flipBtnText) flipBtnText.innerText = "Virar para a Frente";
    } else {
        if (card3d) card3d.classList.remove('rotate-y-180');
        if (flipBtnText) flipBtnText.innerText = "Virar para o Verso";
    }
}

function setTheme(theme) {
    currentTheme = theme;
    const phoneAvatar = document.getElementById('phone-avatar');
    const phoneRole = document.getElementById('phone-role');

    if (phoneAvatar && phoneRole) {
        if (theme === 'emerald') {
            phoneAvatar.className = "w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 mx-auto flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg mb-3";
            phoneRole.className = "text-xs text-emerald-400 mb-2";
        } else if (theme === 'cyan') {
            phoneAvatar.className = "w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 mx-auto flex items-center justify-center font-bold text-slate-950 text-xl shadow-lg mb-3";
            phoneRole.className = "text-xs text-cyan-400 mb-2";
        } else if (theme === 'dark') {
            phoneAvatar.className = "w-16 h-16 rounded-full bg-slate-800 border border-white/20 mx-auto flex items-center justify-center font-bold text-white text-xl shadow-lg mb-3";
            phoneRole.className = "text-xs text-gray-400 mb-2";
        }
    }
    updateLinkToMe();
}

function updateLinkToMe() {
    const nameInput = document.getElementById('sim-name');
    const roleInput = document.getElementById('sim-role');
    const bioInput = document.getElementById('sim-bio');

    const name = nameInput ? nameInput.value : "WiserTech Soluções";
    const role = roleInput ? roleInput.value : "Consultoria em TI & 3D";
    const bio = bioInput ? bioInput.value : "Conecte-se conosco e solicite orçamentos para TI e manufatura 3D.";

    // Update physical card text
    const cardName = document.getElementById('card-preview-name');
    const cardRole = document.getElementById('card-preview-role');
    if (cardName) cardName.innerText = name;
    if (cardRole) cardRole.innerText = role;

    // Update phone screen text
    const phoneName = document.getElementById('phone-name');
    const phoneRole = document.getElementById('phone-role');
    const phoneBio = document.getElementById('phone-bio');
    const phoneAvatar = document.getElementById('phone-avatar');

    if (phoneName) phoneName.innerText = name;
    if (phoneRole) phoneRole.innerText = role;
    if (phoneBio) phoneBio.innerText = bio;

    // Generate initials
    if (phoneAvatar) {
        const initials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        phoneAvatar.innerText = initials || "WT";
    }

    // Links rendering
    const linksContainer = document.getElementById('phone-links-container');
    if (linksContainer) {
        linksContainer.innerHTML = '';

        const link1Title = document.getElementById('link1-title');
        const link1Url = document.getElementById('link1-url');
        const link2Title = document.getElementById('link2-title');
        const link2Url = document.getElementById('link2-url');
        const link3Title = document.getElementById('link3-title');
        const link3Url = document.getElementById('link3-url');

        const linkData = [
            { title: link1Title ? link1Title.value : '', url: link1Url ? link1Url.value : '' },
            { title: link2Title ? link2Title.value : '', url: link2Url ? link2Url.value : '' },
            { title: link3Title ? link3Title.value : '', url: link3Url ? link3Url.value : '' }
        ];

        let buttonThemeClass = "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20";
        if (currentTheme === 'cyan') buttonThemeClass = "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20";
        if (currentTheme === 'dark') buttonThemeClass = "bg-slate-800 border-white/10 text-gray-200 hover:bg-slate-700";

        linkData.forEach(item => {
            if (item.title) {
                const a = document.createElement('a');
                a.href = item.url || '#';
                a.target = "_blank";
                a.className = `w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${buttonThemeClass}`;
                a.innerHTML = `
                    <span class="truncate">${item.title}</span>
                    <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                `;
                linksContainer.appendChild(a);
            }
        });

        // Live QR Code Generation for Front (60x60 ratio) and Back (50x50 max ratio)
        const qrFrontContainer = document.getElementById('card-qrcode-front');
        const qrBackContainer = document.getElementById('card-qrcode-back');
        
        if (qrFrontContainer) qrFrontContainer.innerHTML = '';
        if (qrBackContainer) qrBackContainer.innerHTML = '';
        
        const qrTargetUrl = (linkData[0] && linkData[0].url) ? linkData[0].url : 'https://www.wisertech.com.br';
        
        if (window.QRCode) {
            // Front QR Code - ~60mm proportion (rendered high resolution)
            if (qrFrontContainer && currentCardFormat === 'large') {
                new QRCode(qrFrontContainer, {
                    text: qrTargetUrl,
                    width: 100,
                    height: 100,
                    colorDark: "#080c14",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.M
                });
            }

            // Back QR Code - ~50mm proportion (max space on conventional card back)
            if (qrBackContainer) {
                new QRCode(qrBackContainer, {
                    text: qrTargetUrl,
                    width: 110,
                    height: 110,
                    colorDark: "#080c14",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.H
                });
            }
        }
    }
}

window.addEventListener('load', updateLinkToMe);
