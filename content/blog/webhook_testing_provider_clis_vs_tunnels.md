---
title: "Webhook Testing for Local Development: Provider CLIs, Tunnels, and Replay Tools"
description: "We can test webhooks on localhost with a provider CLI like stripe listen or gh webhook forward, with a tunnel like Pinggy, or with a relay like Hookdeck or Svix. This guide shows which one fits each provider, and how to get signature checks and duplicate deliveries right in the handler."
date: 2026-09-16T10:30:00+05:30
lastmod: 2026-12-07T10:30:00+05:30
draft: false
tags: ["webhook testing", "webhooks", "Pinggy", "developer tools", "guide"]
og_image: "images/webhook_testing_provider_clis_vs_tunnels/webhook_testing_provider_clis_vs_tunnels_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIFRlc3QgV2ViaG9va3Mgb24gYSBMb2NhbCBEZXZlbG9wbWVudCBNYWNoaW5lIiwKICAiZGVzY3JpcHRpb24iOiAiV2UgY2FuIHRlc3Qgd2ViaG9va3Mgb24gbG9jYWxob3N0IHdpdGggYSBwcm92aWRlciBDTEkgbGlrZSBzdHJpcGUgbGlzdGVuIG9yIGdoIHdlYmhvb2sgZm9yd2FyZCwgd2l0aCBhIHR1bm5lbCBsaWtlIFBpbmdneSwgb3Igd2l0aCBhIHJlbGF5IGxpa2UgSG9va2RlY2sgb3IgU3ZpeC4gVGhpcyBndWlkZSBzaG93cyB3aGljaCBvbmUgZml0cyBlYWNoIHByb3ZpZGVyLCBhbmQgaG93IHRvIGdldCBzaWduYXR1cmUgY2hlY2tzIGFuZCBkdXBsaWNhdGUgZGVsaXZlcmllcyByaWdodCBpbiB0aGUgaGFuZGxlci4iLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0wN1QxMDozMDowMCswNTozMCIsCiAgInN0ZXAiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJDaGVjayB3aGV0aGVyIHlvdXIgcHJvdmlkZXIgc2hpcHMgYSBDTEkgbGlzdGVuZXIiLAogICAgICAidGV4dCI6ICJTdHJpcGUsIEdpdEh1YiwgYW5kIFNob3BpZnkgY2FuIGRlbGl2ZXIgZXZlbnRzIHRvIGxvY2FsaG9zdCB3aXRob3V0IGFueSB0dW5uZWwuIFJ1biAnc3RyaXBlIGxpc3RlbiAtLWFsbC1zbmFwc2hvdCAtLWZvcndhcmQtdG8gbG9jYWxob3N0OjQyNDIvd2ViaG9vaycsICdnaCB3ZWJob29rIGZvcndhcmQgLS1yZXBvPU9XTkVSL1JFUE8gLS1ldmVudHM9cHVzaCAtLXVybD1odHRwOi8vbG9jYWxob3N0OjQwMDAvd2ViaG9va3MnIGZvciByZXBvc2l0b3J5IG9yIG9yZ2FuaXphdGlvbiB3ZWJob29rcywgb3IgJ3Nob3BpZnkgYXBwIHdlYmhvb2sgdHJpZ2dlcicgd2l0aCB5b3VyIGFwcCdzIGNsaWVudCBzZWNyZXQuIEEgcHJvdmlkZXIgQ0xJIGtlZXBzIHlvdXIgbWFjaGluZSBvZmYgdGhlIHB1YmxpYyBpbnRlcm5ldCBlbnRpcmVseS4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiVXNlIGFuIEhUVFBTIHR1bm5lbCBmb3IgcHJvdmlkZXJzIHdpdGggbm8gQ0xJIiwKICAgICAgInRleHQiOiAiUnVuICdzc2ggLXAgNDQzIC1SMDpsb2NhbGhvc3Q6MzAwMCBmcmVlLnBpbmdneS5pbycgdG8gZ2V0IGEgcHVibGljIEhUVFBTIFVSTCBmb3IgeW91ciBsb2NhbCBoYW5kbGVyIHdpdGggbm90aGluZyB0byBpbnN0YWxsLCB0aGVuIHBhc3RlIHRoYXQgVVJMIGludG8gdGhlIHByb3ZpZGVyJ3Mgd2ViaG9vayBzZXR0aW5ncy4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiT3BlbiBhIHJlcXVlc3QgaW5zcGVjdG9yIGJlZm9yZSB5b3Ugd3JpdGUgaGFuZGxlciBjb2RlIiwKICAgICAgInRleHQiOiAiQWRkICctTDQzMDA6bG9jYWxob3N0OjQzMDAnIHRvIHRoZSBQaW5nZ3kgU1NIIGNvbW1hbmQgYW5kIG9wZW4gaHR0cDovL2xvY2FsaG9zdDo0MzAwIHRvIHdhdGNoIGhlYWRlcnMgYW5kIGJvZGllcyBsYW5kIGluIHJlYWwgdGltZSwgd2l0aCBSZXBsYXkgYW5kIE1vZGlmeSBhbmQgUmVwbGF5IHRvIHJlc2VuZCBhIGNhcHR1cmVkIHJlcXVlc3Qgd2l0aG91dCB3YWl0aW5nIGZvciB0aGUgcHJvdmlkZXIgdG8gZmlyZSBhIG5ldyBldmVudC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiVmVyaWZ5IHRoZSBzaWduYXR1cmUgYWdhaW5zdCB0aGUgcmF3IHJlcXVlc3QgYm9keSIsCiAgICAgICJ0ZXh0IjogIkhNQUMgc2lnbmF0dXJlcyBhcmUgY29tcHV0ZWQgb3ZlciB0aGUgZXhhY3QgYnl0ZXMgdGhlIHByb3ZpZGVyIHNlbnQuIEEgZ2xvYmFsIEpTT04gYm9keSBwYXJzZXIgcmUtZW5jb2RlcyB0aG9zZSBieXRlcyBhbmQgYnJlYWtzIHZlcmlmaWNhdGlvbiwgc28gbW91bnQgYSByYXcgYm9keSBwYXJzZXIgb24gdGhlIHdlYmhvb2sgcm91dGUgb25seSAtIGZvciBleGFtcGxlIGV4cHJlc3MucmF3KHsgdHlwZTogJ2FwcGxpY2F0aW9uL2pzb24nIH0pIGluIEV4cHJlc3MgLSBhbmQgY29tcGFyZSBkaWdlc3RzIHdpdGggYSBjb25zdGFudC10aW1lIGNvbXBhcmlzb24uIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlRlc3QgZHVwbGljYXRlIGRlbGl2ZXJpZXMgYW5kIHJldHJpZXMsIG5vdCBqdXN0IHRoZSBoYXBweSBwYXRoIiwKICAgICAgInRleHQiOiAiUHJvdmlkZXJzIHJldHJ5IGZhaWxlZCBkZWxpdmVyaWVzIGFuZCBkbyBub3QgZ3VhcmFudGVlIGV2ZW50IG9yZGVyaW5nLCBzbyB0aGUgc2FtZSBldmVudCBJRCB3aWxsIGFycml2ZSBtb3JlIHRoYW4gb25jZS4gUmVwbGF5IGEgY2FwdHVyZWQgcmVxdWVzdCBvciBydW4gJ3N0cmlwZSBldmVudHMgcmVzZW5kIDxldmVudF9pZD4gLS13ZWJob29rLWVuZHBvaW50PTxlbmRwb2ludF9pZD4nIGFuZCBjb25maXJtIHlvdXIgaGFuZGxlciBpcyBpZGVtcG90ZW50LiIKICAgIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "webhook_testing_provider_clis_vs_tunnels/webhook_testing_provider_clis_vs_tunnels_banner.webp" "Webhook testing for local development: a SaaS app, payment API, e-commerce app and cloud service each POST a webhook event through a Pinggy secure tunnel into a handler on localhost:3000, with a terminal showing POST /webhook returning 200 OK" >}}

