# Asha Ma'am on the public site (Cloudflare)

Asha Ma'am's chat needs a small helper program, the **Worker**, between the website and the AI. This folder has it: `asha-proxy.js`. It uses Cloudflare's own free AI by default, so no API key and no payment card are needed.

## Set it up (about 15 minutes)

1. **Create the Worker.** In the Cloudflare dashboard, open **Workers & Pages** → **Create** → **Start with Hello World!**. Name it `deep-maths-asha` and select **Deploy**.
2. **Paste the code.** Select **Edit code**. Delete everything in the editor, paste the whole of `asha-proxy.js`, and select **Deploy**.
3. **Connect Cloudflare's AI.** Go back to the Worker. Open **Settings** → **Bindings** → **Add** → **Workers AI**. Variable name: `AI`. Save.
4. **Allow only your website.** In **Settings** → **Variables and Secrets** → **Add**: type **Text**, name `ALLOWED_ORIGIN`, value `https://vanikk2010-jaykar.github.io` (no slash at the end). Save and deploy.
5. **Daily limit per visitor (recommended).** Open **Storage & Databases** → **Workers KV** → **Create**, and call it `asha-limits`. Then in the Worker: **Settings** → **Bindings** → **Add** → **KV namespace**, variable name `LIMITS`, choose `asha-limits`. Save. Each visitor can then ask 40 questions a day (change it with a Text variable `DAILY_LIMIT`).
6. **Copy the Worker's address** from the Worker's overview page. It looks like `https://deep-maths-asha.<your-name>.workers.dev`. Put it in `config.js` as `ashaEndpoint`.

## What visitors see when a limit is reached

| Situation | Message |
| --- | --- |
| A visitor asked 40 questions today | "You have asked Asha Ma'am a lot of questions today. She will be back tomorrow." |
| The free daily AI allowance is used up | "Asha Ma'am has answered all the questions she can for today. She will be back tomorrow." |
| The AI is busy | "Asha Ma'am is busy right now. Please try again in a minute." |

Nothing is charged in any of these cases on the Workers Free plan.

## Switch to Claude later

1. In the Claude Console, create an API key and set a monthly spend limit.
2. In the Worker: **Settings** → **Variables and Secrets** → **Add**: type **Secret**, name `ANTHROPIC_API_KEY`, and paste the key. Then add a Text variable `PROVIDER` with the value `claude`. Deploy.

The website does not change.

## Never

Never put an API key in `config.js`, in any website file, or on GitHub.
