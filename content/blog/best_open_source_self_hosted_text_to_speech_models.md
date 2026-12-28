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

Text-to-speech has become one of those quiet requirements almost every project runs into sooner or later: narration for a video, a voice for an agent, spoken notifications that never needed a screen. Until recently the easiest answer was to send the text to a hosted API and pay per character, because the models you could run on your own machine sounded like a satnav.

Open-weight models have changed that. Below we compare the ones worth self-hosting, from **Fish Audio Drama 3**, a large model that needs a serious GPU, down to **Phonon**, which speaks English on a laptop CPU or in a browser tab, and the ranking follows blind listeners on the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Artificial Analysis Speech Arena{{< /link >}}.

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

The ranking comes from the Artificial Analysis Speech Arena, where a listener hears two clips of the same text without knowing which model produced either one and then picks the better clip. It's still the most useful signal in TTS because it measures how the output sounds to a person rather than a number a vendor can train against. **Fish Audio Drama 3 leads every open model**, with Breeze TTS 2 second and Ming 3.0 TTS third. After those three comes a gap, and then four models from Phonon down to Voxtral TTS that listeners score almost level with one another. Size explains very little of it: Drama 3 carries 35B parameters, Ming 3.0 TTS takes third place with a 0.5B backbone, and tiny Phonon scores about the same as models with four billion parameters. We can get decent speech from a small card, or from no GPU at all.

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

> Two proprietary models are included as reference points: Qwen-Audio-3.1-TTS-Plus, the overall leader, and ElevenLabs Eleven v4. The board also lists an earlier preview of Drama 3 separately. For current scores and the full list, open the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Speech Arena leaderboard{{< /link >}}.

## Best Open Source TTS Models

### 1. Fish Audio Drama 3 - the highest-ranked open model

{{< image "best_open_source_self_hosted_text_to_speech_models/drama_3.webp" "Fish Audio Drama 3 model card on Hugging Face showing 83 languages and 36B parameters" >}}

{{< link href="https://huggingface.co/fishaudio/drama-3" >}}Drama 3{{< /link >}} is a text-to-speech model built for scenes with several characters and for long audio. If you want an audiobook where every character has a different voice, a podcast-style dialogue, or a scene for a game, we would reach for it first. Speaker turns are marked with a tag, and directions sit inline in the text where the delivery should change:

```
<|speaker:0|> Did you remember to buy the bread?
<|speaker:1|> [sighs] Of course I did, it is on the kitchen table.
```

One text can carry up to 16 speakers, and the model clones voices from a short reference clip. It can also redo a single line so the new take matches the one before it. The catch is size, since all 35B parameters have to fit in memory at once and the vLLM-Omni recipe asks for a single GPU with at least **48GB**; an int4 build cuts the main weights from 37GB to about 21GB.

#### Key Specs

- **Architecture:** 35B mixture of experts, 3B active per token
- **Languages:** 80+
- **Speech Arena Elo:** 1,281
- **Self-hosting:** 48GB+ GPU, int4 version available; SGLang-Omni, vLLM-Omni or llama.cpp

### 2. Breeze TTS 2 (BreezeBlue) - three ways to get a voice on a 12GB card

{{< image "best_open_source_self_hosted_text_to_speech_models/breeze_tts_2.webp" "Breeze TTS 2 model card on Hugging Face showing the 3B parameter count" >}}

{{< link href="https://huggingface.co/BreezeBlue/Breeze-TTS-2" >}}Breeze TTS 2{{< /link >}} is a 3B model aimed at people who want to direct a performance rather than just have text read aloud. There are three ways to get a voice: **cloning** from reference audio, **Voice Design**, which builds a speaker from a written description, and **Voice Direction**, which copies a voice *and* steers its tone, emotion and pace at once. Vocal events go inline as `(laugh)`, `(cough)` or `(sigh)`.

Normal mode uses **about 7.7GiB of VRAM**, so the listed minimum is a 12GB card. We'd flag two caveats. {{< link href="https://breezeblue.ai/breeze-tts-2" >}}breezeblue.ai{{< /link >}} advertises 51 languages, yet the Hugging Face model card documents only English and Mandarin, so treat the rest as untested. Its high rank also owes something to the built-in voices, because when every model clones the same voice, Ming 3.0 TTS and Drama 3 score higher.

#### Key Specs