Most integrations eventually need to receive something rather than request it - a payment confirmation, a repository push, an order that just shipped. That works in production, where your app has a public HTTPS URL, and falls apart on a laptop, where `localhost:3000` is invisible to Stripe, GitHub, or anyone else holding an outbound HTTP client.

There are three ways out, and picking the wrong one costs hours. Some providers ship a CLI that delivers events straight to your machine over an outbound connection, no public URL involved. Some don't, and you need a tunnel. Some workflows want neither, just the request captured and replayable so you can iterate on a handler without waiting for the provider to fire a new event. This guide shows how we can use all three, plus the part that breaks everyone's first handler regardless of which tool they picked.

{{% tldr %}}
1. **If your provider ships a CLI, use it.** <a href="https://docs.stripe.com/webhooks" target="_blank">Stripe</a> (`stripe listen --all-snapshot --forward-to localhost:4242/webhook`), <a href="https://docs.github.com/en/webhooks/testing-and-troubleshooting-webhooks/using-the-github-cli-to-forward-webhooks-for-testing" target="_blank">GitHub</a> (`gh webhook forward`, for repository and organization webhooks), and <a href="https://shopify.dev/docs/api/shopify-cli/app/app-webhook-trigger" target="_blank">Shopify</a> (`shopify app webhook trigger`, which fires a sample payload, signed when you pass your client secret) all deliver to localhost with no public URL and nothing exposed.
2. **If it doesn't, use a tunnel.** [Pinggy](https://pinggy.io) needs no install: `ssh -p 443 -R0:localhost:3000 free.pinggy.io` returns a public HTTPS URL you paste straight into the provider's webhook settings.
3. **Add an inspector.** Pinggy's Web Debugger (`-L4300:localhost:4300`, then open `http://localhost:4300`) shows every header and body live, with Replay and Modify-and-Replay.
4. **For persistent, shareable event history**, use <a href="https://hookdeck.com/docs/cli" target="_blank">Hookdeck CLI</a> (`hookdeck listen 3000 stripe`) or <a href="https://docs.svix.com/play" target="_blank">Svix Play</a> (`svix listen http://localhost:3000/webhooks`), which also exposes a REST API so CI can assert on captured payloads.
5. **The bug you will actually hit:** signature verification fails because a global JSON parser re-encoded the body. HMAC is computed over the exact bytes sent - mount a raw body parser on the webhook route only.
6. **Test duplicates.** Providers retry and don't guarantee ordering. Key your handler on the event ID, then replay the same request twice and confirm nothing happens the second time.
{{% /tldr %}}

