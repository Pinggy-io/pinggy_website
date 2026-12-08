---
title: "How to Self-Host wacrm, the Open-Source WhatsApp CRM, with Pinggy"
description: "With wacrm and Pinggy, we can run an open-source WhatsApp CRM on our own laptop and let Meta deliver real WhatsApp messages to it with one tunnel command. No server, domain or certificate is needed to try it with Meta's free test number."
date: 2026-12-07T10:00:00+05:30
lastmod: 2026-12-07T10:00:00+05:30
draft: false
tags: ["WhatsApp CRM", "self-hosted", "webhook testing", "open source", "Next.js"]
og_image: "images/self_host_wacrm_whatsapp_crm_pinggy/self_host_wacrm_whatsapp_crm_pinggy_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIHNlbGYtaG9zdCB3YWNybSwgdGhlIG9wZW4tc291cmNlIFdoYXRzQXBwIENSTSwgd2l0aCBQaW5nZ3kiLAogICJkZXNjcmlwdGlvbiI6ICJXaXRoIHdhY3JtIGFuZCBQaW5nZ3ksIHdlIGNhbiBydW4gYW4gb3Blbi1zb3VyY2UgV2hhdHNBcHAgQ1JNIG9uIG91ciBvd24gbGFwdG9wIGFuZCBsZXQgTWV0YSBkZWxpdmVyIHJlYWwgV2hhdHNBcHAgbWVzc2FnZXMgdG8gaXQgd2l0aCBvbmUgdHVubmVsIGNvbW1hbmQuIE5vIHNlcnZlciwgZG9tYWluIG9yIGNlcnRpZmljYXRlIGlzIG5lZWRlZCB0byB0cnkgaXQgd2l0aCBNZXRhJ3MgZnJlZSB0ZXN0IG51bWJlci4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvc2VsZl9ob3N0X3dhY3JtX3doYXRzYXBwX2NybV9waW5nZ3kvc2VsZl9ob3N0X3dhY3JtX3doYXRzYXBwX2NybV9waW5nZ3lfYmFubmVyLndlYnAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0wN1QxMDowMDowMCswNTozMCIsCiAgInN0ZXAiOiBbCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJDbG9uZSB3YWNybSBhbmQgZmlsbCBpbiAuZW52LmxvY2FsIiwgInRleHQiOiAiUnVuIGdpdCBjbG9uZSBodHRwczovL2dpdGh1Yi5jb20vQXJuYXNEb24vd2Fjcm0uZ2l0LCBucG0gaW5zdGFsbCBhbmQgY3AgLmVudi5sb2NhbC5leGFtcGxlIC5lbnYubG9jYWwuIFNldCB0aGUgU3VwYWJhc2UgVVJMLCBhbm9uIGtleSBhbmQgc2VydmljZS1yb2xlIGtleSwgYSA2NC1jaGFyYWN0ZXIgRU5DUllQVElPTl9LRVksIE1FVEFfQVBQX1NFQ1JFVCwgYW5kIEFMTE9XRURfREVWX09SSUdJTlM9Ki5ydW4ucGluZ2d5LWZyZWUubGluaywqLmEucGluZ2d5LmxpbmsuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiQ3JlYXRlIHRoZSBkYXRhYmFzZSB0YWJsZXMiLCAidGV4dCI6ICJSdW4gc3VwYWJhc2UgbGluayAtLXByb2plY3QtcmVmIDx5b3VyLXByb2plY3QtcmVmPiBhbmQgc3VwYWJhc2UgZGIgcHVzaCB0byBhcHBseSB0aGUgU1FMIG1pZ3JhdGlvbnMgaW4gc3VwYWJhc2UvbWlncmF0aW9ucy4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJTdGFydCB3YWNybSIsICJ0ZXh0IjogIlJ1biBucG0gcnVuIGRldi4gd2Fjcm0gbGlzdGVucyBvbiBodHRwOi8vbG9jYWxob3N0OjMwMDAuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiT3BlbiBhIFBpbmdneSB0dW5uZWwgdG8gcG9ydCAzMDAwIiwgInRleHQiOiAiUnVuIHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDozMDAwIGZyZWUucGluZ2d5LmlvIGFuZCBvcGVuIHRoZSBIVFRQUyBVUkwgaXQgcHJpbnRzLiB3YWNybSdzIFNldHRpbmdzIC0+IFdoYXRzQXBwIHBhZ2Ugc2hvd3MgdGhlIHdlYmhvb2sgY2FsbGJhY2sgVVJMIGVuZGluZyBpbiAvYXBpL3doYXRzYXBwL3dlYmhvb2suIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiQ29ubmVjdCB0aGUgV2hhdHNBcHAgdGVzdCBudW1iZXIiLCAidGV4dCI6ICJJbiB3YWNybSBTZXR0aW5ncyAtPiBXaGF0c0FwcCwgZW50ZXIgdGhlIFBob25lIE51bWJlciBJRCwgV2hhdHNBcHAgQnVzaW5lc3MgQWNjb3VudCBJRCwgYWNjZXNzIHRva2VuIGFuZCBhIHZlcmlmeSB0b2tlbiB5b3UgY2hvb3NlLiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIlNldCB0aGUgd2ViaG9vayBpbiBNZXRhIiwgInRleHQiOiAiSW4gdGhlIE1ldGEgYXBwIGRhc2hib2FyZCB1bmRlciBXaGF0c0FwcCAtPiBDb25maWd1cmF0aW9uIC0+IFdlYmhvb2ssIHBhc3RlIHRoZSBjYWxsYmFjayBVUkwgYW5kIHRoZSBzYW1lIHZlcmlmeSB0b2tlbiwgY2xpY2sgVmVyaWZ5IGFuZCBzYXZlLCBhbmQgc3Vic2NyaWJlIHRvIHRoZSBtZXNzYWdlcyBmaWVsZC4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJTZW5kIGEgdGVzdCBtZXNzYWdlIiwgInRleHQiOiAiU2VuZCB0aGUgdGVzdCBtZXNzYWdlIGZyb20gTWV0YSdzIEFQSSBTZXR1cCBwYWdlIHRvIHlvdXIgcmVnaXN0ZXJlZCBwaG9uZSwgcmVwbHkgZnJvbSBXaGF0c0FwcCwgYW5kIGNoZWNrIHRoYXQgdGhlIHJlcGx5IGFwcGVhcnMgaW4gdGhlIHdhY3JtIGluYm94LiIgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "self_host_wacrm_whatsapp_crm_pinggy/self_host_wacrm_whatsapp_crm_pinggy_banner.webp" "A WhatsApp chat on a phone flows through the Meta Cloud API and Pinggy to the wacrm inbox running on a laptop at localhost:3000" >}}

