---
title: "Best Open Source Self-Hosted Text-to-Speech Models in 2027"
description: "The best open-weight text-to-speech models you can run on your own hardware in 2027, ranked by blind listening tests. We compare their voice quality, voice cloning, languages and GPU needs, so you can pick one and serve it from your own machine."
date: 2026-07-14T10:00:00+05:30
lastmod: 2026-12-23T10:00:00+05:30
draft: false
tags: ["text to speech", "self-hosted AI", "Kokoro TTS", "voice cloning", "local AI"]
categories: ["Technology", "AI Tools", "Self-Hosting"]
eyebrow: "Text to speech"
og_image: "images/best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJBcnRpY2xlIiwKICAiaGVhZGxpbmUiOiAiQmVzdCBPcGVuIFNvdXJjZSBTZWxmLUhvc3RlZCBUZXh0LXRvLVNwZWVjaCBNb2RlbHMgaW4gMjAyNyIsCiAgImRlc2NyaXB0aW9uIjogIlRoZSBiZXN0IG9wZW4td2VpZ2h0IHRleHQtdG8tc3BlZWNoIG1vZGVscyB5b3UgY2FuIHJ1biBvbiB5b3VyIG93biBoYXJkd2FyZSBpbiAyMDI3LCByYW5rZWQgYnkgYmxpbmQgbGlzdGVuaW5nIHRlc3RzLiBXZSBjb21wYXJlIHRoZWlyIHZvaWNlIHF1YWxpdHksIHZvaWNlIGNsb25pbmcsIGxhbmd1YWdlcyBhbmQgR1BVIG5lZWRzLCBzbyB5b3UgY2FuIHBpY2sgb25lIGFuZCBzZXJ2ZSBpdCBmcm9tIHlvdXIgb3duIG1hY2hpbmUuIiwKICAiZGF0ZVB1Ymxpc2hlZCI6ICIyMDI2LTA3LTE0VDEwOjAwOjAwKzA1OjMwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMjNUMTA6MDA6MDArMDU6MzAiLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvYmVzdF9vcGVuX3NvdXJjZV9zZWxmX2hvc3RlZF90ZXh0X3RvX3NwZWVjaF9tb2RlbHMvYmVzdF9vcGVuX3NvdXJjZV9zZWxmX2hvc3RlZF90ZXh0X3RvX3NwZWVjaF9tb2RlbHNfYmFubmVyLndlYnAiLAogICJhcnRpY2xlU2VjdGlvbiI6IFsKICAgICJUZWNobm9sb2d5IiwKICAgICJBSSBUb29scyIsCiAgICAiU2VsZi1Ib3N0aW5nIgogIF0sCiAgImtleXdvcmRzIjogWwogICAgInRleHQgdG8gc3BlZWNoIiwKICAgICJvcGVuIHNvdXJjZSBUVFMiLAogICAgInNlbGYtaG9zdGVkIEFJIiwKICAgICJGaXNoIEF1ZGlvIERyYW1hIDMiLAogICAgIkJyZWV6ZSBUVFMgMiIsCiAgICAiTWluZyAzLjAgVFRTIiwKICAgICJQaG9ub24gVFRTIiwKICAgICJGaXNoIEF1ZGlvIFMyIFBybyIsCiAgICAiU3RlcCBBdWRpbyBFZGl0WCIsCiAgICAiVm94dHJhbCBUVFMiLAogICAgIlF3ZW4zLVRUUyIsCiAgICAiVm94Q1BNMiIsCiAgICAiR0xNLVRUUyIsCiAgICAiSGlnZ3MgQXVkaW8gVjMiLAogICAgIktva29ybyBUVFMiLAogICAgIk1heWExIiwKICAgICJNYWdwaWUgVFRTIiwKICAgICJ2b2ljZSBjbG9uaW5nIiwKICAgICJ2TExNIiwKICAgICJMb2NhbEFJIiwKICAgICJPbGxhbWEgVFRTIiwKICAgICJsbGFtYS5jcHAiCiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp" "Speech Arena ranking, model size, and hosted API pricing for open-weight text-to-speech models" >}}

