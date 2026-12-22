---
title: "Test Whop Webhooks Locally: Build a Whop App with the Whop CLI and Pinggy"
description: "We can build a Whop app on our own computer and receive its payment webhooks there, using the Whop CLI and one Pinggy command. This way we can check the whole payment flow before deploying anything."
date: 2026-09-23T10:30:00+05:30
lastmod: 2026-12-21T10:30:00+05:30
draft: false
tags: ["Whop", "webhook testing", "webhook", "Pinggy"]
og_image: "images/test_whop_webhooks_locally/test_whop_webhooks_locally_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiVGVzdCBXaG9wIFdlYmhvb2tzIExvY2FsbHk6IEJ1aWxkIGEgV2hvcCBBcHAgd2l0aCB0aGUgV2hvcCBDTEkgYW5kIFBpbmdneSIsCiAgImRlc2NyaXB0aW9uIjogIldlIGNhbiBidWlsZCBhIFdob3AgYXBwIG9uIG91ciBvd24gY29tcHV0ZXIgYW5kIHJlY2VpdmUgaXRzIHBheW1lbnQgd2ViaG9va3MgdGhlcmUsIHVzaW5nIHRoZSBXaG9wIENMSSBhbmQgb25lIFBpbmdneSBjb21tYW5kLiBUaGlzIHdheSB3ZSBjYW4gY2hlY2sgdGhlIHdob2xlIHBheW1lbnQgZmxvdyBiZWZvcmUgZGVwbG95aW5nIGFueXRoaW5nLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy90ZXN0X3dob3Bfd2ViaG9va3NfbG9jYWxseS90ZXN0X3dob3Bfd2ViaG9va3NfbG9jYWxseV9iYW5uZXIud2VicCIsCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0wOS0yM1QxMDozMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTIxVDEwOjMwOjAwKzA1OjMwIiwKICAidG90YWxUaW1lIjogIlBUMjBNIiwKICAic3VwcGx5IjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdXBwbHkiLAogICAgICAibmFtZSI6ICJBIFdob3AgYWNjb3VudCB3aXRoIGEgYnVzaW5lc3Mgc2V0IHVwIgogICAgfQogIF0sCiAgInRvb2wiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1Rvb2wiLAogICAgICAibmFtZSI6ICJOb2RlLmpzIDIyIG9yIGxhdGVyIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvVG9vbCIsCiAgICAgICJuYW1lIjogIldob3AgQ0xJIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvVG9vbCIsCiAgICAgICJuYW1lIjogIlNTSCBjbGllbnQiCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9Ub29sIiwKICAgICAgIm5hbWUiOiAiUGluZ2d5IgogICAgfQogIF0sCiAgInN0ZXAiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJJbnN0YWxsIHRoZSBXaG9wIENMSSBhbmQgc2lnbiBpbiIsCiAgICAgICJ0ZXh0IjogIlJ1biAnY3VybCAtZnNTTCBodHRwczovL3dob3AuY29tL2luc3RhbGwuc2ggfCBzaCcgKG9yICdicmV3IGluc3RhbGwgd2hvcGlvL3RhcC93aG9wJywgb3IgJ25wbSBpbnN0YWxsIC1nIEB3aG9wL2NsaScpLCB0aGVuICd3aG9wIHF1aWNrc3RhcnQnIHRvIHNpZ24gaW4gYW5kIGNob29zZSB0aGUgYnVzaW5lc3MgdGhlIENMSSBzaG91bGQgdXNlLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJTY2FmZm9sZCB0aGUgYXBwIGFuZCBydW4gaXQgbG9jYWxseSIsCiAgICAgICJ0ZXh0IjogIlJ1biAnd2hvcCBhcHBzIGluaXQgLS1uYW1lIFwiV2ViaG9vayBEZW1vXCIgLS1hcHBfdHlwZSBiMmNfYXBwJywgY2QgaW50byB3ZWJob29rLWRlbW8sIGFuZCBzdGFydCBpdCB3aXRoICd3aG9wIGFwcHMgZGV2Jy4gVGhlIGFwcCBydW5zIG9uIHBvcnQgMzAwMC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQWRkIGEgd2ViaG9vayByb3V0ZSIsCiAgICAgICJ0ZXh0IjogIkluc3RhbGwgQHdob3Avc2RrIGFuZCBjcmVhdGUgc3JjL3JvdXRlcy9hcGkvd2ViaG9va3MudHMuIFJlYWQgdGhlIHJhdyBib2R5IHdpdGggcmVxdWVzdC50ZXh0KCksIHZlcmlmeSBpdCB3aXRoIHVud3JhcFdlYmhvb2sgZnJvbSBAd2hvcC9zZGsvaGVscGVycyB1c2luZyBXSE9QX1dFQkhPT0tfU0VDUkVULCBhbmQgcmV0dXJuIDIwMCB3aXRoaW4gZml2ZSBzZWNvbmRzLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJPcGVuIGEgUGluZ2d5IHR1bm5lbCB0byBwb3J0IDMwMDAiLAogICAgICAidGV4dCI6ICJSdW4gJ3NzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDozMDAwIC1MNDMwMDpsb2NhbGhvc3Q6NDMwMCBmcmVlLnBpbmdneS5pbycgdG8gZ2V0IGEgcHVibGljIEhUVFBTIFVSTCwgd2l0aCB0aGUgUGluZ2d5IFdlYiBEZWJ1Z2dlciBhdCBodHRwOi8vbG9jYWxob3N0OjQzMDAuIFRoZW4gcmVzdGFydCB0aGUgYXBwIHdpdGggJ3dob3AgYXBwcyBkZXYgLS1wdWJsaWNfaG9zdCA8dHVubmVsLXVybD4nIHNvIGl0IGFjY2VwdHMgcmVxdWVzdHMgZm9yIHRoYXQgaG9zdG5hbWUuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlJlZ2lzdGVyIHRoZSB3ZWJob29rIG9uIFdob3AiLAogICAgICAidGV4dCI6ICJJbiB0aGUgRGV2ZWxvcGVyIHRhYiBvZiB0aGUgV2hvcCBkYXNoYm9hcmQsIGNyZWF0ZSBhIHdlYmhvb2sgcG9pbnRpbmcgYXQgdGhlIHR1bm5lbCBVUkwgcGx1cyAvYXBpL3dlYmhvb2tzIGZvciBwYXltZW50LnN1Y2NlZWRlZCwgcGF5bWVudC5mYWlsZWQgYW5kIG1lbWJlcnNoaXAuYWN0aXZhdGVkLCBvciBQT1NUIHRvIGh0dHBzOi8vYXBpLndob3AuY29tL2FwaS92MS93ZWJob29rcy4gU2F2ZSB0aGUgc2VjcmV0IHdpdGggJ3dob3AgYXBwcyBzZWNyZXRzIHNldCAtLXNlY3JldCBXSE9QX1dFQkhPT0tfU0VDUkVUPXdzX3lvdXJfc2VjcmV0JyBhbmQgcmVzdGFydCB0aGUgYXBwLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJGaXJlIGEgdGVzdCBldmVudCIsCiAgICAgICJ0ZXh0IjogIlBPU1Qge1wiZXZlbnRcIjpcInBheW1lbnQuc3VjY2VlZGVkXCJ9IHRvIGh0dHBzOi8vYXBpLndob3AuY29tL2FwaS92MS93ZWJob29rcy8kV0VCSE9PS19JRC90ZXN0IGFuZCB3YXRjaCB0aGUgcmVxdWVzdCBhcnJpdmUgaW4gdGhlIGFwcCBsb2cgYW5kIHRoZSBXZWIgRGVidWdnZXIuIFVzZSBzYW5kYm94Lndob3AuY29tIHdpdGggdGVzdCBjYXJkIDQyNDIgNDI0MiA0MjQyIDQyNDIgZm9yIGEgZnVsbCB0ZXN0IHBheW1lbnQuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlRlc3QgdGhlIHJldHJ5IHBhdGgiLAogICAgICAidGV4dCI6ICJTdG9wIHRoZSBhcHAsIHNlbmQgYSB0ZXN0IGV2ZW50IGFuZCBub3RlIHRoZSBmYWlsZWQgZGVsaXZlcnksIHRoZW4gcmVzdGFydCBhbmQgc2VuZCBpdCBhZ2Fpbi4gU3RvcmUgdGhlIHdlYmhvb2staWQgaGVhZGVyIGFuZCBza2lwIHJlcGVhdHMsIHNpbmNlIFdob3AgcmV0cmllcyBhIGZhaWxlZCBkZWxpdmVyeSAxMiB0aW1lcyBvdmVyIGFib3V0IHRocmVlIGRheXMuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkRlcGxveSBhbmQgcG9pbnQgdGhlIHdlYmhvb2sgYXQgcHJvZHVjdGlvbiIsCiAgICAgICJ0ZXh0IjogIlJ1biAnd2hvcCBhcHBzIGRlcGxveSAtLXByZXZpZXcnIHRvIHVwbG9hZCBhIGJ1aWxkIHdpdGhvdXQgbWFraW5nIGl0IGxpdmUsIHRoZW4gJ3dob3AgYXBwcyBkZXBsb3knIHRvIHNoaXAsIGFuZCBjaGFuZ2UgdGhlIHdlYmhvb2sgVVJMIHRvIHRoZSBwcm9kdWN0aW9uIGFwcC4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0Pg=="
outputs:
  - HTML
  - AMP
