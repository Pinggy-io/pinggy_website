---
title: "How Magnitude Runs LLMs Bigger Than Your Memory by Streaming From SSD"
description: "Magnitude is an open source inference engine that keeps a model's busiest weights in GPU memory and reads the rest from RAM and SSD, so we can run models far larger than our memory. Here is how it works, what the published speeds look like, and how to use it from another machine."
date: 2026-12-09T18:30:00+05:30
lastmod: 2026-12-09T18:30:00+05:30
draft: false
tags: ["Magnitude", "local LLM", "self-hosted AI", "open source", "Pinggy"]
og_image: "images/magnitude_run_llms_bigger_than_memory/magnitude_run_llms_bigger_than_memory_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIkhvdyBNYWduaXR1ZGUgUnVucyBMTE1zIEJpZ2dlciBUaGFuIFlvdXIgTWVtb3J5IGJ5IFN0cmVhbWluZyBGcm9tIFNTRCIsCiAgImRlc2NyaXB0aW9uIjogIk1hZ25pdHVkZSBpcyBhbiBvcGVuIHNvdXJjZSBpbmZlcmVuY2UgZW5naW5lIHRoYXQga2VlcHMgYSBtb2RlbCdzIGJ1c2llc3Qgd2VpZ2h0cyBpbiBHUFUgbWVtb3J5IGFuZCByZWFkcyB0aGUgcmVzdCBmcm9tIFJBTSBhbmQgU1NELCBzbyB3ZSBjYW4gcnVuIG1vZGVscyBmYXIgbGFyZ2VyIHRoYW4gb3VyIG1lbW9yeS4gSGVyZSBpcyBob3cgaXQgd29ya3MsIHdoYXQgdGhlIHB1Ymxpc2hlZCBzcGVlZHMgbG9vayBsaWtlLCBhbmQgaG93IHRvIHVzZSBpdCBmcm9tIGFub3RoZXIgbWFjaGluZS4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvbWFnbml0dWRlX3J1bl9sbG1zX2JpZ2dlcl90aGFuX21lbW9yeS9tYWduaXR1ZGVfcnVuX2xsbXNfYmlnZ2VyX3RoYW5fbWVtb3J5X2Jhbm5lci53ZWJwIiwKICAiYXV0aG9yIjogICAgeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiB9LAogICJwdWJsaXNoZXIiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTItMDlUMTg6MzA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0wOVQxODozMDowMCswNTozMCIsCiAgIm1haW5FbnRpdHlPZlBhZ2UiOiB7ICJAdHlwZSI6ICJXZWJQYWdlIiwgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL21hZ25pdHVkZV9ydW5fbGxtc19iaWdnZXJfdGhhbl9tZW1vcnkvIiB9LAogICJhcnRpY2xlU2VjdGlvbiI6ICJMb2NhbCBMTE1zIiwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJJbnRlcm1lZGlhdGUiLAogICJrZXl3b3JkcyI6ICJNYWduaXR1ZGUgaW5mZXJlbmNlIGVuZ2luZSwgcnVuIExMTSBsYXJnZXIgdGhhbiBWUkFNLCBleHBlcnQgc3RyZWFtaW5nIGZyb20gU1NELCBtaXh0dXJlIG9mIGV4cGVydHMsIGxvY2FsIExMTSwgT2xsYW1hIGFsdGVybmF0aXZlLCBEZWVwU2VlayBWNC4xIEZsYXNoIGxvY2FsbHksIHNoYXJlIGxvY2FsIExMTSBBUEkiLAogICJhYm91dCI6IFsKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiTWFnbml0dWRlIiwgImRlc2NyaXB0aW9uIjogIkFwYWNoZS0yLjAgaW5mZXJlbmNlIGVuZ2luZSB0aGF0IHNwcmVhZHMgYSBtb2RlbCBhY3Jvc3MgR1BVIG1lbW9yeSwgUkFNIGFuZCBTU0QuIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJNaXh0dXJlIG9mIGV4cGVydHMiLCAiZGVzY3JpcHRpb24iOiAiTW9kZWwgYXJjaGl0ZWN0dXJlIHdoZXJlIGEgcm91dGVyIGFjdGl2YXRlcyBhIGZldyBleHBlcnQgc3ViLW5ldHdvcmtzIHBlciB0b2tlbi4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIkV4cGVydCBzdHJlYW1pbmciLCAiZGVzY3JpcHRpb24iOiAiS2VlcGluZyByYXJlbHkgdXNlZCBleHBlcnRzIG9uIE5WTWUgYW5kIHByZWZldGNoaW5nIHRoZW0gYmVmb3JlIHRoZSBHUFUgbmVlZHMgdGhlbS4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlNwZWN1bGF0aXZlIGRlY29kaW5nIiwgImRlc2NyaXB0aW9uIjogIkEgc21hbGwgZHJhZnRlciBtb2RlbCBwcm9wb3NlcyB0b2tlbnMgdGhhdCB0aGUgbWFpbiBtb2RlbCB2ZXJpZmllcyBpbiBvbmUgcGFzcy4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBpbmdneSB0dW5uZWwiLCAiZGVzY3JpcHRpb24iOiAiUHVibGljIEhUVFBTIFVSTCBmb3IgYSBsb2NhbCBwb3J0IG92ZXIgYW4gb3V0Ym91bmQgU1NIIGNvbm5lY3Rpb24uIiB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "magnitude_run_llms_bigger_than_memory/magnitude_run_llms_bigger_than_memory_banner.webp" "A 249 GB model drawn as tiles split across a 24 GB GPU, 64 GB of RAM and an NVMe SSD, with arrows moving tiles up toward the GPU" >}}

