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
A webhook is just an HTTP POST that one server fires at another when something happens. Jeff Lindsay gave the pattern its name, and today it is how most SaaS products notify their users. When a push to GitHub starts a CI build, or a successful Stripe charge updates your database, a webhook is what carried the news.

The alternative is polling: your app keeps asking the other service whether anything changed. With a webhook the other service calls your app instead. You hear about events sooner, stop burning requests on empty answers, and write handlers that react to real activity. The burden shifts to you, though: you need a public HTTPS endpoint that can survive retries, duplicates and forged requests.

This guide walks through the HTTP mechanics of a webhook, builds a receiver that validates signatures and handles retries safely, and shows how to test it on localhost before deploying.

{{% tldr %}}

**What is a webhook?** An HTTP POST that a source system sends to your endpoint the moment a specific event occurs. The payload - usually JSON - describes what happened.

**Key concepts:**
- Webhooks push events. The provider calls your endpoint; your app doesn't poll the provider.
- Your endpoint must return `2xx` quickly: GitHub allows 10 seconds, Slack just 3. A slow or failed response counts as a failed delivery and most providers retry it.
- Verify the HMAC-SHA256 signature on every request before doing any work. Without it, anyone can post fake events to your endpoint.
- Handle events idempotently. Retries mean the same event can arrive more than once, so check its ID before acting.