---

{{< llm-context >}}To test Whop webhooks locally with Pinggy - run `whop apps init --name "Webhook Demo" --app_type b2c_app`, then `cd webhook-demo && whop apps dev` (starts on port 3000), then in a new terminal run `ssh -p 443 -R0:localhost:3000 free.pinggy.io` to get a public HTTPS URL. Restart the app on port 3000 with `whop apps dev --public_host <tunnel-url>` and register `<tunnel-url>/api/webhooks` in the Developer tab of the Whop dashboard.{{< /llm-context >}}

{{< image "test_whop_webhooks_locally/test_whop_webhooks_locally_banner.webp" "Claude Code terminal where the prompt 'Using the Whop CLI, show me what I am selling right now' runs whop products list and whop plans list, then summarises two live products: a $20 lifetime pass and a $9 monthly membership with a 3-day free trial" >}}

{{< link href="https://whop.com/" >}}Whop{{< /link >}} runs checkout, subscription billing and payouts for online businesses, and I think the app model is the useful part: developers build something small and businesses install it in their Whop dashboard.

Whop also ships a CLI that can register an app, run it locally and deploy it from the terminal. What the CLI can't do is bring a webhook from Whop's servers to your laptop. Whop only calls public addresses, and its docs note plainly that it rejects `localhost` and private-network addresses, pointing at ngrok or Cloudflare Tunnel for local work. Pinggy is another way to get that public URL: one SSH command, nothing to install, and a debugger you can open in the browser.

