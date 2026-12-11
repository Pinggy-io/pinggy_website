---
title: "Forward Ollama Port 11434 for Online Access: Complete Guide"
description: "Ollama only listens on localhost port 11434, so nothing outside your machine can reach it. With one Pinggy command we can give that port a public HTTPS URL and call our local models from any app or device, without touching the router or firewall."
date: 2025-09-18T15:00:00+05:30
lastmod: 2026-12-10T15:00:00+05:30
draft: false
tags: ["Ollama", "port forwarding", "tunneling", "remote access", "LLM Hosting"]
og_image: "images/forward_ollama_port_11434_online_access/forward_ollama_port_11434_online_access.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmcvIiwKICAiQHR5cGUiOiAiSG93VG8iLAogICJuYW1lIjogIkZvcndhcmRpbmcgT2xsYW1hIFBvcnQgMTE0MzQgZm9yIE9ubGluZSBBY2Nlc3MiLAogICJkZXNjcmlwdGlvbiI6ICJPbGxhbWEgb25seSBsaXN0ZW5zIG9uIGxvY2FsaG9zdCBwb3J0IDExNDM0LCBzbyBub3RoaW5nIG91dHNpZGUgeW91ciBtYWNoaW5lIGNhbiByZWFjaCBpdC4gV2l0aCBvbmUgUGluZ2d5IGNvbW1hbmQgd2UgY2FuIGdpdmUgdGhhdCBwb3J0IGEgcHVibGljIEhUVFBTIFVSTCBhbmQgY2FsbCBvdXIgbG9jYWwgbW9kZWxzIGZyb20gYW55IGFwcCBvciBkZXZpY2UsIHdpdGhvdXQgdG91Y2hpbmcgdGhlIHJvdXRlciBvciBmaXJld2FsbC4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvZm9yd2FyZF9vbGxhbWFfcG9ydF8xMTQzNF9vbmxpbmVfYWNjZXNzL2ZvcndhcmRfb2xsYW1hX3BvcnRfMTE0MzRfb25saW5lX2FjY2Vzcy53ZWJwIiwKICAic3RlcCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIkluc3RhbGwgT2xsYW1hIGFuZCBtYWtlIHN1cmUgdGhlIHNlcnZlciBpcyBydW5uaW5nIG9uIHBvcnQgMTE0MzQgKG9sbGFtYSBzZXJ2ZSkiCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiRG93bmxvYWQgYSBtb2RlbCB0byB0ZXN0IHdpdGg6IG9sbGFtYSBydW4gcXdlbjowLjViIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIkZvcndhcmQgcG9ydCAxMTQzNCB3aXRoIFBpbmdneTogc3NoIC1wIDQ0MyAtUjA6bG9jYWxob3N0OjExNDM0IC10IHFyQGZyZWUucGluZ2d5LmlvIFwidTpIb3N0OmxvY2FsaG9zdDoxMTQzNFwiLiBUaGUgSG9zdCByZXdyaXRlIHN0b3BzIE9sbGFtYSBmcm9tIGFuc3dlcmluZyA0MDMgRm9yYmlkZGVuLCBhbmQgYWRkaW5nIFwiazpteS1zZWNyZXQta2V5XCIgcmVxdWlyZXMgYSBiZWFyZXIga2V5LiIsCiAgICAgICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvZm9yd2FyZF9vbGxhbWFfcG9ydF8xMTQzNF9vbmxpbmVfYWNjZXNzL29sbGFtYV9yZXF1ZXN0X3Rocm91Z2hfcGluZ2d5LndlYnAiCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiVGVzdCB0aGUgcHVibGljIFVSTCB3aXRoIGN1cmwgaHR0cHM6Ly88eW91ci11cmw+L2FwaS90YWdzIGFuZCBhIFBPU1QgdG8gL2FwaS9nZW5lcmF0ZSIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJVc2UgdGhlIHB1YmxpYyBVUkwgYXMgdGhlIE9sbGFtYSBiYXNlIFVSTCBpbiB5b3VyIGFwcGxpY2F0aW9ucywgb3IgL3YxIGZvciBPcGVuQUktY29tcGF0aWJsZSBjbGllbnRzIgogICAgfQogIF0KfQo8L3NjcmlwdD4KCg=="
outputs:
  - HTML
  - AMP
---

{{< image "forward_ollama_port_11434_online_access/forward_ollama_port_11434_online_access.webp" "Forward Ollama Port 11434 for Online Access" >}}

