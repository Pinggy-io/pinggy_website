---
title: "n8n Telegram Integration with Pinggy"
description: "With Pinggy, we can connect a Telegram bot to n8n running on our own computer. Pinggy gives n8n the public HTTPS URL that Telegram needs, so the Telegram Trigger node can register its webhook and the bot can reply, without deploying anything."
date: 2025-07-23T14:15:25+05:30
lastmod: 2026-12-05T14:15:25+05:30
draft: false
tags: ["n8n", "Telegram", "automation", "Pinggy", "webhook"]
categories: ["Automation", "Workflow", "Bot Development"]
og_image: "images/n8n_telegram_integration_with_pinggy/n8n_workflow_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAibjhuIFRlbGVncmFtIEludGVncmF0aW9uIHdpdGggUGluZ2d5IiwKICAiZGVzY3JpcHRpb24iOiAiV2l0aCBQaW5nZ3ksIHdlIGNhbiBjb25uZWN0IGEgVGVsZWdyYW0gYm90IHRvIG44biBydW5uaW5nIG9uIG91ciBvd24gY29tcHV0ZXIuIFBpbmdneSBnaXZlcyBuOG4gdGhlIHB1YmxpYyBIVFRQUyBVUkwgdGhhdCBUZWxlZ3JhbSBuZWVkcywgc28gdGhlIFRlbGVncmFtIFRyaWdnZXIgbm9kZSBjYW4gcmVnaXN0ZXIgaXRzIHdlYmhvb2sgYW5kIHRoZSBib3QgY2FuIHJlcGx5LCB3aXRob3V0IGRlcGxveWluZyBhbnl0aGluZy4iLAogICJzdGVwIjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ3JlYXRlIGEgVGVsZWdyYW0gYm90IiwKICAgICAgInRleHQiOiAiT3BlbiBAQm90RmF0aGVyIGluIFRlbGVncmFtLCBzZW5kIC9uZXdib3QsIHBpY2sgYSBuYW1lIGFuZCBhIHVzZXJuYW1lLCBhbmQgY29weSB0aGUgYm90IHRva2VuLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJFeHBvc2UgbjhuIHdpdGggUGluZ2d5IiwKICAgICAgInRleHQiOiAiUnVuIHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDo1Njc4IHFyQGZyZWUucGluZ2d5LmlvIHRvIGdldCBhIHB1YmxpYyBIVFRQUyBVUkwgZm9yIHBvcnQgNTY3OC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiU3RhcnQgbjhuIHdpdGggdGhlIFBpbmdneSBVUkwiLAogICAgICAidGV4dCI6ICJTdGFydCBuOG4gd2l0aCBOOE5fV0VCSE9PS19VUkwgc2V0IHRvIHRoZSBQaW5nZ3kgVVJMLCB1c2luZyBEb2NrZXIgKG44bmlvL244bikgb3IgbnBtLCBhbmQgb3BlbiBodHRwOi8vbG9jYWxob3N0OjU2NzguIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkFkZCB0aGUgVGVsZWdyYW0gVHJpZ2dlciBub2RlIiwKICAgICAgInRleHQiOiAiSW4gYSBuZXcgd29ya2Zsb3csIGFkZCBhIFRlbGVncmFtIFRyaWdnZXIgbm9kZSBzZXQgdG8gdHJpZ2dlciBvbiBNZXNzYWdlIGFuZCBjcmVhdGUgYSBUZWxlZ3JhbSBjcmVkZW50aWFsIHdpdGggdGhlIGJvdCB0b2tlbi4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiTGV0IG44biByZWdpc3RlciB0aGUgd2ViaG9vayIsCiAgICAgICJ0ZXh0IjogIkNsaWNrIEV4ZWN1dGUgc3RlcCBvciBFeGVjdXRlIHdvcmtmbG93LiBuOG4gY2FsbHMgc2V0V2ViaG9vayB3aXRoIGl0cyB0ZXN0IFVSTCBhbmQgYSBzZWNyZXQgdG9rZW4sIHNvIHRoZXJlIGlzIG5vIG5lZWQgdG8gY2FsbCBzZXRXZWJob29rIGJ5IGhhbmQuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkFkZCBhIHJlcGx5IG5vZGUiLAogICAgICAidGV4dCI6ICJBZGQgYSBUZWxlZ3JhbSBub2RlIHdpdGggUmVzb3VyY2UgTWVzc2FnZSwgT3BlcmF0aW9uIFNlbmQgTWVzc2FnZSwgQ2hhdCBJRCB7eyAkanNvbi5tZXNzYWdlLmNoYXQuaWQgfX0gYW5kIGEgcmVwbHkgdGV4dC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiVGVzdCBhbmQgcHVibGlzaCIsCiAgICAgICJ0ZXh0IjogIkNsaWNrIEV4ZWN1dGUgd29ya2Zsb3csIHNlbmQgL3N0YXJ0IHRvIHRoZSBib3QsIGNoZWNrIHRoZSByZXBseSwgdGhlbiBwdWJsaXNoIHRoZSB3b3JrZmxvdyBzbyBpdCB1c2VzIHRoZSBwcm9kdWN0aW9uIFVSTC4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "n8n_telegram_integration_with_pinggy/n8n_workflow_banner.webp" "n8n Telegram Integration with Pinggy" >}}