This guide shows how to build a small Whop app, keep it on localhost and receive `payment.succeeded` through a public Pinggy URL. The route checks every payload before using it, and we don't deploy anything until the last step.

{{% tldr %}}
1. **Install and sign in:** `curl -fsSL https://whop.com/install.sh | sh`, then `whop quickstart` to pick the business the CLI should use.
2. **Create and run the app:** `whop apps init --name "Webhook Demo" --app_type b2c_app`, then `whop apps dev`. It listens on port 3000.
3. **Verify the raw body:** read `request.text()`, check it with `unwrapWebhook` from `@whop/sdk/helpers`, and answer 200 in under five seconds.
4. **Open the tunnel:** `ssh -p 443 -R0:localhost:3000 -L4300:localhost:4300 free.pinggy.io` gives you a public HTTPS URL and the Web Debugger at `http://localhost:4300`.
5. **Allow the tunnel host:** restart `whop apps dev --public_host <tunnel-url>`, or requests get a 403 before your route sees them.
6. **Register and test:** point a Whop webhook at `<tunnel-url>/api/webhooks`, save its secret as `WHOP_WEBHOOK_SECRET`, then send a test event.
{{% /tldr %}}

## Prerequisites

- Node.js 22 or later, with npm
- A Whop account with a business set up (free)
- An SSH client, which macOS, Linux and Windows 10+ all ship with
- About 20 minutes

One thing to know before you start: the Whop CLI has no sandbox or test mode, so every command runs against your real account. Whop's CLI docs note that every command runs in production and many can create real resources or move real money. Registering an app and creating a webhook won't hurt anything. Creating plans or checkout links makes real things that people can buy, so I read the description of any command that can create a product befor I run it.

## Step 1: Install the Whop CLI and sign in

```bash
curl -fsSL https://whop.com/install.sh | sh
whop quickstart
```

Homebrew (`brew install whopio/tap/whop`) and npm (`npm install -g @whop/cli`) are the other two ways in, and the npm package needs Node.js 22 or later. The install script puts the binary in `~/.local/bin` and doesn't touch your shell profile, so if `whop` isn't found afterward, add that directory to your `PATH`. `whop quickstart` then opens the browser, signs you in and asks which of your businesses the CLI should use.