*Inbox screenshot: {{< link href="https://wacrm.tech" >}}wacrm.tech{{< /link >}}.*

{{< llm-context >}}To self-host wacrm (open-source WhatsApp CRM) with Pinggy - fill in `.env.local` (Supabase keys, `ENCRYPTION_KEY`, `META_APP_SECRET`, `ALLOWED_DEV_ORIGINS=*.run.pinggy-free.link,*.a.pinggy.link`), run `npm install && npm run dev` (starts on port 3000), then in a new terminal run `ssh -p 443 -R0:localhost:3000 free.pinggy.io` and set `https://<pinggy-url>/api/whatsapp/webhook` as the callback URL in Meta's WhatsApp webhook settings.{{< /llm-context >}}

<a href="https://github.com/ArnasDon/wacrm" target="_blank">wacrm</a> is an MIT-licensed WhatsApp CRM built on Next.js 16 and Supabase: a shared inbox, contacts, Kanban pipelines, template broadcasts and no-code automations, all on Meta's official WhatsApp Cloud API. It had about 3.8k GitHub stars at the time of writing. Everything runs on your laptop except one piece: Meta has to deliver incoming messages to a public HTTPS webhook at `/api/whatsapp/webhook`, and `localhost:3000` isn't one. A Pinggy tunnel fixes that with one command, so we can run the whole CRM locally and watch real WhatsApp messages land in it.

{{% tldr %}}
1. **wacrm is a Next.js app plus a Supabase project.** You bring the Supabase keys and Meta credentials, run about 60 SQL migrations, and `npm run dev` serves it on port 3000.
2. **Meta talks to wacrm only through a webhook.** It verifies the URL with a GET handshake, then sends every message as a POST signed with your app secret.
3. **`ssh -p 443 -R0:localhost:3000 free.pinggy.io` gives that webhook a public HTTPS URL.** Open the CRM through the same URL and its settings page shows the exact callback address to paste into Meta.
4. **Add the Pinggy domain to `ALLOWED_DEV_ORIGINS`.** Next.js 16 blocks dev resources from unknown origins, and wacrm only allow-lists other tunnel domains by default.
5. **Free tunnels change URL every 60 minutes.** For anything longer than an afternoon, a persistent Pinggy subdomain keeps Meta's callback URL stable.
{{% /tldr %}}

## Why a WhatsApp CRM is awkward to try locally