Text-to-speech is one of those things every project ends up needing at some point: narration for a video, a voice for an agent, notifications that don't need a screen. Open-weight models are now good enough to do this on your own machine, with no fee per character and no text sent to somebody's API.

We compare the best ones to self-host below, from **Fish Audio Drama 3**, which needs a large GPU, to **Phonon**, which runs on a laptop CPU. The ranking is primarily based on the scores from the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Artificial Analysis Speech Arena{{< /link >}}.

{{% tldr %}}

**Top open-weight TTS models, in the order blind listeners rank them:**
1. **Fish Audio Drama 3** - scenes with up to 16 speakers, needs a 48GB GPU - <a target="_blank" href="https://huggingface.co/fishaudio/drama-3">Hugging Face</a>
2. **Breeze TTS 2** - cloning and voice design on a 12GB card - <a target="_blank" href="https://huggingface.co/BreezeBlue/Breeze-TTS-2">Hugging Face</a>
3. **Ming 3.0 TTS** - best open model for cloning - <a target="_blank" href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B">Hugging Face</a>
4. **Phonon 31M** - English on a CPU or a phone - <a target="_blank" href="https://huggingface.co/gradium/phonon-31m-en">Hugging Face</a>
5. **Fish Audio S2 Pro** - inline `[tag]` prosody - <a target="_blank" href="https://fish.audio/s2/">fish.audio/s2</a>
6. **Step Audio EditX** - emotion editing - <a target="_blank" href="https://stepaudiollm.github.io/step-audio-editx/">Project page</a>
7. **Voxtral TTS** - cloning from three seconds of audio - <a target="_blank" href="https://mistral.ai/news/voxtral-tts/">Mistral</a>
8. **Magpie-Multilingual 357M** - 12 languages with fixed voices - <a target="_blank" href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard">NVIDIA</a>
9. **Kokoro 82M v1.0** - 8 languages on a CPU - <a target="_blank" href="https://github.com/hexgrad/kokoro">GitHub</a>
10. **Maya1** - design a voice from text - <a target="_blank" href="https://www.mayaresearch.ai/">mayaresearch.ai</a>
11. **Higgs Audio V3 TTS** - 100+ languages - <a target="_blank" href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b">Hugging Face</a>

**Good models the Speech Arena hasn't scored:** <a target="_blank" href="https://github.com/QwenLM/Qwen3-TTS">Qwen3-TTS</a>, <a target="_blank" href="https://github.com/OpenBMB/VoxCPM">VoxCPM2</a> and <a target="_blank" href="https://github.com/zai-org/GLM-TTS">GLM-TTS</a>.

**Best self-hosting tools:** <a target="_blank" href="https://docs.ollama.com/capabilities/speech">Ollama</a> for a quick start, <a target="_blank" href="https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal/tts.md">llama.cpp</a> for GGUF models without PyTorch, <a target="_blank" href="https://github.com/vllm-project/vllm-omni">vLLM-Omni</a> for production GPUs, <a target="_blank" href="https://github.com/mudler/LocalAI">LocalAI</a> for the most models, and <a target="_blank" href="https://github.com/remsky/Kokoro-FastAPI">Kokoro-FastAPI</a> for Kokoro.

{{% /tldr %}}

## Where open weights stand today

The ranking comes from the Artificial Analysis Speech Arena. Listeners hear two clips of the same text, don't know which model made each one, and pick the better one. That is still the most useful signal in TTS, because it measures whether the output sounds good to a human rather than a metric a vendor can train against. **Fish Audio Drama 3 is clearly ahead of every other open model**, Breeze TTS 2 comes second and Ming 3.0 TTS third. After that there's a gap, and then four models, from Phonon down to Voxtral TTS, that listeners rate almost the same. Size tells you very little about quality: Drama 3 is huge at 35B parameters, but Ming 3.0 TTS has only a 0.5B backbone, and tiny Phonon scores about the same as models with four billion parameters. We can get good speech with a small card, or with no GPU at all.