If you use Claude Code or Cursor, run `whop mcp add` and `whop skills add` now. The first lets your assistant call the CLI as a tool. The second installs Whop's own instructions for the assistant, which stops it guessing at endpoint names. `whop --llms` prints the full command list. Whop's announcement post puts the goal flatly: "Everything you can do from your Whop dashboard can be run from a terminal." That's where I'd look for the rest of what the CLI can do once you {{< link href="https://whop.com/blog/cli/" >}}install the Whop CLI{{< /link >}}.

## Step 2: Scaffold the app and run it locally

```bash
whop apps init --name "Webhook Demo" --app_type b2c_app
cd webhook-demo
whop apps dev
```

`apps init` registers the app on Whop, scaffolds a TanStack Start project (a React framework that runs on Vite), wires it for Whop hosting through the `whop()` Vite plugin that packs `dist/` into `dist/whop-build.zip`, and installs the dependencies. `apps dev` starts it at `http://localhost:3000` with the environment the hosted runtime would give it: `WHOP_APP_ID`, a short-lived token as `WHOP_API_KEY` and any app secrets you have stored. There's no `.env` file to fill in yet, and anything you export yourself overrides the injected value; for a demo like this I'd start from the scaffold rather than wiring the build by hand.

Already have a Next.js app? You can keep it. In production, a Whop app runs in an iframe behind a proxy that adds an `x-whop-user-token` header to every request, and Whop's dev proxy does the same on localhost:

```bash
npm install -D @whop-apps/dev-proxy
# package.json: "dev": "whop-proxy --command 'next dev --turbopack'"
npm run dev
```

For a non-Node app, run it on port 5000 and start the proxy next to it:

```bash
pnpm dlx @whop-apps/dev-proxy --standalone --upstreamPort=5000 --proxyPort=3000
```

In all three cases, port 3000 is the one you'll expose in Step 4.

## Step 3: Add a webhook route

Whop signs every delivery and sends the signature in a `webhook-signature` header as `v1,<base64>`. The other headers in the frozen part of the request are `webhook-id`, `webhook-timestamp` and `content-type`, and the signature covers all of them plus the raw body. The SDK has a helper that checks the whole thing. Install the SDK, plus the types for the runtime Whop hosts apps on:

```bash
npm install @whop/sdk
npm install -D @cloudflare/workers-types
```

Then create `src/routes/api/webhooks.ts`:

```ts
/// <reference types="@cloudflare/workers-types" />
import { waitUntil } from "cloudflare:workers";
import { createFileRoute } from "@tanstack/react-router";
import { unwrapWebhook } from "@whop/sdk/helpers";
import type { Whop } from "@whop/sdk";

type WhopEvent = { id: string; type: string; data: Whop.Payment };

export const Route = createFileRoute("/api/webhooks")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Read the raw body. Parsing it first changes the bytes and the signature check fails.
        const payload = await request.text();

        let event: WhopEvent;
        try {
          event = unwrapWebhook<WhopEvent>(payload, {
            headers: Object.fromEntries(request.headers),
            key: process.env.WHOP_WEBHOOK_SECRET!,
          });
        } catch {
          return new Response("Invalid signature", { status: 401 });
        }

        if (event.type === "payment.succeeded") {
          waitUntil(handlePaymentSucceeded(event.data));
        }

        // Respond in under 5 seconds, or Whop retries.
        return new Response("OK", { status: 200 });
      },
    },
  },
});

async function handlePaymentSucceeded(payment: Whop.Payment) {
  console.log("[PAYMENT SUCCEEDED]", payment.id);
}
```

The raw body is the whole game here. Whop computes HMAC-SHA256 over `{webhook-id}.{webhook-timestamp}.{raw body}` using the UTF-8 bytes of the entire `ws_` secret. Whop's docs note that base64-decoding the secret or stripping the `ws_` prefix produces "the same unhelpful signature error", so pass the string exactly as Whop handed it to you. Reading with `request.text()` keeps those bytes untouched; parse the JSON first and re-serialize it and the signature will not match anymore. The helper also rejects a `webhook-timestamp` more than five minutes from now, which is how Whop limits replays of old requests.

Five seconds is tighter than it sounds once the handler starts calling another API. Whop counts anything slower than five seconds as a failed attempt, along with error statuses and redirects, and it does not follow redirects. `waitUntil` is what lets this route answer 200 immediately while `handlePaymentSucceeded` keeps running after the response has gone out. I would keep the request handler to a quick check and a queue push, and do the slow work inside that background call.