<a href="https://github.com/magnitudedev/magnitude" target="_blank">Magnitude</a> v0.3.20 lists DeepSeek V4.1 Flash, a 552B-parameter model that takes 249 GB on disk, decoding at 15 tokens per second on a desktop with a 24 GB RTX 3090 and 64 GB of RAM. The weights are almost three times the size of that machine's memory. It doesn't get there by swapping. It keeps the parts of the model that are used most in VRAM, the next most used in RAM, and reads the rest straight off the NVMe drive, a little ahead of when the GPU needs them.

Magnitude is an Apache-2.0 inference engine written mostly in Rust, shipped as a desktop app, a headless CLI and a Docker image. The repo had 14.1k stars on December 9, 2026. It serves an OpenAI-compatible and an Anthropic-compatible API on port `10100`, so it slots in where Ollama or LM Studio would. For example, say we have that RTX 3090 box under a desk at home and want a coding agent on a laptop to use it, including when the laptop is somewhere else. The rest of this post follows that one machine.

{{% tldr %}}
1. **Big open models are sparse.** DeepSeek V4.1 Flash has 384 experts and runs 6 of them per token, so about 16B of its 552B parameters do work on any one token.
2. **Magnitude sorts experts into three tiers.** Shared layers and the busiest experts live in VRAM, the next tier in RAM, the rest on SSD. It predicts which experts come next and prefetches them.
3. **The published speeds are usable, with caveats.** On the 3090 box: 79 tok/s for a 66 GB model, 15 tok/s for the 249 GB one. These are Magnitude's own numbers at 2-bit quants.
4. **The API listens on `127.0.0.1:10100`** and is local-only by default. Other devices need network access turned on and an API key.
5. **A Pinggy tunnel needs two extra flags:** `u:Host:localhost:10100` so Magnitude accepts the request, and `k:<key>` because Magnitude treats everything arriving through the tunnel as a local, trusted caller.
{{% /tldr %}}

## Why a sparse model doesn't need all its weights in memory

Most of the large open-weight models released this year are mixture-of-experts (MoE) models. Each layer's feed-forward block is split into many small sub-networks called experts, and a router picks a handful of them for each token. If that is new, our post on [how mixture of experts works](/blog/what_is_mixture_of_experts_in_llm_models/) covers the idea.

The ratio is what matters here. Magnitude's benchmark page lists DeepSeek V4.1 Flash as 552B total parameters with 16B active, spread over 384 experts with 6 chosen per token. That is about 3% of the weights per token. Qwen 3.8 Flash Next is 180B total with 6B active, 10 of 512 experts. Magnitude's README rounds this to "only ~5% activate for each token".