### Open-weight leaderboard

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Model</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Creator</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Elo</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen-Audio-3.1-TTS-Plus <em>(proprietary, for reference)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Alibaba</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,365</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs Eleven v4 <em>(proprietary, for reference)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,345</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Fish Audio Drama 3</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,281</strong></td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Breeze TTS 2</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">BreezeBlue</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,234</strong></td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Ming 3.0 TTS</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ant Group</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,175</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Phonon 31M (English)</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Gradium</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,105</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Fish Audio S2 Pro</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,101</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Step Audio EditX</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">StepFun</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,099</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Voxtral TTS</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Mistral</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,095</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Magpie-Multilingual 357M</strong> (v2602)</td>
  <td style="border:1px solid #ddd;padding:0.5em;">NVIDIA</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,061</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Kokoro 82M v1.0</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">hexgrad</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,060</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Maya1</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Maya Research</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,048</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Higgs Audio V3 TTS</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Boson AI</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,031</td>
</tr>
</tbody>
</table>

> Two proprietary models are included as reference points: Qwen-Audio-3.1-TTS-Plus, the overall leader, and ElevenLabs Eleven v4. The board also has a separate entry for an earlier preview of Drama 3. For the current scores and the full list, visit the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Speech Arena leaderboard{{< /link >}} directly.

## Best Open Source TTS Models

### 1. Fish Audio Drama 3 - the highest-ranked open model

{{< image "best_open_source_self_hosted_text_to_speech_models/drama_3.webp" "Fish Audio Drama 3 model card on Hugging Face showing 83 languages and 36B parameters" >}}

{{< link href="https://huggingface.co/fishaudio/drama-3" >}}Drama 3{{< /link >}} is a text-to-speech model built for scenes with several characters and for long audio. If you want an audiobook where every character has their own voice, a podcast-style dialogue or a scene for a game, this is the one we'd try first. You mark who is speaking with a tag, and write directions into the text where they should happen:

```
<|speaker:0|> Did you remember to buy the bread?
<|speaker:1|> [sighs] Of course I did, it is on the kitchen table.
```

One text can have up to 16 speakers. The model also clones voices from a short reference clip, and it can redo one line to match an earlier take. The catch is size: all 35B parameters have to fit in memory, so the vLLM-Omni recipe asks for a single GPU with at least **48GB**. An int4 version cuts the main weights from 37GB to about 21GB.

#### Key Specs

- **Architecture:** 35B mixture of experts, 3B active per token
- **Languages:** 80+
- **Speech Arena Elo:** 1,281
- **Self-hosting:** 48GB+ GPU, int4 version available; SGLang-Omni, vLLM-Omni or llama.cpp

### 2. Breeze TTS 2 (BreezeBlue) - three ways to get a voice on a 12GB card

{{< image "best_open_source_self_hosted_text_to_speech_models/breeze_tts_2.webp" "Breeze TTS 2 model card on Hugging Face showing the 3B parameter count" >}}

{{< link href="https://huggingface.co/BreezeBlue/Breeze-TTS-2" >}}Breeze TTS 2{{< /link >}} is a 3B model for people who want to direct a voice, not only have text read out. There are three ways to get a voice: **cloning** from reference audio, **Voice Design**, which builds a speaker from a written description, and **Voice Direction**, which clones a voice *and* steers its tone, emotion and pace. Vocal events go inline as `(laugh)`, `(cough)` or `(sigh)`.

It uses **about 7.7GiB of VRAM** in the normal mode, so a 12GB card is the stated minimum. We'd note two caveats. {{< link href="https://breezeblue.ai/breeze-tts-2" >}}breezeblue.ai{{< /link >}} advertises 51 languages, but the Hugging Face model card lists only English and Mandarin, so treat the rest as untested. And its high rank comes partly from its built-in voices: when every model clones the same voices, Ming 3.0 TTS and Drama 3 score higher.

#### Key Specs

