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

{{< llm-context >}}To test Whop webhooks locally with Pinggy - run `whop apps init --name "Webhook Demo" --app_type b2c_app`, then `cd webhook-demo && whop apps dev` (starts on port 3000), then in a new terminal run `ssh -p 443 -R0:localhost:3000 free.pinggy.io` to get a public HTTPS URL. Restart the app with `whop apps dev --public_host <tunnel-url>` and register `<tunnel-url>/api/webhooks` in the Developer tab of the Whop dashboard.{{< /llm-context >}}

{{< image "test_whop_webhooks_locally/test_whop_webhooks_locally_banner.webp" "Claude Code terminal where the prompt 'Using the Whop CLI, show me what I am selling right now' runs whop products list and whop plans list, then summarises two live products: a $20 lifetime pass and a $9 monthly membership with a 3-day free trial" >}}

Taking payments online is much easier when someone else runs the checkout, the billing and the payouts. {{< link href="https://whop.com/" >}}Whop{{< /link >}} does that for online businesses, and developers can build apps that those businesses install in their Whop dashboard.

Whop also has a CLI, so we can register an app, run it locally and deploy it from the terminal. What the CLI can't do is bring a webhook from Whop's servers to your laptop. Whop only sends webhooks to public addresses and rejects `localhost`, so its docs tell you to use a tunnel. Pinggy gives you one with a single SSH command and nothing to install.

This guide shows how we can build a small Whop app, run it on localhost, and receive `payment.succeeded` events through a public Pinggy URL. Every payload is verified before your code uses it, and nothing gets deployed until the last step.

{{% tldr %}}
1. **Install and sign in:** `curl -fsSL https://whop.com/install.sh | sh`, then `whop quickstart`.
2. **Create and run the app:** `whop apps init --name "Webhook Demo" --app_type b2c_app`, then `whop apps dev`. The app runs on port 3000.
3. **Verify on the raw body:** read `request.text()`, pass it to `unwrapWebhook` from `@whop/sdk/helpers`, and return 200 in under five seconds.
4. **Open the tunnel:** `ssh -p 443 -R0:localhost:3000 -L4300:localhost:4300 free.pinggy.io` gives you a public HTTPS URL, plus Pinggy's Web Debugger at `http://localhost:4300`.
5. **Allow the tunnel URL:** restart the app with `whop apps dev --public_host <tunnel-url>`, or it answers every webhook with a 403.
6. **Register and test:** point a Whop webhook at `<tunnel-url>/api/webhooks`, save its secret as `WHOP_WEBHOOK_SECRET`, then send a test event.
{{% /tldr %}}

## Prerequisites

- Node.js 22 or later, with npm
- A Whop account with a business set up (free)
- An SSH client, which macOS, Linux and Windows 10+ all ship with
- About 20 minutes

One thing to know before you start: the Whop CLI has no sandbox or test mode, so every command runs on your real account. Registering an app and creating a webhook are safe. Creating plans or checkout links makes real things that people can buy, so read what a command does befor you run it.

## Step 1: Install the Whop CLI and sign in

```bash
curl -fsSL https://whop.com/install.sh | sh
whop quickstart
```

Homebrew (`brew install whopio/tap/whop`) and npm (`npm install -g @whop/cli`) work too. If the shell can't find `whop` after the install script, add `~/.local/bin` to your `PATH`. `whop quickstart` signs you in through the browser and asks which of your businesses the CLI should use. Whop's own post explains what else you can do once you {{< link href="https://whop.com/blog/cli/" >}}install the Whop CLI{{< /link >}} and manage the account from a terminal or an AI agent.

If you use Claude Code or Cursor, run `whop mcp add` and `whop skills add` now. The first lets your assistant use the CLI as a tool. The second gives it Whop's own instructions, so it stops guessing at endpoint names.

## Step 2: Scaffold the app and run it locally

```bash
whop apps init --name "Webhook Demo" --app_type b2c_app
cd webhook-demo
whop apps dev
```

`apps init` registers the app on Whop, creates a TanStack Start project (a React framework that runs on Vite), and installs the dependencies. `apps dev` starts it at `http://localhost:3000`. It also gives your server code a short-lived Whop API key, so there is no `.env` file to fill in yet.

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

Whop signs each delivery and sends the signature in a `webhook-signature` header as `v1,<base64>`. The Whop SDK has a helper that checks it. Install the SDK, plus the types for the runtime Whop hosts apps on:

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

Two details matter here, and they are the same two that cause trouble with any provider's webhooks. Read the body with `request.text()`, because a body that was parsed and turned back into JSON won't match the signature. And return 200 quickly, then do the work: Whop counts anything slower than five seconds as a failure. `waitUntil` keeps the work running after the response has gone out.

We ran this route with signed requests. A valid one returned `200`, and a wrong secret returned `401`. So did a request with a ten-minute-old timestamp, because the helper rejects anything more than five minutes old to stop replays.

In a Next.js app the same code goes in `app/api/webhooks/route.ts`, inside an exported `POST` function, with `waitUntil` imported from `@vercel/functions`.

Every payload has the same top-level fields: `id`, `type`, `api_version`, `timestamp`, `account_id` and `data`, plus `previous_attributes` on some update events.

## Step 4: Open a Pinggy tunnel to port 3000

```bash
ssh -p 443 -R0:localhost:3000 -L4300:localhost:4300 free.pinggy.io
```

Pinggy prints HTTP and HTTPS URLs on a random subdomain. Copy an HTTPS one. Now stop `whop apps dev` and start it again with that URL:

```bash
whop apps dev --public_host https://abc123.run.pinggy-free.link
```

