/*
 * Widget da demonstração de pré-atendimento com IA.
 * Depende de: config.js, scenarios.js, providers.js (carregados antes).
 * Todo texto do visitante é inserido com textContent (sem innerHTML).
 */
(function () {
    const root = document.getElementById('ai-demo');
    if (!root) return;

    const config = window.WISER_AI_CONFIG || {};
    const scenarios = window.WISER_AI_SCENARIOS || {};
    const provider = window.WiserAIProviders.create(config);
    const normalize = window.WiserAIProviders.normalize;

    const el = {
        tabs: root.querySelectorAll('.ai-tab'),
        business: document.getElementById('ai-business'),
        rules: document.getElementById('ai-rules'),
        log: document.getElementById('ai-log'),
        options: document.getElementById('ai-options'),
        form: document.getElementById('ai-form'),
        input: document.getElementById('ai-input'),
        suggestions: document.getElementById('ai-suggestions'),
        progress: document.getElementById('ai-progress'),
        summaryList: document.getElementById('ai-summary-list'),
        summaryPriority: document.getElementById('ai-summary-priority'),
        summaryStatus: document.getElementById('ai-summary-status'),
        summaryCard: document.getElementById('ai-summary'),
        copy: document.getElementById('ai-copy'),
        reset: document.getElementById('ai-reset'),
        send: document.getElementById('ai-send'),
        summaryTitle: document.getElementById('ai-summary-title'),
        sendNote: document.getElementById('ai-send-note'),
        mode: document.getElementById('ai-mode')
    };

    let scenario = null;
    let state = null;
    let busy = false;
    function track(name, params) { if (window.wiserTrack) window.wiserTrack(name, params); }

    function delay() {
        return new Promise(function (resolve) { setTimeout(resolve, config.typingDelayMs || 0); });
    }

    function addMessage(role, text, kind) {
        const row = document.createElement('div');
        row.className = 'flex ' + (role === 'user' ? 'justify-end' : 'justify-start');
        const bubble = document.createElement('div');
        let cls = 'ai-msg rounded-2xl px-4 py-2.5 text-[15px] ';
        if (role === 'user') cls += 'ai-msg-user rounded-br-md';
        else cls += (kind === 'guard' ? 'ai-msg-guard' : 'ai-msg-bot') + ' text-slate-200 rounded-bl-md';
        bubble.className = cls;
        if (kind === 'guard') {
            const tag = document.createElement('span');
            tag.className = 'block text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-1';
            tag.textContent = 'Limite ético aplicado';
            bubble.appendChild(tag);
        }
        bubble.appendChild(document.createTextNode(text));
        row.appendChild(bubble);
        el.log.appendChild(row);
        el.log.scrollTop = el.log.scrollHeight;
        state.history.push({ role: role === 'user' ? 'user' : 'assistant', text: text });
    }

    function showTyping() {
        const row = document.createElement('div');
        row.className = 'flex justify-start';
        row.setAttribute('aria-hidden', 'true');
        row.innerHTML = '<div class="ai-msg ai-msg-bot rounded-2xl rounded-bl-md px-4 py-3 ai-typing"><span></span><span></span><span></span></div>';
        el.log.appendChild(row);
        el.log.scrollTop = el.log.scrollHeight;
        return row;
    }

    function bot(text, kind) {
        const typing = showTyping();
        return delay().then(function () {
            typing.remove();
            addMessage('bot', text, kind);
        });
    }

    function currentStep() {
        return scenario.steps[state.stepIndex] || null;
    }

    function renderChips(container, items, onClick, extraClass) {
        container.innerHTML = '';
        items.forEach(function (item) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ai-chip ' + (extraClass || '');
            b.textContent = item;
            b.addEventListener('click', function () { onClick(item); });
            container.appendChild(b);
        });
    }

    function isFaq() { return scenario.mode === 'faq'; }

    function renderControls() {
        const step = currentStep();
        if (isFaq()) {
            el.options.innerHTML = '';
            el.input.placeholder = 'Digite sua dúvida…';
            el.progress.textContent = state.questions.length ? state.questions.length + (state.questions.length > 1 ? ' dúvidas registradas' : ' dúvida registrada') : 'Pergunte o que quiser';
            return;
        }
        if (state.done) {
            renderChips(el.options, ['Ver a mensagem do WhatsApp', 'Recomeçar'], function (item) {
                if (item === 'Recomeçar') return start(scenario.id);
                el.summaryCard.scrollIntoView({ block: 'nearest' });
                el.summaryCard.focus({ preventScroll: true });
            });
            el.input.placeholder = 'Digite uma dúvida…';
        } else if (step && step.options) {
            renderChips(el.options, step.options, function (opt) { answerStep(opt); });
            el.input.placeholder = 'Escolha uma opção ou digite uma dúvida…';
        } else {
            el.options.innerHTML = '';
            el.input.placeholder = step && step.input ? step.input.placeholder : 'Digite aqui…';
        }
        const total = scenario.steps.length;
        el.progress.textContent = state.done ? 'Triagem concluída' : 'Pergunta ' + (state.stepIndex + 1) + ' de ' + total;
    }

    function setBusy(value) {
        busy = value;
        el.input.readOnly = value; // readOnly (e não disabled) mantém o foco e o teclado do celular abertos
        root.querySelectorAll('#ai-options button, #ai-suggestions button').forEach(function (b) { b.disabled = value; });
    }

    function askCurrent() {
        const step = currentStep();
        if (!step && isFaq()) { renderControls(); return Promise.resolve(); }
        if (!step) {
            state.done = true;
            track('ai_triage_complete', { cenario: scenario.id });
            return bot(scenario.closing).then(function () { renderControls(); updateSummary(); });
        }
        return bot(step.question).then(renderControls);
    }

    function answerStep(value) {
        if (busy) return;
        const step = currentStep();
        if (!step) return;
        setBusy(true);
        addMessage('user', value);
        state.answers[step.key] = value;
        state.stepIndex += 1;
        el.options.innerHTML = '';
        updateSummary();
        askCurrent().then(function () { setBusy(false); });
    }

    function matchOption(step, text) {
        if (!step || !step.options) return null;
        const n = normalize(text);
        if (n.length < 3) return null;
        return step.options.find(function (opt) {
            const o = normalize(opt);
            return o === n || o.indexOf(n) === 0;
        }) || null;
    }

    function collected() {
        const out = {};
        scenario.steps.forEach(function (s) { if (state.answers[s.key]) out[s.label] = state.answers[s.key]; });
        return out;
    }

    function askQuestion(text) {
        track('ai_question', { cenario: scenario.id }); // só a contagem: o texto digitado não é enviado
        setBusy(true);
        addMessage('user', text);
        const typing = showTyping();
        Promise.all([
            provider.answer(text, { scenario: scenario, collected: collected(), history: state.history }),
            delay()
        ]).then(function (results) {
            const res = results[0];
            typing.remove();
            addMessage('bot', res.text, res.kind === 'guard' ? 'guard' : 'bot');
            if (res.logged || isFaq()) { state.questions.push(text); updateSummary(); renderControls(); }
            const step = currentStep();
            if (!state.done && step) return bot('Seguindo com a triagem: ' + step.question).then(renderControls);
        }).then(function () { setBusy(false); });
    }

    function handleText(text) {
        const value = text.trim().slice(0, 300);
        if (!value || busy) return;
        const step = currentStep();
        if (!state.done && step && step.input) return answerStep(value);
        const option = state.done ? null : matchOption(step, value);
        if (option) return answerStep(option);
        askQuestion(value);
    }

    /* ---------- Resumo que chega ao WhatsApp ---------- */
    function introText() {
        return isFaq() ? 'Olá! Vim pelo site da WiserTech e tenho algumas dúvidas.' : 'Olá! Vim pelo site e fiz o pré-atendimento.';
    }

    function summaryLines() {
        if (isFaq()) {
            const out = [introText()];
            state.questions.forEach(function (q) { out.push('• ' + q); });
            return out;
        }
        const lines = [introText()];
        scenario.steps.forEach(function (s) {
            if (state.answers[s.key]) lines.push('• ' + s.label + ': ' + state.answers[s.key]);
        });
        if (state.questions.length) lines.push('• Dúvidas para a equipe: ' + state.questions.map(function (q) { return '"' + q + '"'; }).join('; '));
        if (state.done) lines.push('Prioridade sugerida: ' + scenario.priority(state.answers).text);
        return lines;
    }

    function updateSummary() {
        el.summaryList.innerHTML = '';
        const intro = document.createElement('p');
        intro.className = 'mb-2';
        intro.textContent = introText();
        el.summaryList.appendChild(intro);

        if (isFaq()) {
            const ul = document.createElement('ul');
            ul.className = 'space-y-1';
            if (!state.questions.length) {
                const li = document.createElement('li');
                li.className = 'text-slate-500';
                li.textContent = 'Suas perguntas aparecem aqui.';
                ul.appendChild(li);
            }
            state.questions.forEach(function (q) {
                const li = document.createElement('li');
                li.textContent = '• ' + q;
                ul.appendChild(li);
            });
            el.summaryList.appendChild(ul);
            el.summaryPriority.classList.add('hidden');
            const ready = state.questions.length > 0;
            el.summaryStatus.textContent = ready ? 'Pronto para envio' : 'Aguardando perguntas';
            el.summaryStatus.className = 'text-xs font-medium ' + (ready ? 'text-cyan-300' : 'text-slate-400');
            el.summaryTitle.textContent = 'Suas dúvidas para a WiserTech';
            (el.send.querySelector('span') || el.send).textContent = 'Continuar no WhatsApp';
            el.sendNote.textContent = 'Abre o WhatsApp da WiserTech com as suas perguntas. Um especialista responde por lá.';
            el.send.href = 'https://wa.me/' + (config.whatsappNumber || '') + '?text=' + encodeURIComponent(summaryLines().join('\n'));
            return;
        }
        el.summaryTitle.textContent = 'Mensagem que chega à equipe';
        (el.send.querySelector('span') || el.send).textContent = 'Testar envio no WhatsApp';
        el.sendNote.textContent = '“Testar envio” abre o WhatsApp da WiserTech com este resumo marcado como demonstração. No seu site, ele iria para o seu número.';

        const ul = document.createElement('ul');
        ul.className = 'space-y-1';
        scenario.steps.forEach(function (s) {
            const li = document.createElement('li');
            const label = document.createElement('span');
            label.className = 'text-slate-400';
            label.textContent = s.label + ': ';
            li.appendChild(label);
            const value = document.createElement('span');
            if (state.answers[s.key]) {
                value.className = 'text-white';
                value.textContent = state.answers[s.key];
            } else {
                value.className = 'text-slate-600';
                value.textContent = 'aguardando…';
            }
            li.appendChild(value);
            ul.appendChild(li);
        });
        if (state.questions.length) {
            const li = document.createElement('li');
            li.className = 'pt-1';
            const label = document.createElement('span');
            label.className = 'text-slate-400';
            label.textContent = 'Dúvidas para a equipe: ';
            li.appendChild(label);
            li.appendChild(document.createTextNode(state.questions.map(function (q) { return '“' + q + '”'; }).join('; ')));
            ul.appendChild(li);
        }
        el.summaryList.appendChild(ul);

        if (state.done) {
            const p = scenario.priority(state.answers);
            el.summaryPriority.textContent = 'Prioridade sugerida: ' + p.text;
            el.summaryPriority.classList.remove('hidden');
            el.summaryStatus.textContent = 'Pronto para envio';
            el.summaryStatus.className = 'text-xs font-medium text-cyan-300';
        } else {
            el.summaryPriority.classList.add('hidden');
            el.summaryStatus.textContent = 'Preenchendo durante a conversa';
            el.summaryStatus.className = 'text-xs font-medium text-slate-400';
        }
        const msg = '[Demonstração do site WiserTech — cenário ' + scenario.tab + ']\n' + summaryLines().join('\n');
        el.send.href = 'https://wa.me/' + (config.whatsappNumber || '') + '?text=' + encodeURIComponent(msg);
    }

    /* ---------- Cenários ---------- */
    function start(id) {
        scenario = scenarios[id];
        if (!scenario) return;
        state = { answers: {}, questions: [], history: [], stepIndex: 0, done: false };
        el.tabs.forEach(function (tab) {
            const active = tab.dataset.scenario === id;
            tab.setAttribute('aria-selected', String(active));
            tab.tabIndex = active ? 0 : -1;
        });
        el.business.textContent = scenario.business;
        el.rules.textContent = scenario.rules;
        el.log.innerHTML = '';
        el.options.innerHTML = '';
        renderChips(el.suggestions, scenario.suggestions, function (q) { if (!busy) askQuestion(q); }, 'text-[13px]');
        updateSummary();
        setBusy(true);
        bot(scenario.greeting).then(askCurrent).then(function () { setBusy(false); });
    }

    el.tabs.forEach(function (tab, index) {
        tab.addEventListener('click', function () {
            if (busy) return;
            start(tab.dataset.scenario);
            track('ai_scenario', { cenario: tab.dataset.scenario });
        });
        tab.addEventListener('keydown', function (e) {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            const next = el.tabs[(index + (e.key === 'ArrowRight' ? 1 : el.tabs.length - 1)) % el.tabs.length];
            next.focus();
            next.click();
        });
    });

    el.form.addEventListener('submit', function (e) {
        e.preventDefault();
        const text = el.input.value;
        el.input.value = '';
        handleText(text);
    });

    el.reset.addEventListener('click', function () { if (!busy) start(scenario.id); });

    el.copy.addEventListener('click', function () {
        const text = summaryLines().join('\n');
        const done = function () {
            el.copy.textContent = 'Copiado';
            setTimeout(function () { el.copy.textContent = 'Copiar resumo'; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
    });

    if (el.mode) el.mode.textContent = provider.name === 'remote' ? 'Conectado a um modelo de IA' : 'Modo demonstração · sem envio de dados';

    /* Só inicia quando a seção aparece, para não gastar nada no carregamento */
    let started = false;
    function boot() { if (!started) { started = true; start(root.dataset.default || 'wisertech'); } }
    window.WiserAIDemo = { start: function (id) { started = true; if (!busy) start(id); } };
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(function (entries) {
            if (entries.some(function (e) { return e.isIntersecting; })) { boot(); io.disconnect(); }
        }, { rootMargin: '200px' });
        io.observe(root);
    } else {
        boot();
    }
})();