Most self-hosted tools are easy to kick the tyres on: clone, `docker compose up`, open the browser. A WhatsApp CRM is different, because the interesting half of it is driven by Meta. When a customer sends a message, Meta's servers make an HTTPS request to your app. No request, no inbox.

So the usual path to even see wacrm working is a deploy: push to a host, point a domain at it, wait for a certificate, paste the URL into Meta's dashboard, then redeploy for every config change. wacrm's README recommends a managed Node host for production, which is sensible. For an evening of finding out whether the inbox and automations fit your team, it's a lot of setup.

A tunnel removes that step. The app stays on your laptop, Pinggy gives it a public HTTPS address, and Meta can't tell the difference. For example, say we want to run wacrm on a laptop with Meta's free test number and see a message sent from our own phone show up in the shared inbox. That is what the rest of this guide sets up.

## What wacrm is made of

wacrm is deliberately boring tech, which is part of the appeal. The UI and every API route are one Next.js 16 app (React 19, Tailwind v4). Data, logins and file storage live in a Supabase project you own, with row-level security on every table. WhatsApp traffic goes through Meta's Cloud API, never through an unofficial WhatsApp Web bridge. Those bridges automate the consumer app and are a common way to get a number banned; the Cloud API is the route Meta sanctions for business software.

{{< image "self_host_wacrm_whatsapp_crm_pinggy/wacrm_architecture.webp" "Diagram of wacrm on a laptop calling Supabase and the WhatsApp Cloud API, while incoming messages from Meta cannot reach the /api/whatsapp/webhook route on localhost" >}}

*Everything wacrm calls works from a laptop. The one call it receives, from Meta, needs a public URL.*

On top of the basics you get an AI reply assistant with your own OpenAI or Anthropic key (stored encrypted, optionally answering from a knowledge base with pgvector), a public REST API with scoped keys, and an MCP server so Claude or Cursor can read your CRM. The UI ships in English, Korean, Brazilian Portuguese and Spanish.

The honest tradeoffs: the README says plainly it's "a template, not a product". The author expects you to fork it and own the code, and feature PRs "often belong in your fork". You also pay Meta per message once you leave the test number (Meta moved to per-message pricing on July 1, 2025), so "free" here means no per-seat fee, not free messaging. Check Meta's <a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" target="_blank">pricing page</a> for your country before you send broadcasts.

## How Meta delivers a WhatsApp message to wacrm

This is the one mechanism worth understanding before you touch any config, because every setup error maps to one of its steps. The code lives in `src/app/api/whatsapp/webhook/route.ts`.

{{< image "self_host_wacrm_whatsapp_crm_pinggy/meta_webhook_to_wacrm_sequence.webp" "Sequence diagram: Meta sends a verification GET and later a signed POST through Pinggy to wacrm on port 3000, which replies 200 and then writes the message to Supabase" >}}

*Based on {{< link href="https://github.com/ArnasDon/wacrm/blob/main/src/app/api/whatsapp/webhook/route.ts" >}}wacrm's webhook route{{< /link >}}. The verify token is checked once; the app secret is checked on every message.*

It happens in three steps:

1. **Verification.** When you click "Verify and save" in Meta's dashboard, Meta sends a GET to your callback URL with `hub.mode=subscribe`, a `hub.verify_token` and a random `hub.challenge`. wacrm decrypts every stored verify token, and if one matches it echoes the challenge back as plain text. Otherwise it answers `403 {"error":"Verification token mismatch"}`.
2. **Signed delivery.** Every later event is a POST. Meta signs the raw body with your app's App Secret and sends `x-hub-signature-256: sha256=<hex>`. wacrm recomputes the HMAC with `META_APP_SECRET` and rejects a mismatch with `401 {"error":"Invalid signature"}`. If the env var is missing, it rejects everything. That is on purpose: a public webhook without this check would accept fake messages from anyone who guessed the URL.
3. **Ack first, work later.** wacrm replies `200 {"status":"received"}` immediately and does the database work in Next's `after()` callback. Meta retries any delivery that doesn't get a 200 in time, for up to 7 days, so a slow reply turns into duplicate events.

A tunnel doesn't change any of this. It only gives Meta somewhere to send the requests.

## Prerequisites