A Telegram bot is one of the easiest front ends for an automation: {{< link href="https://n8n.io" >}}n8n{{< /link >}} takes each message, runs it through a workflow and answers in {{< link href="https://telegram.org" >}}Telegram{{< /link >}}.

The catch shows up when n8n runs on your own computer. Telegram only sends webhooks to a public HTTPS URL, and `http://localhost:5678` is neither, so the usual fix is a server, a domain and a TLS certificate before you can even test the bot.

This guide shows how we can skip that with {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}}. One SSH command gives the local n8n a public HTTPS URL, and n8n registers the webhook with Telegram by itself.

{{< llm-context >}}To connect Telegram to a local n8n with Pinggy - run `ssh -p 443 -R0:localhost:5678 qr@free.pinggy.io` to get a public HTTPS URL, start n8n with `docker run -it --rm --name n8n -p 5678:5678 -e N8N_WEBHOOK_URL="https://<pinggy-url>" -v n8n_data:/home/node/.n8n n8nio/n8n`, add a Telegram Trigger node with the bot token from @BotFather and click Execute workflow; n8n calls setWebhook itself.{{< /llm-context >}}

{{% tldr %}}

**Quick Setup Guide**
- Create a Telegram bot with BotFather (`/newbot`) and copy its token
- Expose n8n with Pinggy: `ssh -p 443 -R0:localhost:5678 qr@free.pinggy.io`
- Start n8n with the Pinggy URL: `N8N_WEBHOOK_URL="https://<your-pinggy-url>" n8n start`, or the Docker image `n8nio/n8n`
- Add a Telegram Trigger node and a credential with the bot token
- Click **Execute workflow**: n8n calls `setWebhook` itself, so don't call it by hand
- Reply with a Telegram node, Chat ID `{{ $json.message.chat.id }}`
- Send `/start` to the bot to test, then publish the workflow
- <a target="_blank" href="https://n8n.io/workflows/">Browse n8n workflow templates</a>

**Popular Use Cases**
- Automated customer support replies
- Notifications and alerts from other services
- Collecting form answers or reports in a chat
- Sending data to a CRM or a spreadsheet
- AI chatbots and assistants

{{% /tldr %}}

## Why integrate Telegram with n8n?

The Telegram Bot API is free, and n8n turns it into nodes on a canvas, so a chat message can start a workflow that calls other services and answers in the same chat.

**Real-time communication** - Telegram pushes each message to n8n as soon as it's sent, which suits alerts and support questions.

**Rich media support** - A bot can send images, documents, locations and buttons, not just text.

**Visual automation** - n8n builds the logic out of nodes, with a Code node for steps that need JavaScript or Python.

