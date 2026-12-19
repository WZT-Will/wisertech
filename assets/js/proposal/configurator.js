/*
 * Configurador "Montar proposta por nicho" (aba principal do bloco de diagnóstico).
 * Depende de: config.js e proposal/niches.js (carregados antes).
 * Valores digitados pelo visitante entram só via textContent / encodeURIComponent.
 */
(function () {
    const root = document.getElementById('cfg');
    const data = window.WISER_PROPOSAL;
    if (!root || !data) return;

    const contact = window.WISER_CONTACT || {};
    const cfg = window.WISER_PROPOSAL_CONFIG || {};
    const TOTAL = 4;
    function track(name, params) { if (window.wiserTrack) window.wiserTrack(name, params); }

    const el = {
        steps: document.getElementById('cfg-steps'),
        label: document.getElementById('cfg-step-label'),
        bar: document.getElementById('cfg-progress-bar'),
        back: document.getElementById('cfg-back'),
        result: document.getElementById('cfg-result'),
        status: document.getElementById('cfg-status'),
        title: document.getElementById('cfg-title'),
        start: document.getElementById('cfg-start'),
        list: document.getElementById('cfg-list'),
        compliance: document.getElementById('cfg-compliance'),
        complianceText: document.getElementById('cfg-compliance-text'),
        send: document.getElementById('cfg-send'),
        sendHint: document.getElementById('cfg-send-hint'),
        emailToggle: document.getElementById('cfg-email-toggle'),
        emailForm: document.getElementById('cfg-email-form'),
        emailInput: document.getElementById('cfg-email'),
        emailTrap: document.getElementById('cfg-email-website'),
        emailStatus: document.getElementById('cfg-email-status')
    };

    const state = { step: 0, niche: null, specialty: null, situation: null, modules: ['landing'], name: '', city: '', done: false };

    /* ---------- utilidades ---------- */
    function h(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }
    function icon(name) {
        const i = h('i', 'fa-solid ' + name);
        i.setAttribute('aria-hidden', 'true');
        return i;
    }
    function find(list, id) { return (list || []).find(function (x) { return x.id === id; }) || null; }
    function niche() { return find(data.niches, state.niche); }
    function specialty() { const n = niche(); return n ? find(n.specialties, state.specialty) : null; }
    function situation() { return find(data.situations, state.situation); }
    function selectedModules() { return data.modules.filter(function (m) { return state.modules.indexOf(m.id) !== -1; }); }
    function ready() { return !!(state.niche && state.situation && state.modules.length); }

    function optionButton(item, pressed, onClick, multi) {
        const b = h('button', 'cfg-option');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(pressed));
        if (item.icon) { const ic = h('span', 'cfg-option-icon'); ic.appendChild(icon(item.icon)); b.appendChild(ic); }
        const text = h('span', 'flex-1 min-w-0');
        text.appendChild(h('span', 'block font-medium text-white', item.label));
        if (item.hint) text.appendChild(h('span', 'block text-[13px] text-slate-400 mt-0.5', item.hint));
        b.appendChild(text);
        const mark = h('span', 'cfg-option-mark' + (multi ? ' cfg-option-mark-multi' : ''));
        mark.appendChild(icon('fa-check'));
        b.appendChild(mark);
        b.addEventListener('click', onClick);
        return b;
    }

    function stepShell(index, legend, help) {
        const fs = h('fieldset', 'cfg-step');
        fs.dataset.step = String(index);
        fs.appendChild(h('legend', 'text-xl sm:text-2xl font-semibold tracking-tight text-white', legend));
        if (help) fs.appendChild(h('p', 'mt-2 text-[15px] text-slate-400', help));
        return fs;
    }

    /* ---------- passos ---------- */
    function renderNiche() {
        const fs = stepShell(0, 'Qual é o segmento do seu negócio?', 'A recomendação muda conforme o nicho e as regras do seu conselho de classe.');
        const grid = h('div', 'mt-6 grid sm:grid-cols-2 gap-3');
        data.niches.forEach(function (n) {
            grid.appendChild(optionButton(n, state.niche === n.id, function () {
                if (!state.niche) track('proposal_start', { nicho: n.id });
                if (state.niche !== n.id) state.specialty = null;
                state.niche = n.id;
                update();
                if (!n.specialties) go(1);
                else render();
            }));
        });
        fs.appendChild(grid);

        const n = niche();
        if (n && n.specialties) {
            const wrap = h('div', 'mt-6 pt-6 border-t border-white/5');
            wrap.appendChild(h('p', 'text-sm font-medium text-white', 'Qual especialidade?'));
            const chips = h('div', 'mt-3 flex flex-wrap gap-2');
            n.specialties.forEach(function (s) {
                const chip = h('button', 'ai-chip', s.label + (s.council ? ' · ' + s.council : ''));
                chip.type = 'button';
                chip.setAttribute('aria-pressed', String(state.specialty === s.id));
                chip.addEventListener('click', function () { state.specialty = s.id; update(); go(1); });
                chips.appendChild(chip);
            });
            const skip = h('button', 'text-sm text-slate-400 hover:text-white underline underline-offset-4 px-2', 'Pular');
            skip.type = 'button';
            skip.addEventListener('click', function () { go(1); });
            chips.appendChild(skip);
            wrap.appendChild(chips);
            fs.appendChild(wrap);
        }
        return fs;
    }

    function renderSituation() {
        const fs = stepShell(1, 'Como o seu negócio aparece hoje no Google?');
        const grid = h('div', 'mt-6 grid gap-3');
        data.situations.forEach(function (s) {
            grid.appendChild(optionButton(s, state.situation === s.id, function () { state.situation = s.id; update(); go(2); }));
        });
        fs.appendChild(grid);
        return fs;
    }

    function renderModules() {
        const fs = stepShell(2, 'O que você quer incluir?', 'Marque um ou mais itens.');
        const grid = h('div', 'mt-6 grid gap-3');
        data.modules.forEach(function (m) {
            const b = optionButton(m, state.modules.indexOf(m.id) !== -1, function () {
                const i = state.modules.indexOf(m.id);
                if (i === -1) state.modules.push(m.id); else state.modules.splice(i, 1);
                b.setAttribute('aria-pressed', String(i === -1));
                next.disabled = !state.modules.length;
                update();
            }, true);
            grid.appendChild(b);
        });
        fs.appendChild(grid);
        const next = h('button', 'w-btn-secondary mt-6', 'Continuar');
        next.type = 'button';
        next.disabled = !state.modules.length;
        next.addEventListener('click', function () { if (state.modules.length) go(3); });
        fs.appendChild(next);
        return fs;
    }

    function field(id, labelText, placeholder, value, autocomplete, onInput) {
        const wrap = h('div');
        const label = h('label', 'block text-sm font-medium text-slate-200', labelText);
        label.htmlFor = id;
        const input = h('input', 'cfg-input mt-2');
        input.id = id;
        input.type = 'text';
        input.maxLength = 80;
        input.setAttribute('data-clarity-mask', 'true'); // o Clarity nunca grava o que o visitante digita
        input.placeholder = placeholder;
        input.autocomplete = autocomplete;
        input.value = value;
        input.addEventListener('input', function () { onInput(input.value.trim()); update(); });
        wrap.appendChild(label);
        wrap.appendChild(input);
        return wrap;
    }

    function renderIdentity() {
        const fs = stepShell(3, 'Para quem é a proposta?', 'Opcional: ajuda a WiserTech a responder já com o contexto certo.');
        const grid = h('div', 'mt-6 grid sm:grid-cols-2 gap-4');
        grid.appendChild(field('cfg-name', 'Seu nome ou empresa', 'Ex.: Clínica Sorriso', state.name, 'organization', function (v) { state.name = v; }));
        grid.appendChild(field('cfg-city', 'Cidade', 'Ex.: Lavras – MG', state.city, 'address-level2', function (v) { state.city = v; }));
        fs.appendChild(grid);
        const finish = h('button', 'w-btn-primary mt-6 w-full sm:w-auto', 'Ver proposta recomendada');
        finish.type = 'button';
        finish.addEventListener('click', complete);
        fs.appendChild(finish);
        return fs;
    }

    function renderDone() {
        const fs = h('div', 'cfg-step');
        const badge = h('span', 'inline-flex items-center justify-center w-10 h-10 rounded-full bg-cyan-400/10 text-cyan-300');
        badge.appendChild(icon('fa-check'));
        fs.appendChild(badge);
        fs.appendChild(h('p', 'mt-5 text-xl sm:text-2xl font-semibold tracking-tight text-white', 'Proposta montada.'));
        fs.appendChild(h('p', 'mt-2 text-[15px] text-slate-400 leading-relaxed max-w-md', 'Confira o escopo recomendado e envie para o WhatsApp da WiserTech. A mensagem já chega com seu nicho, cenário atual e o que você quer incluir.'));
        const edit = h('button', 'mt-6 text-sm text-slate-300 hover:text-white underline underline-offset-4', 'Editar respostas');
        edit.type = 'button';
        edit.addEventListener('click', function () { state.done = false; go(0); });
        fs.appendChild(edit);
        return fs;
    }

    const RENDERERS = [renderNiche, renderSituation, renderModules, renderIdentity];
    const LABELS = ['Segmento', 'Situação atual', 'O que incluir', 'Identificação'];

    function render(focus) {
        el.steps.innerHTML = '';
        const node = state.done ? renderDone() : RENDERERS[state.step]();
        el.steps.appendChild(node);
        const shown = state.done ? TOTAL : state.step + 1;
        el.label.textContent = state.done ? 'Concluído' : 'Passo ' + shown + ' de ' + TOTAL + ' · ' + LABELS[state.step];
        el.bar.style.width = (shown / TOTAL * 100) + '%';
        el.back.hidden = state.done || state.step === 0;
        if (focus) {
            const target = node.querySelector('legend, p');
            if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
        }
    }

    function go(step) {
        state.step = Math.max(0, Math.min(TOTAL - 1, step));
        render(true);
    }

    function complete() {
        if (!ready()) { go(!state.niche ? 0 : !state.situation ? 1 : 2); return; }
        state.done = true;
        render(true);
        update();
        track('proposal_built', {
            nicho: state.niche,
            especialidade: state.specialty || '',
            situacao: state.situation,
            modulos: state.modules.join(',')
        });
        if (window.matchMedia && !window.matchMedia('(min-width: 1024px)').matches) {
            el.result.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }
    }

    /* ---------- resumo e envio ---------- */
    function nicheLabel() {
        const n = niche();
        if (!n) return '';
        const s = specialty();
        return n.label + (s ? ' — ' + s.label : '');
    }

    function scopeItems() {
        const n = niche();
        const s = specialty();
        const items = [];
        ((s && s.focus) || (n && n.focus) || []).forEach(function (x) { items.push(x); });
        selectedModules().forEach(function (m) { m.items.forEach(function (x) { items.push(x); }); });
        data.base.forEach(function (x) { items.push(x); });
        return items;
    }

    function compliance() {
        const n = niche();
        const s = specialty();
        if (s) return s.compliance || null;
        if (n && n.compliance) return n.compliance;
        if (n && n.specialties && n.specialties.some(function (x) { return x.compliance; })) {
            return 'Quando a profissão é regulamentada, textos e triagem seguem as regras de publicidade do respectivo conselho de classe.';
        }
        return null;
    }

    function answerLines() {
        const lines = [];
        if (state.niche) lines.push('Segmento: ' + nicheLabel());
        if (state.situation) lines.push('Situação atual: ' + situation().summary);
        if (state.modules.length) lines.push('Quero incluir: ' + selectedModules().map(function (m) { return m.label; }).join('; '));
        if (state.name) lines.push('Responsável/empresa: ' + state.name);
        if (state.city) lines.push('Cidade: ' + state.city);
        return lines;
    }

    function whatsappUrl() {
        const text = 'Olá! Montei uma proposta no site da WiserTech e quero receber o diagnóstico.\n\n• ' +
            answerLines().join('\n• ') + '\n\nPodemos conversar sobre os próximos passos?';
        return 'https://wa.me/' + (contact.whatsappNumber || '') + '?text=' + encodeURIComponent(text);
    }

    function emailLines(email) {
        const lines = answerLines().slice();
        lines.push('');
        lines.push('Escopo recomendado pelo site:');
        scopeItems().forEach(function (x) { lines.push('- ' + x); });
        const c = compliance();
        if (c) { lines.push(''); lines.push('Conformidade: ' + c); }
        if (email) { lines.push(''); lines.push('E-mail para retorno: ' + email); }
        return lines;
    }

    function update() {
        const n = niche();
        el.title.textContent = n ? nicheLabel() : 'Escolha o segmento para começar';
        el.title.classList.toggle('text-slate-400', !n);
        el.title.classList.toggle('text-white', !!n);

        const s = situation();
        el.start.textContent = s ? s.start : '';
        el.start.parentElement.hidden = !s;

        el.list.innerHTML = '';
        if (n) {
            scopeItems().forEach(function (x) {
                const li = h('li', 'flex gap-3');
                const ic = icon('fa-check w-check mt-1 text-xs');
                li.appendChild(ic);
                li.appendChild(h('span', null, x));
                el.list.appendChild(li);
            });
        } else {
            el.list.appendChild(h('li', 'text-slate-500', 'Os entregáveis aparecem aqui conforme você responde.'));
        }

        const c = compliance();
        el.compliance.hidden = !c;
        el.complianceText.textContent = c || '';

        const ok = ready();
        el.status.textContent = state.done && ok ? 'Pronto para envio' : 'Em montagem';
        el.status.className = 'text-xs font-medium ' + (state.done && ok ? 'text-cyan-300' : 'text-slate-400');

        if (state.done && ok) {
            el.send.href = whatsappUrl();
            el.send.removeAttribute('aria-disabled');
            el.send.classList.remove('is-disabled');
            el.sendHint.hidden = true;
            el.emailToggle.hidden = false;
        } else {
            el.send.removeAttribute('href');
            el.send.setAttribute('aria-disabled', 'true');
            el.send.classList.add('is-disabled');
            el.sendHint.hidden = false;
            el.emailToggle.hidden = true;
            el.emailForm.hidden = true;
            el.emailToggle.setAttribute('aria-expanded', 'false');
        }
    }

    function setEmailStatus(text, tone) {
        el.emailStatus.textContent = text;
        el.emailStatus.className = 'text-sm mt-3 ' + (tone === 'error' ? 'text-amber-300' : 'text-slate-300');
    }

    function mailtoFallback(email) {
        const subject = 'Resumo da proposta – ' + (nicheLabel() || 'WiserTech');
        const body = 'Olá! Montei uma proposta no site da WiserTech e quero receber o resumo por e-mail.\n\n' + emailLines(email).join('\n');
        window.location.href = 'mailto:' + (contact.email || '') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.slice(0, 1800));
        setEmailStatus('Abrimos seu aplicativo de e-mail com o resumo pronto. É só enviar: a WiserTech responde no endereço informado.');
    }

    function sendEmail(email) {
        track('proposal_email', { nicho: state.niche, metodo: cfg.emailEndpoint ? 'servidor' : 'mailto' });
        if (!cfg.emailEndpoint) return mailtoFallback(email);
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = setTimeout(function () { if (controller) controller.abort(); }, cfg.timeoutMs || 8000);
        const submit = el.emailForm.querySelector('button[type="submit"]');
        submit.disabled = true;
        setEmailStatus('Enviando…');
        fetch(cfg.emailEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller ? controller.signal : undefined,
            body: JSON.stringify({ email: email, name: state.name, city: state.city, lines: emailLines(), website: el.emailTrap.value })
        })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json().catch(function () { return {}; });
            })
            .then(function (out) {
                setEmailStatus(out && out.visitorCopy
                    ? 'Pronto! O resumo foi enviado para ' + email + '.'
                    : 'Recebemos seu resumo. A WiserTech responde em ' + email + '.');
                el.emailInput.value = '';
            })
            .catch(function (err) {
                if (window.console) console.warn('[proposta] envio por e-mail indisponível, usando mailto:', err.message);
                mailtoFallback(email);
            })
            .finally(function () { clearTimeout(timer); submit.disabled = false; });
    }

    /* ---------- eventos ---------- */
    el.back.addEventListener('click', function () { go(state.step - 1); });

    el.send.addEventListener('click', function (e) {
        if (el.send.getAttribute('aria-disabled') === 'true') {
            e.preventDefault();
            complete();
        }
    });

    el.emailToggle.addEventListener('click', function () {
        const open = el.emailForm.hidden;
        el.emailForm.hidden = !open;
        el.emailToggle.setAttribute('aria-expanded', String(open));
        if (open) el.emailInput.focus();
    });

    el.emailForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = el.emailInput.value.trim();
        if (!el.emailInput.checkValidity() || !email) {
            setEmailStatus('Confira o e-mail informado.', 'error');
            el.emailInput.focus();
            return;
        }
        sendEmail(email);
    });

    render(false);
    update();
})();