- **Architecture:** 3B transformer, streaming, CFG guidance scale
- **Languages:** English and Mandarin documented (vendor claims 51)
- **Speech Arena Elo:** 1,234
- **Self-hosting:** 12GB VRAM minimum (~7.7GiB used), 24GB for the fast mode; PyTorch CLI, Docker or vLLM-Omni
- **Limits:** Only two documented languages

### 3. Ming 3.0 TTS (Ant Group) - the best open model for cloning voices

{{< image "best_open_source_self_hosted_text_to_speech_models/ming_3_tts.webp" "Ming-3.0-tts-0.5B model card on Hugging Face showing seven languages and voice cloning" >}}

{{< link href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B" >}}Ming 3.0 TTS{{< /link >}} is a small multilingual model that can clone a voice from a short clip. It has the best score of any open model on the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice" >}}Controlled Voice leaderboard{{< /link >}}, where every model clones the same voices, so start here if cloning is what you need. You can also describe a new voice in plain language, pick one of the built-in English and Chinese voices, or set the emotion, speed, pitch and volume.

The whole download is about 3GB, though the project publishes no VRAM figure. It covers seven languages: Chinese, English, German, Spanish, French, Korean and Japanese. The Hugging Face page holds only the weights, so you also clone the {{< link href="https://github.com/inclusionAI/Ming-3.0-tts" >}}GitHub repo{{< /link >}} to run it.

#### Key Specs

- **Architecture:** 0.5B backbone based on Qwen2.5, 44.1kHz output
- **Languages:** 7, plus Sichuanese and Cantonese
- **Speech Arena Elo:** 1,175
- **Self-hosting:** ~3GB download, NVIDIA GPU; Python scripts from the repo or vLLM-Omni; no published VRAM figure

### 4. Phonon 31M (Gradium) - English speech without a GPU

{{< image "best_open_source_self_hosted_text_to_speech_models/phonon.webp" "Phonon 31M English model card on Hugging Face showing 41M parameters and GGUF weights" >}}

{{< link href="https://huggingface.co/gradium/phonon-31m-en" >}}Phonon{{< /link >}} is a very small English model for apps that need a good voice on ordinary hardware: a screen reader, spoken alerts or a voice inside a mobile app. The weights file is 64.5MB, and it runs on a laptop CPU, on a phone or in the browser. We can try it with one command:

```bash
uvx ptts --lang en --quant q8 --voice Easton "Hello from Phonon." -o speech.wav
```

For its size the quality is a surprise. It scores above Kokoro, which is more than twice as big, and level with Fish S2 Pro and Step Audio EditX. The limits are clear, though. It speaks **English only**, you choose from about 40 voices, and there is **no voice cloning** in the open release.

#### Key Specs

- **Architecture:** 31M flow-matching transformer + Mimi codec, 24kHz
- **Languages:** English
- **Speech Arena Elo:** 1,105
- **Self-hosting:** CPU, browser, iOS or Android; Ollama, llama.cpp or Docker
- **Limits:** No voice cloning, English only

### 5. Fish Audio S2 Pro - prosody tags written into the text

{{< image "best_open_source_self_hosted_text_to_speech_models/fish_audio.webp" "Fish Audio S2 Pro product page" >}}

{{< link href="https://fish.audio/s2/" >}}Fish Audio S2 Pro{{< /link >}} is the smaller model from the makers of Drama 3, and the one to look at if you like how Drama 3 works but can't fit it on your GPU. You write prosody directly into the text as free-form tags:

```
[clears throat] Hey chat, how do I solve merge conflicts again?
[whisper in small voice] I definitely knew the answer yesterday. [exhale]
```

There are 15,000+ recognized tags, and they accept plain descriptions, so `[pitch up]` and `[flirty]` both work. It covers 80+ languages, with Japanese, English and Chinese in the top tier, and on a single H200 the first audio arrives in about 100ms. Fish doesn't publish a VRAM minimum.

#### Key Specs

- **Architecture:** Dual-AR - 4B Slow AR (Qwen3-4B based) + 400M Fast AR, 10 RVQ codebooks
- **Languages:** 80+ (tiered)
- **Speech Arena Elo:** 1,101
- **Vendor benchmarks:** 0.54% WER (Seed-TTS test-zh), 81.88% EmergentTTS-Eval win rate
- **Self-hosting:** SGLang-Omni, vLLM-Omni or llama.cpp; no published VRAM floor

