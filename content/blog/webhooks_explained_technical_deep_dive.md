---
title: "What Is a Webhook? A Developer's Complete Guide to Real-Time HTTP Event Callbacks"
description: "A webhook is an HTTP POST that another service sends to your server the moment something happens. This guide shows how webhooks work, how we can build a receiver in Python or Node.js that checks signatures and handles retries safely, and how to test it on localhost with Pinggy."
date: 2026-06-29T14:00:00+05:30
lastmod: 2026-12-28T14:00:00+05:30
draft: false
tags: ["webhooks", "API", "http", "Node.js", "Python", "security"]
categories: ["Development", "APIs", "Backend"]
og_image: "images/webhooks_explained/webhooks_explained_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIFNldCBVcCBhbmQgU2VjdXJlIGEgV2ViaG9vayBFbmRwb2ludCIsCiAgImRlc2NyaXB0aW9uIjogIkEgd2ViaG9vayBpcyBhbiBIVFRQIFBPU1QgdGhhdCBhbm90aGVyIHNlcnZpY2Ugc2VuZHMgdG8geW91ciBzZXJ2ZXIgdGhlIG1vbWVudCBzb21ldGhpbmcgaGFwcGVucy4gVGhpcyBndWlkZSBzaG93cyBob3cgd2ViaG9va3Mgd29yaywgaG93IHdlIGNhbiBidWlsZCBhIHJlY2VpdmVyIGluIFB5dGhvbiBvciBOb2RlLmpzIHRoYXQgY2hlY2tzIHNpZ25hdHVyZXMgYW5kIGhhbmRsZXMgcmV0cmllcyBzYWZlbHksIGFuZCBob3cgdG8gdGVzdCBpdCBvbiBsb2NhbGhvc3Qgd2l0aCBQaW5nZ3kuIiwKICAic3RlcCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlJlZ2lzdGVyIFlvdXIgV2ViaG9vayBFbmRwb2ludCIsCiAgICAgICJ0ZXh0IjogIkV4cG9zZSBhIHB1YmxpYyBIVFRQUyBVUkwgdGhlIHdlYmhvb2sgcHJvdmlkZXIgY2FuIHJlYWNoLiBEdXJpbmcgbG9jYWwgZGV2ZWxvcG1lbnQsIHVzZSBhIHR1bm5lbCBzdWNoIGFzIFBpbmdneSB0byBmb3J3YXJkIHRyYWZmaWMgdG8geW91ciBsb2NhbGhvc3Qgc2VydmVyLiBSZWdpc3RlciB0aGlzIFVSTCBpbiB0aGUgcHJvdmlkZXIncyBkYXNoYm9hcmQgYW5kIHNlbGVjdCB0aGUgZXZlbnRzIHlvdSB3YW50IHRvIHJlY2VpdmUuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlBhcnNlIHRoZSBJbmNvbWluZyBIVFRQIFBPU1QgUmVxdWVzdCIsCiAgICAgICJ0ZXh0IjogIlJlYWQgdGhlIHJhdyByZXF1ZXN0IGJvZHkgYmVmb3JlIHBhcnNpbmcgSlNPTiwgYmVjYXVzZSB5b3UgbmVlZCB0aGUgcmF3IGJ5dGVzIHRvIHZhbGlkYXRlIHRoZSBzaWduYXR1cmUuIFBhcnNlIHRoZSBKU09OIHBheWxvYWQgYW5kIGV4dHJhY3QgdGhlIGV2ZW50IHR5cGUgZnJvbSBlaXRoZXIgdGhlIGJvZHkgKFN0cmlwZSdzIHR5cGUgZmllbGQpIG9yIGEgaGVhZGVyIChHaXRIdWIncyBYLUdpdEh1Yi1FdmVudCkuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlZhbGlkYXRlIHRoZSBITUFDLVNIQTI1NiBTaWduYXR1cmUiLAogICAgICAidGV4dCI6ICJDb21wdXRlIGFuIEhNQUMtU0hBMjU2IGRpZ2VzdCBvZiB0aGUgcmF3IHJlcXVlc3QgYm9keSB1c2luZyB5b3VyIHNoYXJlZCBzZWNyZXQga2V5LiBDb21wYXJlIGl0IGFnYWluc3QgdGhlIHNpZ25hdHVyZSBpbiB0aGUgcHJvdmlkZXIncyBoZWFkZXIgKGZvciBleGFtcGxlIFgtSHViLVNpZ25hdHVyZS0yNTYgb3IgU3RyaXBlLVNpZ25hdHVyZSkgdXNpbmcgYSB0aW1pbmctc2FmZSBjb21wYXJpc29uLiBSZWplY3QgYW55IHJlcXVlc3Qgd2hlcmUgdGhlIHNpZ25hdHVyZXMgZG8gbm90IG1hdGNoLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJSZXR1cm4gMjAwIE9LIEltbWVkaWF0ZWx5IiwKICAgICAgInRleHQiOiAiUmVzcG9uZCB3aXRoIEhUVFAgMjAwIGJlZm9yZSB0aGUgcHJvdmlkZXIncyB0aW1lb3V0LCB3aGljaCBpcyAxMCBzZWNvbmRzIG9uIEdpdEh1YiBhbmQgMyBzZWNvbmRzIG9uIFNsYWNrLiBOZXZlciBibG9jayBvbiBoZWF2eSBwcm9jZXNzaW5nIGluIHRoZSByZXF1ZXN0IGhhbmRsZXIuIEVucXVldWUgdGhlIGV2ZW50IGluIGEgYmFja2dyb3VuZCBqb2IgcXVldWUgKHN1Y2ggYXMgQ2VsZXJ5LCBTaWRla2lxLCBvciBCdWxsTVEpIGFuZCBwcm9jZXNzIGl0IGFzeW5jaHJvbm91c2x5LiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJIYW5kbGUgRXZlbnRzIElkZW1wb3RlbnRseSIsCiAgICAgICJ0ZXh0IjogIkV4dHJhY3QgdGhlIHVuaXF1ZSBldmVudCBJRCBmcm9tIHRoZSBwYXlsb2FkIG9yIGRlbGl2ZXJ5IGhlYWRlci4gSW5zZXJ0IGl0IGludG8gYSB0YWJsZSB3aXRoIGEgdW5pcXVlIGNvbnN0cmFpbnQgaW4gdGhlIHNhbWUgZGF0YWJhc2UgdHJhbnNhY3Rpb24gYXMgeW91ciBwcm9jZXNzaW5nLiBJZiB0aGUgaW5zZXJ0IGZhaWxzIGJlY2F1c2UgdGhlIElEIGV4aXN0cywgcmV0dXJuIDIwMCB3aXRob3V0IHJlcHJvY2Vzc2luZy4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "webhooks_explained/webhooks_explained_banner.webp" "What is a webhook: when code is pushed, GitHub sends an HTTP POST to your app, which checks the signature, starts the build and replies 200 OK" >}}
A webhook is an HTTP POST request one server sends to another as soon as an event happens. Jeff Lindsay coined the term, and the pattern now underpins most SaaS integrations. If GitHub has ever kicked off a CI build when you pushed code, or Stripe has updated your database the moment a charge succeeded, you have been on the receiving end of one.

