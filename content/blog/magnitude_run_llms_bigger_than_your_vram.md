---
title: "How Magnitude Runs a 180B Model on a 24 GB GPU"
description: "Magnitude is an open source inference engine that spreads a mixture-of-experts model across GPU memory, RAM and SSD, so we can run a 180B model on a 24 GB graphics card. Here is how it works, what it costs in speed, and how we can use its API from another machine with Pinggy."
date: 2026-12-11T18:30:00+05:30
lastmod: 2026-12-11T18:30:00+05:30
draft: false
tags: ["Magnitude", "local LLM", "self-hosted AI", "open source", "Pinggy"]
og_image: "images/magnitude_run_llms_bigger_than_your_vram/magnitude_run_llms_bigger_than_your_vram_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIkhvdyBNYWduaXR1ZGUgUnVucyBhIDE4MEIgTW9kZWwgb24gYSAyNCBHQiBHUFUiLAogICJkZXNjcmlwdGlvbiI6ICJNYWduaXR1ZGUgaXMgYW4gb3BlbiBzb3VyY2UgaW5mZXJlbmNlIGVuZ2luZSB0aGF0IHNwcmVhZHMgYSBtaXh0dXJlLW9mLWV4cGVydHMgbW9kZWwgYWNyb3NzIEdQVSBtZW1vcnksIFJBTSBhbmQgU1NELCBzbyB3ZSBjYW4gcnVuIGEgMTgwQiBtb2RlbCBvbiBhIDI0IEdCIGdyYXBoaWNzIGNhcmQuIEhlcmUgaXMgaG93IGl0IHdvcmtzLCB3aGF0IGl0IGNvc3RzIGluIHNwZWVkLCBhbmQgaG93IHdlIGNhbiB1c2UgaXRzIEFQSSBmcm9tIGFub3RoZXIgbWFjaGluZSB3aXRoIFBpbmdneS4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvbWFnbml0dWRlX3J1bl9sbG1zX2JpZ2dlcl90aGFuX3lvdXJfdnJhbS9tYWduaXR1ZGVfcnVuX2xsbXNfYmlnZ2VyX3RoYW5feW91cl92cmFtX2Jhbm5lci53ZWJwIiwKICAiZGF0ZVB1Ymxpc2hlZCI6ICIyMDI2LTEyLTExVDE4OjMwOjAwKzA1OjMwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMTFUMTg6MzA6MDArMDU6MzAiLAogICJhdXRob3IiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJwdWJsaXNoZXIiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJtYWluRW50aXR5T2ZQYWdlIjogeyAiQHR5cGUiOiAiV2ViUGFnZSIsICJAaWQiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vYmxvZy9tYWduaXR1ZGVfcnVuX2xsbXNfYmlnZ2VyX3RoYW5feW91cl92cmFtLyIgfSwKICAia2V5d29yZHMiOiAiTWFnbml0dWRlIGluZmVyZW5jZSBlbmdpbmUsIHJ1biBMTE0gYmlnZ2VyIHRoYW4gVlJBTSwgbWl4dHVyZSBvZiBleHBlcnRzLCBsb2NhbCBMTE0sIE9wZW5BSS1jb21wYXRpYmxlIEFQSSwgUGluZ2d5IHR1bm5lbCIsCiAgImFib3V0IjogWwogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJNYWduaXR1ZGUiLCAiZGVzY3JpcHRpb24iOiAiT3BlbiBzb3VyY2UgaW5mZXJlbmNlIGVuZ2luZSB0aGF0IHRpZXJzIG1vZGVsIHdlaWdodHMgYWNyb3NzIFZSQU0sIFJBTSBhbmQgU1NEIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJNaXh0dXJlLW9mLWV4cGVydHMgbW9kZWxzIiwgImRlc2NyaXB0aW9uIjogIk1vZGVscyB0aGF0IGFjdGl2YXRlIGEgZmV3IGV4cGVydHMgcGVyIHRva2VuIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJTcGVjdWxhdGl2ZSBkZWNvZGluZyIsICJkZXNjcmlwdGlvbiI6ICJBIHNtYWxsIGRyYWZ0ZXIgcHJvcG9zZXMgdG9rZW5zIHRoYXQgdGhlIG1haW4gbW9kZWwgdmVyaWZpZXMiIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBpbmdneSIsICJkZXNjcmlwdGlvbiI6ICJUdW5uZWwgdGhhdCBnaXZlcyBhIGxvY2FsIHBvcnQgYSBwdWJsaWMgSFRUUFMgVVJMIiB9CiAgXSwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJJbnRlcm1lZGlhdGUiCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "magnitude_run_llms_bigger_than_your_vram/magnitude_run_llms_bigger_than_your_vram_banner.webp" "A 66 GB Qwen 3.8 Flash Next model file split across 24 GB of VRAM, 64 GB of RAM and an NVMe SSD" >}}

