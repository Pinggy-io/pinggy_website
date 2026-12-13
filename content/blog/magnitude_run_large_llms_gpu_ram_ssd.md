---
title: "Magnitude: Running a 552B LLM Across a 24 GB GPU, RAM and an SSD"
description: "Magnitude is an open source inference engine that keeps the busiest parts of a large model in GPU memory and RAM and reads the rest from an NVMe SSD. Here is how it works, how fast it runs, and how we can call the model from another machine."
date: 2026-12-10T18:30:00+05:30
lastmod: 2026-12-10T18:30:00+05:30
draft: false
tags: ["Magnitude", "local LLM", "Mixture of Experts", "self-hosted AI", "Pinggy"]
og_image: "images/magnitude_run_large_llms_gpu_ram_ssd/magnitude_run_large_llms_gpu_ram_ssd_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIk1hZ25pdHVkZTogUnVubmluZyBhIDU1MkIgTExNIEFjcm9zcyBhIDI0IEdCIEdQVSwgUkFNIGFuZCBhbiBTU0QiLAogICJkZXNjcmlwdGlvbiI6ICJNYWduaXR1ZGUgaXMgYW4gb3BlbiBzb3VyY2UgaW5mZXJlbmNlIGVuZ2luZSB0aGF0IGtlZXBzIHRoZSBidXNpZXN0IHBhcnRzIG9mIGEgbGFyZ2UgbW9kZWwgaW4gR1BVIG1lbW9yeSBhbmQgUkFNIGFuZCByZWFkcyB0aGUgcmVzdCBmcm9tIGFuIE5WTWUgU1NELiBIZXJlIGlzIGhvdyBpdCB3b3JrcywgaG93IGZhc3QgaXQgcnVucywgYW5kIGhvdyB3ZSBjYW4gY2FsbCB0aGUgbW9kZWwgZnJvbSBhbm90aGVyIG1hY2hpbmUuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL21hZ25pdHVkZV9ydW5fbGFyZ2VfbGxtc19ncHVfcmFtX3NzZC9tYWduaXR1ZGVfcnVuX2xhcmdlX2xsbXNfZ3B1X3JhbV9zc2RfYmFubmVyLndlYnAiLAogICJhdXRob3IiOiAgICB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiIH0sCiAgInB1Ymxpc2hlciI6IHsgIkB0eXBlIjogIk9yZ2FuaXphdGlvbiIsICJuYW1lIjogIlBpbmdneSIsICJ1cmwiOiAiaHR0cHM6Ly9waW5nZ3kuaW8iIH0sCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0xMi0xMFQxODozMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTEwVDE4OjMwOjAwKzA1OjMwIiwKICAibWFpbkVudGl0eU9mUGFnZSI6IHsgIkB0eXBlIjogIldlYlBhZ2UiLCAiQGlkIjogImh0dHBzOi8vcGluZ2d5LmlvL2Jsb2cvbWFnbml0dWRlX3J1bl9sYXJnZV9sbG1zX2dwdV9yYW1fc3NkLyIgfSwKICAiYXJ0aWNsZVNlY3Rpb24iOiAiU2VsZi1ob3N0ZWQgQUkiLAogICJwcm9maWNpZW5jeUxldmVsIjogIkludGVybWVkaWF0ZSIsCiAgImtleXdvcmRzIjogIk1hZ25pdHVkZSBpbmZlcmVuY2UgZW5naW5lLCBydW4gbGFyZ2UgTExNIGxvY2FsbHksIG1peHR1cmUgb2YgZXhwZXJ0cyBTU0Qgc3RyZWFtaW5nLCBEZWVwU2VlayBWNC4xIEZsYXNoIGxvY2FsLCBSVFggMzA5MCBMTE0sIGV4cG9zZSBsb2NhbCBMTE0gQVBJLCBQaW5nZ3kgdHVubmVsIiwKICAiYWJvdXQiOiBbCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIk1hZ25pdHVkZSIsICJkZXNjcmlwdGlvbiI6ICJPcGVuIHNvdXJjZSBpbmZlcmVuY2UgZW5naW5lIHRoYXQgc3ByZWFkcyBhIG1vZGVsIGFjcm9zcyBHUFUgbWVtb3J5LCBzeXN0ZW0gUkFNIGFuZCBhbiBOVk1lIFNTRC4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIk1peHR1cmUgb2YgZXhwZXJ0cyIsICJkZXNjcmlwdGlvbiI6ICJNb2RlbCBhcmNoaXRlY3R1cmUgd2hlcmUgYSByb3V0ZXIgYWN0aXZhdGVzIGEgZmV3IGV4cGVydCBibG9ja3MgcGVyIHRva2VuLCBsZWF2aW5nIG1vc3Qgd2VpZ2h0cyBpZGxlLiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiU3BlY3VsYXRpdmUgZGVjb2RpbmciLCAiZGVzY3JpcHRpb24iOiAiQSBzbWFsbCBkcmFmdGVyIG1vZGVsIHByb3Bvc2VzIHRva2VucyB0aGF0IHRoZSBtYWluIG1vZGVsIHZlcmlmaWVzIGluIG9uZSBwYXNzLiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiS2VybmVsIHR1bmluZyIsICJkZXNjcmlwdGlvbiI6ICJUaW1pbmcgY2FuZGlkYXRlIGtlcm5lbCBjb25maWd1cmF0aW9ucyBvbiB0aGUgYWN0dWFsIGRldmljZSBhdCBmaXJzdCBtb2RlbCBsb2FkIGFuZCBrZWVwaW5nIHRoZSBmYXN0ZXN0LiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiUGluZ2d5IHR1bm5lbCIsICJkZXNjcmlwdGlvbiI6ICJBbiBTU0ggcmV2ZXJzZSB0dW5uZWwgdGhhdCBnaXZlcyBhIGxvY2FsIHBvcnQgYSBwdWJsaWMgSFRUUFMgVVJMLCB3aXRoIGhlYWRlciByZXdyaXRpbmcgYW5kIGJlYXJlciBrZXkgYXV0aC4iIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "magnitude_run_large_llms_gpu_ram_ssd/magnitude_run_large_llms_gpu_ram_ssd_banner.webp" "A 249 GB model file split by arrows into three tiers of one desktop: GPU 24 GB, RAM 64 GB and an NVMe SSD" >}}