Don't skip this. Vite only answers to hostnames it knows, so without the flag every webhook gets a `403` with "Blocked request. This host is not allowed" and never reaches your route.

The `-L4300` part of the tunnel command is optional. It opens the Web Debugger at `http://localhost:4300`, where you can watch each request arrive with its headers and body, and replay it. That helps when a signature check fails and you want to see exactly what you recieved.

{{< image "test_whop_webhooks_locally/pinggy_web_debugger_localhost_4300.webp" "Pinggy Web Debugger at localhost:4300 listing incoming requests on the left and the selected request headers on the right, with Replay and Modify and Replay buttons" >}}

Free tunnels last 60 minutes and get a new subdomain each time. That's fine for one session, but every new URL means editing the webhook on Whop and restarting the app. If you'll be working on this for days, a Pinggy Pro persistent subdomain keeps the URL the same. We compare provider CLIs, tunnels and relay services in our post on [webhook testing for local development](https://pinggy.io/blog/webhook_testing_provider_clis_vs_tunnels/).

## Step 5: Register the webhook on Whop

Open the **Developer** tab of your Whop dashboard and select **Create webhook**. Enter your tunnel URL plus the route path, for example `https://abc123.run.pinggy-free.link/api/webhooks`, and pick the events. For this demo, `payment.succeeded`, `payment.failed` and `membership.activated` cover the cases an app usually cares about.

The same thing over the API:

```bash
curl -X POST https://api.whop.com/api/v1/webhooks \
  -H "Authorization: Bearer $WHOP_API_KEY" \
  -H "Api-Version-Date: 2026-09-01" \
  -H "Content-Type: application/json" \
  -d '{"url":"https://abc123.run.pinggy-free.link/api/webhooks","events":["payment.succeeded","payment.failed","membership.activated"],"api_version_date":"2026-09-01"}'
```

`$WHOP_API_KEY` is a key you create in the same Developer tab. `api_version_date` fixes the shape of the payload, and without it the account field arrives as `company_id` instead of `account_id`.

The response includes the `id` of the webhook and its `webhook_secret`, which starts with `ws_`. The API shows the secret only once, so save it now. If you lose it, the dashboard keeps a copy in the **Secret** column. Store it as an app secret and restart the app:

```bash
whop apps secrets set --secret WHOP_WEBHOOK_SECRET=ws_your_secret
whop apps dev --public_host https://abc123.run.pinggy-free.link
```

`whop apps dev` loads app secrets for you, and the deployed app reads the same one. Keep the `ws_` part, since the helper expects the whole string.

## Step 6: Fire a test event and watch it land

Whop has a test endpoint, so you don't need a real purchase to see the route work:

```bash
curl -X POST https://api.whop.com/api/v1/webhooks/$WEBHOOK_ID/test \
  -H "Authorization: Bearer $WHOP_API_KEY" \
  -H "Api-Version-Date: 2026-09-01" \
  -H "Content-Type: application/json" \
  -d '{"event":"payment.succeeded"}'
```

Whop sends a `payment.succeeded` payload to your tunnel and returns the `status`, the `body` and a `success` value from your server. The menu next to the webhook in the dashboard can send the same test. In the terminal running `whop apps dev` you'll see the `[PAYMENT SUCCEEDED]` line, and in the Web Debugger you'll see the raw request.

If something goes wrong, the status tells you where to look. A `403` means the app was started without `--public_host`, or with an old tunnel URL. A `401` means the signature check failed, which is usually an old secret or a body that got parsed before it reached the helper.

For a real payment from start to finish, use Whop's sandbox. It's a separate environment at `sandbox.whop.com` with its own account, API keys and webhooks. Create a webhook there pointing at the same tunnel URL. It has its own secret, so run `export WHOP_WEBHOOK_SECRET=ws_...` before `whop apps dev`, because an exported variable wins over the stored one. Then pay with test card `4242 4242 4242 4242`. `4000 0000 0000 0002` is declined, and `5385 3083 6013 5181` asks for 3D Secure. Whop's guide to {{< link href="https://whop.com/blog/whop-sandbox/" >}}testing payments in the Whop sandbox{{< /link >}} walks through the full set.

## Step 7: Test the retry path

A successful test shows that events arrive. You also want to know what happens when your app is down. Whop retries a failed delivery 12 times over about three days, starting after 30 seconds and ending with 12-hour gaps. It emails you when everything has failed for 24 hours, and turns the webhook off after 72 hours and at least 10 failed deliveries.

Stop `whop apps dev`, send another test event, and note the failed status in the response. Start the app again and send one more. The dashboard keeps every delivery for 30 days with its request and response, and `whop webhooks deliveries-replay` sends an old one again.

Then make your handler safe to run twice. Whop can deliver the same event more than once, and every retry carries the same `webhook-id` header. Store that ID and skip the ones you have already seen, so nobody gets access or an email twice. And delete tunnel webhooks once you're done with them, because they keep failing after the tunnel closes.

## Step 8: Deploy and point the webhook at production

```bash
whop apps deploy --preview
whop apps deploy
```

The first command uploads a build without making it live. The second builds the app again and ships it. If you'd rather ship the preview you just checked, promote it with `whop apps builds promote <build_id>`, which is also how you roll back.

Once the app has a production URL, change the webhook's `url` in the dashboard or through the API. The secret stays the same, so there is nothing else to update, and you can close the tunnel. `whop apps logs <app_id>` shows the logs of the deployed app.

## Conclusion

The Whop CLI handles the app from the first command to the deploy, and one Pinggy command gives it a public URL while it still runs on your laptop. Start the app with that URL, check the signature on the raw body, and test a failed delivery too before real customers pay you.