A dense model reads every weight for every token, so every weight has to sit in fast memory. A sparse MoE doesn't. The attention layers, the router and a few shared experts are needed every time, but any single expert is idle for most tokens. And usage is not uniform: some experts fire far more often than others, especially within one kind of work like writing Python. That skew is what makes a cache worth having.

## How Magnitude splits a model across VRAM, RAM and SSD

When a model is bigger than the GPU, Magnitude places it in tiers. VRAM holds the shared layers and the most used experts. System RAM holds the next tier. Whatever is left stays in teh GGUF file on the SSD. On an Apple Silicon Mac the first two tiers are the same unified memory, so it is a two-tier split there.

{{< image "magnitude_run_llms_bigger_than_memory/magnitude_three_tiers.webp" "Three stacked tiers on an RTX 3090 desktop: GPU VRAM holds shared layers and the most used experts, system RAM the next most used, and the NVMe SSD every other expert, with arrows prefetching experts upward" >}}

The part that keeps it from crawling is prediction. On every token Magnitude guesses which experts are coming up and starts moving them from SSD to RAM to VRAM before the GPU asks. When the guess is right, the read has already happened. When it is wrong, the GPU waits on a disk read, and that wait is where a slow drive hurts.

Three details from the source and docs are worth knowing:

- **It is not swap.** The reads bypass the OS file cache: `O_DIRECT` on Linux, `F_NOCACHE` on macOS, `FILE_FLAG_NO_BUFFERING` on Windows, per <a href="https://github.com/magnitudedev/magnitude/blob/main/inference/docs/seismic/io.md" target="_blank">the I/O doc in the repo</a>. The engine decides what is in memory instead of leaving it to the kernel's page cache.
- **The SSD is only read.** Streaming weights doesn't write to the drive, so it adds no flash wear. A constantly swapping machine can't say the same.
- **There is a floor.** VRAM has to fit at least the active experts for the model. Below that the model is listed as "Doesn't fit" and can't be downloaded without `--force`.

Context is handled the same way. If a model's full context window doesn't fit, Magnitude serves the largest power of two that does and never goes under 32K, because a coding agent's system prompt and tool definitions eat most of anything smaller.

## What the published numbers say

Magnitude publishes decode speeds per model and machine on its <a href="https://magnitude.dev/benchmarks" target="_blank">benchmarks page</a>. These are for v0.3.20, dated December 7, 2026, at 64k context with speculative decoding on. Here is the hardest case on the page that has a full set of rows, the 249 GB DeepSeek V4.1 Flash file:

{{< image "magnitude_run_llms_bigger_than_memory/magnitude_deepseek_249gb_decode_speed.webp" "Bar chart of Magnitude decode speed for the 249 GB DeepSeek V4.1 Flash on seven machines, from 46 tokens per second on a DGX Spark to 4 on a Mac mini M2 Pro, with the RTX 3090 at 15" >}}

*Data: {{< link href="https://magnitude.dev/benchmarks" >}}magnitude.dev/benchmarks{{< /link >}}, v0.3.20, December 7, 2026. Measured by the Magnitude team.*

For the 3090 box alone, the same page gives this ladder:

| Model | Parameters (total / active) | On disk | Decode |
|---|---|---|---|
| Qwen 4 35B A3B | 35B / 3B | 44 GB | 277 tok/s |
| Qwen 3.8 Flash Next | 180B / 6B | 66 GB | 79 tok/s |
| DeepSeek V4.1 Flash | 552B / 16B | 249 GB | 15 tok/s |
| Inkling 2 Small (v0.3.12) | 594B / 17B | 191 GB | 4 tok/s |

The 66 GB model still fits in 24 GB of VRAM plus 64 GB of RAM, so it never touches the disk and stays fast. The 249 GB one cannot, and the speed drops by 5x. Fifteen tokens a second is fine for a chat and slow for an agent that rewrites whole files.

A few things to hold against these numbers before buying an SSD for them:

