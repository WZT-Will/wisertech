/*
 * Configuração pública do site (carregada antes dos demais scripts).
 *
 * NUNCA coloque chave de API ou senha neste arquivo: tudo aqui é visível no navegador.
 * Chaves ficam só no servidor (veja integrations/ai-triage-endpoint/README.md).
 */

/* Contatos oficiais usados pelo configurador de proposta e pelo assistente */
window.WISER_CONTACT = {
    whatsappNumber: '5531975095497',          // (31) 97509-5497, formato internacional sem símbolos
    email: 'contato.wisertech@gmail.com'      // destino do fallback mailto: do resumo por e-mail
};

/*
 * Medição de acessos (assets/js/analytics.js).
 *
 * gaMeasurementId:  ID de medição do Google Analytics 4 (formato G-XXXXXXX). Vazio = desligado.
 * clarityProjectId: ID do projeto no Microsoft Clarity (clarity.microsoft.com → Settings). Vazio = desligado.
 * debug:            true mostra no console cada evento enviado (útil para testar).
 */
window.WISER_ANALYTICS = {
    gaMeasurementId: 'G-BR7H033EH8',
    clarityProjectId: 'zvliw6uyf0',
    debug: false
};

/*
 * Configurador "Montar proposta por nicho".
 *
 * emailEndpoint: vazio → o botão "receber por e-mail" abre o app de e-mail do visitante
 *                (mailto:) com o resumo pronto para enviar à WiserTech.
 *                Preenchido (ex.: '/api/proposal-email') → o resumo é enviado por POST
 *                para esse endpoint, que dispara o e-mail no servidor. Se falhar, volta ao mailto:.
 *
 * Contrato do endpoint de e-mail:
 *   POST {emailEndpoint}
 *   body:     { email: string, name: string, city: string, lines: string[], website: '' (honeypot) }
 *   resposta: 2xx em caso de sucesso.
 */
window.WISER_PROPOSAL_CONFIG = {
    emailEndpoint: '',
    timeoutMs: 8000
};

/*
 * Assistente de IA (aba "Tirar dúvidas ou testar IA").
 *
 * provider: 'local'  → roteiro de triagem + respostas pré-aprovadas (funciona sem chave de API).
 *           'remote' → as dúvidas abertas do visitante são enviadas para `endpoint`,
 *                      que conversa com um LLM no servidor. Se o endpoint falhar ou
 *                      demorar mais que `timeoutMs`, o widget volta sozinho para o modo local.
 *
 * Contrato do endpoint remoto:
 *   POST {endpoint}
 *   body:     { scenario: 'wisertech'|'advocacia'|'saude'|'marcenaria'|'projetos', question: string,
 *               collected: { [rotulo]: valor }, history: [{ role: 'user'|'assistant', text }] }
 *   resposta: { reply: string, kind: 'info' | 'guard' }
 */
window.WISER_AI_CONFIG = {
    provider: 'local',
    endpoint: '/api/triage',
    timeoutMs: 9000,
    typingDelayMs: 450,
    whatsappNumber: window.WISER_CONTACT.whatsappNumber
};