DeepSeek V4.1 Flash has 552 billion parameters and takes 249 GB on disk at its smallest quant. <a href="https://github.com/magnitudedev/magnitude" target="_blank">Magnitude</a>, an Apache 2.0 inference engine, lists it at 15 tokens per second on a desktop with an RTX 3090 (24 GB), 64 GB of RAM and a PCIe 4.0 SSD. That machine has 88 GB of memory in total, about a third of the file.

It gets there by treating the model as three tiers instead of one blob. The parts every token needs stay in GPU memory, the next most used parts sit in system RAM, and the rest is read from the SSD a little before it is needed. The repo had 15.8k stars and 3,946 commits when I checked on December 10, 2026.

One caveat up front: I could not install Magnitude on the machine I wrote this on, so the commands below come from the project's docs and source at commit `e2a4a73`, and every speed is Magnitude's own published number. Nothing here is my own benchmark.

{{% tldr %}}
1. **Magnitude splits a model into tiers**: shared layers and the most used experts in VRAM, the next tier in RAM, everything else on an NVMe SSD, prefetched ahead of use.
2. **It only works this well for sparse mixture-of-experts models**. DeepSeek V4.1 Flash activates 16B of its 552B parameters per token, so most of the file is idle at any moment.
3. **Published speeds for the 552B model**: 46 tok/s on a DGX Spark, 31 on an RTX 5090, 15 on an RTX 3090, 6 on an RTX 3060 (12 GB), 4 on an M2 Pro Mac mini.
4. **Prompt processing is the slow part**: 293 tok/s of prefill on the 3090 means a 20,000-token agent prompt takes about 68 seconds the first time.
5. **The API on port `10100` trusts anything from localhost**, so a tunnel to it needs its own key. With [Pinggy](https://pinggy.io) that is `u:Host:localhost` plus `k:<key>`.
{{% /tldr %}}

## Why a model can be bigger than your memory

A dense model reads every weight for every token. If it doesn't fit in memory, each token waits on the disk and you get one token every few seconds.

A mixture-of-experts (MoE) model is different. Each layer holds a few hundred small feed-forward blocks called experts, and a router picks a handful per token. DeepSeek V4.1 Flash has 384 experts per layer and uses 6 of them, so only 16B of its 552B parameters, about 2.9%, do work on a given token. The other 97% just sit there. We have a longer explainer on [how mixture of experts works](/blog/what_is_mixture_of_experts_in_llm_models/) if the router part is new.

That idle 97% is what makes streaming from disk workable, and it is the same observation behind [Colibrì](/blog/colibri_glm_5_2_744b_model_25gb_ram/), the single-file C engine that ran GLM-5.2 on 25 GB of RAM. Colibrì kept the backbone in RAM and read experts from disk on demand, CPU only, at 0.05 to 2 tokens per second. Magnitude takes teh same idea and adds a GPU tier, prediction, and a lot of per-chip tuning.

## How Magnitude places a model across GPU, RAM and SSD

For example, say we have that RTX 3090 desktop and we pull DeepSeek V4.1 Flash at IQ2_XXS. 249 GB for 552B parameters works out to about 3.6 bits per weight on average. Magnitude profiles the machine first, then decides where each part of the file lives:

- **GPU memory (24 GB)** holds the shared layers every token passes through (attention, routers, the output head) and the most frequently chosen experts.
- **System RAM (64 GB)** holds the next tier of frequently used experts.
- **The NVMe SSD** holds everything else, which is most of the file.

{{< image "magnitude_run_large_llms_gpu_ram_ssd/magnitude_gpu_ram_ssd_tiers.webp" "Three stacked tiers for DeepSeek V4.1 Flash on an RTX 3090 desktop: GPU memory holds shared layers and the most used experts, system RAM the next most used, the NVMe SSD all others, with arrows showing experts prefetched upward" >}}

The interesting part is the movement between tiers. A naive engine would wait for the router to pick an expert, find it missing, and stall on a disk read. Magnitude reads ahead: it predicts which experts upcoming tokens will route to and pulls them from SSD to RAM to VRAM before the GPU asks. The scheduling rule in the source (`inference/engine/executor/src/experts/watcher/prefetch.rs`) is "the soonest wanted step first, then the likeliest used", and a prefetched expert only evicts one that is expected to be used less.

Two details from the README matter if you plan to leave this running. SSD reads are direct and uncached, so the OS page cache doesn't fill up with model weights and start swapping your other apps. And the whole thing is read-only, so streaming causes no flash wear.

## What else makes it fast: tuned kernels and a drafter

Tiering explains how a big model runs at all. Two other things explain the token rates.

**Kernels are tuned on your chip.** Most engines ship one hand-written implementation per operation. Magnitude has its own compiler layer, called Seismic, targeting CPU, Metal, CUDA and Vulkan. The first time a model loads, a tuner times candidate configurations of each kernel on the actual device, against a realistic workload (prefill of a 4k and a 64k prompt, decode at 4k and 64k of history), and keeps the fastest one that passes a numerical check. The cost is a slower first load.

**Every recommended model ships with a drafter.** This is speculative decoding: a small model guesses the next few tokens and the big model checks them in one pass. The design doc's argument for why checking is nearly free is neat. Decode is limited by memory bandwidth, since each step has to read all the active weights to produce one token, and the arithmetic units are mostly idle. Verifying eight drafted tokens reads the same bytes as decoding one, so it costs about one decode step. Every accepted draft is a free token.

## How fast Magnitude is on real hardware

These are from <a href="https://magnitude.dev/benchmarks" target="_blank">Magnitude's benchmarks page</a>, measured on v0.3.20 with 64k context and speculative decoding on, at default settings.

{{< image "magnitude_run_large_llms_gpu_ram_ssd/magnitude_deepseek_v4_1_flash_decode_speed.webp" "Bar chart of DeepSeek V4.1 Flash decode speed on Magnitude: DGX Spark 46, RTX 5090 31, RTX 3090 15, Mac mini M5 Pro 13, M4 Pro 6, RTX 3060 6 and M2 Pro 4 tokens per second" >}}

*Data: {{< link href="https://magnitude.dev/benchmarks" >}}Magnitude benchmarks{{< /link >}}, v0.3.20, 64k context, speculative decoding on.*

For a model that fits in memory the numbers look like any fast local engine: Qwen 4 35B A3B decodes at 277 tok/s on the 3090 and 96 on an M4 Pro Mac mini.

Decode speed is only half of it, though. The same table lists prefill, the speed at which the model reads your prompt, and for the streamed models it is low: 293 tok/s on the 3090 for DeepSeek V4.1 Flash, 57 on the M2 Pro. A coding agent easily sends 20,000 tokens of system prompt, tool definitions and files. At 293 tok/s that is about 68 seconds before the first token on the 3090, and close to six minutes on the M2 Pro. Magnitude keeps shared prefix caches so later turns of the same conversation don't pay it again, but the first request of a session will feel slow.

Other things I'd want to know before downloading 249 GB:

- The benchmarks page has no comparison rows. The README says Magnitude is faster than other local engines, but the published tables only show Magnitude itself.
- The big models run at 2-bit quants. The model list rates each one against a frontier model, and DeepSeek V4.1 Flash gets 67% on their own scale.
- A model runs on one GPU, even if you have several. AMD and Intel cards go through Vulkan, not ROCm. Docker on a Mac is CPU only.
- If the full context doesn't fit, Magnitude serves a shorter one, the largest power of two that fits, never below 32K.
- It is a young project: 90 open issues on December 10, and the README warns that in-app updates are broken on Desktop 0.3.21 and 0.3.22.

## Installing Magnitude and pulling a model

There is a desktop app for macOS, Windows and Linux. On a headless box the CLI-only install is one line and needs no `sudo`:

```bash
curl -fsSL https://magnitude.dev/install.sh | sh
magnitude serve
```

`serve` runs in the foreground on port `10100`. From a second terminal:

```bash
magnitude hardware            # what Magnitude detected
magnitude models recommend    # models that run well here, with quants
magnitude models pull "MODEL_ID"
curl http://127.0.0.1:10100/inference/v1/models
```

`pull` also takes a Hugging Face `owner/repo:QUANT`, and Magnitude picks up GGUF files that Ollama, LM Studio or llama.cpp already downloaded. The API speaks both dialects: OpenAI at `http://127.0.0.1:10100/inference/v1` and Anthropic at `http://127.0.0.1:10100/inference/anthropic`. Use the exact `id` from the models endpoint as the model name.

To wire up a coding agent on the same machine, `magnitude connections connect opencode --set-model MODEL_ID` writes the config for you. The supported IDs are `pi`, `opencode`, `hermes`, `openclaw`, `codex`, `claude-code`, `oh-my-pi` and `cline`.

## Calling the model from a laptop with Pinggy

The 3090 desktop sits under a desk at home. The place we actually want the model is a laptop somewhere else. Magnitude's docs cover the same LAN and Tailscale. For a plain HTTPS URL that works from any network, a tunnel is the shortest path, and Magnitude's access rules make the setup slightly unusual.

Reading `packages/storage/src/config/network-access.ts`, the server makes two checks on every request:

1. **Host header.** With network access off, it only accepts `localhost`, `127.0.0.1` and `[::1]`. Anything else gets `421 Invalid Host header`. This is there to stop DNS rebinding from a browser tab.
2. **Caller address.** A connection from a loopback address counts as local. Local callers need no API key and can open the full app, including model downloads and deletes.

A tunnel client runs on the desktop and connects to `127.0.0.1:10100`, so it passes check 2 as a local caller. It fails check 1, because the request arrives with the tunnel's hostname. So we rewrite the Host header, and since Magnitude will then recieve every request as a trusted local one, we make the tunnel demand a key instead:

```bash
ssh -p 443 -o ServerAliveInterval=60 -R0:localhost:10100 free.pinggy.io -T -- u:Host:localhost k:CHOOSE_A_LONG_RANDOM_KEY
```

`u:Host:localhost` replaces the Host header before the request reaches Magnitude. `k:` makes Pinggy reject any request that doesn't carry `Authorization: Bearer <key>`, which is exactly how OpenAI-compatible clients send their API key. Pinggy prints a URL like `https://abc123.run.pinggy-free.link`.

{{< image "magnitude_run_large_llms_gpu_ram_ssd/magnitude_api_through_pinggy_tunnel.webp" "Sequence diagram: a laptop sends a request with a Bearer key to Pinggy, Pinggy checks the key and forwards it with Host set to localhost down the SSH connection, and Magnitude on 127.0.0.1:10100 answers it as a local caller" >}}

On the laptop, check it and then point any OpenAI client at it:

```bash
curl https://abc123.run.pinggy-free.link/inference/v1/models \
  -H "Authorization: Bearer CHOOSE_A_LONG_RANDOM_KEY"
```

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://abc123.run.pinggy-free.link/inference/v1",
    api_key="CHOOSE_A_LONG_RANDOM_KEY",
)
```

The same caveat as before applies: I wrote this section from Magnitude's source and Pinggy's documented flags and could not run the two together, so run the `curl` with and without the header before you trust it. Without the header you should get a 401 from Pinggy, and without `u:Host:localhost` a 421 from Magnitude.

Don't skip the `k:` part. Turning on Magnitude's own network access and adding the tunnel hostname to `network.allowedHosts` would also get past the 421, but the caller is still loopback, so Magnitude's API key is never asked for and anyone with the URL gets the app as well as the API.

Free Pinggy tunnels last 60 minutes and get a new URL each time. For an agent config you don't want to keep editing, a Pro token gives a persistent subdomain. Our [Ollama sharing guide](/blog/how_to_easily_share_ollama_api_and_open_webui_online/) covers the same pattern for a different engine.

## Should you try it

If you already own a 24 GB card and 64 GB of RAM, Magnitude is the first engine I've seen publish double-digit token rates for a 500B-class model on that hardware, and it costs nothing to check: `magnitude models recommend` tells you what it thinks your machine can do before you download anything. Start with a model that fits in memory, such as Qwen 4 35B A3B, to see the engine at its best. Then pull one streamed model and time a real agent session, first prompt included, because the prefill number is the one that decides whether this replaces an API for your work.
