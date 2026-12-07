---
 title: "How to Set Up and Test Discord Bot Webhook" 
 description: "With Pinggy, we can test a Discord bot webhook from our own laptop. We create a webhook with a bot, send messages to a channel from a small Flask server, and give Discord a public HTTPS URL for slash command interactions, without deploying anything."
 date: 2025-06-10T10:00:00+05:30
 lastmod: 2026-12-05T10:00:00+05:30
 tags: ["discord bot", "webhook", "API", "bot development", "Pinggy", "localhost"]
 schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmcvIiwKICAiQHR5cGUiOiAiSG93VG8iLAogICJuYW1lIjogIkhvdyB0byBTZXQgVXAgYW5kIFRlc3QgRGlzY29yZCBCb3QgV2ViaG9vayIsCiAgImRlc2NyaXB0aW9uIjogIldpdGggUGluZ2d5LCB3ZSBjYW4gdGVzdCBhIERpc2NvcmQgYm90IHdlYmhvb2sgZnJvbSBvdXIgb3duIGxhcHRvcC4gV2UgY3JlYXRlIGEgd2ViaG9vayB3aXRoIGEgYm90LCBzZW5kIG1lc3NhZ2VzIHRvIGEgY2hhbm5lbCBmcm9tIGEgc21hbGwgRmxhc2sgc2VydmVyLCBhbmQgZ2l2ZSBEaXNjb3JkIGEgcHVibGljIEhUVFBTIFVSTCBmb3Igc2xhc2ggY29tbWFuZCBpbnRlcmFjdGlvbnMsIHdpdGhvdXQgZGVwbG95aW5nIGFueXRoaW5nLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9ob3dfdG9fc2V0X3VwX2FuZF90ZXN0X2Rpc2NvcmRfYm90X3dlYmhvb2svaG93X3RvX3NldF91cF9hbmRfdGVzdF9kaXNjb3JkX2JvdF93ZWJob29rX2Jhbm5lci53ZWJwIiwKICAic3RlcCI6IFsKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJ0ZXh0IjogIkNyZWF0ZSBhIERpc2NvcmQgc2VydmVyIGFuZCBhIHRleHQgY2hhbm5lbCBmb3Igd2ViaG9vayBtZXNzYWdlcywgdGhlbiB0dXJuIG9uIERldmVsb3BlciBNb2RlIGFuZCBjb3B5IHRoZSBjaGFubmVsIElELiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJ0ZXh0IjogIkNyZWF0ZSBhbiBhcHBsaWNhdGlvbiBpbiB0aGUgRGlzY29yZCBEZXZlbG9wZXIgUG9ydGFsLCByZXNldCBhbmQgY29weSB0aGUgYm90IHRva2VuLCBhbmQgYWRkIHRoZSBib3QgdG8geW91ciBzZXJ2ZXIgd2l0aCB0aGUgTWFuYWdlIFdlYmhvb2tzIHBlcm1pc3Npb24gKHBlcm1pc3Npb25zIGludGVnZXIgNTM2ODcwOTEyKS4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAidGV4dCI6ICJDcmVhdGUgYSB3ZWJob29rIHdpdGggUE9TVCBodHRwczovL2Rpc2NvcmQuY29tL2FwaS92MTAvY2hhbm5lbHMvPENIQU5ORUxfSUQ+L3dlYmhvb2tzIGFuZCB0aGUgaGVhZGVyIEF1dGhvcml6YXRpb246IEJvdCA8Qk9UX1RPS0VOPiwgdGhlbiBidWlsZCB0aGUgVVJMIGh0dHBzOi8vZGlzY29yZC5jb20vYXBpL3dlYmhvb2tzLzxpZD4vPHRva2VuPi4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAidGV4dCI6ICJSdW4gYSBzbWFsbCBQeXRob24gRmxhc2sgc2VydmVyIG9uIHBvcnQgODAwMCB0aGF0IGZvcndhcmRzIFBPU1QgL3NlbmQgcmVxdWVzdHMgdG8gdGhlIERpc2NvcmQgd2ViaG9vayBVUkwuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgInRleHQiOiAiRXhwb3NlIHRoZSBsb2NhbCBzZXJ2ZXIgd2l0aCBQaW5nZ3k6IHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDo4MDAwIGZyZWUucGluZ2d5LmlvIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgInRleHQiOiAiU2VuZCBhIHRlc3QgbWVzc2FnZSB0byB0aGUgUGluZ2d5IFVSTCB3aXRoIGN1cmwgYW5kIGNoZWNrIHRoYXQgaXQgYXBwZWFycyBpbiB0aGUgRGlzY29yZCBjaGFubmVsLiIgfQogIF0KfQo8L3NjcmlwdD4K"
 draft: false 
 og_image: "images/how_to_set_up_and_test_discord_bot_webhook/how_to_set_up_and_test_discord_bot_webhook_banner.webp"
 outputs:
  - HTML
  - AMP
