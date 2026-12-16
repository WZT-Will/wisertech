/*
 * Provedores de resposta para as dúvidas abertas do visitante.
 *
 * A triagem estruturada (perguntas e opções) é sempre determinística, no widget.
 * O provedor só responde às perguntas livres, sempre dentro dos limites do cenário.
 * Interface comum:  provider.answer(question, context) -> Promise<{ text, kind, logged }>
 *   kind: 'info' (resposta informativa) | 'guard' (limite ético acionado) | 'fallback'
 */
(function () {
    function normalize(text) {
        return String(text || '')
            .normalize('NFD').replace(/[̀-ͯ]/g, '')
            .toLowerCase().replace(/\s+/g, ' ').trim();
    }

    /* Palavras-chave com espaços nas pontas (ex.: ' ia ') só casam com a palavra inteira */
    function findMatch(entries, normalized) {
        const padded = ' ' + normalized.replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
        return (entries || []).find(function (entry) {
            return entry.match.some(function (kw) { return padded.indexOf(kw) !== -1; });
        });
    }

    /* Modo local: respostas pré-aprovadas, sem rede e sem chave de API */
    const LocalProvider = {
        name: 'local',
        answer: function (question, ctx) {
            const scenario = ctx.scenario;
            const q = normalize(question);
            const guard = findMatch(scenario.guardrails, q);
            if (guard) return Promise.resolve({ text: guard.answer, kind: 'guard', logged: !!guard.log });
            const faq = findMatch(scenario.faq, q);
            if (faq) return Promise.resolve({ text: faq.answer, kind: 'info', logged: false });
            return Promise.resolve({ text: scenario.fallback, kind: 'fallback', logged: true });
        }
    };

    /* Modo remoto: envia a dúvida para o seu endpoint (que fala com o LLM) e volta ao local se falhar */
    function createRemoteProvider(config) {
        return {
            name: 'remote',
            answer: function (question, ctx) {
                const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
                const timer = setTimeout(function () { if (controller) controller.abort(); }, config.timeoutMs || 9000);
                return fetch(config.endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    signal: controller ? controller.signal : undefined,
                    body: JSON.stringify({
                        scenario: ctx.scenario.id,
                        question: String(question).slice(0, 500),
                        collected: ctx.collected,
                        history: ctx.history.slice(-6)
                    })
                })
                    .then(function (res) { if (!res.ok) throw new Error('HTTP ' + res.status); return res.json(); })
                    .then(function (data) {
                        if (!data || typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('Resposta vazia');
                        const kind = data.kind === 'guard' ? 'guard' : 'info';
                        return { text: data.reply.trim(), kind: kind, logged: kind === 'guard' };
                    })
                    .catch(function (err) {
                        if (window.console) console.warn('[triagem IA] endpoint indisponível, usando modo local:', err.message);
                        return LocalProvider.answer(question, ctx);
                    })
                    .finally(function () { clearTimeout(timer); });
            }
        };
    }

    window.WiserAIProviders = {
        normalize: normalize,
        create: function (config) {
            return config && config.provider === 'remote' && config.endpoint ? createRemoteProvider(config) : LocalProvider;
        }
    };
})();