- **Architecture:** 3B transformer, streaming, CFG guidance scale
- **Languages:** English and Mandarin documented (vendor claims 51)
- **Speech Arena Elo:** 1,234
- **Self-hosting:** 12GB VRAM minimum (~7.7GiB used), 24GB for the fast mode; PyTorch CLI, Docker or vLLM-Omni
- **Limits:** Only two documented languages

### 3. Ming 3.0 TTS (Ant Group) - the best open model for cloning voices

{{< image "best_open_source_self_hosted_text_to_speech_models/ming_3_tts.webp" "Ming-3.0-tts-0.5B model card on Hugging Face showing seven languages and voice cloning" >}}

{{< link href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B" >}}Ming 3.0 TTS{{< /link >}} is a small multilingual model that clones a voice from a short clip, and it holds the best score of any open model on the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice" >}}Controlled Voice leaderboard{{< /link >}}, where every model clones the same voices. That makes it the natural place to start when cloning is the job. You can also describe a new voice in plain language, pick one of the built-in English and Chinese voices, or set emotion, speed, pitch and volume by hand.

The whole download is about 3GB, though the project publishes no VRAM figure. It covers seven languages: Chinese, English, German, Spanish, French, Korean and Japanese. The Hugging Face page holds only the weights, so you'll also need to clone the {{< link href="https://github.com/inclusionAI/Ming-3.0-tts" >}}GitHub repo{{< /link >}} to run it.

#### Key Specs

- **Architecture:** 0.5B backbone based on Qwen2.5, 44.1kHz output
- **Languages:** 7, plus Sichuanese and Cantonese
- **Speech Arena Elo:** 1,175
- **Self-hosting:** ~3GB download, NVIDIA GPU; Python scripts from the repo or vLLM-Omni; no published VRAM figure

### 4. Phonon 31M (Gradium) - English speech without a GPU

{{< image "best_open_source_self_hosted_text_to_speech_models/phonon.webp" "Phonon 31M English model card on Hugging Face showing 41M parameters and GGUF weights" >}}

{{< link href="https://huggingface.co/gradium/phonon-31m-en" >}}Phonon{{< /link >}} is a tiny English model for apps that need a good voice on ordinary hardware: a screen reader, spoken alerts, or the voice inside a mobile app. The weights file is 64.5MB and it runs on a laptop CPU, on a phone, or in a browser tab. We can try it with one command:

```bash
uvx ptts --lang en --quant q8 --voice Easton "Hello from Phonon." -o speech.wav
```

For its size the quality is a surprise, with a score above Kokoro at more than twice the parameter count and level with Fish S2 Pro and Step Audio EditX. The limits are clear: it speaks **English only**, offers about 40 voices to choose from, and has **no voice cloning** in the open release.

#### Key Specs

- **Architecture:** 31M flow-matching transformer + Mimi codec, 24kHz
- **Languages:** English
- **Speech Arena Elo:** 1,105
- **Self-hosting:** CPU, browser, iOS or Android; Ollama, llama.cpp or Docker
- **Limits:** No voice cloning, English only

### 5. Fish Audio S2 Pro - prosody tags written into the text

{{< image "best_open_source_self_hosted_text_to_speech_models/fish_audio.webp" "Fish Audio S2 Pro product page" >}}

{{< link href="https://fish.audio/s2/" >}}Fish Audio S2 Pro{{< /link >}} comes from the same team as Drama 3, at a size that fits on a GPU the bigger model cannot use. If you like how Drama 3 handles direction but have no room for 48GB of weights, this is the one to look at. Prosody goes straight into the text as free-form tags:

```
[clears throat] Hey chat, how do I solve merge conflicts again?
[whisper in small voice] I definitely knew the answer yesterday. [exhale]
```

The tag vocabulary runs past 15,000 entries and accepts ordinary descriptions, so `[pitch up]` and `[flirty]` work the same way. It supports more than 80 languages, with Japanese, English and Chinese rated in the top tier, and on a single H200 the first audio comes back in about 100ms. Fish publishes no VRAM minimum, so we would measure it on our own card before planning around it.

#### Key Specs

- **Architecture:** Dual-AR - 4B Slow AR (Qwen3-4B based) + 400M Fast AR, 10 RVQ codebooks
- **Languages:** 80+ (tiered)
- **Speech Arena Elo:** 1,101
- **Vendor benchmarks:** 0.54% WER (Seed-TTS test-zh), 81.88% EmergentTTS-Eval win rate
- **Self-hosting:** SGLang-Omni, vLLM-Omni or llama.cpp; no published VRAM floor