Qwen 3.8 Flash Next has 180 billion parameters, and its smallest useful quant is a 66 GB file. On an RTX 3090 with 24 GB of VRAM, {{< link href="https://github.com/magnitudedev/magnitude" >}}Magnitude{{< /link >}} decodes it at 79 tokens per second. It does that by keeping only part of the model on the GPU and streaming the rest from RAM and the SSD, just ahead of when each piece is needed.

Magnitude is an open source inference engine (Apache 2.0, about 17k GitHub stars as of December 11, 2026) for macOS, Linux and Windows. This post explains how the trick works, what speed you actually get on common hardware, where it falls short, and how we can use the same machine's API from a laptop somewhere else.

{{% tldr %}}

1. **Sparse MoE models only touch a sliver of their weights per token.** Qwen 3.8 Flash Next has 512 experts and uses 10 of them for each token, so 6B of its 180B parameters are active at a time.
2. **Magnitude sorts the weights into three tiers.** Shared layers and the most used experts go to VRAM, the next most used to RAM, and the rest stay on the NVMe SSD. It predicts which experts come next and moves them up before the GPU asks.
3. **The published numbers are usable, not magic.** 79 tok/s for a 66 GB model on a 3090, but 15 tok/s for a 249 GB one on the same card. Every benchmark here is Magnitude's own, from v0.3.20.
4. **The API listens on port `10100` and is OpenAI-compatible.** Base URL `http://127.0.0.1:10100/inference/v1`, no key needed on the same computer.
5. **Through a Pinggy tunnel, Magnitude sees every caller as local.** So rewrite the `Host` header and let Pinggy check a bearer key: `ssh -p 443 -R0:localhost:10100 free.pinggy.io -T -- u:Host:localhost k:YOUR_KEY`

{{% /tldr %}}

## Why a model bigger than memory can run at all

For a dense model, every weight takes part in every token. If the model is 66 GB and your GPU has 24 GB, the other 42 GB have to be read from somewhere slower on every single step. That is why offloading only some layers to the GPU, or letting the OS swap, gets slow so quickly.

Most large open models today are not dense. They are [mixture-of-experts](/blog/what_is_mixture_of_experts_in_llm_models/) (MoE) models: each layer holds hundreds of small feed-forward blocks called experts, and a router picks a handful for each token. The rest sit idle for that token.

The ratios have become extreme. From the model cards on {{< link href="https://magnitude.dev/benchmarks" >}}Magnitude's benchmarks page{{< /link >}}:

| Model | Total params | Active per token | Experts used per token |
|---|---|---|---|
| Inkling 2 Mini | 26.4B | 5.4B | 8 of 128 |
| Qwen 4 35B A3B | 35B | 3B | 8 of 256 |
| Qwen 3.8 Flash Next | 180B | 6B | 10 of 512 |
| DeepSeek V4.1 Flash | 552B | 16B | 6 of 384 |

For Qwen 3.8 Flash Next that is about 2% of teh experts and 3.3% of the parameters per token. The compute is that of a 6B model. The storage is that of a 180B model. So the problem stops being "fit the model in VRAM" and becomes "have the right 2% in VRAM at the right moment".

## How Magnitude spreads the model across VRAM, RAM and SSD

For example, say we have a desktop with an RTX 3090 (24 GB VRAM), 64 GB of system RAM and a PCIe 4.0 NVMe drive, and we want to run the 66 GB `Q2_0` quant of Qwen 3.8 Flash Next on it. That is one of the test machines Magnitude benchmarks on every release, so the numbers later in this post apply to it directly.

Magnitude splits the file into three tiers:

- **VRAM** holds the layers every token passes through (attention, embeddings, the router) and the experts that get picked most often.
- **System RAM** holds the next tier of frequently used experts.
- **The NVMe SSD** holds everything else, read in place from the GGUF file.

Expert usage is not uniform: some experts get picked far more often than others, which is what makes the ranking worth doing. On top of that, Magnitude predicts which experts the next tokens will need and prefetches them up the chain, SSD to RAM to VRAM, before the GPU gets there.