`unwrapWebhook` returns the parsed envelope rather than a typed event object, so branch on `type` yourself, and I would log `event.id` alongside it while testing. Whop's docs note the top-level fields are `id`, `type`, `api_version`, `api_version_date`, `timestamp`, `account_id` and `data`, with `previous_attributes` on some update events. On older version pins, or if you leave the version out, the account field arrives as `company_id` instead of `account_id`, so I pin the version explicitly in the webhook call.

In a Next.js app the same code goes in `app/api/webhooks/route.ts`, inside an exported `POST` function, with `waitUntil` imported from `@vercel/functions`.

## Step 4: Open a Pinggy tunnel to port 3000

```bash
ssh -p 443 -R0:localhost:3000 -L4300:localhost:4300 free.pinggy.io
```

Pinggy prints HTTP and HTTPS URLs on a random subdomain as soon as the session connects. Copy an HTTPS one. Now stop `whop apps dev` and start it again with that URL:

```bash
whop apps dev --public_host https://abc123.run.pinggy-free.link
```

Don't skip this. The `whop()` Vite plugin builds its allowed-host list from `--public_host`, and without it Vite answers with a 403 and "Blocked request. This host is not allowed" before the request ever reaches your route. The CLI injects `WHOP_DEV_PUBLIC_ORIGIN`, so you can check what the plugin actually received if the host still looks wrong.

The `-L4300` part of the tunnel command is optional, but I'd keep it. It opens the Web Debugger at `http://localhost:4300`, where each request shows up with its headers and body, and there are Replay and Modify and Replay buttons. When a signature check fails, seeing exactly what you recieved beats adding console logs and waiting for another delivery.

{{< image "test_whop_webhooks_locally/pinggy_web_debugger_localhost_4300.webp" "Pinggy Web Debugger at localhost:4300 listing incoming requests on the left and the selected request headers on the right, with Replay and Modify and Replay buttons" >}}

Free tunnels last 60 minutes and get a new subdomain each time. That's fine for one session, but every new URL means editing the webhook on Whop and restarting the app with a new `--public_host`. If you plan to work on this for a few days, a Pinggy Pro persistent subdomain keeps the URL stable. We compare provider CLIs, tunnels and relay services in our post on [webhook testing for local development](https://pinggy.io/blog/webhook_testing_provider_clis_vs_tunnels/).

## Step 5: Register the webhook on Whop

Open the **Developer** tab of your Whop dashboard and select **Create webhook**. Enter your tunnel URL plus the route path, for example `https://abc123.run.pinggy-free.link/api/webhooks`, and pick the events; for this demo I'd tick `payment.succeeded`, `payment.failed` and `membership.activated`, which cover the cases an app usually cares about.

The same thing over the API:

```bash
curl -X POST https://api.whop.com/api/v1/webhooks \
  -H "Authorization: Bearer $WHOP_API_KEY" \
  -H "Api-Version-Date: 2026-09-01" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://abc123.run.pinggy-free.link/api/webhooks","events":["payment.succeeded","payment.failed","membership.activated"],"api_version_date":"2026-09-01"}'
```

`$WHOP_API_KEY` is a key you create in the same Developer tab. According to Whop's docs, send it as a Bearer token from server code only, never in the browser. `api_version_date` pins the shape of the event envelope and its `data`; without it, the account field arrives as `company_id` instead of `account_id`, while newer pins send `account_id`. I set the pin in both the `Api-Version-Date` header and the request body above, since the header chooses the REST API version and the body property stores the pin used for webhook deliveries.

The response includes the `id` of the webhook and its `webhook_secret`, which starts with `ws_`. Whop's docs note that the API shows the secret only once, so save it now; the dashboard keeps a copy in the **Secret** column if you miss it. Store it as an app secret and restart the app:

```bash
whop apps secrets set --secret WHOP_WEBHOOK_SECRET=ws_your_secret
whop apps dev --public_host https://abc123.run.pinggy-free.link
```

`whop apps dev` loads app secrets for you, and the deployed app reads the same one. Keep the `ws_` part, since the helper expects the whole string; stripping the prefix or base64-encoding it breaks verification with the same signature error. Whop's docs note that exported variables win over stored secrets, which is useful later when you switch to the sandbox.

## Step 6: Fire a test event and watch it land

According to Whop's docs, you can send a test event with `POST /api/v1/webhooks/{id}/test`, so there is no need for a real purchase just to see the route work:

```bash
curl -X POST https://api.whop.com/api/v1/webhooks/$WEBHOOK_ID/test \
  -H "Authorization: Bearer $WHOP_API_KEY" \
  -H "Api-Version-Date: 2026-09-01" \
  -H "Content-Type: application/json" \
  -d '{"event":"payment.succeeded"}'
```

Whop sends a `payment.succeeded` payload to your tunnel and returns the `status`, the `body` and a `success` value from your server. The menu next to the webhook in the dashboard can send the same test. I check both ends after one: the terminal running `whop apps dev` should print the `[PAYMENT SUCCEEDED]` line, and the Web Debugger should show the raw request with its headers.

If something goes wrong, the status tells you where to look. A `403` means the app was started without `--public_host`, or with an old tunnel URL. A `401` means the signature check threw, which usually comes down to a stale secret or a body that was parsed before it reached the helper.

For a real payment from start to finish, use Whop's sandbox. It's a separate environment at `sandbox.whop.com` with its own account, API keys and webhooks, and its API lives at `https://sandbox-api.whop.com/api/v1`. Create a webhook there pointing at the same tunnel URL. It has its own secret, so run `export WHOP_WEBHOOK_SECRET=ws_...` before `whop apps dev`, because an exported variable wins over the stored one. Then pay with test card `4242 4242 4242 4242`. `4000 0000 0000 0002` is declined and still creates the payment record, so `payment.failed` fires, and `5385 3083 6013 5181` asks for 3D Secure. Whop's guide to {{< link href="https://whop.com/blog/whop-sandbox/" >}}testing payments in the Whop sandbox{{< /link >}} walks through the full set.

One catch about the sandbox: according to Whop's docs, the CLI has no sandbox mode and talks to production by default. To run CLI commands against the sandbox, set `WHOP_API_BASE_URL=https://sandbox-api.whop.com/api/v1` before them, including `whop login`. SDK calls from your app need sandbox keys and the sandbox environment too, so exporting the webhook secret changes what the route verifies, not where the rest of the app sends its API requests.

## Step 7: Test the retry path

A successful test shows that events arrive. You also want to know what happens when your app is down. Whop retries a failed delivery 12 times over about three days, waiting 30 seconds, 2 minutes, 8 minutes, 30 minutes, 1 hour, 3 hours and 6 hours between attempts, then every 12 hours after that, which comes to roughly 71 hours. It emails you when deliveries have failed for 24 hours, and turns the webhook off after 72 hours with at least 10 failed deliveries. Re-enable it from the dashboard or with `PATCH /api/v1/webhooks/{id}`; events that happened while it was off are not resent, so pull the missed data from the API.

Stop `whop apps dev`, send another test event, and note the failed status in the response. Start the app again and send one more. The dashboard keeps every delivery for 30 days with its request and response, and `whop webhooks deliveries-replay` sends an old one again without making you write a signed request by hand.

Then make your handler safe to run twice. Whop's docs note that it delivers each event at least once, and every retry carries the same `webhook-id` header, so store that ID and skip the ones you have already seen before any email or access goes out. Delivery order isn't guaranteed either, so if two events touch the same record I would read the current state from the API rather than trusting the order they showed up in. And delete tunnel webhooks once you're done with them, because they keep failing after the tunnel closes and Whop emails you once deliveries have failed for 24 hours.

## Step 8: Deploy and point the webhook at production

```bash
whop apps deploy --preview
whop apps deploy
```

According to Whop's docs, `whop apps deploy --preview` uploads a build without promoting it, while the plain deploy builds, type-checks, uploads and promotes in one go. Builds pass through review too, so the output ends with either `Promoted to production` or `Promotion pending`. To ship a preview you already checked, or to roll back, promote a build by id with `whop apps builds promote <build_id>`, and list them with `whop apps builds list`.

I'd change the webhook's `url` in the dashboard or through the API once the app has a production URL. The secret stays the same, so there is nothing else to update, and you can close the tunnel. `whop apps logs <app_id>` shows the logs of the deployed app, which Whop keeps for 7 days; add `--level error` or `--query` to narrow them down. Errors in browser-side JavaScript won't appear there, so check the browser console for those.

## Conclusion

The Whop CLI handles the app from the first command to the deploy, and one Pinggy command gives it a public URL while it still runs on your laptop. I would start the app with `--public_host`, check the signature on the raw body, and send a failed delivery through before real customers' payments depend on it.
