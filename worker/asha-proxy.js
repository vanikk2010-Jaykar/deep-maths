/* =====================================================================
   Asha proxy: a Cloudflare Worker between Deep Maths and the AI.
   The website sends questions here; this Worker asks the AI and sends
   the answer back. Nothing secret is ever in the website.

   Two AI choices, switched with one setting (PROVIDER):
     cloudflare  (default, free)  Cloudflare Workers AI, no API key needed
     claude                       Claude API, needs ANTHROPIC_API_KEY

   Settings (Cloudflare dashboard → your Worker → Settings):
     Bindings:
       AI      Workers AI binding                       (needed for cloudflare)
       LIMITS  KV namespace, for the daily limit        (optional, recommended)
     Variables:
       ALLOWED_ORIGIN    https://vanikk2010-jaykar.github.io   (needed)
       PROVIDER          cloudflare | claude          (optional, default cloudflare)
       DAILY_LIMIT       questions per visitor per day (optional, default 40)
       CF_MODEL          Workers AI model             (optional)
     Secret (only for PROVIDER = claude):
       ANTHROPIC_API_KEY
   The website and this Worker talk in one format (the Claude Messages
   format), whichever AI answers, so the website never changes.
   ===================================================================== */
const CF_MODEL = '@cf/google/gemma-4-26b-a4b-it';            // free plan, reads images too
const CLAUDE_MODELS = new Set(['claude-sonnet-5-5', 'claude-haiku-5-5']);
const MAX_BODY = 6_000_000;                                  // photos arrive as base64
const SYSTEM = 'You are Asha Ma’am, a warm maths teacher for Indian school children aged 11 to 16. '
  + 'Follow the instructions in the user’s message exactly. Use short sentences and plain words. '
  + 'Be careful with every calculation and check it before you answer. '
  + 'If the message asks for JSON, reply with one JSON object only and no other text.';
const SAY = {
  daily: 'You have asked Asha Ma’am a lot of questions today. She will be back tomorrow. Everything else on the site still works.',
  free: 'Asha Ma’am has answered all the questions she can for today. She will be back tomorrow. Everything else on the site still works.',
  busy: 'Asha Ma’am is busy right now. Please try again in a minute.',
  off: 'Asha Ma’am’s chat is switched off on this version of the site. Everything else still works.',
};

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || '').trim().replace(/\/+$/, '');   // ignore stray spaces, tabs or a final slash
    const cors = {
      'access-control-allow-origin': allowed,
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      'vary': 'origin',
    };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
      status, headers: { ...cors, 'content-type': 'application/json', 'cache-control': 'no-store' } });
    const fail = (type, message, status) => json({ type: 'error', error: { type, message } }, status);

    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    /* open the Worker's address in a browser to check the settings; add /test to ask the AI one tiny question */
    if (req.method === 'GET') {
      const url = new URL(req.url), provider = (env.PROVIDER || 'cloudflare').toLowerCase();
      const lines = [
        'Asha proxy is running.',
        'AI: ' + (provider === 'claude' ? 'Claude (' + (env.ANTHROPIC_API_KEY ? 'key added' : 'KEY MISSING') + ')' : 'Cloudflare Workers AI (' + (env.AI ? 'connected' : 'NOT CONNECTED: add the Workers AI binding named AI') + ')'),
        'Allowed website: ' + (allowed || 'NOT SET: add the variable ALLOWED_ORIGIN'),
        'Daily limit per visitor: ' + (env.LIMITS ? (Number(env.DAILY_LIMIT) || 40) + ' questions' : 'off (optional: add the KV binding named LIMITS)'),
      ];
      if (url.pathname === '/test') {
        try {
          const r = provider === 'claude' ? null : await env.AI.run(env.CF_MODEL || CF_MODEL, { messages: [{ role: 'user', content: 'Reply with the single word: ready' }], max_tokens: 10, chat_template_kwargs: { enable_thinking: false } });
          const t = r && (r.response !== undefined ? r.response : r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content);
          lines.push('Test answer from the AI: ' + JSON.stringify(t));
        } catch (e) { lines.push('Test FAILED: ' + String(e && e.message || e)); }
      }
      return new Response(lines.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' } });
    }
    if (req.method !== 'POST') return new Response('Use POST', { status: 405, headers: cors });
    if (!allowed || origin !== allowed) return new Response('Origin not allowed', { status: 403, headers: cors });

    const raw = await req.text();
    if (raw.length > MAX_BODY) return fail('too_large', 'That photo is too big. Try a smaller one.', 413);
    let body;
    try { body = JSON.parse(raw); } catch { return fail('bad_request', 'Bad request.', 400); }
    const ok = Array.isArray(body.messages) && body.messages.length > 0 && body.messages.length <= 40 &&
      body.messages.every(m => (m.role === 'user' || m.role === 'assistant') &&
        (typeof m.content === 'string' || Array.isArray(m.content)));
    if (!ok) return fail('bad_request', 'Bad request.', 400);
    const messages = alternate(body.messages.slice(-14));
    const maxTokens = Math.min(Math.max(Number(body.max_tokens) || 1200, 1), 1500);

    /* the daily limit for each visitor (needs the LIMITS binding; without it there is no limit) */
    if (env.LIMITS) {
      const ip = req.headers.get('cf-connecting-ip') || 'unknown';
      const key = new Date().toISOString().slice(0, 10) + ':' + ip;
      const used = Number(await env.LIMITS.get(key)) || 0;
      if (used >= (Number(env.DAILY_LIMIT) || 40)) return fail('daily_limit', SAY.daily, 429);
      try { await env.LIMITS.put(key, String(used + 1), { expirationTtl: 172800 }); } catch { /* counting is best effort */ }
    }

    const provider = (env.PROVIDER || 'cloudflare').toLowerCase();
    try {
      if (provider === 'claude') return await askClaude(env, body, messages, maxTokens, cors, fail);
      return await askCloudflare(env, messages, maxTokens, json, fail);
    } catch (e) {
      const m = String(e && e.message || e);
      console.log('AI error:', m);                      // shows in the Worker's logs
      if (/4006|neuron|daily free allocation/i.test(m)) return fail('free_limit', SAY.free, 429);
      if (/429|capacity|3040|rate/i.test(m)) return fail('busy', SAY.busy, 503);
      return fail('server_error', SAY.busy, 502);
    }
  },
};