- **They are the vendor's own.** I couldn't find an independent reproduction, and the page doesn't publish the prompts.
- **The big models run at 2-bit quants.** IQ2_XXS and Q2_0 are how 552B parameters become 249 GB. Quality at 2 bits is noticeably below the same model at 4 bits, and the page reports speed only.
- **Drive, GPU and RAM change together between rows.** The RTX 5090 row has a PCIe 5.0 SSD, the 3090 a PCIe 4.0 one, the 3060 a PCIe 3.0 one. You can't read the SSD's share of the difference off this table.
- **Memory beats GPU speed once you are streaming.** The DGX Spark, with 128 GB of unified memory, does 46 tok/s on the 249 GB model and beats the RTX 5090 at 31. On the 44 GB Qwen model the order flips hard: 710 for the 5090, 162 for the Spark.
- **Single stream.** The engine is built for several agents at once, but these rows measure one.

## The other two speedups: tuned kernels and drafters

Streaming explains the "bigger than memory" part. Two other mechanisms explain why Magnitude claims to be faster on models that fit.

The first is kernel tuning. A kernel here is the compiled routine for one numerical operation, like the attention step for a given quant. Most engines ship one hand-written version per backend. Magnitude has its own numerical compiler (called Seismic in the repo) and, the first time a model loads, runs a time-boxed search over legal kernel configurations on the actual chip. The <a href="https://github.com/magnitudedev/magnitude/blob/main/inference/docs/tuning.md" target="_blank">tuning doc</a> says it times each candidate on prefill of a 4k and a 64k prompt and on a decode step at both depths, then keeps the fastest. The practical effect is that the first load of a model takes longer than later ones.