Rather than having your application ask another service "did anything happen?" every few seconds, the other service calls your application when something does. The cost sits on your side: you need a public HTTPS endpoint that can deal with retries, duplicate deliveries and forged requests.

This guide explains how webhooks work, how we can build a receiver that verifies signatures and handles retries safely, and how to test it on localhost.

{{% tldr %}}

**What is a webhook?** An HTTP POST request that one app sends to your endpoint the moment an event occurs. The payload, usually JSON, describes what happened.

**Key concepts:**
- The provider calls you; you don't poll the provider.
- Answer with `2xx` quickly: GitHub waits 10 seconds, Slack only 3.
- Validate the HMAC-SHA256 signature on every request, or anyone can send fake events to your endpoint.
- Check the event ID before acting, because the same event can arrive more than once.

**Useful tools for webhook development:**
- <a href="https://webhook.site" target="_blank">webhook.site</a> - inspect incoming payloads without writing any code
- <a href="https://devtoollab.com/tools/webhook-receiver" target="_blank">DevToolLab Webhook Receiver</a> - another HTTPS endpoint for inspecting webhook requests
- [Pinggy](https://pinggy.io) - give your localhost server a public HTTPS URL with one SSH command
- <a href="https://hookdeck.com" target="_blank">Hookdeck</a> - queue, filter and replay webhooks in production
- <a href="https://docs.github.com/en/webhooks" target="_blank">GitHub Webhooks</a> - clear examples of real headers and payloads

{{% /tldr %}}

## The Problem Webhooks Solve

Before webhooks, the usual way to notice changes in an external system was polling: send a `GET` request every N seconds and act on anything new. Polling works, but most of those requests are wasted.

Say your order service has to know when a payment succeeds. Poll every 5 seconds and you send 17,280 requests a day, nearly all of them reporting "nothing changed". You can still run into the rate limit, and you still learn about changes a few seconds late.

Webhooks flip that model. The payment processor calls your endpoint the instant the charge status changes, and when nothing happens, no requests are made. The same idea alerts a warehouse to a new Shopify order, starts a CI build when someone pushes to GitHub, and delivers a user's message to your {{< link href="/blog/how_to_set_up_and_test_telegram_bot_webhook/" newtab=false >}}Telegram bot{{< /link >}}.

The tradeoff is the public HTTPS endpoint. That is what makes webhooks harder to develop locally: your laptop is not publicly reachable by default.

## How a Webhook Works: The Full Lifecycle

{{< image "webhooks_explained/webhooks_full_lifecycle.webp" "Sequence diagram of one webhook delivery: the provider posts a signed event, the endpoint checks the signature, queues the event and returns 200 OK, a worker processes it once, and a failed delivery is retried with the same event ID" >}}

Registering a webhook with a provider like GitHub means handing over a URL, a shared secret and the event types you care about (push events, pull request events and so on). That URL, the webhook URL or endpoint, is just an address on your server that accepts these requests, such as `https://example.com/webhook`.

When the event fires, the provider builds an HTTP POST with a JSON body, signs it with an HMAC-SHA256 digest using the shared secret, and sends it to your URL. Your server validates the signature, queues the payload for background processing, and replies with `HTTP 200 OK`.

A `2xx` response tells the provider the delivery succeeded. If your server is slow, crashes or returns a non-`2xx` status, the delivery fails, and many providers send the event again later. Getting each step right when something fails is the difficult part.

## Anatomy of a Webhook HTTP Request

A webhook delivery is an ordinary HTTP POST. What marks it as a webhook rather than any other POST is the set of headers the provider attaches.

### Request Headers

Every major provider uses its own header names, but the categories stay the same: a content type, a delivery ID, an event type and a signature. GitHub, for example, sends:

```
Content-Type: application/json
X-GitHub-Event: push
X-GitHub-Delivery: 72d3162e-cc78-11e3-81ab-4c9367dc0958
X-Hub-Signature-256: sha256=6f27acee78b4e87a93e06eed7b7697bffec3745d0f06d12db0eda8b75d86b8ce
```

`X-GitHub-Event` tells you what happened. `X-GitHub-Delivery` is a unique ID that stays the same on a redelivery, so use it as your idempotency key. `X-Hub-Signature-256` is the HMAC-SHA256 digest of the raw request body.

Pick `application/json` when you add the webhook in GitHub's settings. With the other option, `application/x-www-form-urlencoded`, the JSON arrives inside a form field called `payload`, and the two receivers below can't read it.

Stripe packs a timestamp and the signature into one header:

```
Content-Type: application/json
Stripe-Signature: t=1714123456,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a05bd539a34e0c2c545c1b4
```

Here `t` is the timestamp and `v1` is the signature. Check only the `v1` entries. The header can hold several while you roll a secret, and sandbox events include a fake `v0` signature that you must ignore.

Slack sends the same two things separately, and signs `v0:{timestamp}:{body}`:

```
Content-Type: application/json
X-Slack-Signature: v0=a2114d57b48eac39b9ad189dd8316235a7b4a8d21a10bd27519666489c69b503
X-Slack-Request-Timestamp: 1531420618
```

An open spec called <a href="https://www.standardwebhooks.com/" target="_blank">Standard Webhooks</a> tries to end these differences. Its headers are always `webhook-id`, `webhook-timestamp` and `webhook-signature`, so one verification library works across providers that follow it.

### The Payload Body

The body is nearly always JSON. Its shape depends on the provider, but the event type sits in one of two places.

**Event type in the body** (Stripe, Svix, most SaaS APIs):

```json
{
  "id": "evt_1OgzP7Dk5DSQroFp4aCCPb0Y",
  "object": "event",
  "type": "payment_intent.succeeded",
  "created": 1714123456,
  "data": {
    "object": {
      "id": "pi_3OgzOYDk5DSQroFp1KFHXj3d",
      "amount": 2000,
      "currency": "usd",
      "status": "succeeded"
    }
  }
}
```

The `type` field says what happened, `id` is the idempotency key, and `data.object` is the resource that changed. Stripe calls this a snapshot event. For new integrations it now recommends thin events, which carry only the type and the ID of the object; your code then fetches the rest from the API.

**Event type in the header** (GitHub):

```json
{
  "ref": "refs/heads/main",
  "repository": {
    "full_name": "octocat/Hello-World",
    "private": false
  },
  "pusher": {
    "name": "octocat"
  },
  "commits": [
    {
      "id": "15aef4b32e9f62c9a9d1d2e5a45be0f3a2ab8f5c",
      "message": "Update README"
    }
  ]
}
```

Here the event type comes from the `X-GitHub-Event: push` header rather than the body.

## Building a Webhook Receiver

The pattern is the same in any language: read the raw body, validate the signature, return `200 OK`, and hand off to async processing. Both receivers below read the secret from a `WEBHOOK_SECRET` environment variable, so it never lands in the repository.

### Python with Flask

```python
import hmac
import hashlib
import json
import os
from flask import Flask, request, abort

app = Flask(__name__)

WEBHOOK_SECRET = os.environ["WEBHOOK_SECRET"].encode()

@app.route("/webhook", methods=["POST"])
def webhook():
    raw_body = request.get_data()

    signature_header = request.headers.get("X-Hub-Signature-256", "")
    expected = "sha256=" + hmac.new(WEBHOOK_SECRET, raw_body, hashlib.sha256).hexdigest()

    if not hmac.compare_digest(signature_header.encode(), expected.encode()):
        abort(403)

    payload = json.loads(raw_body)
    event_type = request.headers.get("X-GitHub-Event")
    delivery_id = request.headers.get("X-GitHub-Delivery")

    # Hand off to async queue - do not block here
    enqueue_event(event_type, delivery_id, payload)

    return "", 200

def enqueue_event(event_type, delivery_id, payload):
    # In production: push to Celery, RQ, or any job queue
    print(f"Queued event {event_type} delivery={delivery_id}")

if __name__ == "__main__":
    app.run(port=8000)
```

`request.get_data()` returns the raw body bytes, the exact bytes the provider signed, so validate the signature first and parse JSON afterwards. We sent this server a correctly signed event and got a `200`. A wrong signature, a missing signature, and a valid signature over a body with one extra space each returned `403`.

### Node.js with Express

```javascript
const express = require("express");
const crypto = require("crypto");

const app = express();
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

// Parse as raw buffer so we have the original bytes for HMAC validation
app.use("/webhook", express.raw({ type: "application/json" }));

app.post("/webhook", (req, res) => {
  const signature = Buffer.from(req.headers["x-hub-signature-256"] || "");
  const hmac = crypto.createHmac("sha256", WEBHOOK_SECRET);
  const digest = Buffer.from("sha256=" + hmac.update(req.body).digest("hex"));

  // timingSafeEqual throws if the buffers differ in length
  if (
    signature.length !== digest.length ||
    !crypto.timingSafeEqual(signature, digest)
  ) {
    return res.status(403).send("Invalid signature");
  }

  const payload = JSON.parse(req.body);
  const event = req.headers["x-github-event"];
  const deliveryId = req.headers["x-github-delivery"];

  // Acknowledge immediately; process in background
  setImmediate(() => processEvent(event, deliveryId, payload));

  res.status(200).send("OK");
});

function processEvent(event, deliveryId, payload) {
  // In production: push to BullMQ, SQS, or any job queue
  console.log(`Processing event=${event} delivery=${deliveryId}`);
}

app.listen(3000, () => console.log("Listening on :3000"));
```

Mounting `express.raw()` on `/webhook` keeps the body as a `Buffer`. Do not add a global `app.use(express.json())` above that route. When we tried it, every webhook failed with a `500` and `The "data" argument must be of type string or an instance of Buffer`, because the body was already an object by the time the signature check ran.

## Securing Webhooks with HMAC Signatures

Without signature validation, anyone who finds your webhook URL can call it with invented payloads and trigger fake payment confirmations, or anything else your handler acts on.

The fix is HMAC-SHA256 signature validation. The provider combines the raw request body with the secret you both share and sends the resulting digest in a header. Your receiver computes the same digest on its own and compares the two. Only someone who knows the secret can produce a match.

Two details matter here.

The first is a timing-safe comparison. Ordinary string equality (`===` or `==`) stops at the first differing character, so an attacker can measure response times and gradually work out a valid signature. `crypto.timingSafeEqual` in Node.js and `hmac.compare_digest` in Python take the same time no matter where the mismatch falls.

The second is reading the raw body before any parsing. JSON parsers can change whitespace or how numbers are written, and then the bytes no longer match what the provider signed.

Stripe and Slack also sign a timestamp, which protects you from replay attacks. Stripe's libraries reject timestamps more than 5 minutes old by default, so a captured request that is sent again later fails even though its signature is correct. Slack's docs recommend the same 5-minute check.

## The Retry Problem and Idempotency

A delivery counts as failed when your endpoint returns a non-`2xx` status or does not answer in time. Providers differ in what they do next:

- **Stripe** retries with exponential backoff for up to three days in live mode, and three times over a few hours in a sandbox.
- **Slack** retries three times: almost at once, after 1 minute and after 5 minutes, with an `x-slack-retry-num` header on each attempt.
- **GitHub** doesn't retry automatically. Failed deliveries stay in the webhook's log, and you can redeliver them by hand or through the REST API for 3 days.

Retries create a real problem. If your server crashes halfway through handling an event, the provider sends it again, and you may end up with two orders or two charges. Stripe also warns that endpoints can occasionally recieve the same event twice even when nothing failed.

The solution is idempotent event handling, which means processing an event twice gives the same result as processing it once. Each event carries a unique ID (`X-GitHub-Delivery` on GitHub, `evt_...` in Stripe's payload, `webhook-id` under Standard Webhooks). Store that ID in a table and let a unique constraint reject the second copy:

```sql
CREATE TABLE processed_webhook_events (
    event_id    TEXT PRIMARY KEY,
    received_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

In Python:

```python
from psycopg2.errors import UniqueViolation

def handle_event(conn, event_id, payload):
    try:
        # One transaction: commits on success, rolls back on any error
        with conn:
            with conn.cursor() as cur:
                cur.execute(
                    "INSERT INTO processed_webhook_events (event_id) VALUES (%s)",
                    (event_id,),
                )
                # First time we've seen this event
                process_payload(cur, payload)
    except UniqueViolation:
        # Already processed - safe to acknowledge without reprocessing
        pass
```

If `process_payload` fails, the insert rolls back too, so the next retry processes the event instead of skipping it. We tested the code above by crashing the first attempt halfway, retrying it, and then sending the same event once more. The database ended up with exactly one order.

Side effects outside the database, like sending an email, can still happen twice, so use the other API's own idempotency key where it has one. And keep stored IDs for more than three days, because Stripe retries and GitHub redeliveries can arrive that late.

## Event Ordering Is Not Guaranteed

Most providers promise no delivery order, and retries make it worse: an event whose first delivery failed can arrive after newer ones. With Stripe, `customer.updated` can arrive before `customer.created`. Don't sort by `created` either: Stripe records it in whole seconds, so two events can share a timestamp.

A safer pattern is treating each webhook as a trigger to fetch fresh data. On `payment_intent.succeeded`, call Stripe's API for the current state of the PaymentIntent instead of trusting the snapshot in the payload. This matters most for things that move through steps, such as orders, payments and subscriptions.

## Testing Webhooks Locally

While you're building, your server runs on your own machine, and GitHub or Stripe cannot reach `localhost:8000`. You need a public URL that forwards traffic to your local process.

### Quick Payload Inspection with webhook.site

<a href="https://webhook.site" target="_blank">webhook.site</a> gives you a unique URL that logs every HTTP request it receives. Before writing code, point your provider's webhook at it to see exactly which headers and payload arrive. <a href="https://devtoollab.com/tools/webhook-receiver" target="_blank">DevToolLab's Webhook Receiver</a> works the same way if you want a second option.

### Full Local Development with Pinggy

To run your actual handler code, you need a tunnel. {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} creates a secure SSH tunnel from a public URL to your local port with one command. Start the Flask server above on port `8000`, then run this in a new terminal (for the Express server, change `8000` to `3000`):

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:8000 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Pinggy prints a public HTTPS URL such as `https://abcd-12-34-56-78.run.pinggy-free.link`. Append your route (`/webhook`), paste the result into GitHub's webhook settings or Stripe's dashboard, and events will reach your local server. On a Mac, avoid Flask's default port 5000: AirPlay Receiver already listens there, and in our test it answered the webhook with its own `403` before Flask saw it.

To watch each request's headers and body as it arrives, add `-L4300:localhost:4300` to the command and open `http://localhost:4300`. Below, the correctly signed webhook got a `200` and the forged one got a `403`:

{{< image "webhooks_explained/webhook_in_pinggy_web_debugger.webp" "Pinggy Web Debugger with two test webhooks sent to /webhook, one answered 200 OK and one 403 Forbidden, and the GitHub headers and JSON body of the first" >}}

The Replay button sends the same request again, which is a quick way to test duplicate-event handling.

A free tunnel lasts 60 minutes and gets a new URL each time it starts, so update the webhook URL after a restart, or use a {{< link href="/docs/persistent_subdomain/" newtab=false >}}persistent subdomain{{< /link >}} on Pinggy Pro. For more detail, see our guide on {{< link href="/blog/receive_and_test_webhooks_in_localhost/" newtab=false >}}receiving and testing webhooks on localhost{{< /link >}}.

### Hookdeck for Production-Grade Infrastructure

<a href="https://hookdeck.com" target="_blank">Hookdeck</a> sits between providers and your server, adding an event queue, configurable retries and an inspection UI. It helps if you need to send one incoming webhook to several destinations, or filter events before they reach your handler.

### Svix for Sending Webhooks

<a href="https://www.svix.com" target="_blank">Svix</a> covers the other direction. If your platform sends webhooks to customers, Svix supplies the delivery, retries, failure tracking and a management portal, so you don't have to build them yourself.

## Webhooks vs. Polling vs. WebSockets

Use polling when the source doesn't support webhooks, when you need control over exactly when data is fetched, or when you can't open a public endpoint.

Choose webhooks when the provider supports them and you need to know about external events quickly, without wasting requests while nothing happens.

WebSockets fit constant two-way communication, such as a chat app or a live collaboration tool. Webhooks go one way, from server to server.

Webhooks don't replace APIs either. With an API you ask for the data; with a webhook the other service sends it. Most apps use both: the webhook says a payment changed, and an API call fetches the details. Our guide on {{< link href="/blog/webhook_vs_api_differences_and_when_to_use_what/" newtab=false >}}webhooks vs APIs{{< /link >}} covers when to use which.

## Conclusion

At the HTTP level, webhooks are simple: a POST request with a JSON body and a signature header. Get teh details right (raw body validation, a fast `200` with a background queue, and deduplication by event ID), and you have covered most production failures. Test your handler on localhost with {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} before deploying.
