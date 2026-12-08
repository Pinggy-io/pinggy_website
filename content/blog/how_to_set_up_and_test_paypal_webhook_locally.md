---
 title: "How to Set Up and Test PayPal Webhook Locally" 
 description: "With Pinggy, we can test PayPal webhooks on localhost without deploying anything. We run a small Node.js listener, give it a public HTTPS URL with one command, subscribe that URL in a PayPal sandbox app and send test events with the Webhooks simulator."
 date: 2025-12-25T10:00:00+05:30
 lastmod: 2026-12-05T10:00:00+05:30
 tags: ["paypal", "webhook", "API", "Pinggy", "localhost"]
 schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmcvIiwKICAiQHR5cGUiOiAiSG93VG8iLAogICJuYW1lIjogIkhvdyB0byBTZXQgVXAgYW5kIFRlc3QgUGF5UGFsIFdlYmhvb2sgTG9jYWxseSIsCiAgImRlc2NyaXB0aW9uIjogIldpdGggUGluZ2d5LCB3ZSBjYW4gdGVzdCBQYXlQYWwgd2ViaG9va3Mgb24gbG9jYWxob3N0IHdpdGhvdXQgZGVwbG95aW5nIGFueXRoaW5nLiBXZSBydW4gYSBzbWFsbCBOb2RlLmpzIGxpc3RlbmVyLCBnaXZlIGl0IGEgcHVibGljIEhUVFBTIFVSTCB3aXRoIG9uZSBjb21tYW5kLCBzdWJzY3JpYmUgdGhhdCBVUkwgaW4gYSBQYXlQYWwgc2FuZGJveCBhcHAgYW5kIHNlbmQgdGVzdCBldmVudHMgd2l0aCB0aGUgV2ViaG9va3Mgc2ltdWxhdG9yLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9ob3dfdG9fc2V0X3VwX2FuZF90ZXN0X3BheXBhbF93ZWJob29rX2xvY2FsbHkvcGF5cGFsX3dlYmhvb2tfYmFubmVyLndlYnAiLAogICJzdGVwIjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiTG9nIGluIHRvIHRoZSBQYXlQYWwgRGV2ZWxvcGVyIERhc2hib2FyZCwgb3BlbiBBcHBzICYgQ3JlZGVudGlhbHMgaW4gU2FuZGJveCBtb2RlIGFuZCBjcmVhdGUgYW4gYXBwIG9yIHVzZSB0aGUgRGVmYXVsdCBBcHBsaWNhdGlvbi4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiQ3JlYXRlIGEgbG9jYWwgd2ViaG9vayBsaXN0ZW5lciB3aXRoIE5vZGUuanMgYW5kIEV4cHJlc3MgdGhhdCBrZWVwcyB0aGUgcmF3IHJlcXVlc3QgYm9keSBhbmQgYW5zd2VycyBldmVyeSBldmVudCB3aXRoIEhUVFAgMjAwLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJFeHBvc2UgdGhlIGxpc3RlbmVyIHdpdGggUGluZ2d5IHVzaW5nIHRoZSBjb21tYW5kOiBzc2ggLXAgNDQzIC1SMDpsb2NhbGhvc3Q6MzAwMCBxckBmcmVlLnBpbmdneS5pbyIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJJbiB0aGUgc2FuZGJveCBhcHAncyBXZWJob29rcyBzZWN0aW9uLCBjbGljayBBZGQgV2ViaG9vaywgZW50ZXIgdGhlIFBpbmdneSBVUkwgd2l0aCB0aGUgL3dlYmhvb2svcGF5cGFsIHBhdGgsIHBpY2sgdGhlIGV2ZW50cyBhbmQgc2F2ZS4gTm90ZSB0aGUgV2ViaG9vayBJRC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiU2VuZCBhIG1vY2sgZXZlbnQgZnJvbSB0aGUgUGF5UGFsIFdlYmhvb2tzIHNpbXVsYXRvciwgdGhlbiBtYWtlIGEgc2FuZGJveCB0cmFuc2FjdGlvbiB0byByZWNlaXZlIHJlYWwgdGVzdCBldmVudHMuIgogICAgfQogIF0KfQo8L3NjcmlwdD4K"
 draft: false 
 og_image: "images/how_to_set_up_and_test_paypal_webhook_locally/paypal_webhook_banner.webp"
 outputs:
  - HTML
  - AMP