## Setting up Your Development Environment

### Prerequisites

Make sure you have the following installed and set up on your system:

- **Docker** (recommended for n8n) - Check with: `docker -v`
- **Node.js** between 20.19 and 24.x, only if you install n8n with npm - Check with: `node -v`
- **SSH client** (for Pinggy tunneling) - Available by default on macOS, Linux and Windows 10 and later
- **Telegram Bot Token**
  You'll create a bot with {{< link href="https://t.me/botfather" >}}@BotFather{{< /link >}} and copy its token to connect it with n8n.

### Creating your Telegram bot

Every Telegram integration starts with creating a bot through BotFather:

- Open Telegram and search for "BotFather" (@BotFather)
  {{< image "how_to_set_up_and_test_telegram_bot_webhook/start_chat_with_god_bot.webp" "Bot Father Chat" >}}
- Start a conversation and send the command `/newbot`
  {{< image "how_to_set_up_and_test_telegram_bot_webhook/newbot_chat.webp" "newbot" >}}
- Follow the instructions to name your bot and pick a username that ends in `bot`
  {{< image "how_to_set_up_and_test_telegram_bot_webhook/bot_name.webp" "name" >}}
- BotFather replies with an API token that looks like: `123456789:ABCDefGhIJKlmNoPQRsTUVwxyZ`
  {{< image "how_to_set_up_and_test_telegram_bot_webhook/bot_token.png" "bot token" >}}

Treat the token like a password. If it leaks, send `/token` to BotFather for a new one.

## Exposing n8n with Pinggy for webhook integration

n8n serves plain HTTP on port 5678, but Telegram's `setWebhook` only accepts HTTPS. {{< link href="https://pinggy.io" >}}Pinggy{{< /link >}} fixes that with one command:

```bash
ssh -p 443 -R0:localhost:5678 qr@free.pinggy.io
```

   {{< ssh_command >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:5678 qr@free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:5678 qr@free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:5678 qr@free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:5678 qr@free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:5678 qr@free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:5678 qr@free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:5678 qr@free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:5678 qr@free.pinggy.io\"}}}"
{{</ ssh_command >}}

Pinggy prints an HTTPS URL that forwards to your local n8n (`qr@` adds a QR code). Keep this terminal open, because closing it ends the tunnel.

{{< image "n8n_telegram_integration_with_pinggy/pinggy_tunnel.webp" "pinggy tunnel" >}}

The screenshot shows an older URL format. A free tunnel lasts 60 minutes and gets a new URL each time, so restart n8n with the new URL too. A Pinggy Pro {{< link href="/docs/persistent_subdomain/" newtab=false >}}persistent subdomain{{< /link >}} keeps the same URL.

The benefits of using Pinggy include:

- **Instant setup** - No account, no config file, no DNS record
- **Automatic HTTPS** - Pinggy handles the TLS certificate
- **Request inspection** - The {{< link href="/docs/http_tunnels/web_debugger/" newtab=false >}}web debugger{{< /link >}} shows each request Telegram sends
- **No downloads required** - Works with the SSH client you already have

## Installing n8n Locally

Start n8n with the Pinggy URL in the `N8N_WEBHOOK_URL` environment variable, so the Telegram Trigger node registers the public HTTPS address instead of `localhost`. The older `WEBHOOK_URL` still works but is deprecated since n8n 2.35.0.

### Option 1: Using npm

npm only has the n8n 2.x line. n8n 3.0 and later ship as Docker images, so use Option 2 for the current release.

1. Install n8n globally:

```bash
npm install n8n -g
```

2. Start n8n with your Pinggy URL:

```bash
N8N_WEBHOOK_URL="https://your-pinggy-url" n8n start
```

> **Important**: Replace `https://your-pinggy-url` with the URL Pinggy printed. Without it, n8n registers a `localhost` URL and Telegram refuses it with `An HTTPS URL must be provided for webhook`.

{{< image "n8n_telegram_integration_with_pinggy/n8n_running_on_pinggy_url.webp" "n8n running on pinggy url" >}}

### Option 2: Using Docker

Create a volume first, so your workflows and credentials survive a restart:

```bash
docker volume create n8n_data

docker run -it --rm --name n8n \
  -p 5678:5678 \
  -e N8N_WEBHOOK_URL="https://your-pinggy-url" \
  -v n8n_data:/home/node/.n8n \
  n8nio/n8n
```

Then open `http://localhost:5678` and set up the owner account n8n asks for the first time.

## Configuring the Telegram integration in n8n

With the tunnel and n8n running, set up the bot inside n8n:

### Adding the Telegram Trigger node

1. Create a new workflow in n8n
2. Add a "Telegram Trigger" node and set **Trigger On** to **Message**

{{< image "n8n_telegram_integration_with_pinggy/on_message_selection_on_telegram.webp" "telegram trigger node" >}}

3. In **Credential to connect with**, create a new credential

4. Paste your bot token from BotFather as the **Access Token** and save. n8n tests the connection and shows "Connection tested successfully"

{{< image "n8n_telegram_integration_with_pinggy/save_the_telegram_token.webp" "create new credential" >}}

The node's **Webhook URLs** section should now show your Pinggy address, not `localhost`:

{{< image "n8n_telegram_integration_with_pinggy/showing_pinggy_webhook_url.webp" "showing pinggy webhook url" >}}

5. Close the node. n8n saves the workflow on its own as you edit

{{< image "n8n_telegram_integration_with_pinggy/first_node_of_telegram.webp" "first node of telegram" >}}

### Connect Telegram Bot to Webhook

n8n connects the bot for you. When you click **Execute step** or **Execute workflow**, the Telegram Trigger node calls Telegram's `setWebhook` with its **Test URL**:

{{< image "n8n_telegram_integration_with_pinggy/webhook_url_copied.webp" "webhook url" >}}

```
https://your-pinggy-url/webhook-test/<workflow-id>/webhook
```

The node also sends a secret token with `setWebhook` and answers `403 Provided secret is not valid` to any request without it, so a hand-made `setWebhook?url=...` call breaks the trigger. If you made one, click **Execute workflow** again.

To check what Telegram has on file, open this in a browser:

```
https://api.telegram.org/bot<your_bot_token>/getWebhookInfo
```

`url` should match the Test URL, and `last_error_message` shows why a delivery failed.

### Add Response Node

Now add a simple reply. Add a Telegram node after the trigger:

1. **Resource**: Message
2. **Operation**: Send Message
3. **Chat ID**: `{{ $json.message.chat.id }}` (switch the field to **Expression** first)
4. **Text**: "Hello, your message was received!"

{{< image "n8n_telegram_integration_with_pinggy/adding_2_node.webp" "telegram response node setup" >}}

n8n adds "This message was sent automatically with n8n" to each reply unless you turn off **Append n8n Attribution** under **Additional Fields**.

### Testing the workflow

Now test the whole flow:

1. **Execute the workflow** - Click **Execute workflow** so n8n starts listening on the Test URL
2. **Test with your bot** - Open Telegram and send `/start` to your bot
3. **Verify the response** - You should recieve "Hello, your message was received!"
4. **Check n8n execution** - Back in n8n, see the data each node handled

{{< image "n8n_telegram_integration_with_pinggy/execute_automation.webp" "executing workflow" >}}
{{< image "n8n_telegram_integration_with_pinggy/test_the_automation.webp" "testing the automation" >}}

The Test URL only works while the editor is listening. To keep the bot answering, click **Publish**: n8n then registers the **Production URL** with Telegram, and its runs show in the workflow's **Executions** tab. Telegram keeps one webhook per bot, so testing again moves it back to the Test URL; n8n's docs suggest a second bot for testing.

## Conclusion

Pinggy gives a local n8n the HTTPS URL Telegram insists on, and n8n registers the webhook from there. Start with teh reply workflow above, then swap the reply node for what your bot should really do.
