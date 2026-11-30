---
 title: "How to Set Up and Test Telegram Bot Webhook" 
 description: "Set up a Telegram bot webhook with setWebhook, a secret token and a Flask server, then test it from your own machine through a Pinggy tunnel. Covers allowed ports, getWebhookInfo and common delivery errors."
 date: 2025-05-22T10:00:00+05:30
 lastmod: 2026-11-28T10:00:00+05:30
 tags: ["Telegram", "webhook", "webhook testing", "bot development", "localhost"]
 schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmcvIiwKICAiQHR5cGUiOiAiSG93VG8iLAogICJuYW1lIjogIkhvdyB0byBTZXQgVXAgYW5kIFRlc3QgVGVsZWdyYW0gQm90IFdlYmhvb2siLAogICJkZXNjcmlwdGlvbiI6ICJTZXQgdXAgYSBUZWxlZ3JhbSBib3Qgd2ViaG9vayB3aXRoIHNldFdlYmhvb2sgYW5kIGEgc2VjcmV0IHRva2VuLCBydW4gYSBGbGFzayBzZXJ2ZXIgbG9jYWxseSwgZXhwb3NlIGl0IHdpdGggYSBQaW5nZ3kgdHVubmVsIGFuZCB0ZXN0IGRlbGl2ZXJ5IHdpdGggZ2V0V2ViaG9va0luZm8uIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2hvd190b19zZXRfdXBfYW5kX3Rlc3RfdGVsZWdyYW1fYm90X3dlYmhvb2svaG93X3RvX3NldF91cF9hbmRfdGVzdF90ZWxlZ3JhbV9ib3Rfd2ViaG9va19iYW5uZXIud2VicCIsCiAgInN0ZXAiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJDcmVhdGUgYSBUZWxlZ3JhbSBib3Qgd2l0aCBCb3RGYXRoZXIgKC9uZXdib3QpIGFuZCBjb3B5IGl0cyBBUEkgdG9rZW4uIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIldyaXRlIGEgbG9jYWwgRmxhc2sgd2ViaG9vayBzZXJ2ZXIgdGhhdCBjaGVja3MgdGhlIFgtVGVsZWdyYW0tQm90LUFwaS1TZWNyZXQtVG9rZW4gaGVhZGVyLCBsb2dzIGVhY2ggdXBkYXRlIGFuZCByZXBsaWVzIHdpdGggc2VuZE1lc3NhZ2UuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIkV4cG9zZSB0aGUgc2VydmVyIHdpdGggYSBQaW5nZ3kgdHVubmVsOiBzc2ggLXAgNDQzIC1SMDpsb2NhbGhvc3Q6ODAwMCBmcmVlLnBpbmdneS5pbyIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJSZWdpc3RlciB0aGUgUGluZ2d5IEhUVFBTIFVSTCB3aXRoIHRoZSBzZXRXZWJob29rIG1ldGhvZCwgaW5jbHVkaW5nIGEgc2VjcmV0X3Rva2VuLCBhbmQgdmVyaWZ5IGl0IHdpdGggZ2V0V2ViaG9va0luZm8uIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIlNlbmQgYSBtZXNzYWdlIHRvIHRoZSBib3QgYW5kIGNvbmZpcm0gdGhlIHNlcnZlciBsb2dzIHRoZSB1cGRhdGUgYW5kIHRoZSBib3QgcmVwbGllcy4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0Pgo="
 draft: false 
 og_image: "images/how_to_set_up_and_test_telegram_bot_webhook/how_to_set_up_and_test_telegram_bot_webhook_banner.webp"
 outputs:
  - HTML
  - AMP
---

{{< image "how_to_set_up_and_test_telegram_bot_webhook/how_to_set_up_and_test_telegram_bot_webhook_banner.webp" "A Telegram chat where a bot echoes Hello, bot!, above the path from Telegram through a Pinggy HTTPS URL to a Flask server on localhost:8000" >}}

