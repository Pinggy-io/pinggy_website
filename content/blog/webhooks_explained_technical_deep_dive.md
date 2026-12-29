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

{{< image "webhooks_explained/webhooks_explained_banner.webp" "What Is a Webhook? A Developer's Complete Guide to Real-Time HTTP Event Callbacks" >}}
A webhook is an HTTP POST request that one server sends to another as soon as something happens. Jeff Lindsay coined the term, and the pattern now sits behind most SaaS integrations. If you have ever had GitHub start a CI build when you push code, or watched a Stripe payment update your database the moment a charge succeeds, you have been on the receiving end of a webhook.

Instead of your application asking another service "did anything happen?" every few seconds, the other service calls your application when something does. You get the news sooner, you stop sending requests that return nothing, and your code reacts to real events. The catch is on your side: you need a public HTTPS endpoint, and it has to cope with retries, duplicate deliveries and forged requests.

This guide shows how webhooks work at the HTTP layer, how we can build a receiver that checks signatures and handles retries safely, and how to test it on localhost before deploying.

{{% tldr %}}

**What is a webhook?** An HTTP POST request sent by a source system to your endpoint the moment a specific event occurs. The payload - usually JSON - describes what happened.

**Key concepts:**
- Webhooks are push-based. The provider calls you; you do not poll them.
- Your endpoint must respond with `2xx` quickly: GitHub waits 10 seconds, Slack only 3. A slow or failed response counts as a failed delivery, and most providers retry it.
- Validate the HMAC-SHA256 signature on every request before processing. Skip this and anyone can send fake events to your endpoint.
- Process events idempotently. Providers retry on failure, so the same event will arrive more than once. Check the event ID before acting.