## The three mechanisms, and when each one wins

Every tool in this space is one of three things. The distinction matters more than the brand names, because it decides whether your machine is reachable from the public internet at all.

| Mechanism | How events reach you | Public URL? | Best for |
|---|---|---|---|
| **Provider CLI** | The CLI opens an outbound connection to the provider and pushes events into localhost | No | Stripe, GitHub, and Shopify work; nothing is exposed |
| **HTTPS tunnel** | The provider posts to a public URL that forwards to your port | Yes, while the tunnel runs | Any provider, including ones with no CLI |
| **Relay / capture service** | The provider posts to a hosted endpoint that stores the event and forwards it | Yes, hosted for you | Shared event history, replay, CI assertions |

A provider CLI is safest when it exists: no inbound port, no public URL floating around. A tunnel is the universal fallback for the long tail - PayPal, Twilio, Discord, Razorpay (which refuses a localhost webhook URL outright), a customer's internal system. A relay sits in between and adds durable history.

## Provider CLIs: no tunnel required

### Stripe

The Stripe CLI (`npm install -g @stripe/cli`) is the reference implementation of this pattern. After `stripe login`:

```bash
stripe listen --all-snapshot --forward-to localhost:4242/webhook
```

The `--all-snapshot` part is now required: current versions of the CLI refuse to forward unless you say which events you want, with `--events`, `--all-snapshot` or `--all-thin`, and exit with "must specify events to forward" otherwise. Older tutorials that show a bare `stripe listen --forward-to` fail on that line. Use `--events payment_intent.succeeded,charge.refunded` to forward only what your handler cares about.