### 6. Step Audio EditX (StepFun) - change the emotion after you generate

{{< image "best_open_source_self_hosted_text_to_speech_models/step_audio_editx.webp" "Step Audio EditX project page by StepFun" >}}

{{< link href="https://stepaudiollm.github.io/step-audio-editx/" >}}Step Audio EditX{{< /link >}} began as an audio editing model and also does text-to-speech, which makes it the odd one out here. It earns its place when you like a take except for the mood, since you can change the emotion of a clip you already have instead of generating the line again from scratch. It also has inline tags for breathing, laughter and sighing, zero-shot cloning from a reference clip, and tools for removing noise and trimming silence.

Its clips are short by design, under 30 seconds each, so long narration means splitting the text yourself. Language coverage is narrow too, covering Mandarin, English, Japanese, Korean and two Chinese dialects, and StepFun has moved its newer TTS models to a closed API, so don't hold out for a v2.

#### Key Specs

- **Architecture:** Dual-codebook tokenizer, 3B audio LLM, flow-matching decoder
- **Languages:** Mandarin, English, Sichuanese, Cantonese, Japanese, Korean
- **Speech Arena Elo:** 1,099
- **Self-hosting:** 12GB VRAM minimum, 16GB is safer; 6-8GB with 4-bit weights; vLLM supported

### 7. Voxtral TTS (Mistral) - voice cloning from three seconds of audio

{{< image "best_open_source_self_hosted_text_to_speech_models/voxtral.webp" "Mistral Voxtral TTS announcement page" >}}

{{< link href="https://mistral.ai/news/voxtral-tts/" >}}Voxtral TTS{{< /link >}} is the model to pick if you want multilingual speech and easy voice cloning with as little setup as possible: it fits on a single GPU with **16GB of VRAM** and serves through vLLM-Omni. The cloning is unusually forgiving, because **around three seconds of reference audio is enough and no transcript is required**, which matters when all you have is a short voice memo.

Blind listeners still put Ming 3.0 TTS and Drama 3 ahead of it on cloned voices. Mistral publishes no word error rate or speaker-similarity numbers, and the newer Voxtral TTS 3.1 is closed source.

#### Key Specs

- **Architecture:** 3.4B decoder (Ministral 3B based) + 390M flow-matching acoustic model + 300M codec
- **Languages:** 9 - English, French, German, Spanish, Dutch, Portuguese, Italian, Hindi, Arabic
- **Speech Arena Elo:** 1,095
- **Self-hosting:** Single GPU, 16GB+ VRAM, vLLM-Omni; ~9.7x real-time on an H200

### 8. NVIDIA Magpie-Multilingual 357M - 12 languages in a small model

{{< image "best_open_source_self_hosted_text_to_speech_models/magpie.webp" "NVIDIA Magpie TTS Multilingual model card" >}}