---

{{< image "how_to_set_up_and_test_discord_bot_webhook/how_to_set_up_and_test_discord_bot_webhook_banner.webp" "Setting up Discord Bot Webhook" >}}

Discord webhooks are the simplest way to get messages from your own code into a Discord channel, and the same idea works the other way when Discord calls your server for slash commands.

The annoying part is testing. Your Flask app runs on `localhost:8000`, but Discord can't reach your laptop, so every change means a deploy before you can test it.

This guide shows how we can set up and test a Discord bot webhook locally with [Pinggy](https://pinggy.io), which gives `localhost` a public HTTPS URL with one command.

{{< llm-context >}}To set up and test a Discord bot webhook with Pinggy - create a webhook with `curl -X POST "https://discord.com/api/v10/channels/<CHANNEL_ID>/webhooks" -H "Authorization: Bot <BOT_TOKEN>" -H "Content-Type: application/json" -d '{"name": "My Webhook"}'`, run a Flask server on port 8000 (`python discord_webhook.py`), then in a new terminal run `ssh -p 443 -R0:localhost:8000 free.pinggy.io` to get a public HTTPS URL and POST to `https://<public-url>/send`.{{< /llm-context >}}

{{% tldr %}}

**Discord Bot Webhooks Explained**
- An incoming webhook is a URL that posts messages into one channel
- Webhook events and the Interactions Endpoint URL go the other way: Discord calls your server
- No bot connection has to stay open to post a message

**Quick Setup Guide**
- Create a Discord server and channel for webhook messages
- Create a Discord application and add its bot with the Manage Webhooks permission
- Create a webhook using the Discord API:
```bash
curl -X POST "https://discord.com/api/v10/channels/<CHANNEL_ID>/webhooks" \
     -H "Authorization: Bot <BOT_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{"name": "My Webhook"}'
```
- Run a webhook server (Python and Flask) that sends messages
- Expose it with Pinggy:
```bash
ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io
```
- Test by sending a message to your public URL

**Why Use Webhooks?**
- Post messages with just a URL, no OAuth flow and no bot login
- Set a custom name and avatar on each message
- Connect CI jobs, monitoring and other services in a few lines
- Discord counts rate limits per webhook

{{% /tldr %}}

## Understanding Discord Bot Webhooks

Discord's {{< link href="https://discord.com/developers/docs/platform/webhooks" >}}webhook docs{{</ link >}} describe two kinds of webhooks that work in opposite directions. An **incoming webhook** is a URL tied to one channel: you POST a message to it, and the message shows up in that channel. **Webhook events** go the other way: Discord POSTs to a public URL on your server when something happens in your app.

Incoming webhooks are the part most people want first:

- **Simple integration**: an external service posts messages with a plain HTTP request, no OAuth flow
- **Customizable appearance**: each message can set its own `username` and `avatar_url`
- **No login**: once the webhook exists, its URL is all you need, so treat that URL like a password
- **Per-webhook rate limits**: Discord counts rate limits per webhook

## Step 1: Create a Discord Server and Channel

First, you need a Discord server with a channel where webhook messages will be sent:

1. Open Discord and click the "+" button on the left sidebar

{{< image "how_to_set_up_and_test_discord_bot_webhook/add_a_server.webp" "Add a Discord server" >}}
2. Select "Create My Own" and then "For me and my friends"

{{< image "how_to_set_up_and_test_discord_bot_webhook/create_your_server.webp" "Create your own server" >}}
{{< image "how_to_set_up_and_test_discord_bot_webhook/for_me_and_my_friend.webp" "For me and my friends option" >}}

3. Give your server a name and click "Create"

{{< image "how_to_set_up_and_test_discord_bot_webhook/customize_your_server.webp" "Customize your server" >}}

4. Create a new channel by clicking the "+" icon next to "TEXT CHANNELS"

{{< image "how_to_set_up_and_test_discord_bot_webhook/create_channel.webp" "Create a new channel" >}}

5. Name your channel (for example, "webhooks-channel") and click "Create Channel"

{{< image "how_to_set_up_and_test_discord_bot_webhook/create_channel_and get_the_channel_id.webp" "Create channel and get channel ID" >}}

Discord hides IDs until Developer Mode is on, so turn it on to copy the channel ID:

1. Go to User Settings (gear icon), then Advanced
2. Enable "Developer Mode"

{{< image "how_to_set_up_and_test_discord_bot_webhook/on_developer_mode.webp" "Enable Developer Mode" >}}

3. Right-click on your channel and select "Copy Channel ID"

{{< image "how_to_set_up_and_test_discord_bot_webhook/copy_channel_id.webp" "Copy channel ID" >}}

Right-click the server icon to copy the server ID the same way. It matches the webhook's `guild_id` later.

{{< image "how_to_set_up_and_test_discord_bot_webhook/copy_server_id.webp" "Copy server ID" >}}

## Step 2: Create a Discord Application and Bot

Next, create a Discord application. Its bot is what calls the API to create the webhook:

1. Go to the {{< link href="https://discord.com/developers/applications" >}}Discord Developer Portal{{</ link >}}

2. Click "New Application" and name your app

{{< image "how_to_set_up_and_test_discord_bot_webhook/create_new_app.webp" "Create new application" >}}
{{< image "how_to_set_up_and_test_discord_bot_webhook/create_new_app_name_window.webp" "Name your application" >}}

3. Open the "Bot" tab. New apps get a bot user by default, so there is no "Add Bot" button to click anymore

{{< image "how_to_set_up_and_test_discord_bot_webhook/bot_inside_app.webp" "The Bot tab of a Discord application" >}}

4. Under "Token", click "Reset Token" and copy the new token. Discord shows a token only once, so store it somewhere safe

{{< image "how_to_set_up_and_test_discord_bot_webhook/bot_token.webp" "Copy your bot token" >}}

5. Scroll down to "Bot Permissions" and tick "Manage Webhooks". The permissions integer becomes `536870912`

{{< image "how_to_set_up_and_test_discord_bot_webhook/bot_permission.webp" "Bot permissions with Manage Webhooks selected" >}}

6. Go to "OAuth2", and under "Client information" copy the Client ID

{{< image "how_to_set_up_and_test_discord_bot_webhook/client_id.webp" "Copy the Client ID" >}}
7. Add the bot to your server by opening this URL in your browser, with your Client ID in place of `YOUR_CLIENT_ID`:

```bash
https://discord.com/oauth2/authorize?client_id=YOUR_CLIENT_ID&scope=bot&permissions=536870912
```

Pick your server under "Add to server", click "Continue" and follow the prompts to authorize the bot. This needs the Manage Server permission, which you have on your own server.

{{< image "how_to_set_up_and_test_discord_bot_webhook/oauth_window.png" "Discord's authorization screen for adding the bot to a server" >}}

## Step 3: Create a Discord Webhook Using the API

With the bot in your server, ask the API to create a webhook in your channel:

Using cURL:

```bash
curl -X POST "https://discord.com/api/v10/channels/<CHANNEL_ID>/webhooks" \
     -H "Authorization: Bot <BOT_TOKEN>" \
     -H "Content-Type: application/json" \
     -d '{"name": "My Webhook"}'
```

Replace `<CHANNEL_ID>` with your channel ID and `<BOT_TOKEN>` with your bot token. The `v10` in the path pins the API version. The name can be 1 to 80 characters, and Discord rejects any name that contains `discord` or `clyde`.

The response is the new webhook object:

```json
{
  "id": "1234567890123456789",
  "type": 1,
  "guild_id": "9876543210987654321",
  "channel_id": "9876543210987654321",
  "user": {...},
  "name": "My Webhook",
  "avatar": null,
  "token": "abcdefghijklmnopqrstuvwxyz",
  "application_id": "1122334455667788990",
  "url": "https://discord.com/api/webhooks/1234567890123456789/abcdefghijklmnopqrstuvwxyz"
}
```

`type: 1` means an incoming webhook, and `application_id` is your app, because your bot created it. The `url` field holds the webhook URL, and you can also build it from the `id` and `token`:

`https://discord.com/api/webhooks/<webhook_id>/<webhook_token>`

For example: `https://discord.com/api/webhooks/1234567890123456789/abcdefghijklmnopqrstuvwxyz`

{{< image "how_to_set_up_and_test_discord_bot_webhook/message_comming_ss.webp" "Creating the webhook with Postman" >}}

## Step 4: Create a Local Webhook Server

Next, run a small server that takes a message over HTTP and passes it on to Discord. Here's one in Python and Flask:

```python
import logging
import os

import requests
from flask import Flask, request, jsonify

app = Flask(__name__)
logging.basicConfig(level=logging.INFO)

# Your Discord webhook URL, read from the environment so it stays out of the code
WEBHOOK_URL = os.environ["DISCORD_WEBHOOK_URL"]

@app.route('/send', methods=['POST'])
def send_message():
    data = request.get_json(silent=True)

    if not data or 'content' not in data:
        return jsonify({'error': 'Missing content'}), 400

    # Prepare webhook payload
    payload = {
        "content": data['content'],
        "username": data.get('username', 'Webhook Bot'),
    }
    if data.get('avatar_url'):
        payload["avatar_url"] = data['avatar_url']

    # Send to Discord
    response = requests.post(WEBHOOK_URL, json=payload, timeout=10)
    logging.info(f"Sent message to Discord. Response: {response.status_code}")

    if response.status_code == 204:
        return jsonify({'status': 'success'})
    return jsonify({'status': 'error', 'discord_response': response.text}), 500

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)
```

Discord answers a webhook message with `204 No Content` unless you add `?wait=true`, which is why the code checks for 204.

Save this code as `discord_webhook.py` and install the packages:

`pip install flask requests`

Then run it with your webhook URL:

```bash
export DISCORD_WEBHOOK_URL="https://discord.com/api/webhooks/<webhook_id>/<webhook_token>"
python discord_webhook.py
```

{{< image "how_to_set_up_and_test_discord_bot_webhook/code_running_on_8000.webp" "Flask server running on port 8000" >}}

This gives you an endpoint at `http://localhost:8000/send` that takes POST requests and forwards them to your Discord webhook.

## Step 5: Expose Your Localhost with Pinggy

To call this server from outside your machine, it needs a public URL. Pinggy gives it one with a single command:

1. Open a new terminal and run:

   ```
   ssh -p 443 -R0:localhost:8000 qr@free.pinggy.io
   ```
    {{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:8000 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:8000 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8000 free.pinggy.io\"}}}"
{{</ ssh_command >}}

   The `qr@` prefix also prints a QR code of the URL.

2. Pinggy prints a public HTTPS URL for your server, such as `https://abcd-12-34-56-78.run.pinggy-free.link`

{{< image "how_to_set_up_and_test_discord_bot_webhook/pinggy_public_url.webp" "Pinggy public URL" >}}

This URL now points to your local webhook server and works from anywhere on the internet. The screenshot shows an older URL format; the steps are the same. A free tunnel lasts 60 minutes and gets a new random URL each time it starts. A {{< link href="/docs/persistent_subdomain/" newtab=false >}}persistent subdomain{{< /link >}} on Pinggy Pro keeps the same URL.

## Step 6: Test Your Webhook Integration

Now check that the whole chain works:

1. Send a test message to your server through the Pinggy URL, with cURL or Postman:

```bash
curl -X POST "https://abcd-12-34-56-78.run.pinggy-free.link/send" \
     -H "Content-Type: application/json" \
     -d '{"content": "Hello from my webhook!", "username": "Test Bot"}'
```

{{< image "how_to_set_up_and_test_discord_bot_webhook/send_message_using_postman_to_discord_channel.webp" "Send message using Postman" >}}

2. Check your Discord channel for the message

{{< image "how_to_set_up_and_test_discord_bot_webhook/discord_ss_to_show_bot_message.webp" "The test message from the webhook in the Discord channel" >}}
3. Check that your Flask terminal logs `Sent message to Discord. Response: 204`

If the message shows up in your channel, the webhook works. If you get a 500 instead, `discord_response` holds Discord's error.

## Discord Outgoing Webhooks

So far, messages went from your code into Discord through an incoming webhook. Discord can also send HTTP requests to your server, and this is where a public URL on your laptop matters most.

### Understanding Discord Outgoing Webhooks

Discord sends two kinds of requests to a URL you configure:

1. **Interactions**: when someone uses your app's slash commands, buttons, select menus or modals, Discord POSTs the interaction to your **Interactions Endpoint URL**
2. **Webhook events**: such as a user authorizing your app or buying an entitlement, Discord POSTs the event to your **Webhook Events URL**

Ordinary server activity, such as new messages, only comes through a Gateway connection with a running bot.

### Setting Up an Outgoing Webhook Endpoint

To receive interactions from Discord, you need to:

1. Create an endpoint in your server that accepts POST requests
2. Verify every request's signature, so you only act on requests that really come from Discord
3. Configure your Discord application to send interactions to this endpoint

Here's a Flask endpoint that answers Discord's `PING` and a slash command. Add it to `discord_webhook.py`:

```python
@app.route('/discord-interactions', methods=['POST'])
def discord_interactions():
    # Get the request data
    data = request.get_json()

    # Log the incoming event
    logging.info(f"Received Discord interaction: {data.get('type')}")

    # Handle different interaction types
    if data.get('type') == 1:  # PING
        return jsonify({
            "type": 1  # Respond with PONG
        })
    elif data.get('type') == 2:  # APPLICATION_COMMAND
        # Handle slash command
        command_name = data.get('data', {}).get('name')

        # Respond to the command
        return jsonify({
            "type": 4,  # CHANNEL_MESSAGE_WITH_SOURCE
            "data": {
                "content": f"You used the /{command_name} command!"
            }
        })

    # Default response
    return jsonify({"error": "Unknown interaction type"}), 400
```

Discord expects a reply within 3 seconds.

### Configuring Your Discord Application

To have Discord send interactions to your server:

1. Go to your application in the Discord Developer Portal
2. Open the "General Information" page
3. Set "Interactions Endpoint URL" to your public endpoint (for example, `https://abcd-12-34-56-78.run.pinggy-free.link/discord-interactions`) and click "Save Changes"

{{< image "how_to_set_up_and_test_discord_bot_webhook/interactions_endpoint_url.webp" "The Interactions Endpoint URL field on the General Information page of a Discord application" >}}

*Screenshot: {{< link href="https://discord.com/developers/docs/interactions/overview" >}}Discord developer docs{{</ link >}}.*

When you save, Discord sends a `PING` that must get a `PONG` back, and checks that your endpoint rejects bad signatures, so add the signature check below first. Webhook events are set up the same way on the "Webhooks" page.

### Why Pinggy is Essential for Testing

Discord has to reach your endpoint over the public internet, both when you save the URL and on every slash command. With Pinggy, those requests land on the Flask app on your laptop, so you can change the code, restart it and try again with no deploy in between. Pinggy's {{< link href="/docs/http_tunnels/web_debugger/" newtab=false >}}web debugger{{< /link >}} also shows each request Discord sent, with its headers and body (add `-L4300:localhost:4300` to the ssh command and open `http://localhost:4300`), which helps when a signature check fails and you need to see what you actually recieve.

### Implementing Webhook Security

Discord signs every interaction with your app's public key, found on the "General Information" page as "Public Key". Install PyNaCl with `pip install pynacl`, then check the signature before handling the request:

```python
from nacl.signing import VerifyKey
from nacl.exceptions import BadSignatureError

PUBLIC_KEY = os.environ["DISCORD_PUBLIC_KEY"]
verify_key = VerifyKey(bytes.fromhex(PUBLIC_KEY))

@app.route('/discord-interactions', methods=['POST'])
def discord_interactions():
    # Get the signature and timestamp from the headers
    signature = request.headers.get('X-Signature-Ed25519', '')
    timestamp = request.headers.get('X-Signature-Timestamp', '')

    # Get the raw request body
    body = request.data.decode('utf-8')

    # Verify the signature, and reject anything that fails
    try:
        verify_key.verify(f"{timestamp}{body}".encode(), bytes.fromhex(signature))
    except (BadSignatureError, ValueError):
        return jsonify({"error": "Invalid request signature"}), 401

    # Process the verified request
    data = request.get_json()

    # Handle interaction types as before...
```

Put this check in front of the `PING` and slash command handling from before. A missing or malformed signature also gets a `401`, which matters because Discord keeps sending invalid signatures to test your endpoint and removes the URL if one gets through.

## Conclusion

An incoming webhook lets any script post to a Discord channel with one HTTP request, and an Interactions Endpoint URL lets Discord call your code back. With [Pinggy](https://pinggy.io) giving `localhost` a public URL, you can build and debug both on your own machine and deploy teh same code once it works.

For embeds, files and threads, see the {{< link href="https://discord.com/developers/docs/resources/webhook" >}}Discord webhook documentation{{</ link >}}.