**Useful tools for webhook development:**
- <a href="https://webhook.site" target="_blank">webhook.site</a> - inspect incoming payloads instantly without writing any code
- <a href="https://devtoollab.com/tools/webhook-receiver" target="_blank">DevToolLab Webhook Receiver</a> - another HTTPS endpoint for receiving and inspecting webhook requests without setting up a server
- [Pinggy](https://pinggy.io) - give your localhost server a public HTTPS URL with one SSH command for end-to-end local testing
- <a href="https://hookdeck.com" target="_blank">Hookdeck</a> - event gateway with filtering, replay, and fanout for production webhook infrastructure
- <a href="https://docs.github.com/en/webhooks" target="_blank">GitHub Webhooks</a> - clear examples of real headers and payloads

{{% /tldr %}}

## The Problem Webhooks Solve

Before webhooks, polling was how you noticed change outside your system: fire a `GET` every N seconds, compare the result to your last snapshot, and do something with anything new. It works, but the overwhelming majority of those requests are wasted.

Picture a payment processor. Your order service needs to know the moment a payment switches from `pending` to `succeeded` or `failed`. At one poll every 5 seconds, that is 17,280 requests a day, and almost every one says "nothing changed". You may still hit the payment API's rate limit, and you still learn about the change a few seconds late.

Webhooks reverse the direction. The payment processor hits your endpoint the instant the charge status changes. Your latency becomes a single HTTP round-trip, usually under a second. When nothing happens, you send nothing. The same pattern tells a warehouse about a new Shopify order, triggers a CI build on a GitHub push, and hands a user's message to your {{< link href="/blog/how_to_set_up_and_test_telegram_bot_webhook/" newtab=false >}}Telegram bot{{< /link >}}.

What you pay for that is a public HTTPS endpoint. Your server becomes the side accepting connections rather than opening them. That is also why local development is trickier: your laptop is not reachable from the internet by default.

## How a Webhook Works: The Full Lifecycle

{{< image "webhooks_explained/webhooks_full_lifecycle.webp" "Sequence diagram of one webhook delivery: the provider posts a signed event, the endpoint checks the signature, queues the event and returns 200 OK, a worker processes it once, and a failed delivery is retried with the same event ID" >}}

Registering a webhook with a provider like GitHub means giving it a URL, a shared secret and the event types you want (push events, pull requests, and so on). The URL is your webhook endpoint: an address on your server that accepts these calls, for example `https://example.com/webhook`.

When something happens, the provider assembles an HTTP POST with a JSON body that describes the event, signs it with HMAC-SHA256 using the shared secret, and posts it to your URL. Your server checks the signature, drops the payload into a queue for later processing, and answers `HTTP 200 OK`.

Once the provider sees a `2xx`, it marks the delivery as done. A slow response, a crash or any non-`2xx` status counts as a failure, and the next move depends on the provider. Stripe retries with exponential backoff for up to three days, Slack tries three times over a few minutes, and GitHub does not retry at all: failed deliveries are yours to redeliver.

That is the full loop: receive, verify, acknowledge, process later. The parts get interesting when something goes wrong.

## Anatomy of a Webhook HTTP Request

Every webhook is an ordinary HTTP POST. The headers the provider adds are what tell you it's a webhook, who sent it, and how to verify it.

### Request Headers

Providers each use their own header names, but the same four roles show up everywhere: a content type, a delivery ID for deduplication, an event type, and a signature for authentication.

GitHub sends, for example:

```
Content-Type: application/json
X-GitHub-Event: push
X-GitHub-Delivery: 72d3162e-cc78-11e3-81ab-4c9367dc0958
X-Hub-Signature-256: sha256=6f27acee78b4e87a93e06eed7b7697bffec3745d0f06d12db0eda8b75d86b8ce
```

`X-GitHub-Event` carries the event type. `X-GitHub-Delivery` is a unique GUID that stays the same across redeliveries, which makes it a good idempotency key. `X-Hub-Signature-256` holds the HMAC-SHA256 digest of the raw body with a `sha256=` prefix.

In GitHub's settings, choose `application/json` as the content type. If you leave the other option, `application/x-www-form-urlencoded`, the JSON arrives wrapped in a form field named `payload` and the receivers below won't read it.

Stripe follows a different convention but the same principle:

```
Content-Type: application/json
Stripe-Signature: t=1714123456,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a05bd539a34e0c2c545c1b4
```

The `Stripe-Signature` header combines a timestamp and the digest in one value. Because the timestamp is signed too, you can reject replays: if it is more than a few minutes old, fail the request even when the HMAC matches. Look only at the `v1` entries. There can be several during a secret rotation, and sandbox events include a fake `v0` that you must ignore.

Slack uses a similar approach:

```
Content-Type: application/json
X-Slack-Signature: v0=a2114d57b48eac39b9ad189dd8316235a7b4a8d21a10bd27519666489c69b503
X-Slack-Request-Timestamp: 1531420618
```

The `v0=` prefix names the signing scheme. Slack sends the timestamp apart in `X-Slack-Request-Timestamp` and signs `v0:{timestamp}:{body}` as the message, which gives the same replay protection as Stripe.

Having every vendor invent its own headers got old, so there is an open specification now: <a href="https://www.standardwebhooks.com/" target="_blank">Standard Webhooks</a>. It standardises the headers to `webhook-id`, `webhook-timestamp` and `webhook-signature` and signs `{id}.{timestamp}.{body}`, which lets one verification library handle every provider that adopts it.

### The Payload Body

The body is almost always `application/json`. Its structure varies by provider, and two shapes cover most cases.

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

The `type` says what happened, the `id` is your idempotency key, and `data.object` is the resource that changed. Stripe calls this a snapshot event. Newer Stripe integrations are encouraged to use thin events instead: they send only the event type and the related object's ID, and your code fetches the current object from the API.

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

In GitHub's case the event type is in `X-GitHub-Event: push` rather than the body, and the idempotency key is the `X-GitHub-Delivery` header.

## Building a Webhook Receiver

Whatever the language, the flow is identical: keep the raw body, verify the signature, reply `200 OK`, and move the real work to a background job.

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

`request.get_data()` hands back the raw bytes, which is exactly what the provider signed. Check the signature before touching JSON. We sent this server a properly signed event and got `200`. A wrong signature, a missing signature, and a valid signature over a body with a stray extra space all came back `403`.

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

Both examples load the secret from a `WEBHOOK_SECRET` environment variable, keeping it out of your repo. Scoping `express.raw()` to `/webhook` makes the body arrive as a `Buffer` rather than a parsed object. Don't place a global `app.use(express.json())` before that route. We tried it and every webhook returned `500` with `The "data" argument must be of type string or an instance of Buffer`, since the body had already been parsed into an object before signature verification ran.

## Securing Webhooks with HMAC Signatures

If you skip signature checks, your endpoint is just a `POST` route open to anyone on the internet. Anyone who learns the URL can send fabricated events: fake payment confirmations, fake repository activity, or whatever else your handler triggers.

HMAC-SHA256 verification closes that hole. HMAC (Hash-based Message Authentication Code) turns a message plus a shared secret into a digest. Without the secret you can't compute a valid digest for a new payload. The provider hashes the raw request body with the secret you set when registering the webhook and puts the digest in a header. Your receiver computes the same digest and compares the two.

Two details are easy to miss.

Use a timing-safe comparison. Normal string equality (`===` in JavaScript, `==` in Python) returns early on the first mismatched character. An attacker can time many requests with slightly wrong signatures and infer the real one byte by byte, which is a timing side-channel. `crypto.timingSafeEqual` in Node.js and `hmac.compare_digest` in Python run in constant time relative to where the difference is, so timing tells the attacker nothing.

Verify the raw body, not a parsed version. JSON parsers are free to normalize whitespace, reorder keys or rewrite numbers, and any of those changes the bytes. The signature covers the exact bytes the provider sent, so validate those before parsing. Never check a signature against a re-serialized object.

Stripe also embeds a timestamp in `Stripe-Signature` to block replays. It signs `{timestamp}.{raw_body}`, not just the body, and its libraries reject timestamps more than 300 seconds away from now by default. A captured request replayed after 5 minutes fails even with a correct HMAC.

## The Retry Problem and Idempotency

A delivery fails when your endpoint returns a non-`2xx` status or misses the timeout. Those timeouts are tight: 3 seconds for Slack and 10 for GitHub. After a failure, behavior varies:

- **Stripe** retries with exponential backoff for up to three days in live mode, and three times over a few hours in a sandbox.
- **Slack** retries three times: almost at once, after 1 minute and after 5 minutes, with an `x-slack-retry-num` header on each attempt.
- **GitHub** doesn't retry automatically. Failed deliveries stay in the webhook's log, and you can redeliver them by hand or through the REST API for 3 days.

Retries are where bugs hide. Suppose your server crashes halfway through an event. The provider marks the delivery failed and sends it again. On the second attempt your handler may run twice and duplicate something: two emails, two orders, two charges. Stripe also notes that endpoints can occasionally recieve the same event twice with no failure at all.

Idempotent handling is the answer. An idempotent operation produces the same result whether you run it once or ten times. For a webhook handler that means: check if the event was already processed, and if it was, return success without doing anything else.

Every event has a unique ID: `X-GitHub-Delivery` on GitHub, the `evt_...` value in Stripe's body, or `webhook-id` with Standard Webhooks. Save that ID in a table with a unique constraint and let the database reject duplicates:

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

The `PRIMARY KEY` makes the check atomic, and nesting it in the transaction makes it crash-safe: if `process_payload` throws, the insert rolls back with it, so a later retry will process the event instead of skipping it. External side effects such as sending email or calling another API can still occur twice; for those, use the downstream API's own idempotency key or a transactional outbox. We tested the code by crashing the first attempt partway, retrying, and sending the event a third time. The database ended up with exactly one order.

Keep event IDs around longer than the provider's retry window. Stripe can retry for three days and GitHub redeliveries can arrive up to 3 days later, so retain records for at least that period. A late retry that outlives your dedupe rows will be processed as new.

## Event Ordering Is Not Guaranteed

Most providers make no ordering promise, and retries break order further: an event whose first attempt failed can land after newer events. Stripe explicitly says events may not arrive in the order they were generated. A `payment_intent.payment_failed` can show up before the `payment_intent.created` it follows. A `customer.updated` can arrive before `customer.created`. Sorting by the `created` field doesn't fix it either, since Stripe stores it with whole-second precision and two events can share a timestamp.

The safer approach is to treat a webhook as a signal to fetch current state, not as the record itself. When `payment_intent.succeeded` arrives, call Stripe's API to read the PaymentIntent's current state instead of trusting the snapshot in the payload. Then your handler is correct regardless of delivery order, because it always reacts to the latest data. Stripe's thin events exist for this style of integration.

Ordering matters most for events that drive a sequential state machine: order status, payment status, subscription lifecycle. Events that report a self-contained fact without transitions (a comment was posted, a file was uploaded) are far less sensitive to order.

## Testing Webhooks Locally

During development your app runs on your machine, and GitHub or Stripe can't connect to `localhost:8000`. You need a public URL that forwards to your local process.

### Quick Payload Inspection with webhook.site

<a href="https://webhook.site" target="_blank">webhook.site</a> hands you a unique URL that records every request sent to it. Before writing any code, aim your provider's webhook at a webhook.site URL and look at the real headers and body shape. It's the quickest way to understand a provider you haven't worked with. <a href="https://devtoollab.com/tools/webhook-receiver" target="_blank">DevToolLab's Webhook Receiver</a> works the same way if you want another quick option.

### Full Local Development with Pinggy

To test your real handler end to end, you need a tunnel. {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} opens a secure SSH tunnel from a public URL to a local port with a single command.

Run the Flask server above on port `8000`, then open another terminal and run:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:8000 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Pinggy prints a public HTTPS URL like `https://abcd-12-34-56-78.run.pinggy-free.link`. Add your route (`/webhook`), put the full URL into GitHub's webhook settings or Stripe's dashboard, and events start arriving at your local server. You can exercise signature checks, retries and deduplication end to end without a staging deploy. On macOS, skip Flask's default port 5000: AirPlay Receiver binds it, and in our test it returned its own `403` before Flask ever saw the webhook.

Add `-L4300:localhost:4300` to the command and open `http://localhost:4300` to watch headers and bodies as they come in. In the screenshot below, the valid signature got `200` and the forged request got `403`:

{{< image "webhooks_explained/webhook_in_pinggy_web_debugger.webp" "Pinggy Web Debugger with two test webhooks sent to /webhook, one answered 200 OK and one 403 Forbidden, and the GitHub headers and JSON body of the first" >}}

Clicking Replay resends the same request, handy for testing duplicate-event handling.

Free tunnels last 60 minutes and get a new URL every time they start, so update the webhook URL after a restart or use a {{< link href="/docs/persistent_subdomain/" newtab=false >}}persistent subdomain{{< /link >}} on Pinggy Pro. Our guide on {{< link href="/blog/receive_and_test_webhooks_in_localhost/" newtab=false >}}receiving and testing webhooks on localhost{{< /link >}} goes deeper.

If your server runs on Node.js at port 3000, change `8000` to `3000` in the command.

### Hookdeck for Production-Grade Infrastructure

<a href="https://hookdeck.com" target="_blank">Hookdeck</a> sits in front of your server and adds a durable event queue, configurable retries, payload transformation and an inspection UI. If one webhook needs to fan out to several services, or you want to filter events before your handler sees them, Hookdeck does that in infrastructure and keeps your app code smaller.

### Svix for Sending Webhooks

<a href="https://www.svix.com" target="_blank">Svix</a> is the mirror image: if your product sends webhooks to customers, Svix provides delivery, retries, failure tracking and a portal where customers can manage endpoints. You get outbound webhooks without building a delivery pipeline.

## Webhooks vs. Polling vs. WebSockets

Webhooks push when something happens, polling pulls on a schedule. Pick based on event frequency and how much delay is acceptable.

Polling is reasonable when the source has no webhook support (lots of internal systems), when you want to control exactly when data is fetched, or when event volume is high enough that webhook overhead is a concern. It also avoids exposing a public endpoint when that is a security worry.

Reach for webhooks when you want near-real-time notification of external events, when events happen rarely enough that polling would mostly waste requests, and when the provider offers them (most modern SaaS APIs do).

WebSockets are for bidirectional, persistent, low-latency connections: chat, live collaboration, trading dashboards. A webhook is one-way (server to server) and stateless per delivery, so it can't stand in for WebSockets when you need streaming or two-way messaging.

Nor do webhooks replace the API. An API is how you request data; a webhook is how the other service notifies you. Most apps use both: the webhook says a payment changed, and an API call gets the details. Our guide on {{< link href="/blog/webhook_vs_api_differences_and_when_to_use_what/" newtab=false >}}webhooks vs APIs{{< /link >}} explains which to use when.

## Conclusion

On the wire, a webhook is just a POST with a JSON body and a signature header. Nail seperate details - raw body verification, timing-safe comparison, a fast `200` backed by a queue, and deduplication by event ID - and you cover most production failure modes. Start by inspecting a new provider's payloads with <a href="https://webhook.site" target="_blank">webhook.site</a>, then test your handler on localhost through {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} before shipping.