{{< link href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard" >}}Magpie-TTS Multilingual{{< /link >}} packs **12 languages** into 357M parameters and is aimed at voice agents and narration, the kind of job where one steady voice matters more than a large cast of characters. NVIDIA gives you 5 fixed speakers and has **removed voice cloning** on purpose; if cloning is what you need, that lives in a separate model, Magpie TTS Zeroshot.

Standard mode caps each run at 20 seconds, so longer text has to go through the long-form mode. The Artificial Analysis score belongs to the older `v2602` checkpoint, so listen to the current `v2607` yourself before you commit to it.

#### Key Specs

- **Architecture:** Transformer encoder-decoder, 8-codebook NanoCodec at 22kHz, 357M params
- **Languages:** 12 - English, Spanish, German, French, Italian, Vietnamese, Mandarin, Hindi, Japanese, Arabic, Korean, Portuguese
- **Speech Arena Elo:** 1,061 (v2602 checkpoint)
- **Self-hosting:** NVIDIA NeMo; A10/A100/H100; no published VRAM figure
- **Limits:** No voice cloning, 20s per inference in standard mode

### 9. Kokoro 82M v1.0 - 82 million parameters, still in the top ten

{{< image "best_open_source_self_hosted_text_to_speech_models/kokoro.webp" "Kokoro 82M TTS GitHub repository" >}}

{{< link href="https://github.com/hexgrad/kokoro" >}}Kokoro{{< /link >}} is the model most people have already heard without knowing it: 82M parameters, **under 2GB of VRAM** or a CPU with about 4GB of RAM, and still ahead of Maya1 and Higgs Audio V3 on the Arena, both of which are much larger. With **more than 13 million downloads a month** on Hugging Face, it is also the most downloaded TTS model on the platform.

What you give up is control, because there is **no voice cloning and no emotion setting**. The 54 preset voices across 8 languages are plenty for audiobooks, alerts and a product narrator, and since the original repo no longer changes, run it through {{< link href="https://github.com/thewh1teagle/kokoro-onnx" >}}kokoro-onnx{{< /link >}} or {{< link href="https://github.com/remsky/Kokoro-FastAPI" >}}Kokoro-FastAPI{{< /link >}}.

We've got a full walkthrough of running Kokoro on free hardware: [Self-Hosting Text-to-Speech AI for Free on Google Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

### 10. Maya1 - describe the voice you want in words

{{< image "best_open_source_self_hosted_text_to_speech_models/maya1.webp" "Maya Research homepage" >}}

{{< link href="https://www.mayaresearch.ai/" >}}Maya1{{< /link >}} is an English model that builds a speaker from a written description rather than from a sample. Instead of cloning someone out of a reference clip, you *describe* the voice you want:

`<description="40-year-old male, warm, low pitch, conversational">`

Because nobody's voice is being copied, there's no consent problem to manage. It carries 20+ inline emotion tags, streams at a claimed sub-100ms latency on vLLM, and asks for 16GB+ of VRAM. Ming 3.0 TTS, Breeze TTS 2, Qwen3-TTS VoiceDesign and VoxCPM2 can all design a voice from text too, so try a few of them on the same prompt.

#### Key Specs

- **Architecture:** 3B Llama-style decoder + SNAC neural codec, 24kHz
- **Languages:** English only (multi-accent)
- **Speech Arena Elo:** 1,048
- **Self-hosting:** Single GPU, 16GB+ VRAM, vLLM; sub-100ms streaming latency claimed

### 11. Higgs Audio V3 TTS (Boson AI) - 100+ languages with the error rates published

{{< link href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b" >}}Higgs Audio V3 TTS{{< /link >}} is a 4B model with the broadest tested language coverage in this ranking, which makes it the first thing we would try if you need to dub footage or read an article in a language the smaller models skip. Boson AI evaluated 111 languages and reports single-digit error rates for 102 of them. The company also markets the same weights under the name "Higgs TTS 3", so do not be thrown if you see both names.

Everything is directed inline: emotion tags, styles such as singing, shouting and whispering, sound effects, speed, pitch and pauses, plus cloning from a reference clip. Boson publishes **no VRAM figure**, so you'll have to measure it on your hardware, and you serve it with {{< link href="https://github.com/sgl-project/sglang-omni" >}}SGLang-Omni{{< /link >}} or vLLM-Omni.

#### Key Specs

- **Architecture:** 4B, Qwen3-based multimodal backbone, 8k context
- **Languages:** 100+, 85 at under 5% error rate
- **Speech Arena Elo:** 1,031
- **Self-hosting:** SGLang-Omni or vLLM-Omni; no published VRAM floor

## Strong open models the Speech Arena hasn't scored

Three more open-weight models deserve a place on your shortlist even though no blind-listening score exists for them yet, which means we cannot rank them and you should judge them on your own text.

### Qwen3-TTS - one of the most downloaded TTS families

{{< link href="https://github.com/QwenLM/Qwen3-TTS" >}}Qwen3-TTS{{< /link >}} (Alibaba) is among the TTS models people actually run at scale, with the 1.7B base checkpoint alone pulling **more than four million Hugging Face downloads a month**. Ten languages are covered, and the family splits into three versions: Base for cloning, CustomVoice for ready-made speakers and VoiceDesign for describing a voice in words.

We'd say the tooling is there, covering vLLM-Omni, LocalAI and llama.cpp, though the repo has gone quiet and Alibaba's newer Qwen-Audio speech models are closed. Note that the "Qwen3 TTS" entry on the Artificial Analysis leaderboard is a hosted model that is not marked open weights, so that score tells you nothing about this release.

### VoxCPM2 - 30 languages, 48kHz, and it runs on a CPU

{{< link href="https://github.com/OpenBMB/VoxCPM" >}}VoxCPM2{{< /link >}} (OpenBMB) is our pick when seven languages are not enough: a 2B model covering **30 languages** plus nine Chinese dialects, outputting at **48kHz**, the highest sample rate in this guide. It can describe a voice from text, clone one from a reference clip, or take a transcript of that clip for a closer match.

The footprint is modest at about **8GB of VRAM**, and llama.cpp can run it on a CPU without PyTorch at all. On an Apple M4 Pro that is still slower than real time, so plan around jobs you render in advance rather than live conversation.

### GLM-TTS - Zhipu's RL-tuned cloner

{{< link href="https://github.com/zai-org/GLM-TTS" >}}GLM-TTS{{< /link >}} (Zhipu AI) is worth trying if Chinese is the main language you need. Zhipu trained it with **reinforcement learning** aimed at speaker similarity, accuracy, emotion and laughter, and reports fewer errors on Chinese than the base model without that tuning.

Cloning takes 3 to 10 seconds of audio, and you can mix phonemes into the text to steer pronunciation. It handles **Chinese and English only**, publishes no VRAM figure, and has a much smaller community than the other two.

## How to self-host these models

Running a TTS model yourself used to mean a seperate Python repo per model, each with its own install instructions. Today it's considerably less work, and **Ollama can do it too**. Installing a voice and hearing it takes one command:

```bash
ollama run phonon "Hello from Ollama."
```

Ollama also exposes OpenAI's `POST /v1/audio/speech` endpoint, so most apps that let you set a custom base URL will talk to it. What limits it is the model list: Phonon and Liquid AI's {{< link href="https://ollama.com/library/lfm3-audio" >}}LFM3 audio models{{< /link >}} are available, while Drama 3, Breeze, Ming and Kokoro are not.

When you want more choice and still no Python, we'd reach for **llama.cpp**. Its `llama-tts` tool and `llama-server` run Qwen3-TTS, Phonon, Kokoro, VoxCPM2, Fish S2 Pro and Drama 3 from GGUF files, though a couple of those you have to convert yourself first.

Hugging Face Transformers covers less ground than you might expect: Phonon is included, but Kokoro still lives in its own repository with its own inference path.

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

**On vLLM specifically, the detail matters:** text-to-speech lives in a separate official subproject, **{{< link href="https://github.com/vllm-project/vllm-omni" >}}vLLM-Omni{{< /link >}}**, and that is where `/v1/audio/speech`, `/v1/audio/voices`, the batch endpoints and a WebSocket streaming endpoint actually live. If a tutorial tells you to serve Fish S2 Pro or Voxtral TTS from plain vLLM, it is out of date.

A few landmines are worth steering around:

- **openedai-speech is archived and dead**, and one of the four successors its README reccomends is itself long dead. Do not start here.
- **{{< link href="https://github.com/speaches-ai/speaches" >}}Speaches{{< /link >}}** bills itself as "Ollama, but for TTS/STT", yet it only runs Kokoro and Piper, and its `master` branch has gone quiet.
- **Drama 3 is safer on SGLang-Omni.** vLLM-Omni has a recipe for it, but its own model list marks serving on the current engine as unvalidated.

If you are still setting up the machine, our guides on [self-hosting any LLM](/blog/how_to_self_host_any_llm_step_by_step_guide/) and [picking hardware for local models](/blog/best_hardware_for_self_hosting_local_llms/) cover the GPU, quantization and driver groundwork that applies here too.

### Getting to your TTS server from outside your network

Once the model is serving on `localhost:8880` or wherever you put it, chances are you'll want to reach it from somewhere else: a phone, a staging app, a teammate, or an AI agent that needs a voice. A Pinggy tunnel gets you there in one line:

```bash
ssh -p 443 -R0:localhost:8880 free.pinggy.io
```

That prints a public HTTPS URL such as `https://abc123.a.pinggy.link` that forwards to your local endpoint, so an OpenAI-compatible client can hit `/v1/audio/speech` on it from anywhere without you opening a port or configuring a reverse proxy. We've written this up in more depth for [Voicebox, a local-first AI voice studio](/blog/self_host_voicebox_with_pinggy/), and for [Kokoro running on a free Colab GPU](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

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

Open-weight speech models are now good enough that most projects don't need a hosted API at all. With a large GPU in the machine, we'd start with **Fish Audio Drama 3**. If cloning is the job, **Ming 3.0 TTS** is the pick, and for English on ordinary hardware, **Phonon** is one Ollama command away. Whichever you choose, generate a few samples of your own text and listen before you commit.