- **Node.js 22.12 or newer** (the version in wacrm's `package.json` engines field) and Git.
- **A Supabase project.** The free tier is fine for testing.
- **A Meta developer account** with a Business-type app that has the WhatsApp product added. Meta gives you a free test number that can message up to 5 recipient numbers you register in the API Setup panel.
- **An SSH client**, which macOS, Linux and Windows 10+ already have. That is all Pinggy needs.

## Step 1: Clone wacrm and fill in `.env.local`

```bash
git clone https://github.com/ArnasDon/wacrm.git
cd wacrm
npm install
cp .env.local.example .env.local
```

The README tells you to fork first, and for real use you should, since your changes will live in your fork. A plain clone is fine for a test run.

Open `.env.local` and fill in the required values:

```bash
# Supabase -> Project Settings -> API
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# 64 hex chars, encrypts the WhatsApp tokens stored in the database
ENCRYPTION_KEY=output-of-the-node-command-below

# Meta for Developers -> App Settings -> Basic -> App Secret
META_APP_SECRET=your-meta-app-secret

# Let Next.js 16 serve dev resources to the Pinggy URL
ALLOWED_DEV_ORIGINS=*.run.pinggy-free.link,*.a.pinggy.link
```

Generate the encryption key with the command the example file gives:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Keep that key somewhere safe. If you rotate it later, every stored WhatsApp token becomes unreadable and you have to re-save the settings.

The last line is the one people miss. Next.js 16 refuses requests for dev-only resources (`/_next/*` internals, the hot-reload websocket, the error overlay) unless the browser's origin is the host the dev server started on. wacrm's `next.config.ts` already allow-lists ngrok, Cloudflare quick tunnels and localtunnel, and reads extra domains from `ALLOWED_DEV_ORIGINS`. Without the Pinggy entry, pages still load through the tunnel but hot reload stops and the dev session slowly breaks. The wildcard matches subdomains only, which is exactly what a random tunnel hostname is. This setting does nothing in a production build.

## Step 2: Create the database tables

wacrm ships its schema as numbered SQL files in `supabase/migrations/` (58 files at the time of writing). The Supabase CLI applies all of them in order:

```bash
npm install --global supabase
supabase login
supabase link --project-ref <your-project-ref>
supabase db push
```

If you'd rather not install the CLI, paste each file into the Supabase SQL editor in numeric order. That works but gets tedious fast. Afterwards, the Table Editor should show tables like `contacts`, `conversations`, `messages` and `whatsapp_config`.

While you're in the Supabase dashboard, go to Authentication -> URL Configuration and add `http://localhost:3000/**` to Redirect URLs. Supabase needs the `/**` suffix, and without the entry, sign-up confirmation emails can send you to the wrong place.

## Step 3: Start wacrm on port 3000

```bash
npm run dev
```

Next.js serves the app on `http://localhost:3000` and redirects you to `/login`. Create an account. At this point the CRM works, but its inbox will stay empty forever, because Meta has nowhere to send messages.

## Step 4: Give the webhook a public URL with Pinggy

In a second terminal, open a tunnel to port 3000:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:3000 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:3000 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:3000 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:3000 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:3000 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:3000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:3000 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:3000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:3000 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Pinggy prints a public HTTPS URL, something like `https://abcd1234.run.pinggy-free.link`. Requests to it go down the SSH connection your laptop opened and reach port 3000. Nothing is opened on your router, and the certificate Meta sees is Pinggy's valid one, so there's no self-signed cert trouble.

Now open the CRM through that URL instead of localhost, and sign in. This matters for a small reason: wacrm builds the webhook address on the settings page from `window.location.origin`. Opened through the tunnel, the "Webhook Callback URL" box already reads `https://abcd1234.run.pinggy-free.link/api/whatsapp/webhook`, ready to copy.

## Step 5: Connect the WhatsApp test number

In wacrm, go to Settings -> WhatsApp and fill in:

- **Phone Number ID** from Meta's WhatsApp -> API Setup page. It's the numeric ID, not the phone number itself; wacrm rejects anything with non-digits.
- **WhatsApp Business Account ID**, from the same page.
- **Access token.** The temporary token on the API Setup page expires after 24 hours. For anything past a quick test, create a System User token in Business Settings with the `whatsapp_business_management` and `whatsapp_business_messaging` permissions. It is shown only once.
- **Webhook Verify Token.** Any string you make up, like `wacrm-local-7f3a`. You'll type the same string into Meta in a moment.
- **PIN.** Leave it blank for the test number. Meta test numbers are pre-registered and have no two-step PIN.

Save. wacrm encrypts the token and verify token with your `ENCRYPTION_KEY` before they reach the database.

## Step 6: Point Meta's webhook at the tunnel

In the Meta app dashboard, go to WhatsApp -> Configuration -> Webhook and click Edit:

1. Paste the callback URL from wacrm's settings page.
2. Enter the same verify token.
3. Click "Verify and save". Meta sends the GET handshake through Pinggy, wacrm echoes the challenge, and Meta accepts the URL.
4. Under webhook fields, subscribe to `messages`. wacrm's docs also ask for `message_template_status_update`, `message_template_quality_update` and `message_template_components_update`, which keep broadcast template approvals in sync.

## Step 7: Check that messages arrive

Before reaching for a phone, you can replay both halves of Meta's handshake with curl. The verification GET should print your challenge back:

```bash
curl "https://abcd1234.run.pinggy-free.link/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=wacrm-local-7f3a&hub.challenge=12345"
# 12345
```

A signed POST checks that your `META_APP_SECRET` is the one wacrm loaded. This signs an empty payload the same way Meta does:

```bash
BODY='{"entry":[]}'
SIG=$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac "your-meta-app-secret" | sed 's/^.* //')
curl -s -X POST "https://abcd1234.run.pinggy-free.link/api/whatsapp/webhook" \
  -H "Content-Type: application/json" \
  -H "x-hub-signature-256: sha256=$SIG" \
  -d "$BODY"
# {"status":"received"}
```

I couldn't run the full app with live Supabase and Meta credentials for this post, so the responses above come from reading wacrm's webhook route rather than a live session. I did check that the `openssl` line produces the exact same hex digest as Node's `crypto.createHmac('sha256', ...)`, which is what wacrm compares against.

Then the real test: add your own phone as a recipient in Meta's API Setup panel, send the test message from there, and reply to it from WhatsApp on your phone. The reply should show up in wacrm's inbox, and you can answer it from the CRM.

If a message goes missing, start the tunnel with `-L4300:localhost:4300` added (`ssh -p 443 -R0:localhost:3000 -L4300:localhost:4300 free.pinggy.io`) and open `http://localhost:4300`. Pinggy's web debugger lists every request Meta sends and the status wacrm answered with, which tells you straight away whether the message never left Meta or the app rejected it.

## Troubleshooting

- **Meta says "The callback URL or verify token couldn't be validated".** Either the tunnel isn't running, or the verify token in Meta doesn't match the one saved in wacrm. Run the curl GET above; a `403` with `Verification token mismatch` means the tokens differ.
- **Verification works but no messages show up.** Look at the requests in the web debugger. POSTs answered with `401` mean `META_APP_SECRET` is wrong or missing; copy it again from App Settings -> Basic and restart `npm run dev`. No POSTs at all means the `messages` field isn't subscribed, or the WhatsApp Business Account isn't subscribed to the app. wacrm's settings page shows that status and has a "Verify with Meta" button.
- **Error 131030 when sending.** The recipient isn't on the test number's list. Add the number in API Setup; the test number only talks to 5 registered recipients.
- **Hot reload stops or `/_next/` requests return 403 through the tunnel.** `ALLOWED_DEV_ORIGINS` is missing the Pinggy domain, or you edited it without restarting the dev server.
- **Everything stopped after an hour.** Free Pinggy tunnels last 60 minutes, and reconnecting hands out a new random URL. Meta keeps posting to the old one. Start the tunnel again, then update the callback URL in Meta.

## Keeping wacrm running beyond an afternoon

That last point is the real limit of the free setup. Every new tunnel URL means a trip back to Meta's dashboard to re-verify. If you want to keep wacrm on a spare machine in the office, or just test for more than an hour at a time, a {{< link href="https://dashboard.pinggy.io" >}}Pinggy Pro token{{< /link >}} gives you a persistent subdomain (or your own domain) and no 60-minute limit. You set the callback URL in Meta once, and since Meta retries failed deliveries for up to 7 days, messages that arrive while the laptop is asleep should still get delivered once the tunnel is back on the same address.

For that kind of long-running setup, stop using the dev server. Build it with `npm run build && npm start`, or use the `docker-compose.yml` in the repo (`docker compose --env-file .env.local up --build -d`), which also listens on port 3000, so the same tunnel command works unchanged. Remember that `NEXT_PUBLIC_*` values are baked in at build time; set `NEXT_PUBLIC_SITE_URL` to your persistent Pinggy URL before building so invite links and other generated links point at the right place. Then add that URL to Supabase's Redirect URLs, the same way you added localhost.

Once a team relies on it every day, a proper host is still worth it, and wacrm runs anywhere Node.js does. But you don't need to recieve your first customer message on a server you already pay for just to find out whether the inbox fits the way you work. For more on how this pattern works with other providers, see our guide to {{< link href="/blog/receive_and_test_webhooks_in_localhost/" >}}receiving webhooks on localhost{{< /link >}}, or the {{< link href="/blog/self_host_chatwoot_expose_with_pinggy/" >}}Chatwoot self-hosting guide{{< /link >}} if you need email and live chat in teh same inbox as WhatsApp.