### 6. Step Audio EditX (StepFun) - change the emotion after you generate

{{< image "best_open_source_self_hosted_text_to_speech_models/step_audio_editx.webp" "Step Audio EditX project page by StepFun" >}}

{{< link href="https://stepaudiollm.github.io/step-audio-editx/" >}}Step Audio EditX{{< /link >}} is an audio editing model that also does TTS. It suits you if you often like a take except for the mood, because you can adjust the emotion of a clip instead of generating it again from zero. It also has tags for breathing, laughter and sighing, zero-shot cloning, and tools to remove noise and trim silence.

It's designed for clips under 30 seconds, so long narration means splitting the text yourself. Language coverage is narrow too: Mandarin, English, Japanese, Korean and two Chinese dialects. StepFun's newer TTS models are API-only, so don't expect a v2.

#### Key Specs

- **Architecture:** Dual-codebook tokenizer, 3B audio LLM, flow-matching decoder
- **Languages:** Mandarin, English, Sichuanese, Cantonese, Japanese, Korean
- **Speech Arena Elo:** 1,099
- **Self-hosting:** 12GB VRAM minimum, 16GB is safer; 6-8GB with 4-bit weights; vLLM supported

### 7. Voxtral TTS (Mistral) - voice cloning from three seconds of audio

{{< image "best_open_source_self_hosted_text_to_speech_models/voxtral.webp" "Mistral Voxtral TTS announcement page" >}}

{{< link href="https://mistral.ai/news/voxtral-tts/" >}}Voxtral TTS{{< /link >}} is a multilingual model with easy voice cloning, and one of the most straightforward here to actually run: a single GPU with **16GB VRAM**, served through vLLM-Omni. It clones from **about three seconds of reference audio with no transcript required**, which is useful when all you have is a short voice note.

In blind tests of cloned voices, Ming 3.0 TTS and Drama 3 score higher. Mistral also publishes no word error rate or speaker-similarity numbers, and its newer Voxtral TTS 3.1 is closed.

#### Key Specs

- **Architecture:** 3.4B decoder (Ministral 3B based) + 390M flow-matching acoustic model + 300M codec
- **Languages:** 9 - English, French, German, Spanish, Dutch, Portuguese, Italian, Hindi, Arabic
- **Speech Arena Elo:** 1,095
- **Self-hosting:** Single GPU, 16GB+ VRAM, vLLM-Omni; ~9.7x real-time on an H200

### 8. NVIDIA Magpie-Multilingual 357M - 12 languages in a small model

{{< image "best_open_source_self_hosted_text_to_speech_models/magpie.webp" "NVIDIA Magpie TTS Multilingual model card" >}}

