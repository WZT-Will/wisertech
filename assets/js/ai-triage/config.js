/*
 * Configuração do pré-atendimento com IA (demonstração do site).
 *
 * provider: 'local'  → roteiro de triagem + respostas pré-aprovadas (funciona sem chave de API).
 *           'remote' → as dúvidas abertas do visitante são enviadas para `endpoint`,
 *                      que conversa com um LLM no servidor. Se o endpoint falhar ou
 *                      demorar mais que `timeoutMs`, o widget volta sozinho para o modo local.
 *
 * NUNCA coloque chave de API neste arquivo: tudo aqui é público no navegador.
 * A chave fica só no servidor (veja integrations/ai-triage-endpoint/README.md).
 *
 * Contrato do endpoint remoto:
 *   POST {endpoint}
 *   body:     { scenario: 'advocacia'|'saude'|'projetos', question: string,
 *               collected: { [rotulo]: valor }, history: [{ role: 'user'|'assistant', text }] }
 *   resposta: { reply: string, kind: 'info' | 'guard' }
 */
window.WISER_AI_CONFIG = {
    provider: 'local',
    endpoint: '/api/triage',
    timeoutMs: 9000,
    typingDelayMs: 450,
    // Número que recebe o "Enviar exemplo" da demonstração (WhatsApp da WiserTech).
    whatsappNumber: '5531975095497'
};