Ollama listens on `127.0.0.1:11434` by default. That's fine for local use, but it means nothing outside your machine can reach it - not a teammate on a different device, not a web app on another server, not a mobile client. Forwarding port `11434` through a tunnel fixes that without touching your router or firewall.

{{< llm-context >}}To forward Ollama port 11434 with Pinggy - keep Ollama running (`ollama serve`, port 11434), then run `ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io "u:Host:localhost:11434"` to get a public HTTPS URL; without the Host rewrite Ollama answers 403.{{< /llm-context >}}

{{% tldr %}}

1. **Start Ollama Server**  
   - Ollama runs on port `11434` by default:  
     ```bash
     ollama serve
     ```

2. **Forward Port 11434 with Pinggy**  
   - Create secure tunnel for remote access:  
     ```bash
     ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io "u:Host:localhost:11434"
     ```

3. **Get Public URL**  
   - Access your Ollama API via the generated URL (e.g., `https://abcde-203-0-113-7.run.pinggy-free.link`).

4. **Test Remote Access**  
   - Verify API works remotely:  
     ```bash
     curl https://abcde-203-0-113-7.run.pinggy-free.link/api/tags
     ```

{{% /tldr %}}

## Why Forward Ollama Port 11434?

Ollama's localhost-only default is a reasonable security choice - you don't want an LLM API open to the internet without thinking about it first. But it becomes an obstacle the moment you need to call the API from somewhere else: a CI job, a collaborator's machine, a web app in staging, or a mobile prototype.

Forwarding via a tunnel keeps the model on your hardware: inference happens on your machine, and prompts pass through the tunnel instead of going to a cloud GPU provider. Compared to deploying to a hosted service, you also avoid per-token costs and model availability restrictions - run whatever you've pulled with `ollama pull`, not just what the platform supports.

## Prerequisites for Forwarding Ollama Port 11434

### Install and Configure Ollama
First, ensure Ollama is properly installed and configured:

1. **Download Ollama**: Visit {{< link href="https://ollama.com/" >}}ollama.com{{< /link >}} and install for your operating system
2. **Verify Installation**:  
   ```bash
   ollama --version
   ```
   {{< image "how_to_easily_share_ollama_api_and_open_webui_online/ollama_version.webp" "Verify Ollama installation" >}}

### Download Your First Model
Before forwarding the port, download a model to test with. `qwen:0.5b` (394 MB) is tiny, which is all we need here:
```bash
ollama run qwen:0.5b
```
{{< image "how_to_easily_share_ollama_api_and_open_webui_online/model_run_terminal.webp" "Download and run Ollama model" >}}

For more capable models, try:
```bash
ollama run qwen3.5:9b
# or Gemma 4, which also understands images and audio
ollama run gemma4:e4b
```

## Step-by-Step Guide: Forward Ollama Port 11434

{{< iframe src="https://www.youtube.com/embed/Zlwr4alUflo" title="Forward Ollama Port 11434 Tutorial" >}}

### Step 1: Start Ollama Server
Ensure Ollama is running on its default port:
```bash
ollama serve
```
Keep this terminal window open - Ollama needs to stay running to handle API requests. The desktop apps and the Linux installer already start the server, so if you see `bind: address already in use`, go straight to Step 2.

### Step 2: Create Secure Tunnel for Port 11434
Use Pinggy to create a secure tunnel that forwards port `11434`:
```bash
ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io "u:Host:localhost:11434"
```