**Useful tools for webhook development:**
- <a href="https://webhook.site" target="_blank">webhook.site</a> - inspect incoming payloads instantly without writing any code
- <a href="https://devtoollab.com/tools/webhook-receiver" target="_blank">DevToolLab Webhook Receiver</a> - another HTTPS endpoint for receiving and inspecting webhook requests without setting up a server
- [Pinggy](https://pinggy.io) - give your localhost server a public HTTPS URL with one SSH command for end-to-end local testing
- <a href="https://hookdeck.com" target="_blank">Hookdeck</a> - event gateway with filtering, replay, and fanout for production webhook infrastructure
- <a href="https://docs.github.com/en/webhooks" target="_blank">GitHub Webhooks</a> - clear examples of real headers and payloads

{{% /tldr %}}

## The Problem Webhooks Solve

Before webhooks existed, the standard approach for detecting changes in an external system was polling: send a `GET` request every N seconds, compare the response to what you stored, act on anything new. Polling works, but most of those requests are wasted.

Consider a payment processor. Your order service needs to know when a payment transitions from `pending` to `succeeded` or `failed`. With polling, you might check every 5 seconds. That's 17,280 requests a day, and nearly all of them return "nothing changed". You can still hit the payment API's rate limit, and you still find out a few seconds late.

Webhooks invert this. The payment processor calls your endpoint the instant the charge status changes. Your latency drops to however long the HTTP round-trip takes - usually under a second. You make no requests when nothing happens. The same pattern tells a warehouse about a new Shopify order, starts a CI build when someone pushes to GitHub, and passes a user's message to your {{< link href="/blog/how_to_set_up_and_test_telegram_bot_webhook/" newtab=false >}}Telegram bot{{< /link >}}.

The tradeoff is that you now need a publicly reachable HTTPS endpoint. You are on the receiving end of an incoming connection, not the initiating end. This is the one thing that makes webhooks genuinely harder than polling to develop locally - your laptop is not publicly accessible by default.

## How a Webhook Works: The Full Lifecycle

{{< image "webhooks_explained/webhooks_full_lifecycle.webp" "Sequence diagram of one webhook delivery: the provider posts a signed event, the endpoint checks the signature, queues the event and returns 200 OK, a worker processes it once, and a failed delivery is retried with the same event ID" >}}

When you register a webhook with a provider - say, GitHub - you give them a URL, a shared secret and a list of event types you care about (push events, pull request events, etc.). That URL is called the webhook URL or webhook endpoint. It's just an address on your server that accepts these requests, such as `https://example.com/webhook`.

When the triggering event occurs, the provider's backend constructs an HTTP POST request with a JSON body describing the event, signs it with an HMAC-SHA256 digest using the shared secret, and sends it to your URL. Your server receives the request, validates the signature, enqueues the payload for background processing, and returns `HTTP 200 OK`.

The provider sees the `2xx` response and marks the delivery as successful. If your server responds slowly, crashes, or returns a non-`2xx` status code, the delivery fails, and what happens next depends on the provider. Stripe retries with exponential backoff for up to three days, Slack retries three times within a few minutes, and GitHub doesn't retry at all: you redeliver failed deliveries yourself.

That's the entire model: the provider posts, and you validate, acknowledge and process later. The hard part is getting each step right when something fails.

## Anatomy of a Webhook HTTP Request

A webhook delivery is a plain HTTP POST. What makes it recognizable as a webhook rather than an arbitrary POST is a specific set of headers the provider attaches.

### Request Headers

Every major provider uses a slightly different header scheme, but the categories are consistent: a content type header, a delivery identifier for deduplication, an event type identifier, and a signature for authentication.

GitHub's webhooks, for example, send:

```
Content-Type: application/json
X-GitHub-Event: push
X-GitHub-Delivery: 72d3162e-cc78-11e3-81ab-4c9367dc0958
X-Hub-Signature-256: sha256=6f27acee78b4e87a93e06eed7b7697bffec3745d0f06d12db0eda8b75d86b8ce
```

`X-GitHub-Event` tells you what happened. `X-GitHub-Delivery` is a unique ID (GUID) for the event, and a redelivery keeps the same value, so use it as your idempotency key. `X-Hub-Signature-256` is the HMAC-SHA256 digest of the raw request body, prefixed with `sha256=`.

The content type is a setting on GitHub, so pick `application/json` when you add the webhook. With the other option, `application/x-www-form-urlencoded`, the JSON arrives inside a form field called `payload`, and the two receivers below won't be able to read it.

Stripe follows a different convention but the same principle:

```
Content-Type: application/json
Stripe-Signature: t=1714123456,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a05bd539a34e0c2c545c1b4
```

Stripe's signature header encodes both a timestamp and the HMAC digest together. The timestamp is part of the signed content, which lets you detect replay attacks - if the timestamp is more than a few minutes old, the request is stale and should be rejected regardless of whether the signature is valid. Check only the `v1` entries: the header can carry several of them while you roll a secret, and sandbox events add a fake `v0` signature you must ignore.

Slack uses a similar approach:

```
Content-Type: application/json
X-Slack-Signature: v0=a2114d57b48eac39b9ad189dd8316235a7b4a8d21a10bd27519666489c69b503
X-Slack-Request-Timestamp: 1531420618
```

The version prefix `v0=` indicates the signing scheme. Slack includes the timestamp separately in `X-Slack-Request-Timestamp` and signs `v0:{timestamp}:{body}` as the message, giving you the same replay-attack protection as Stripe.

Every provider inventing its own headers is annoying, so there is now an open spec for this, <a href="https://www.standardwebhooks.com/" target="_blank">Standard Webhooks</a>. It fixes the header names as `webhook-id`, `webhook-timestamp` and `webhook-signature` and signs `{id}.{timestamp}.{body}`, so one verification library works for every provider that follows it.

### The Payload Body

The body is almost always `application/json`. The shape varies entirely by provider, but there are two structural patterns you will encounter.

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

The `type` field tells you what to do with the payload. The `id` field is your idempotency key. The `data.object` is the resource that changed. This is what Stripe calls a snapshot event. For new integrations Stripe now recommends thin events, which carry only the event type and the ID of the related object, and your code fetches the current object from the API.

**Event type in the header** (GitHub):

```json
{
  "ref": "refs/heads/main",
  "before": "6dcb09b5b57875f334f61aebed695e2e4193db5e",
  "after": "15aef4b32e9f62c9a9d1d2e5a45be0f3a2ab8f5c",
  "repository": {
    "id": 1296269,
    "full_name": "octocat/Hello-World",
    "private": false
  },
  "pusher": {
    "name": "octocat",
    "email": "octocat@github.com"
  },
  "commits": [
    {
      "id": "15aef4b32e9f62c9a9d1d2e5a45be0f3a2ab8f5c",
      "message": "Update README",
      "timestamp": "2026-06-29T08:30:00Z"
    }
  ]
}
```

Here the event type comes from the `X-GitHub-Event: push` header, not the body. The `X-GitHub-Delivery` header carries the idempotency key.

## Building a Webhook Receiver

The receiver pattern is the same regardless of language or framework: read the raw body, validate the signature, return `200 OK`, and hand off to async processing.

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

`request.get_data()` returns the raw bytes of the body, and those are the bytes the provider signed, so check the signature first and parse the JSON after that. We sent this server a correctly signed event and got a `200`. A wrong signature, a missing one, and a correct signature on a body with one extra space all got a `403`.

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

Both versions read the secret from a `WEBHOOK_SECRET` environment variable, so it never ends up in your repo. The `express.raw()` middleware mounted only on `/webhook` ensures the body arrives as a `Buffer` rather than a parsed object. Don't put a global `app.use(express.json())` above this route. When we tried that, every webhook failed with a `500` and `The "data" argument must be of type string or an instance of Buffer`, because the body was already a parsed object by the time we checked the signature.

## Securing Webhooks with HMAC Signatures

Without signature validation, your webhook endpoint is an unauthenticated `POST` handler that anyone on the internet can call with fabricated payloads. An attacker who discovers your webhook URL can trigger fake payment confirmations, fake repository events, or anything else your handler is wired to act on.

The fix is HMAC-SHA256 signature validation. HMAC (Hash-based Message Authentication Code) uses a shared secret key to produce a digest of the message. Only someone who knows the secret can produce a valid digest for a given payload. Providers compute the HMAC of the raw request body using the secret you configured when registering the webhook, then include the digest in a header. Your receiver computes the same HMAC independently and compares the two values.

Two details matter here.

The first is using a timing-safe comparison. Standard string equality (`===` in JavaScript, `==` in Python) short-circuits as soon as it finds a differing character. An attacker can measure response times across many requests with slightly varying invalid signatures to gradually reconstruct what a valid signature looks like - a timing side-channel attack. `crypto.timingSafeEqual` in Node.js and `hmac.compare_digest` in Python always take the same amount of time wherever the mismatch is, so the response time gives nothing away.

The second is reading the raw body before any parsing. JSON parsers can normalize whitespace, reorder keys, or alter number representation in ways that change the byte sequence. Since the provider signed specific bytes, you must validate those exact bytes. Never validate a signature against a re-serialized JSON object.

For Stripe specifically, the timestamp embedded in `Stripe-Signature` adds replay-attack protection. Stripe signs `{timestamp}.{raw_body}` as the message, not just `{raw_body}`. Stripe's libraries reject a timestamp more than 300 seconds from the current time by default, so a captured request replayed more than 5 minutes later fails validation even though the HMAC is correct.

## The Retry Problem and Idempotency

A delivery is considered failed if your endpoint returns a non-`2xx` status code or does not respond in time. The time limits are short: Slack waits 3 seconds and GitHub 10. Providers then handle the failure differently:

- **Stripe** retries with exponential backoff for up to three days in live mode, and three times over a few hours in a sandbox.
- **Slack** retries three times: almost at once, after 1 minute and after 5 minutes, with an `x-slack-retry-num` header on each attempt.
- **GitHub** doesn't retry automatically. Failed deliveries stay in the webhook's log, and you can redeliver them by hand or through the REST API for 3 days.

Retries create a real problem: if your server crashes halfway through processing an event, the provider sees a failure (or no response) and sends the event again. When the retry arrives, your server may try to process the same event again and produce a duplicate outcome - two emails sent, two orders created, two charges attempted. Stripe also says endpoints can occasionally recieve the same event twice even when nothing failed.

The solution is idempotent event handling. An operation is idempotent if running it once produces the same result as running it ten times. For webhook handlers, idempotency means: check whether you have already processed this event, and if so, return success without doing any work.

Each event has a unique identifier - `X-GitHub-Delivery` on GitHub, `evt_...` in Stripe's payload body, `webhook-id` under Standard Webhooks. Record that ID in a table, and let a unique constraint reject the second copy:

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

The `PRIMARY KEY` constraint makes the check atomic, and the transaction makes it crash-safe: if `process_payload` fails, the insert rolls back too, so the next retry processes the event again instead of skipping it. Side effects outside the database, such as sending an email or calling another API, can still happen twice; for those you need the other API's own idempotency key or a transactional outbox. We tested the code above by crashing the first attempt halfway, retrying it, and then sending the same event once more. The database ended up with exactly one order.

One important detail on retention: keep the stored IDs for longer than the provider's retry window. Stripe retries for up to three days, and a GitHub redelivery can come up to 3 days later, so keep the records for at least that long. Otherwise, late retries will slip through your deduplication check and be treated as fresh events.

## Event Ordering Is Not Guaranteed

Most providers don't promise any delivery order, and retries make it worse: an event whose first delivery failed arrives after newer ones. Stripe says plainly that it doesn't guarantee events arrive in the order they were generated. A `payment_intent.payment_failed` event can arrive before the `payment_intent.created` event it logically follows. A `customer.updated` event can arrive before `customer.created`. Don't sort by the `created` field either: Stripe records it in whole seconds, so two events can share a timestamp.

The safer pattern is to treat each webhook as a trigger to fetch fresh data, not as the authoritative source of that data. When you receive a `payment_intent.succeeded` event, call Stripe's API to retrieve the current state of the PaymentIntent rather than trusting the snapshot in the webhook payload. This makes your handler correct regardless of delivery order, because you are always acting on the current state. Stripe's thin events are built around this pattern.

This matters most for events with sequential state machines (order status, payment status, subscription lifecycle). For events that carry self-contained facts that do not transition through states (new comment posted, file uploaded), the ordering concern is usually less significant.

## Testing Webhooks Locally

While you're building, your server runs on your own machine, and GitHub or Stripe can't reach `localhost:8000`. You need a public URL that sends the traffic to your local process.

### Quick Payload Inspection with webhook.site

<a href="https://webhook.site" target="_blank">webhook.site</a> gives you a unique URL that logs every HTTP request it receives. Before writing any code, point your provider's webhook at a webhook.site URL to see exactly what headers and payload shape arrive. This is the fastest way to understand an unfamiliar provider's format. <a href="https://devtoollab.com/tools/webhook-receiver" target="_blank">DevToolLab's Webhook Receiver</a> works the same way if you want a second option for quick inspection.

### Full Local Development with Pinggy

For end-to-end local testing - where you actually want your handler code to run - you need a tunnel. {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} creates a secure SSH tunnel from a public URL to your local port in a single command.

Start the Flask server from above on port `8000`, then run this in a new terminal:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:8000 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Pinggy prints a public HTTPS URL like `https://abcd-12-34-56-78.run.pinggy-free.link`. Add your route to it (`/webhook`), paste the result into GitHub's webhook settings or Stripe's dashboard, and all events will be forwarded to your local server. You can test signature validation, retry behavior, and idempotency logic end-to-end without deploying to a staging environment. On a Mac, don't use Flask's default port 5000 for this. AirPlay Receiver already listens there, and in our test it answered the webhook with its own `403` before Flask ever saw it.

To see each request's headers and body as it arrives, add `-L4300:localhost:4300` to the command and open `http://localhost:4300`. Here the webhook with a valid signature got a `200` and the forged one got a `403`:

{{< image "webhooks_explained/webhook_in_pinggy_web_debugger.webp" "Pinggy Web Debugger with two test webhooks sent to /webhook, one answered 200 OK and one 403 Forbidden, and the GitHub headers and JSON body of the first" >}}

The Replay button sends the same request again, which is a quick way to test your handling of duplicate events.

A free tunnel lasts 60 minutes and gets a new URL each time it starts, so update the webhook URL after a restart, or use a {{< link href="/docs/persistent_subdomain/" newtab=false >}}persistent subdomain{{< /link >}} on Pinggy Pro. For more detail, see our guide on {{< link href="/blog/receive_and_test_webhooks_in_localhost/" newtab=false >}}receiving and testing webhooks on localhost{{< /link >}}.

For Node.js servers running on port 3000, swap `8000` for `3000` in the command above.

### Hookdeck for Production-Grade Infrastructure

<a href="https://hookdeck.com" target="_blank">Hookdeck</a> sits between providers and your server, adding a persistent event queue, configurable retry logic, request transformation, and an inspection UI. If you need to fan a single incoming webhook out to multiple destinations, or if you want to filter events before they reach your handler, Hookdeck handles that at the infrastructure layer so your application code stays simple.

### Svix for Sending Webhooks

<a href="https://www.svix.com" target="_blank">Svix</a> is the other direction: if you are building a platform that sends webhooks to your customers, Svix provides the delivery infrastructure, retry logic, failure tracking, and a management portal. You can add outbound webhooks to your product without building a delivery system from scratch.

## Webhooks vs. Polling vs. WebSockets

Webhooks push data when something happens. Polling pulls data on a schedule. The right choice depends on how frequently events occur and what latency you can tolerate.

Polling makes sense when the event source does not support webhooks (many internal systems), when you need to control the exact timing of data retrieval, or when event volume is so high that the overhead of webhook delivery matters. It is also simpler to implement when security requirements around public endpoints are a concern.

Webhooks are the correct choice when you need near-real-time notification of external events, when events are infrequent enough that polling would waste requests, and when the provider supports them (most modern SaaS APIs do).

WebSockets are appropriate when you need bidirectional, persistent, low-latency communication - a chat application, a live collaboration tool, a trading dashboard. Webhooks are one-directional (server to server) and stateless per delivery. They are not a substitute for WebSockets in scenarios requiring streaming data or two-way messaging.

Webhooks don't replace APIs either. With an API you ask for the data, and with a webhook the other service sends it to you. Most apps use both: the webhook says that a payment changed, and an API call gets the details. Our guide on {{< link href="/blog/webhook_vs_api_differences_and_when_to_use_what/" newtab=false >}}webhooks vs APIs{{< /link >}} covers when to use which.

## Conclusion

Webhooks are simple at the HTTP level: a POST request with a JSON body and a signature header. Get teh details right - raw body validation, timing-safe comparison, a fast `200` with a background queue, and deduplication by event ID - and you have covered most production failure modes. Inspect a new provider's payloads with <a href="https://webhook.site" target="_blank">webhook.site</a> first, then test your real handler on localhost with {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} before deploying.
