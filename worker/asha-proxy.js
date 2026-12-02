/* =====================================================================
   Asha proxy: a Cloudflare Worker that forwards Asha's requests to the
   Claude API. The API key stays here, on the server, and never reaches
   the browser.

   Settings (Cloudflare dashboard → Worker → Settings → Variables):
     ANTHROPIC_API_KEY  (secret)  your key from platform.claude.com
     ALLOWED_ORIGIN               e.g. https://yourname.github.io
   ===================================================================== */
const MODELS = new Set(['claude-sonnet-5-5', 'claude-haiku-5-5']);
const MAX_BODY = 6_000_000;           // photos are sent as base64

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const allowed = env.ALLOWED_ORIGIN || '';
    const cors = {
      'access-control-allow-origin': allowed,
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Use POST', { status: 405, headers: cors });
    if (!allowed || origin !== allowed) return new Response('Origin not allowed', { status: 403, headers: cors });

    const raw = await req.text();
    if (raw.length > MAX_BODY) return new Response('Too large', { status: 413, headers: cors });
    let body;
    try { body = JSON.parse(raw); } catch { return new Response('Bad JSON', { status: 400, headers: cors }); }
    if (!Array.isArray(body.messages) || !body.messages.length) return new Response('No messages', { status: 400, headers: cors });

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODELS.has(body.model) ? body.model : 'claude-sonnet-5-5',
        max_tokens: Math.min(Number(body.max_tokens) || 1500, 2000),
        messages: body.messages.slice(-14),
      }),
    });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
  },
};