{{< image "magnitude_run_llms_bigger_than_your_vram/magnitude_vram_ram_ssd_tiers.webp" "Three storage tiers of one machine: VRAM holds shared layers and the most used experts, system RAM the next most used, the NVMe SSD the rest, with experts prefetched upward" >}}

Two details matter for whoever owns the hardware. The SSD reads are read-only, so streaming weights does not wear out the flash. And Magnitude reads the file with direct, uncached I/O instead of leaning on OS swap, so the rest of the machine doesn't grind while a model is loaded.

### Kernels tuned on your chip, and a drafter

Tiering explains why the model runs. Two more things explain the speed.

First, Magnitude writes its own kernels for each model family and tunes them on your actual chip when you download a model, instead of shipping one generic build. The cost of that choice is model support, which I'll come back to.

Second, it uses speculative decoding. A small drafter model guesses several tokens ahead, and the main model verifies the guesses in one step. Recommended models ship with a matched drafter (Qwen 3.8 Flash Next uses an MTP head; the smaller Qwen and Inkling models use one called DFlash 2). When the drafter is right, you recieve several tokens for the price of one big-model step.

## What speed you get on common hardware

These are decode speeds for Qwen 3.8 Flash Next (`Q2_0`, 66 GB on disk) from Magnitude's benchmarks page, measured on v0.3.20 and published on December 7, 2026. I have not reproduced them: they are the vendor's numbers on the vendor's test machines.

{{< image "magnitude_run_llms_bigger_than_your_vram/magnitude_qwen_flash_next_decode_speed.webp" "Bar chart of Qwen 3.8 Flash Next decode speed in Magnitude on seven machines, from 179 tokens per second on an RTX 5090 to 24 on a Mac mini M2 Pro, with the RTX 3090 at 79" >}}

*Data: {{< link href="https://magnitude.dev/benchmarks" >}}magnitude.dev/benchmarks{{< /link >}}, v0.3.20, December 2026.*

79 tok/s on a card from 2020 is comfortable for a coding agent. Prefill on the same machine is 1,044 tok/s, which matters just as much, because agents send long prompts.

The picture changes as the model outgrows RAM as well. DeepSeek V4.1 Flash is 552B parameters and 249 GB on disk at `IQ2_XXS`. On the same 3090 box, most of it lives on the SSD, and decode drops to 15 tok/s. On a Mac mini M2 Pro with 32 GB it is 4 tok/s. It runs, and that is about all you can say for it.

## Where it falls short

- **It only runs model families it has kernels for.** As of this week that is Qwen 3.5 to 4, Gemma 4, LFM 2.5 and 3, Nemotron 3 and 3.5, Muse Glimmer, Inkling 2, DeepSeek V4.1 and GLM-5.3 Flash. Any GGUF quant or fine-tune inside those families works. Anything else doesn't, and `magnitude models families` is the list to check.
- **The big models get there on 2-bit quants.** `Q2_0` and `IQ2_XXS` are aggressive. Magnitude's models page rates Qwen 3.8 Flash Next at 53% of the current frontier model on Epoch AI's Capabilities Index, and that is where I would set my expectations.
- **One GPU per model.** On a multi-GPU machine a model runs on one card.
- **Context can be cut.** If the full context doesn't fit in memory, Magnitude serves the largest power of two that does, never below 32K.
- **AMD goes through Vulkan,** not ROCm. Docker on a Mac is CPU only, because the container can't reach the Apple GPU.
- **It is young.** The latest CLI release is 0.3.26, and desktop versions 0.3.21 and 0.3.22 shipped with a broken in-app updater that needs a manual reinstall.

## Install it and start the server

The desktop app is the easy path on a machine with a screen. For a box under the desk, the CLI is enough:

```bash
curl -fsSL https://magnitude.dev/install.sh | sh
magnitude serve
```

The installer puts everything under `~/.magnitude/cli` and needs no `sudo`. With `serve` running, a second terminal does the rest:

```bash
magnitude hardware            # what it detected
magnitude models recommend    # models that run well on this machine
magnitude models pull "MODEL_ID"
```

`pull` takes an ID from the recommend list, or a Hugging Face `owner/repo` with an optional `:QUANT`. Kernel tuning happens after the download, so the model is not ready the instant the progress bar finishes.

A note on what I tested: I worked through the docs and the server source for this post, but did not run a model on a 3090 myself, so treat the commands in this section and the next as documented rather than battle-tested.

The API comes up on port `10100` and speaks both the OpenAI and Anthropic formats:

| Client type | Base URL |
|---|---|
| OpenAI-compatible | `http://127.0.0.1:10100/inference/v1` |
| Anthropic-compatible | `http://127.0.0.1:10100/inference/anthropic` |

```bash
curl http://127.0.0.1:10100/inference/v1/models
```

Use the exact `id` from that response as the model name. On the same computer no API key is needed, and the first request is slow because it loads the model.

## Using the desktop's model from a laptop with Pinggy

The 3090 box sits at home. The laptop travels. Magnitude's own answers for this are LAN access with an API key, Tailscale, or `ssh -L`, and if you already have one of those, use it. A tunnel is for the other cases: the desktop is behind a router or CG-NAT you can't open a port on, the laptop can't join your tailnet, or the client is a hosted tool that needs a public HTTPS URL.

[Pinggy](https://pinggy.io) gives port `10100` a public HTTPS URL over an SSH connection that the desktop opens outward. Two things about Magnitude's server decide what the command has to look like, and both are easy to miss.

**It rejects unknown `Host` headers.** As a guard against DNS rebinding, Magnitude answers any request whose `Host` is not a local name with:

```
421 Invalid Host header. Network access is off; turn it on in Magnitude Settings to reach this service from other devices.
```

A tunnel forwards the public hostname by default, so that is the first thing you'd hit. The fix is to have Pinggy rewrite the header to `localhost`.

**It trusts anything that connects from loopback.** Magnitude decides whether a caller is "this computer" from the socket address ({{< link href="https://github.com/magnitudedev/magnitude/blob/main/packages/acn/src/remote-access.ts" >}}`isLocalCaller` in `remote-access.ts`{{< /link >}}). The tunnel client runs on the desktop and connects to `127.0.0.1:10100`, so every request that arrives through it counts as local. No API key is asked for, and the browser app that manages models is served too. Magnitude's docs say the same about `ssh -L`. With a public URL that means the key check has to happen before the request reaches the desktop.

So the tunnel command carries both: the header rewrite, and a bearer key that Pinggy enforces at its edge.

```bash
ssh -p 443 -R0:localhost:10100 free.pinggy.io -T -- u:Host:localhost k:YOUR_LONG_RANDOM_KEY
```

Pinggy prints a URL like `https://abc123.run.pinggy-free.link`. From the laptop:

```bash
curl https://abc123.run.pinggy-free.link/inference/v1/models \
  -H "Authorization: Bearer YOUR_LONG_RANDOM_KEY"
```

A model list means the path works end to end. A request without the key is stopped by Pinggy and never reaches Magnitude.

{{< image "magnitude_run_llms_bigger_than_your_vram/magnitude_api_through_pinggy_tunnel.webp" "Sequence of one request: the laptop sends a bearer key to Pinggy, Pinggy checks it and sets Host to localhost, the request travels down the SSH connection to magnitude serve on 127.0.0.1:10100" >}}

In any OpenAI-compatible client on the laptop, the settings are then:

| Setting | Value |
|---|---|
| Base URL | `https://abc123.run.pinggy-free.link/inference/v1` |
| API key | the key you passed to `k:` |
| Model | an exact ID from `/inference/v1/models` |

A few things to know before relying on it:

- **Use `k:`, not basic auth, unless you want the app exposed.** With `b:user:pass` a browser can log in and open the full Magnitude app through the tunnel, including downloading and deleting models. A bearer key keeps it to API clients.
- **Make the key long and random.** `openssl rand -base64 32` is fine. It is the only thing between the internet and your GPU.
- **Free tunnels last 60 minutes** and get a new random URL each time. For a box you want to reach every day, a Pinggy Pro token gives a persistent subdomain and no timeout.
- **Streaming adds a hop.** Tokens go desktop -> Pinggy -> laptop, so connect to the region nearest to you (`eu.free.pinggy.io`, `ap.free.pinggy.io` and so on) if the stream feels laggy.

## Is it worth switching to

If your models already fit in VRAM, the gain is the tuned kernels and the drafter, and you should measure that on your own machine before believing anyone's chart, including the one above. `magnitude models show MODEL_ID` prints the expected speed at each context depth and where the bytes land, before you download anything.

If you have a 12 to 24 GB card and have been stuck with 30B-class models, this is the interesting case. Start with whatever `magnitude models recommend` puts first, send it the kind of prompt your agent really sends, and watch the decode speed in **Settings -> Usage**. That number, on your hardware, is the one that counts.