The second is speculative decoding. A small "drafter" model proposes several tokens ahead and the big model verifies them in one pass, keeping the ones it agrees with. Output is the same as without it; you just get more tokens per pass of the expensive model. Recommended models ship with a matched drafter (the benchmark page names them: DFlash 2, DSpark, or the model's own MTP head). For anything else Magnitude picks one, and you can change it with `magnitude models drafter MODEL_ID none`.

The README puts the combined result at 2.19x faster decode than Ollama's MLX backend on an M4 Pro with 48 GB, and 2.17x over Ollama's llama.cpp backend on a DGX Spark, averaged over 11 models at 4-bit and 64k context. Same caveat as above: their benchmark, their choice of settings.

## Installing Magnitude and loading a model

I haven't run Magnitude on my own hardware yet, so what follows are the commands from the v0.3.20 docs, without output. The desktop installers are on <a href="https://magnitude.dev/download" target="_blank">the download page</a>. For a box that sits under a desk, the CLI-only install is the one to use:

```bash
curl -fsSL https://magnitude.dev/install.sh | sh
magnitude serve
```

`magnitude serve` runs in the foreground and serves both the API and a browser version of the app on `http://127.0.0.1:10100`. In a second terminal:

```bash
magnitude hardware                # what it detected: GPU, VRAM, RAM
magnitude models recommend        # models that run well here, with the quant it picked
magnitude models show "MODEL_ID"  # where each quant's bytes go, and speed per context depth
magnitude models pull "MODEL_ID"
```

`models show` is the command to run before committing to a 249 GB download. It prints how much of each quant lands in GPU memory, in RAM and on SSD, and an estimated speed. `pull` also accepts a Hugging Face `owner/repo:QUANT`, as long as the model belongs to a family Magnitude has kernels for (`magnitude models families` lists them). GGUF files you already downloaded with Ollama, LM Studio or llama.cpp are found and run in place, with no second copy.

Once a model is down, the API is the usual OpenAI shape under `/inference/v1`:

```bash
curl http://127.0.0.1:10100/inference/v1/models

curl http://127.0.0.1:10100/inference/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model": "MODEL_ID", "messages": [{"role": "user", "content": "hello"}], "max_tokens": 64}'
```

Use the exact `id` from the first call as the model name. The first request loads the model, so it is slow; Magnitude unloads a model again after an hour with no requests. For agents on the same machine, `magnitude connections connect opencode` (or `pi`, `hermes`, `openclaw`, `codex`, `claude-code`, `oh-my-pi`, `cline`) writes the agent's config for you.

## Using the 3090 box from another machine with Pinggy

By default nothing outside the box can reach port `10100`. Magnitude's own answer has two parts: turn on **Settings -> Network -> Network access**, which opens the inference endpoints to your LAN or tailnet behind a generated `mag-...` API key, or keep it off and use `ssh -N -L 10101:127.0.0.1:10100 user@server` from the laptop. If both machines are on Tailscale, or you can SSH home, either works and you can stop here.

A tunnel is for when you can't: the home router has no forwarded port, the laptop is on a network that isn't yours, or the client is a hosted tool or a teammate's machine that will never join your tailnet. [Pinggy](https://pinggy.io) gives the box a public HTTPS URL over an outbound SSH connection, so nothing changes on the router.

{{< image "magnitude_run_llms_bigger_than_memory/magnitude_remote_access_pinggy.webp" "A coding agent on a laptop sends a request with a bearer key to Pinggy, which checks the key and forwards it down an SSH connection opened by the home machine to Magnitude on localhost:10100; a request without the key gets a 401" >}}

The obvious command, `ssh -p 443 -R0:localhost:10100 free.pinggy.io`, doesn't work on its own, and the reasons are worth understanding because the fix for the first one creates the second.

**Magnitude rejects the hostname.** It checks the `Host` header on every request to stop DNS-rebinding attacks from web pages. With network access off it accepts only `localhost`, `127.0.0.1` and `[::1]`. A request for `abc123.a.pinggy.link` gets a `421` with the body `Invalid Host header. Network access is off; turn it on in Magnitude Settings to reach this service from other devices.` Pinggy can rewrite the header on the way in with `u:Host:localhost:10100`.

**Then Magnitude trusts everyone.** It decides whether a caller is local by the socket's peer address. Through any tunnel, the peer is the SSH client on the same machine, so it's `127.0.0.1`. Local callers need no API key, and they also get the browser app and its control API: downloading models, deleting them, changing settings. With the Host fix alone, anyone who learns the URL has all of that. So the key has to be enforced before the request reaches the box, which is what Pinggy's `k:` flag does.

Put together, on the 3090 box:

```bash
ssh -p 443 -R0:localhost:10100 free.pinggy.io -T -- u:Host:localhost:10100 k:<a-long-random-key>
```

Pinggy prints a URL like `https://abc123.a.pinggy.link`. From the laptop, check it the same way as locally, with the key:

```bash
curl -H "Authorization: Bearer <a-long-random-key>" \
  https://abc123.a.pinggy.link/inference/v1/models
```

A model list means it works. Without the header you should recieve a `401` from Pinggy, and the request never gets home. In the agent or app, set the base URL to `https://abc123.a.pinggy.link/inference/v1` and put the same key in its API key field.

I worked out the `421` and the local-caller behaviour by reading Magnitude's source (`packages/storage/src/config/network-access.ts` and `packages/acn/src/remote-access.ts` at commit `328b296`), not from a live run, so check both with `curl` before you rely on them. A few more limits:

- Pinggy's `k:` check reads `Authorization: Bearer`. A client that only sends `x-api-key`, as some Anthropic-format clients do, will be refused. Use the OpenAI-compatible route, or a client that can send a bearer token.
- A browser can't add that header, so the Magnitude app isn't usable through this URL. That is the point. Manage models over SSH with the `magnitude` CLI.
- Free Pinggy tunnels expire after 60 minutes and get a new URL each time. A Pro token gives a persistent one, which you want if the URL lives in an agent's config.
- Generate the key with something like `openssl rand -hex 32`. This URL lets a stranger burn your GPU, so don't reuse a password.

If you run Ollama instead, the same Host header trick applies there; see [forwarding Ollama's port 11434](/blog/forward_ollama_port_11434_online_access/).

## What to check on your own machine

The honest way to judge Magnitude is on the hardware you have, with a model you'd use, and it is cheap to do. Run `magnitude models recommend` and look at where it places each quant: "in GPU or unified memory", "experts streamed from RAM or SSD", or "doesn't fit". Pull one model that fits and one that streams. Then open **Settings -> Usage** after a real agent session and compare time to first token and tokens per second between the two.

If the streamed model is too slow, the levers are few and known: a smaller quant, more RAM so fewer experts live on disk, or a faster NVMe drive. And if the 2-bit quant of a 552B model gives worse answers than the 4-bit quant of a 35B one that fits in VRAM at 277 tok/s, that's a result too. Bigger on disk isn't the same as better at your task.