A Telegram bot can either ask Telegram for new messages (long polling) or have Telegram post each update to a URL you register, which is a webhook. Webhooks need a public HTTPS address, and that's the awkward part when your bot is still running on your laptop. In this guide you'll write a small Flask server, expose it with [Pinggy](https://pinggy.io) using one command, register it with `setWebhook`, and check delivery with `getWebhookInfo`.

{{< llm-context >}}To set up a Telegram bot webhook with Pinggy - create a bot with @BotFather and copy its token, run a local server on port 8000 (`python telegram_webhook.py`), then in a new terminal run `ssh -p 443 -R0:localhost:8000 free.pinggy.io` to get a public HTTPS URL, and register it with `curl "https://api.telegram.org/bot<TOKEN>/setWebhook" -d "url=https://<public-url>/webhook" -d "secret_token=<SECRET>"`.{{< /llm-context >}}



{{% tldr %}}

**Telegram Bot Webhooks Explained**
- Real-time updates from Telegram to your server without polling
- Telegram pushes notifications directly when users interact with your bot
- More efficient than long polling for production bots

**Quick Setup Guide**
- Get API token from BotFather (`/newbot` command)
- Create webhook server (Python/Flask) to receive JSON updates
- Expose locally with Pinggy: 
```bash
ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io
```
- Register webhook with a secret token: 
```bash
curl "https://api.telegram.org/bot<TOKEN>/setWebhook" -d "url=https://your-pinggy-url/webhook" -d "secret_token=<SECRET>"
```
- Test by sending messages to your bot, and check `getWebhookInfo` if nothing arrives

**Why Use Webhooks?**
- Instant updates without constant API requests
- Lower server load and bandwidth usage
- Better user experience with immediate responses
- Easier scaling for high-traffic bots

{{% /tldr %}}

## Understanding Telegram Bot Webhooks

Telegram bots can receive messages and updates through two different mechanisms:

1. **Long Polling** - Your bot repeatedly asks Telegram's servers for new updates with `getUpdates`.
2. **Webhooks** - Telegram sends updates directly to your server via HTTPS POST requests.

While long polling is simpler to set up initially, webhooks offer significant advantages for production bots:

- **Efficiency**: No need to constantly query Telegram's servers
- **Real-time updates**: Immediate notification when users interact with your bot
- **Reduced server load**: Your server only works when there's an actual update

For webhooks to function properly, Telegram needs to be able to reach your server through a public HTTPS URL on port 443, 80, 88 or 8443. While a webhook is set, `getUpdates` stops working for that bot, so you can't run both at once. Telegram retries a failed delivery a few times and then gives up, and a Pinggy tunnel on port 443 fits all of this during development.

## Step 1: Create Your Telegram Bot

Before setting up a webhook, you need a Telegram bot and its API token:

- Open Telegram and search for "BotFather" (@BotFather). Check for the verified badge, since lookalike accounts exist.

{{< image "how_to_set_up_and_test_telegram_bot_webhook/start_chat_with_god_bot.webp" "Bot Father Chat" >}}
- Start a conversation and send the command `/newbot`
{{< image "how_to_set_up_and_test_telegram_bot_webhook/newbot_chat.webp" "newbot" >}}
- Follow the instructions to name your bot and create a username
{{< image "how_to_set_up_and_test_telegram_bot_webhook/bot_name.webp" "name" >}}
- BotFather will provide an API token that looks like: `123456789:ABCDefGhIJKlmNoPQRsTUVwxyZ` (this one is a placeholder)
{{< image "how_to_set_up_and_test_telegram_bot_webhook/bot_token.png" "bot token" >}}


Keep this token secure as it grants full access to control your bot. Put it in an environment variable rather than in code, and if it leaks, send `/revoke` to BotFather to get a new one.

## Step 2: Create a Local Webhook Server

Next, you'll need a server that can receive and process webhook updates from Telegram. Here's a simple example using {{< link href="https://www.python.org/" >}}Python{{< /link >}} and {{< link href="https://flask.palletsprojects.com/en/stable/" >}}Flask{{< /link >}}

```python
import hmac
import logging
import os

import requests
from flask import Flask, request, jsonify

app = Flask(__name__)
logging.basicConfig(level=logging.INFO)

TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
SECRET = os.environ["WEBHOOK_SECRET"]  # A-Z, a-z, 0-9, _ and - only


@app.route('/webhook', methods=['POST'])
def webhook():
    # Telegram repeats the secret_token you gave setWebhook in this header
    sent = request.headers.get('X-Telegram-Bot-Api-Secret-Token', '')
    if not hmac.compare_digest(sent, SECRET):
        return jsonify({'error': 'forbidden'}), 403

    update = request.get_json()
    logging.info(f"Update received: {update}")

    message = update.get('message')
    if message:
        chat_id = message['chat']['id']
        text = message.get('text', '')
        logging.info(f"Message from {chat_id}: {text}")
        requests.post(
            f"https://api.telegram.org/bot{TOKEN}/sendMessage",
            json={'chat_id': chat_id, 'text': f"You said: {text}"},
            timeout=10,
        )

    return jsonify({'status': 'ok'})


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8000)
```

Save this code as `telegram_webhook.py` and install the required packages:

```
pip install flask requests
```

Set the two environment variables and run the server:

```
export TELEGRAM_BOT_TOKEN=<YOUR_BOT_TOKEN>
export WEBHOOK_SECRET=choose-a-long-random-string
python telegram_webhook.py
```

{{< image "how_to_set_up_and_test_telegram_bot_webhook/python_code_is_running.webp" "python code" >}}

This creates a webhook endpoint at `http://localhost:8000/webhook` that rejects requests without your secret, logs incoming messages and echoes them back. The server listens on `127.0.0.1` because teh tunnel runs on the same machine, so nothing else on your network can reach it.

## Step 3: Expose Your Localhost with Pinggy

For Telegram to send webhooks to your server, it needs a public URL. During development, you can use Pinggy to expose your local server to the internet without complex configuration:

1. Open your terminal and run:

   ```
   ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io
   ```

   {{< ssh_command >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:8000 qr@free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:8000 qr@free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:8000 qr@free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:8000 qr@free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io\"}}}"
{{</ ssh_command >}}

{{< image "how_to_set_up_and_test_telegram_bot_webhook/pinggy_tunnel_command.webp" "pinggy command" >}}


2. Pinggy prints two public HTTPS URLs, one on `free.pinggy.net` and one on `run.pinggy-free.link`, and either works. They look like:
   `https://abcde-203-0-113-7.run.pinggy-free.link`

This URL now points to your local webhook server and can be accessed from anywhere, including Telegram's servers. The screenshots below show an older URL format; the steps are the same. A free tunnel lasts 60 minutes and gets a new URL every time it starts, so you have to run `setWebhook` again after each restart. [Pinggy Pro](https://pinggy.io/#prices) ($3/month, or $2.50/month billed yearly) keeps a persistent subdomain, which means one registration is enough.
{{< image "how_to_set_up_and_test_telegram_bot_webhook/pinggy_public_url.webp" "pinggy publiv url" >}}

## Step 4: Register Your Webhook with Telegram

Now you need to tell Telegram where to send updates for your bot. You can do this using the Telegram Bot API's `setWebhook` method:

Using cURL:

```bash
curl "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
     -d "url=https://abcde-203-0-113-7.run.pinggy-free.link/webhook" \
     -d "secret_token=choose-a-long-random-string" \
     -d "drop_pending_updates=true"
```

Replace `<YOUR_BOT_TOKEN>` with the token you received from BotFather, use your actual Pinggy URL, and use the same `secret_token` as `WEBHOOK_SECRET` in the server. `drop_pending_updates` discards messages queued while the bot was offline, which is what you want while testing.

If successful, Telegram will respond with:

```json
{
  "ok": true,
  "result": true,
  "description": "Webhook was set"
}
```
{{< image "how_to_set_up_and_test_telegram_bot_webhook/postman_call.png" "postman api call" >}}

To see what Telegram thinks of your webhook at any time, call `getWebhookInfo`:

```bash
curl "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo"
```

The response shows the registered `url`, `pending_update_count`, and, when delivery fails, `last_error_date` and `last_error_message`. A growing pending count means Telegram can't reach your server, usually because the tunnel stopped or the URL changed. Use `deleteWebhook` to switch back to long polling.


## Step 5: Test Your Webhook Integration

Now it's time to test if your webhook is working properly:

1. Open Telegram and find your bot (by the username you created)
2. Send a message to your bot
3. Check your local server's console output

You should see log entries showing the received update, including the message text and chat ID, and the bot should reply with `You said: ...`. If you see these logs, your webhook is working. Pinggy's [web debugger](/docs/http_tunnels/web_debugger/) also lists each request Telegram sent, so you can replay one without typing in Telegram again, and it helps you recieve fewer surprises.

Example log output:
```
INFO:root:Update received: {'update_id': 123456789, 'message': {'message_id': 1, 'from': {'id': 987654321, 'is_bot': False, 'first_name': 'User', 'language_code': 'en'}, 'chat': {'id': 987654321, 'first_name': 'User', 'type': 'private'}, 'date': 1625097600, 'text': 'Hello, bot!'}}
INFO:root:Message from 987654321: Hello, bot!
```

{{< image "how_to_set_up_and_test_telegram_bot_webhook/chat_with_pinggy_bot.webp" "chat with new pinggy bot" >}}
{{< image "how_to_set_up_and_test_telegram_bot_webhook/webhook_logs.webp" "webhook logs" >}}


## Enhancing Your Webhook Server

Once the basic webhook works, you can build on it:

1. **Handle commands**: Process messages that start with a slash (`/start`, `/help`).
2. **Filter updates**: Pass `allowed_updates` to `setWebhook`, for example `["message", "callback_query"]`, so your server only receives the types it handles. By default Telegram skips `chat_member` and reaction updates.
3. **Add rich media and buttons**: Send photos, documents or inline keyboards through the Bot API.
4. **Answer quickly**: Return 200 right away and do slow work in a background task, because Telegram treats a slow or failing response as a failed delivery and retries it.

If you'd rather not expose a public URL at all, `getUpdates` long polling still works, as long as no webhook is set.

## Conclusion

A Telegram webhook needs a public HTTPS URL, a secret token check and a `setWebhook` call, and a Pinggy tunnel lets you test all of it from your laptop. Use `getWebhookInfo` when updates stop arriving, re-register after each free tunnel restart or move to a Pro subdomain, and see [Telegram's Bot API documentation](https://core.telegram.org/bots/api) for the rest of the methods.