---

{{< image "how_to_set_up_and_test_paypal_webhook_locally/paypal_webhook_banner.webp" "Set Up and Test PayPal Webhook Locally" >}}

Most apps that take payments with {{< link href="https://www.paypal.com/" >}}PayPal{{< /link >}} need to know what happens after checkout: a capture completes, a refund goes through, a buyer opens a dispute or a subscription renews. PayPal tells your server about each of these with a webhook.

The trouble starts on a laptop. PayPal only posts to a public HTTPS URL on port 443, so the usual workaround is to deploy every small change to a staging server, trigger a sandbox payment and read the logs there.

This guide shows how we can test PayPal webhooks on our own machine with [Pinggy](https://pinggy.io), which gives a local server a public HTTPS URL with one command.

{{< llm-context >}}To test PayPal webhooks locally with Pinggy - run a Node.js/Express listener with `node paypal_webhook.js` (port 3000, route /webhook/paypal), then in a new terminal run `ssh -p 443 -R0:localhost:3000 qr@free.pinggy.io` to get a public HTTPS URL, add `<URL>/webhook/paypal` under Webhooks in a PayPal sandbox app, and send a mock event from https://developer.paypal.com/dashboard/webhooksSimulator/.{{< /llm-context >}}

{{% tldr %}}

**PayPal Webhooks Explained**
- HTTPS POST notifications for payment events like `PAYMENT.CAPTURE.COMPLETED` and `CHECKOUT.ORDER.APPROVED`
- Used to track payment status, refunds, disputes and subscriptions
- PayPal only delivers to a public HTTPS listener on port 443

**Quick Setup Guide**
- Log in at <a href="https://developer.paypal.com/" target="_blank">developer.paypal.com</a> and open a sandbox app
- Run a webhook listener (Node.js and Express) on port 3000
- Expose it with Pinggy:
```bash
ssh -p 443 -R0:localhost:3000 qr@free.pinggy.io
```
- Add the Pinggy URL under **Webhooks** in the sandbox app
- Send a mock event from the <a href="https://developer.paypal.com/dashboard/webhooksSimulator/" target="_blank">PayPal Webhooks simulator</a>

**Why Use Webhooks?**
- Get payment confirmations without polling the API
- Handle payments that complete later, such as pending ones
- Hear about refunds, disputes and subscription changes, including ones started outside your app
- Needed for a reliable production PayPal integration

{{% /tldr %}}

## Understanding PayPal Webhooks

PayPal webhooks are HTTPS callbacks that tell your application when an event happens on a PayPal app. Instead of polling the API, your server gets a message for each completed payment, refund, dispute or subscription cycle, including a refund someone issues from the paypal.com dashboard.

Each message is a POST request with a JSON body holding the event type, the event ID and a `resource` object with the payment details. Your listener must answer with a 2xx code. If it doesn't, or PayPal can't connect, PayPal retries up to 25 times over 3 days, then marks the delivery as failed.

Common webhook events you'll want to handle include:

- **PAYMENT.CAPTURE.COMPLETED** - Payment successfully captured
- **CHECKOUT.ORDER.APPROVED** - Customer approved the payment
- **PAYMENT.CAPTURE.REFUNDED** - Payment was refunded
- **BILLING.SUBSCRIPTION.ACTIVATED** - Subscription became active
- **CUSTOMER.DISPUTE.CREATED** - Customer opened a dispute

## Prerequisites

Before getting started, ensure you have the following:

- A {{< link href="https://developer.paypal.com/" >}}PayPal Developer account{{< /link >}} (free to create)
- Node.js 18 or newer, since the current Express 5 release needs it
- Basic familiarity with Express.js or a similar web framework
- A terminal with `ssh`, which ships with macOS, Linux and Windows 10 and later

## Step 1: Set Up Your PayPal Developer Account

First, open the PayPal Developer Dashboard and pick the sandbox app that will own the webhook:

1. Go to {{< link href="https://developer.paypal.com/" >}}developer.paypal.com{{< /link >}} and log in with your PayPal account
2. Open **Apps & Credentials**
3. Make sure the toggle at the top is set to **Sandbox**
4. New accounts already have a **Default Application** under **REST API apps**. Use it, or click **Create App**, give the app a name and create it

The app page shows a **Client ID** and a **Secret**, which your code exchanges for an access token when it calls PayPal's APIs. Keep the secret out of your repository.

The sandbox moves fake money between test accounts. PayPal creates a personal buyer account and a business seller account for you, under **Testing Tools > Sandbox Accounts**.

## Step 2: Create a Local Webhook Listener Server

Next, create a server that receives the events. This Node.js and Express listener logs each one and keeps the raw request body, which a signature check needs:

```javascript
import express from "express";
import bodyParser from "body-parser";

const app = express();
const PORT = 3000;

// IMPORTANT: PayPal needs raw body for signature verification
app.use(
  bodyParser.json({
    verify: (req, res, buf) => {
      req.rawBody = buf.toString();
    },
  })
);

app.post("/webhook/paypal", async (req, res) => {
  const headers = req.headers;
  const event = req.body;

  console.log("📩 PayPal Webhook Event Received");
  console.log("Event Type:", event.event_type);
  console.log("Event ID:", event.id);
  console.log("Full Payload:", JSON.stringify(event, null, 2));

  // Handle different event types
  switch (event.event_type) {
    case "PAYMENT.CAPTURE.COMPLETED":
      const captureAmount = event.resource?.amount;
      console.log(`💰 Payment completed: ${captureAmount?.value} ${captureAmount?.currency_code}`);
      break;
    case "CHECKOUT.ORDER.APPROVED":
      console.log(`✅ Order approved: ${event.resource?.id}`);
      break;
    case "PAYMENT.CAPTURE.REFUNDED":
      const refundAmount = event.resource?.amount;
      console.log(`↩️ Refund processed: ${refundAmount?.value} ${refundAmount?.currency_code}`);
      break;
    case "CUSTOMER.DISPUTE.CREATED":
      console.log(`⚠️ Dispute created: ${event.resource?.dispute_id}`);
      break;
    default:
      console.log(`Unhandled event type: ${event.event_type}`);
  }

  res.status(200).send("OK");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

Save this code as `paypal_webhook.js` and initialize your project:

```bash
npm init -y
npm install express body-parser
```

Add `"type": "module"` to your `package.json` to enable ES modules, then run the server:

```bash
node paypal_webhook.js
```

Your webhook listener is now running at `http://localhost:3000/webhook/paypal`.


{{< image "how_to_set_up_and_test_paypal_webhook_locally/server_running_on_port_3000.webp" "Your webhook listener on 3000" >}}

## Step 3: Expose Your Localhost with Pinggy

Pinggy gives the server on port 3000 a public HTTPS URL with one SSH command, with no install and no account. Leave the Node.js server running, open a new terminal and run:

{{< ssh_command >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:3000 qr@free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:3000 qr@free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:3000 qr@free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:3000 qr@free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:3000 qr@free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:3000 qr@free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:3000 qr@free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:3000 qr@free.pinggy.io\"}}}"
{{</ ssh_command >}}

{{< image "how_to_set_up_and_test_paypal_webhook_locally/pinggy_command.webp" "Pinggy Command" >}}

Pinggy prints a public HTTPS URL, such as `https://abcd-12-34-56-78.run.pinggy-free.link`, plus a QR code because of the `qr@` part of the command.

{{< image "how_to_set_up_and_test_paypal_webhook_locally/pinggy_public_url.webp" "Pinggy terminal output with the public URL and QR code for a PayPal webhook listener on port 3000" >}}

The screenshots show an older URL format; the steps are the same. Your webhook endpoint is that URL plus the route: `https://abcd-12-34-56-78.run.pinggy-free.link/webhook/paypal`.

A free tunnel lasts 60 minutes and gets a new URL each time it starts, so after a restart you edit the webhook URL in PayPal. A {{< link href="/docs/persistent_subdomain/" newtab=false >}}persistent subdomain{{< /link >}} on Pinggy Pro keeps the same URL.

## Step 4: Configure Webhook in PayPal

Now that you have a public URL, configure it in your PayPal sandbox application:

1. Go to your {{< link href="https://developer.paypal.com/dashboard/applications/sandbox" >}}PayPal Developer Dashboard{{< /link >}}
2. Click on your sandbox application
3. Scroll down to the **Webhooks** section
4. Click **Add Webhook**
5. Enter your Pinggy URL with the endpoint path: `https://abcd-12-34-56-78.run.pinggy-free.link/webhook/paypal`
6. Select the events you want, or **All Events**. For this guide, select:
   - `PAYMENT.CAPTURE.COMPLETED`
   - `CHECKOUT.ORDER.APPROVED`
   - `PAYMENT.CAPTURE.REFUNDED`
   - `CUSTOMER.DISPUTE.CREATED`
7. Click **Save**

The webhook shows up in the list with a **Webhook ID**. An app can have up to 10 webhook URLs, and the pencil icon edits a URL when the tunnel changes.

Note the Webhook ID, because signature checks need it. Either post the event, the Webhook ID and the `paypal-transmission-*` headers to the `/v1/notifications/verify-webhook-signature` endpoint, or check the signature yourself with the `paypal-cert-url` certificate and a CRC32 of the raw body. Without a check, anyone who finds the URL can send fake payment events.

{{< image "how_to_set_up_and_test_paypal_webhook_locally/paypal_webhooks.webp" "Configure Webhook in PayPal" >}}

## Step 5: Test with PayPal's Webhook Simulator

PayPal's Webhooks simulator posts a mock event to any HTTPS listener on port 443, with no transaction behind it.

1. Open the {{< link href="https://developer.paypal.com/dashboard/webhooksSimulator/" >}}PayPal Webhooks simulator{{< /link >}} and log in
2. Enter your webhook URL: `https://abcd-12-34-56-78.run.pinggy-free.link/webhook/paypal`
3. Pick an event type from the list, such as **Payment capture completed**, and leave the API version at 1.0
4. Click **Send Test**

The simulator queues the event, and it usually arrives within a minute.

{{< image "how_to_set_up_and_test_paypal_webhook_locally/paypal_webhooks_simulator.webp" "Paypal Webhook Simulator" >}}

Check your terminal where the Node.js server is running. You should see log output showing the received webhook event:

```
📩 PayPal Webhook Event Received
Event Type: PAYMENT.CAPTURE.COMPLETED
Event ID: WH-7Y7254563A4550640-11V2185806837105M
Full Payload: { ... }
💰 Payment completed: 57.00 USD
```

The Pinggy terminal also shows a `POST 200 OK /webhook/paypal` line for the request. If you don't recieve anything, check that the URL ends in `/webhook/paypal` and the tunnel is still running.

**Note:** Mock events don't belong to any app and can't be checked with the `verify-webhook-signature` endpoint. If you check signatures yourself, their Webhook ID is the string `WEBHOOK_ID`. After that, make a payment with your sandbox buyer account in an integration that uses the app to get real sandbox events.

{{< image "how_to_set_up_and_test_paypal_webhook_locally/pinggy_public_url_logs.webp" "Pinggy Public Url Logs" >}}

{{< image "how_to_set_up_and_test_paypal_webhook_locally/webhooks_response.webp" "Paypal Response" >}}

## Conclusion

With [Pinggy](https://pinggy.io) giving your laptop a public HTTPS URL, you can test PayPal webhooks without deploying anything: mock events from the simulator first, then real sandbox payments. Add signature checks before you go live, and see teh {{< link href="https://developer.paypal.com/api/rest/webhooks/" >}}PayPal Webhooks documentation{{< /link >}} for managing webhooks through the API.