{{< ssh_command >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\",\"cmd\":\"./pinggy -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\",\"cmd\":\"ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\",\"cmd\":\"ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io u:Host:localhost:11434\"}}}"
{{</ ssh_command >}}

**Understanding the Command**:
- `-p 443`: Uses HTTPS port for better firewall compatibility
- `-R0:localhost:11434`: Sends traffic from the public URL to your local port 11434
- `-t` and `qr@free.pinggy.io`: Connects to Pinggy's free server and shows a live view with a QR code of the URL
- `u:Host:localhost:11434`: Rewrites the `Host` header. Ollama answers `403 Forbidden` when the Host isn't a local name, so without it every call fails

{{< image "how_to_easily_share_ollama_api_and_open_webui_online/pinggy_tunnel_command_for_model.webp" "Create Pinggy tunnel for port 11434" >}}

Ollama has no login, so anyone with the URL can use or delete your models. Add a key before sharing it:
```bash
ssh -p 443 -R0:localhost:11434 -t qr@free.pinggy.io "u:Host:localhost:11434" "k:my-secret-key"
```
Requests without `Authorization: Bearer my-secret-key` then get `401`.

{{< image "forward_ollama_port_11434_online_access/ollama_request_through_pinggy.webp" "How a request reaches Ollama through a Pinggy tunnel: key check, Host rewrite, then the model's reply" >}}

### Step 3: Get Your Public URL
After running the command, Pinggy prints a public HTTPS URL like `https://abcde-203-0-113-7.run.pinggy-free.link`. It forwards all requests to your local Ollama server on port `11434`. Free tunnels close after 60 minutes.

{{< image "how_to_easily_share_ollama_api_and_open_webui_online/ollama_api_log_terminal.webp" "Ollama API accessible via public URL" >}}

## Testing Your Forwarded Ollama Port 11434

### Verify Ollama is Running Remotely
Once your tunnel is established, you can verify that Ollama is accessible through your forwarded port:

1. **Browser Verification**:
   Open your browser and navigate to the public URL provided by Pinggy (e.g., `https://abcde-203-0-113-7.run.pinggy-free.link`). On a free tunnel, browsers first get a Pinggy warning page; click **Enter site** and you should see `Ollama is running`, confirming that port `11434` is successfully forwarded.

   {{< image "how_to_easily_share_ollama_api_and_open_webui_online/ollama_api_test_local.webp" "Ollama running via forwarded port in browser" >}}

2. **Command Line Testing**:
   Test the API endpoints using curl commands:
   ```bash
   # Check if Ollama is responding
   curl https://abcde-203-0-113-7.run.pinggy-free.link/api/version

   # List available models
   curl https://abcde-203-0-113-7.run.pinggy-free.link/api/tags
   ```


3. **Test Model Inference**:
   Once you confirm Ollama is accessible, test actual model inference:
   ```bash
   curl -X POST https://abcde-203-0-113-7.run.pinggy-free.link/api/generate \
     -H "Content-Type: application/json" \
     -d '{"model": "qwen:0.5b", "prompt": "Hello, world!", "stream": false}'
   ```
   If you added a key, also pass `-H "Authorization: Bearer my-secret-key"`.

### Integration Testing
To test the forwarded Ollama API in your applications, follow these steps:

1. **Clone the test repository**: {{< link href="https://github.com/Moksh45/RunOllamaApi" >}}RunOllamaApi{{< /link >}}
2. **Install dependencies**: `npm install`
3. **Update the API URL**: Replace the URL in `main.js` with your Pinggy URL, keeping `/api/chat` at the end (e.g., `https://abcde-203-0-113-7.run.pinggy-free.link/api/chat`)
4. **Run the test**: `node main.js`

The script sends a prompt to `qwen:0.5b` through `/api/chat` and prints the reply. OpenAI SDKs work too: use your Pinggy URL plus `/v1` as the base URL.

## Adding Open WebUI to Your Forwarded Ollama Setup

If you want a browser UI on top of your forwarded API, Open WebUI pairs well with this setup:

### Quick Open WebUI Setup:
1. **Install Open WebUI**:
   ```bash
   docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui --restart always ghcr.io/open-webui/open-webui:main
   ```
2. **Forward WebUI Port**: `ssh -p 443 -R0:localhost:3000 free.pinggy.io`
3. **Access WebUI**: Use the generated URL to access your ChatGPT-like interface
4. **Connect to Ollama**: The Docker image already looks for Ollama at `host.docker.internal:11434`, which is your machine; for Open WebUI on another server, set `-e OLLAMA_BASE_URL=<your Pinggy URL>`

### Why Add Open WebUI

Open WebUI gives you a chat interface in the browser - useful for team members who don't want to write curl commands. It supports document uploads for RAG-style conversations and lets you switch between models without touching the terminal. Once the port is forwarded, you can share the WebUI URL with anyone and they get a usable interface to your local models without needing their own Ollama setup.

### Complete Setup

For detailed instructions on running both Ollama API and Open WebUI together, see: [How to Easily Share Ollama API and Open WebUI Online](/blog/how_to_easily_share_ollama_api_and_open_webui_online/).

## Conclusion

Forwarding port `11434` through Pinggy takes one command, and teh model never leaves your machine. Add a `k:` key before you share the URL. For a team or a long-running app, a Pinggy Pro token gives you a persistent subdomain with no 60-minute limit, so every client can recieve answers from the same URL.