It prints a signing secret starting with `whsec_`, and that secret is stable across restarts of the listen command, so you can drop it in `.env` once. You don't need to register a webhook endpoint in the Dashboard at all.

The second half is triggering events on demand:

```bash
stripe trigger payment_intent.succeeded
```

One trigger can generate several events, because Stripe creates the objects the event depends on: `stripe trigger price.created` emits `product.created` first, since a price needs a product. Run `stripe help trigger` for the current list. For Connect, add `--forward-connect-to`. For thin events, swap `--all-snapshot` for `--all-thin`; the older `--forward-thin-to` and `--thin-events` flags are deprecated, and one URL can't receive both thin and snapshot events.

### GitHub

GitHub's forwarding lives in a CLI extension, `gh webhook` (install it with `gh extension install cli/gh-webhook`):

```bash
gh webhook forward --repo=OWNER/REPO --events=issues,pull_request --url=http://localhost:4000/webhooks
```

Swap `--repo` for `--org=my-org` to forward organisation webhooks, which needs the `admin:org_hook` scope on your `gh` login. Add `--secret=<your secret>` so GitHub signs each delivery and your verification code runs locally too. Two limits: it only works with repository and organization webhooks, so GitHub App webhooks still need a tunnel or smee.io, and only one person can forward a given repo or org at a time (the next one gets a `Hook already exists` error).

### Shopify

Shopify's CLI does something slightly different - rather than forwarding real events, it fires a sample payload at an address you choose:

```bash
shopify app webhook trigger \
  --topic orders/create \
  --api-version <version> \
  --address http://localhost:3000/webhooks \
  --client-secret <your-app-client-secret>
```

That `--client-secret` flag matters. It is what lets Shopify add a real `X-Shopify-Hmac-SHA256` header, so you can exercise the verification path locally instead of commenting it out. Keep the limits in mind: the payload is always the same sample, and failed trigger deliveries aren't retried, so finish with a real action in a development store.

## Tunnels: the universal fallback

Most providers have no CLI. For those, you need a public HTTPS URL that forwards to your port.

