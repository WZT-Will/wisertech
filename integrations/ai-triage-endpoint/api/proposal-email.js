/*
 * Endpoint opcional: envia por e-mail o resumo do configurador "Montar proposta por nicho"
 * (função serverless no formato Vercel / Node 18+). Usa a API HTTP do Resend, sem dependências.
 *
 * Variáveis de ambiente (painel da hospedagem, nunca no front-end):
 *   RESEND_API_KEY       chave da API do Resend (obrigatória)
 *   EMAIL_FROM           remetente verificado no Resend, ex.: "WiserTech <propostas@wisertech.com.br>"
 *   EMAIL_TO             caixa da WiserTech que recebe os pedidos, ex.: "contato.wisertech@gmail.com"
 *   SEND_VISITOR_COPY    opcional, "true" para também enviar o resumo ao e-mail do visitante
 *                        (padrão: só a WiserTech recebe, com "responder para" = visitante;
 *                        isso evita que o endpoint seja usado para disparar e-mails a terceiros)
 *   ALLOWED_ORIGIN       opcional, ex.: "https://www.wisertech.com.br" (restringe CORS)
 *
 * Para usar outro provedor (SES, SendGrid, SMTP), troque apenas a função sendMail().
 */
const EMAIL_RE = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]{2,}$/;

function setCors(req, res) {
    const allowed = process.env.ALLOWED_ORIGIN;
    const origin = req.headers.origin;
    if (!allowed || origin === allowed) res.setHeader('Access-Control-Allow-Origin', allowed || '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function clean(value, max) {
    return String(value == null ? '' : value).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
}

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function sendMail({ to, bcc, replyTo, subject, text, html }) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: process.env.EMAIL_FROM, to, bcc, reply_to: replyTo, subject, text, html })
    });
    if (!res.ok) throw new Error(`Resend HTTP ${res.status}`);
}

export default async function handler(req, res) {
    setCors(req, res);
    if (req.method === 'OPTIONS') return res.status(204).end();
    if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });

    let body = req.body || {};
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch (_) { body = {}; } }

    // Honeypot preenchido = robô: responde 200 sem enviar nada.
    if (body.website) return res.status(200).json({ ok: true, visitorCopy: false });

    const email = clean(body.email, 120);
    const lines = Array.isArray(body.lines) ? body.lines.slice(0, 24).map((l) => clean(l, 300)) : [];
    if (!EMAIL_RE.test(email) || !lines.length) return res.status(400).json({ error: 'Requisição inválida' });

    if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM || !process.env.EMAIL_TO) {
        console.error('[proposal-email] variáveis RESEND_API_KEY, EMAIL_FROM e EMAIL_TO são obrigatórias');
        return res.status(503).json({ error: 'E-mail não configurado' }); // o site volta para o mailto:
    }

    const visitorCopy = process.env.SEND_VISITOR_COPY === 'true';
    const name = clean(body.name, 80);
    const subject = `Resumo da proposta WiserTech${name ? ' – ' + name : ''}`;
    const text = ['Resumo montado no site da WiserTech:', '', ...lines, '', `E-mail para retorno: ${email}`].join('\n');
    const html = `<p>Resumo montado no site da WiserTech:</p><p>${lines.map((l) => escapeHtml(l)).join('<br>')}</p><p>E-mail para retorno: ${escapeHtml(email)}</p>`;

    try {
        await sendMail({
            to: visitorCopy ? [email] : [process.env.EMAIL_TO],
            bcc: visitorCopy ? [process.env.EMAIL_TO] : undefined,
            replyTo: visitorCopy ? process.env.EMAIL_TO : email,
            subject, text, html
        });
        return res.status(200).json({ ok: true, visitorCopy });
    } catch (err) {
        console.error('[proposal-email]', err && err.message);
        return res.status(502).json({ error: 'Falha no envio' });
    }
}