/* many open models need user, assistant, user… in turn: join neighbours with the same role */
function alternate(list) {
  const parts = c => typeof c === 'string' ? [{ type: 'text', text: c }] : c;
  const out = [];
  for (const m of list) {
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content = [...parts(last.content), { type: 'text', text: '\n\n' }, ...parts(m.content)];
    else out.push({ role: m.role, content: m.content });
  }
  while (out.length && out[0].role !== 'user') out.shift();
  /* plain text again where there are no pictures */
  for (const m of out) if (Array.isArray(m.content) && m.content.every(b => b.type === 'text')) m.content = m.content.map(b => b.text).join('');
  return out;
}

/* Claude Messages format → Workers AI chat format → back to Claude format */
async function askCloudflare(env, messages, maxTokens, json, fail) {
  if (!env.AI) return fail('off', SAY.off, 503);
  const toParts = c => typeof c === 'string' ? c : c.map(b =>
    b.type === 'image' && b.source && b.source.data
      ? { type: 'image_url', image_url: { url: `data:${b.source.media_type || 'image/png'};base64,${b.source.data}` } }
      : { type: 'text', text: String(b.text || '') });
  const out = await env.AI.run(env.CF_MODEL || CF_MODEL, {
    messages: [{ role: 'system', content: SYSTEM }, ...messages.map(m => ({ role: m.role, content: toParts(m.content) }))],
    max_tokens: maxTokens,
    chat_template_kwargs: { enable_thinking: false },
  });
  const ch = out && out.choices && out.choices[0];
  let text = out && out.response !== undefined ? out.response : ch && ch.message ? ch.message.content : out;
  if (Array.isArray(text)) text = text.map(p => p.text || '').join('');
  if (text && typeof text === 'object') text = JSON.stringify(text);
  text = String(text || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  const cut = ch && ch.finish_reason === 'length';
  return json({ type: 'message', role: 'assistant', model: env.CF_MODEL || CF_MODEL,
    content: [{ type: 'text', text }], stop_reason: cut ? 'max_tokens' : 'end_turn' });
}

async function askClaude(env, body, messages, maxTokens, cors, fail) {
  if (!env.ANTHROPIC_API_KEY) return fail('off', SAY.off, 503);
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: CLAUDE_MODELS.has(body.model) ? body.model : 'claude-sonnet-5-5',
      max_tokens: maxTokens, system: SYSTEM, messages,
    }),
  });
  if (r.status === 429) return fail('busy', SAY.busy, 429);
  return new Response(await r.text(), { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
}