{{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} is the lowest-friction option because it rides on SSH, which is already installed on macOS, Linux, and modern Windows. Nothing to download, no account:

```bash
ssh -p 443 -R0:localhost:3000 free.pinggy.io
```

That returns an HTTPS URL such as `https://abcd-12-34-56-78.run.pinggy-free.link` to paste into the provider's webhook settings. Free sessions last 60 minutes and get a new URL each time - fine for a debugging session, annoying if you're re-pasting into a dashboard all afternoon, which a Pro token fixes with a {{< link href="/docs/persistent_subdomain/" newtab=false >}}persistent subdomain{{< /link >}}.

The reason to pick it over a plain tunnel is the Web Debugger, which works on free tunnels and needs no sign-in when you run it locally. Forward it to a local port when you start the tunnel:

```bash
ssh -p 443 -R0:localhost:3000 -L4300:localhost:4300 free.pinggy.io
```

{{< image "best_webhook_testing_tools_for_local_development/debugger_running_on_localhost_4300.webp" "Pinggy Web Debugger at localhost:4300 listing incoming requests on the left and the selected request headers on the right, with Replay and Modify and Replay buttons above them" >}}

Open `http://localhost:4300` and every request you recieve shows up live with full headers and body. **Replay** resends a captured request byte for byte; **Modify and Replay** lets you change the method, path, HTTP version, or any header first. That second one is the time-saver - you can reproduce "what happens when the signature header is missing" without asking Stripe to send you a malformed event.

The tunnel URL is public while it's open, so restrict it to the provider's published IP ranges once real-looking data is involved. Pinggy drops requests from any other address without a response:

```bash
ssh -p 443 -R0:localhost:3000 free.pinggy.io -- w:203.0.113.0/24
```

## Relay services: durable history and CI assertions

### Hookdeck CLI

{{< image "best_webhook_testing_tools_for_local_development/hookdeck.webp" "Hookdeck homepage with the Never miss a webhook tagline and the Event Gateway section for receiving webhooks below it" >}}

{{< link href="https://hookdeck.com" >}}Hookdeck{{< /link >}}'s CLI (`npm install hookdeck-cli -g`, Apache-2.0) is free for development and forwards through Hookdeck's infrastructure:

```bash
hookdeck listen 3000 stripe --path /webhooks/stripe
```

The difference from a raw tunnel is that event history survives the session: close the terminal, come back tomorrow, and the events are still in the dashboard to replay, visible to teammates too. You can also filter what gets forwarded, useful when a provider fires twenty event types and you care about one:

```bash
hookdeck listen 3000 github --filter-body '{"action":"opened"}'
```

### Svix Play

{{< image "best_webhook_testing_tools_for_local_development/svix.webp" "Svix homepage describing its webhook sending service, with Send webhooks for free and Read the docs buttons" >}}

{{< link href="https://docs.svix.com/play" >}}Svix Play{{< /link >}} is free and needs no account. The CLI relays to your local server:

```bash
svix listen http://localhost:3000/webhooks
```

That prints a public `https://play.svix.com/in/...` URL and proxies everything to your handler. The distinctive part is the Play API: `https://api.play.svix.com/api/v1/history/{token}/` returns captured requests as JSON, so an integration test can send an event and assert on the payload that actually arrived instead of mocking the provider. That is the shortest path to webhook coverage in CI. (The CLI now lives in the `svix/svix-webhooks` monorepo; the standalone `svix/svix-cli` repo is archived.)

### smee.io

{{< image "best_webhook_testing_tools_for_local_development/smee.webp" "smee.io homepage describing it as a webhook payload delivery service, with a Start a new channel button" >}}

Still maintained (`smee-client` is at v5.0.0) and the simplest hosted proxy needing no account. For repository and organization webhooks `gh webhook forward` does the same job, but smee.io is still useful for GitHub App webhooks, which the `gh` extension doesn't cover.

## The bug everyone hits: signature verification and the raw body

This is where most first webhook handlers die, and no tooling saves you from it. Providers sign the **exact bytes** they sent. Parse that body into an object, re-serialise it to check the signature, and you get different bytes - verification fails even though nothing was tampered with.

Here is the failure, reproduced. A provider sends `{ "id": "evt_1",  "type": "payment_intent.succeeded" }` with the whitespace it happens to use. A handler behind `app.use(express.json())` calls `JSON.stringify(req.body)` to rebuild it, drops that whitespace, and the recomputed HMAC no longer matches. Stripe's docs put it bluntly: "Any manipulation to the raw body of the request causes the verification to fail."

The fix is to mount a raw parser on the webhook route only, so the rest of your app keeps its normal JSON body:

```javascript
const express = require("express");
const crypto = require("crypto");

const app = express();
const SECRET = process.env.WEBHOOK_SECRET;
const seen = new Set();

// Only this route gets the raw body. Everything else can use express.json().
app.post("/webhooks", express.raw({ type: "application/json" }), (req, res) => {
  const header = req.get("Stripe-Signature") || "";
  const pairs = header.split(",").map((p) => p.trim().split("="));
  const timestamp = pairs.find(([k]) => k === "t")?.[1];
  // Keep every v1 entry; ignore v0 (sandbox only) and debug entries
  const received = pairs.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!timestamp || received.length === 0) return res.status(400).send("missing signature");

  // Reject anything older than 5 minutes - the tolerance Stripe's own libraries use.
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) {
    return res.status(400).send("timestamp outside tolerance");
  }

  const expected = crypto
    .createHmac("sha256", SECRET)
    .update(`${timestamp}.${req.body}`)  // req.body is a Buffer here, not an object
    .digest("hex");

  const a = Buffer.from(expected, "utf8");
  const valid = received.some((sig) => {
    const b = Buffer.from(sig, "utf8");
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
  if (!valid) return res.status(400).send("bad signature");

  const event = JSON.parse(req.body.toString("utf8"));

  // Providers retry, so the same event id will arrive more than once.
  if (seen.has(event.id)) return res.sendStatus(200);
  seen.add(event.id);

  res.sendStatus(200);   // ack first, then do the slow work
  console.log(`handled ${event.type} ${event.id}`);
});

app.listen(3000, () => console.log("listening on http://localhost:3000"));
```

Four details matter there. The header can carry more than one `v1` signature while you roll a secret, so the handler accepts a match on any of them. `timingSafeEqual` throws on length mismatch, hence the explicit length check first. The five-minute tolerance is the replay-attack defence: the timestamp is part of the signed payload, so an attacker can't move it without breaking the signature, but you have to actually check it. And the `200` goes out before the logging, because providers time out endpoints that think first and respond later.

When verification still fails and you can't tell whether the bug is your code or the wrong secret, recomputing the digest outside your app is the fastest way to find out. A browser-side <a href="https://devtoollab.com/tools/webhook-signature-verifier" target="_blank">HMAC signature verifier</a> that takes the raw payload and the secret will tell you in one step whether the header was ever going to match.

## Test the retry path, not just the happy path

Delivery is at-least-once and unordered. Stripe retries for up to three days in live mode with exponential backoff (three attempts over a few hours in a sandbox), and its docs are explicit that you should track event IDs rather than timestamps, because distinct events can share a `created` second.

So test it. Hit your handler twice with the same captured request - Pinggy's Replay button, Hookdeck's dashboard replay, or `stripe events resend <event_id>`, which sends the event to your running `stripe listen` session (add `--webhook-endpoint=<endpoint_id>` to target a registered endpoint instead). The CLI can resend events up to 30 days old; the Dashboard's Resend button covers 15. If the second delivery creates a second order, you have found the bug that would otherwise surface as a duplicate charge in production. While you are there, return a `500` and watch the retry arrive, and check that a `3xx` never leaks out of the route, since Stripe counts redirects as failures. Don't count on every provider to retry, though: GitHub doesn't retry failed deliveries at all, so you redeliver them yourself.

## Which tool for which job

Once you know the mechanism, the choice is mostly mechanical:

| Tool | Command to start | Reach for it when |
|---|---|---|
| **Stripe CLI** | `stripe listen --all-snapshot --forward-to localhost:4242/webhook` | You are on Stripe - it also gives you `stripe trigger` |
| **GitHub CLI** | `gh webhook forward --repo=OWNER/REPO --events=push --url=...` | Repository or organization webhooks (not GitHub App webhooks) |
| **Shopify CLI** | `shopify app webhook trigger --topic orders/create` | You want a signed sample payload on demand |
| **Pinggy** | `ssh -p 443 -R0:localhost:3000 free.pinggy.io` | Any provider with no CLI, plus a free inspector with Replay |
| **Hookdeck** | `hookdeck listen 3000 stripe` | Event history has to outlive the terminal session |
| **Svix** | `svix listen http://localhost:3000/webhooks` | CI needs to assert against real captured payloads |

Start at the top. A provider CLI means nothing is exposed and signature verification works end to end, so it beats a tunnel whenever it exists. Drop to a tunnel for the long tail, and add a relay only when you need durable history or CI assertions.

## Conclusion

Picking the tool is the easy half: any of these gets a provider's request onto your laptop. Teh handler decides whether the integration works, so read the raw body, verify the signature and its timestamp, key on the event ID, and return the `2xx` before the slow work.

For a wider survey of inspection and capture tools, see {{< link href="/blog/best_webhook_testing_tools_for_local_development/" newtab=false >}}best webhook testing tools for local development{{< /link >}}, and for how the delivery model works underneath, {{< link href="/blog/webhooks_explained_technical_deep_dive/" newtab=false >}}webhooks explained{{< /link >}}.