{{< link href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard" >}}Magpie-TTS Multilingual{{< /link >}} is a 357M model that covers **12 languages**. It's aimed at voice agents and narration, where you want one consistent voice. You get 5 fixed speakers, and NVIDIA has **removed voice cloning** on purpose. If you need cloning, that's a separate model, Magpie TTS Zeroshot.

Each run is capped at 20 seconds in standard mode, and longer text needs the long-form mode. The score on Artificial Analysis is for the older `v2602` checkpoint, so listen to the latest one, `v2607`, yourself.

#### Key Specs

- **Architecture:** Transformer encoder-decoder, 8-codebook NanoCodec at 22kHz, 357M params
- **Languages:** 12 - English, Spanish, German, French, Italian, Vietnamese, Mandarin, Hindi, Japanese, Arabic, Korean, Portuguese
- **Speech Arena Elo:** 1,061 (v2602 checkpoint)
- **Self-hosting:** NVIDIA NeMo; A10/A100/H100; no published VRAM figure
- **Limits:** No voice cloning, 20s per inference in standard mode

### 9. Kokoro 82M v1.0 - 82 million parameters, still in the top ten

{{< image "best_open_source_self_hosted_text_to_speech_models/kokoro.webp" "Kokoro 82M TTS GitHub repository" >}}

{{< link href="https://github.com/hexgrad/kokoro" >}}Kokoro{{< /link >}} is a small multilingual model that reads text in a decent voice on almost any computer. It runs in **under 2GB of VRAM**, or on a CPU with about 4GB of RAM, and it still scores above Maya1 and Higgs Audio V3, which are far bigger. It's also the most downloaded TTS model on Hugging Face, with **more than 13 million downloads a month**.

The tradeoff is **no voice cloning and no emotion control**. You get 54 preset voices across 8 languages, which works well for audiobooks, notifications or an app's narrator. The original repo no longer changes, so run it through {{< link href="https://github.com/thewh1teagle/kokoro-onnx" >}}kokoro-onnx{{< /link >}} or {{< link href="https://github.com/remsky/Kokoro-FastAPI" >}}Kokoro-FastAPI{{< /link >}}.

#### Key Specs

- **Architecture:** StyleTTS 2 + ISTFTNet vocoder, decoder-only, 82M params
- **Languages:** 8 languages, 54 preset voices
- **Speech Arena Elo:** 1,060
- **Self-hosting:** Under 2GB VRAM, or CPU-only via ONNX; Apple Silicon MPS supported
- **Limits:** No voice cloning, no emotion control

We have a full walkthrough of running Kokoro on free hardware: [Self-Hosting Text-to-Speech AI for Free on Google Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

### 10. Maya1 - describe the voice you want in words

{{< image "best_open_source_self_hosted_text_to_speech_models/maya1.webp" "Maya Research homepage" >}}

{{< link href="https://www.mayaresearch.ai/" >}}Maya1{{< /link >}} is an English model that builds a voice from a description. Instead of cloning from a reference clip, you *describe* the voice you want:

`<description="40-year-old male, warm, low pitch, conversational">`

You're not copying anyone, so there is no consent problem to manage. It has 20+ inline emotion tags, streams at a claimed sub-100ms latency on vLLM, and wants 16GB+ of VRAM. Ming 3.0 TTS, Breeze TTS 2, Qwen3-TTS VoiceDesign and VoxCPM2 can design a voice from text as well, so try them alongside Maya1.

#### Key Specs

- **Architecture:** 3B Llama-style decoder + SNAC neural codec, 24kHz
- **Languages:** English only (multi-accent)
- **Speech Arena Elo:** 1,048
- **Self-hosting:** Single GPU, 16GB+ VRAM, vLLM; sub-100ms streaming latency claimed

### 11. Higgs Audio V3 TTS (Boson AI) - 100+ languages with the error rates published

{{< link href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b" >}}Higgs Audio V3 TTS{{< /link >}} is a 4B model with the widest tested language coverage in this ranking. If you need to dub a video or read an article in a language the others skip, look here. Boson AI evaluated 111 languages and reports single-digit error rates for 102 of them. It also calls the model "Higgs TTS 3"; it's the same one.

Controls go inline: emotion tags, styles such as singing, shouting and whispering, sound effects, speed, pitch and pauses. It also clones from a reference clip. Boson publishes **no VRAM figure**, so you'll have to measure it. For serving, use {{< link href="https://github.com/sgl-project/sglang-omni" >}}SGLang-Omni{{< /link >}} or vLLM-Omni.

#### Key Specs

- **Architecture:** 4B, Qwen3-based multimodal backbone, 8k context
- **Languages:** 100+, 85 at under 5% error rate
- **Speech Arena Elo:** 1,031
- **Self-hosting:** SGLang-Omni or vLLM-Omni; no published VRAM floor

## Strong open models the Speech Arena hasn't scored

Three more good open-weight models are worth testing. They have no blind-listening score yet, so we can't rank them, and it's best to try them on your own text.

### Qwen3-TTS - one of the most downloaded TTS families

{{< link href="https://github.com/QwenLM/Qwen3-TTS" >}}Qwen3-TTS{{< /link >}} (Alibaba) is one of the models people are actually running: the 1.7B base checkpoint alone has **more than four million Hugging Face downloads a month**. It covers ten languages and comes in several versions. Use Base for cloning, CustomVoice for ready-made speakers, and VoiceDesign to describe the voice you want.

It runs on vLLM-Omni, LocalAI and llama.cpp. The repo has gone quiet, though, and Alibaba's newer Qwen-Audio speech models are closed. The "Qwen3 TTS" on the Artificial Analysis leaderboard is a hosted model that isn't marked as open weights, so don't judge this one by that score.

### VoxCPM2 - 30 languages, 48kHz, and it runs on a CPU

{{< link href="https://github.com/OpenBMB/VoxCPM" >}}VoxCPM2{{< /link >}} (OpenBMB) is the one to look at if you need more languages than Ming offers. It's a 2B model covering **30 languages** plus nine Chinese dialects, and it outputs at **48kHz**, the highest sample rate in this guide. You can describe a voice in text, clone one from a reference clip, or add a transcript of the clip for a closer copy.

It needs about **8GB of VRAM**, and llama.cpp can run it on a CPU without PyTorch. On an Apple M4 Pro that is still slower than real time, so use it for audio you prepare in advance, not for live conversation.

### GLM-TTS - Zhipu's RL-tuned cloner

{{< link href="https://github.com/zai-org/GLM-TTS" >}}GLM-TTS{{< /link >}} (Zhipu AI) is worth a look if you mainly need Chinese speech. Zhipu tuned it with **reinforcement learning** for speaker similarity, accuracy, emotion and laughter, and reports fewer errors on Chinese than the same model without it.

It clones from 3 to 10 seconds of audio, and you can mix phonemes into the text to control pronunciation. It's **Chinese and English only**, with no published VRAM figure and a much smaller community than the other two.

## How to self-host these models

Self-hosting a TTS model used to mean a seperate Python repo for every model. It's much easier now, and **Ollama can do it too**. We can install a voice and hear it with one command:

```bash
ollama run phonon "Hello from Ollama."
```

It also answers on OpenAI's `POST /v1/audio/speech` endpoint, so most apps with a custom base URL setting can use it. The limitation is the list of models: Phonon and Liquid AI's {{< link href="https://ollama.com/library/lfm3-audio" >}}LFM3 audio models{{< /link >}} are there, but Drama 3, Breeze, Ming and Kokoro are not.

For a wider choice without Python, we'd use **llama.cpp**. Its `llama-tts` tool and `llama-server` run Qwen3-TTS, Phonon, Kokoro, VoxCPM2, Fish S2 Pro and Drama 3 from GGUF files. Some of these you have to convert yourself first.

Hugging Face Transformers is less complete. It includes Phonon, but Kokoro still lives in its own repo with its own inference path.

### The servers worth using

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Tool</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Best for</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Models covered</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/mudler/LocalAI">LocalAI</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Broadest coverage, one server for TTS + LLM + more</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen3-TTS, Kokoro, VoxCPM, Magpie and many older models</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/vllm-project/vllm-omni">vLLM-Omni</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Production GPU serving, streaming, batching</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Breeze TTS 2, Ming 3.0 TTS, Qwen3-TTS, Fish S2 Pro, Voxtral TTS, VoxCPM2, Higgs Audio V3, GLM-TTS, Phonon</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/ggml-org/llama.cpp">llama.cpp</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">GGUF on CPU, Metal, CUDA or Vulkan, no PyTorch</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen3-TTS, Phonon, Kokoro, VoxCPM2, Fish S2 Pro, Drama 3</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/sgl-project/sglang-omni">SGLang-Omni</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Serving Drama 3 and other large models to many users</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Drama 3, Fish S2 Pro, Higgs Audio V3, Ming 3.0 TTS, Qwen3-TTS, Voxtral TTS</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://docs.ollama.com/capabilities/speech">Ollama</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Trying a voice with one command</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon, LFM3 audio</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/remsky/Kokoro-FastAPI">Kokoro-FastAPI</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fastest path to a Kokoro endpoint</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Kokoro-82M only</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/thewh1teagle/kokoro-onnx">kokoro-onnx</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">CPU and edge, no PyTorch dependency</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Kokoro-82M only</td>
</tr>
</tbody>
</table>

**On vLLM specifically, the detail matters:** text-to-speech lives in a separate official subproject, **{{< link href="https://github.com/vllm-project/vllm-omni" >}}vLLM-Omni{{< /link >}}**, which is where you'll find `/v1/audio/speech`, `/v1/audio/voices`, batch endpoints and a WebSocket streaming endpoint. If a tutorial tells you to serve Fish S2 Pro or Voxtral TTS from plain vLLM, it's out of date.

We'd also steer clear of a few landmines:

- **openedai-speech is archived and dead**, and one of the four successors its README reccomends is itself long dead. Don't start here.
- **{{< link href="https://github.com/speaches-ai/speaches" >}}Speaches{{< /link >}}** bills itself as "Ollama, but for TTS/STT", but it only runs Kokoro and Piper and its `master` branch has gone quiet.
- **Drama 3 is safer on SGLang-Omni.** vLLM-Omni has a recipe for it, but its own model list marks serving on the current engine as unvalidated.

For the wider self-hosting picture, our guides on [self-hosting any LLM](/blog/how_to_self_host_any_llm_step_by_step_guide/) and [picking hardware for local models](/blog/best_hardware_for_self_hosting_local_llms/) cover the GPU, quantization, and driver groundwork that applies here too.

### Getting to your TTS server from outside your network

Once your model is serving on `localhost:8880` or wherever, you'll usually want to reach it from somewhere else - a phone, a staging app, a teammate, or an AI agent that needs a voice. A Pinggy tunnel is a one-liner for that:

```bash
ssh -p 443 -R0:localhost:8880 free.pinggy.io
```

That prints a public HTTPS URL like `https://abc123.a.pinggy.link` pointing at your local endpoint, so an OpenAI-compatible client can hit `/v1/audio/speech` on it from anywhere without you opening a port or configuring a reverse proxy. We've written this up in more depth for [Voicebox, a local-first AI voice studio](/blog/self_host_voicebox_with_pinggy/), and for [Kokoro running on a free Colab GPU](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

## Self-hosting quick decision guide

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Your Need</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Recommended Model</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Why</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Best quality, full stop</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Drama 3</td>
  <td style="border:1px solid #ddd;padding:0.5em;">First among open weights on Artificial Analysis; needs a 48GB GPU</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">High volume on a budget</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon or Kokoro 82M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Both run on a CPU for the price of electricity; Phonon for English, Kokoro for 8 languages</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Cloning a specific voice</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">The best open model when every model clones the same voices; VoxCPM2 if you need more languages</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">A scene with several speakers</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Drama 3</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Up to 16 speakers in one text, each with their own voice</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Fine-grained emotion direction</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Drama 3 or Step Audio EditX</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Directions written into the text, or changing the emotion of a clip you already have</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Several languages in one model</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2 or Magpie</td>
  <td style="border:1px solid #ddd;padding:0.5em;">30 and 12 languages; only VoxCPM2 clones voices</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Widest language coverage</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Higgs Audio V3 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">100+ languages with published error rates</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">A voice with no reference audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS, Qwen3-TTS VoiceDesign or Maya1</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Describe the speaker in text, no consent problem to manage</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Voice agents, one consistent voice</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Magpie-Multilingual 357M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fixed speakers by design, 357M params</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Highest audio fidelity</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Native 48kHz output, above the 44kHz of Drama 3 and Ming</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">No GPU at all</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon or Kokoro</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon via Ollama, Kokoro via ONNX; neither needs PyTorch</td>
</tr>
</tbody>
</table>

## Conclusion

Open-weight speech models are now good enough for most projects. If we had a large GPU, we'd start with **Fish Audio Drama 3**. For cloning a voice, we'd use **Ming 3.0 TTS**, and for English on a normal computer, **Phonon** is one Ollama command away. Whichever you choose, listen to a few samples of your own text before you decide.
