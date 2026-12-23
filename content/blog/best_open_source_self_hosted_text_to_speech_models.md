---
title: "Best Open Source Self-Hosted Text-to-Speech Models in 2027"
description: "The best open-weight text-to-speech models you can run on your own hardware in 2027, ranked by blind listening tests. We compare their voice quality, voice cloning, licenses and GPU needs, so you can pick one and serve it from your own machine."
date: 2026-07-14T10:00:00+05:30
lastmod: 2026-12-22T10:00:00+05:30
draft: false
tags: ["text to speech", "self-hosted AI", "Kokoro TTS", "voice cloning", "local AI"]
categories: ["Technology", "AI Tools", "Self-Hosting"]
eyebrow: "Text to speech"
og_image: "images/best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJBcnRpY2xlIiwKICAiaGVhZGxpbmUiOiAiQmVzdCBPcGVuIFNvdXJjZSBTZWxmLUhvc3RlZCBUZXh0LXRvLVNwZWVjaCBNb2RlbHMgaW4gMjAyNyIsCiAgImRlc2NyaXB0aW9uIjogIlRoZSBiZXN0IG9wZW4td2VpZ2h0IHRleHQtdG8tc3BlZWNoIG1vZGVscyB5b3UgY2FuIHJ1biBvbiB5b3VyIG93biBoYXJkd2FyZSBpbiAyMDI3LCByYW5rZWQgYnkgYmxpbmQgbGlzdGVuaW5nIHRlc3RzLiBXZSBjb21wYXJlIHRoZWlyIHZvaWNlIHF1YWxpdHksIHZvaWNlIGNsb25pbmcsIGxpY2Vuc2VzIGFuZCBHUFUgbmVlZHMsIHNvIHlvdSBjYW4gcGljayBvbmUgYW5kIHNlcnZlIGl0IGZyb20geW91ciBvd24gbWFjaGluZS4iLAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMDctMTRUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0yMlQxMDowMDowMCswNTozMCIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9iZXN0X29wZW5fc291cmNlX3NlbGZfaG9zdGVkX3RleHRfdG9fc3BlZWNoX21vZGVscy9iZXN0X29wZW5fc291cmNlX3NlbGZfaG9zdGVkX3RleHRfdG9fc3BlZWNoX21vZGVsc19iYW5uZXIud2VicCIsCiAgImFydGljbGVTZWN0aW9uIjogWwogICAgIlRlY2hub2xvZ3kiLAogICAgIkFJIFRvb2xzIiwKICAgICJTZWxmLUhvc3RpbmciCiAgXSwKICAia2V5d29yZHMiOiBbCiAgICAidGV4dCB0byBzcGVlY2giLAogICAgIm9wZW4gc291cmNlIFRUUyIsCiAgICAic2VsZi1ob3N0ZWQgQUkiLAogICAgIkZpc2ggQXVkaW8gRHJhbWEgMyIsCiAgICAiQnJlZXplIFRUUyAyIiwKICAgICJNaW5nIDMuMCBUVFMiLAogICAgIlBob25vbiBUVFMiLAogICAgIkZpc2ggQXVkaW8gUzIgUHJvIiwKICAgICJTdGVwIEF1ZGlvIEVkaXRYIiwKICAgICJWb3h0cmFsIFRUUyIsCiAgICAiUXdlbjMtVFRTIiwKICAgICJWb3hDUE0yIiwKICAgICJHTE0tVFRTIiwKICAgICJIaWdncyBBdWRpbyBWMyIsCiAgICAiS29rb3JvIFRUUyIsCiAgICAiTWF5YTEiLAogICAgIk1hZ3BpZSBUVFMiLAogICAgIkRlZXBTZWVrIFRUUyIsCiAgICAidm9pY2UgY2xvbmluZyIsCiAgICAidkxMTSIsCiAgICAiTG9jYWxBSSIsCiAgICAiT2xsYW1hIFRUUyIsCiAgICAibGxhbWEuY3BwIgogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp" "Speech Arena ranking, model size, and hosted API pricing for open-weight text-to-speech models" >}}

Text-to-speech is one of those things every project ends up needing at some point: narration for a video, a voice for an agent, an accessibility layer, notifications that don't need a screen. For most of the last decade the practical answer was to send your text to somebody's API and pay per character, because the models you could run yourself sounded like a satnav.

That has changed. **Fish Audio Drama 3** scores **1,281 Elo** on the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Artificial Analysis Speech Arena{{< /link >}}, above **ElevenLabs Eleven v3**, the model ElevenLabs charges $100 per million characters for. You can download Drama 3, run it on one large GPU, and your text never leaves your machine.

The small models are just as interesting. **Phonon** has 31 million parameters, is Apache 2.0, and runs on a laptop CPU or in a browser tab. Blind listeners still rate it level with models more than a hundred times its size. We cover every model here with a single GPU in mind, and several of them run on hardware you already own.

The closed models are still ahead, and we've kept the closed leaders on the board as reference points. Alibaba's Qwen-Audio-3.1-TTS-Plus leads the overall board, and ElevenLabs' newer Eleven v4 sits close behind it. The price gap is smaller than you'd guess: Qwen-Audio comes out around $19 per million characters. But Kokoro, the cheapest open model here, costs under a dollar from a host, and nothing but electricity if you serve it yourself.

We compare the open-weight TTS models worth self-hosting below: what each one does well, where the licenses bite, and the tools that deploy them. The ranking is primarily based on the scores from Artificial Analysis.

{{% tldr %}}

**Top open-weight TTS models, in the order blind listeners rank them:**
1. **Fish Audio Drama 3** - scenes with up to 16 speakers, free for smaller companies - <a target="_blank" href="https://huggingface.co/fishaudio/drama-3">Hugging Face</a>
2. **Breeze TTS 2** - cloning and voice design, **non-commercial** - <a target="_blank" href="https://huggingface.co/BreezeBlue/Breeze-TTS-2">Hugging Face</a>
3. **Ming 3.0 TTS** - best open model for cloning, MIT - <a target="_blank" href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B">Hugging Face</a>
4. **Phonon 31M** - English on a CPU or a phone, Apache 2.0 - <a target="_blank" href="https://huggingface.co/gradium/phonon-31m-en">Hugging Face</a>
5. **Fish Audio S2 Pro** - inline `[tag]` prosody, **non-commercial** - <a target="_blank" href="https://fish.audio/s2/">fish.audio/s2</a>
6. **Step Audio EditX** - emotion editing, Apache 2.0 - <a target="_blank" href="https://stepaudiollm.github.io/step-audio-editx/">Project page</a>
7. **Voxtral TTS** - cloning from three seconds of audio, **non-commercial** - <a target="_blank" href="https://mistral.ai/news/voxtral-tts/">Mistral</a>
8. **Magpie-Multilingual 357M** - 12 languages, commercial-safe - <a target="_blank" href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard">NVIDIA</a>
9. **Kokoro 82M v1.0** - 8 languages on a CPU, Apache 2.0 - <a target="_blank" href="https://github.com/hexgrad/kokoro">GitHub</a>
10. **Maya1** - design a voice from text, Apache 2.0 - <a target="_blank" href="https://www.mayaresearch.ai/">mayaresearch.ai</a>
11. **Higgs Audio V3 TTS** - 100+ languages, **non-commercial** except for creators - <a target="_blank" href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b">Hugging Face</a>

**Good models the Speech Arena hasn't scored:** <a target="_blank" href="https://github.com/QwenLM/Qwen3-TTS">Qwen3-TTS</a>, <a target="_blank" href="https://github.com/OpenBMB/VoxCPM">VoxCPM2</a> and <a target="_blank" href="https://github.com/zai-org/GLM-TTS">GLM-TTS</a>.

**Watch the license.** Drama 3 is free only while your company makes under $500,000 a year. Ming 3.0 TTS is the highest-ranked model you can ship without a condition like that.

**Best self-hosting tools:** <a target="_blank" href="https://docs.ollama.com/capabilities/speech">Ollama</a> for a quick start, <a target="_blank" href="https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal/tts.md">llama.cpp</a> for GGUF models without PyTorch, <a target="_blank" href="https://github.com/vllm-project/vllm-omni">vLLM-Omni</a> for production GPUs, <a target="_blank" href="https://github.com/mudler/LocalAI">LocalAI</a> for the most models, and <a target="_blank" href="https://github.com/remsky/Kokoro-FastAPI">Kokoro-FastAPI</a> for Kokoro.

{{% /tldr %}}

## Where open weights stand today

The ranking comes from the Artificial Analysis Speech Arena. Listeners hear two clips of the same text, don't know which model made each one, and pick the better one. That is still the most useful signal in TTS, because it measures whether the output sounds good to a human rather than a metric a vendor can train against. We take the numbers below from Provider Voices unless noted.

**Fish Audio Drama 3 is clearly ahead of every other open model.** Breeze TTS 2 comes second, and those two are the only open models that also outrank ElevenLabs Eleven v3. Ming 3.0 TTS sits just behind Eleven v3. After that there's a gap, and then four models, from Phonon down to Voxtral TTS, that listeners rate almost the same.

**Size tells you very little about quality.** Drama 3 is huge at 35B parameters, but Ming 3.0 TTS takes third with a 0.5B backbone, and tiny Phonon scores about the same as models with four billion parameters. We can get good speech with a small card, or with no GPU at all.

### Two leaderboards with different answers

The main **Provider Voices** arena lets each model compete with its own built-in voices, so you're voting on the model *and* the voices its makers picked. The **{{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice" >}}Controlled Voice Arena{{< /link >}}** hands every model the same cloned voices instead. It only includes models that can clone, so Phonon, Kokoro, Maya1 and Magpie aren't on it. Here is how the open models score on both:

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Model</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Provider Voices</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Controlled Voice</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Drama 3</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,281</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,072</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Breeze TTS 2</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,234</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,017</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,175</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,074</strong></td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio S2 Pro</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,101</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,009</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Voxtral TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,095</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,003</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Higgs Audio V3 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,031</td>
  <td style="border:1px solid #ddd;padding:0.5em;">965</td>
</tr>
</tbody>
</table>

Ming 3.0 TTS moves to the top when every model clones the same voices, almost level with Drama 3. Breeze goes the other way, and that tells you something practical: **BreezeBlue's own voices are excellent and its cloning is closer to average.** Pick your board by use case. If you'll use stock voices, read Provider Voices. If you're cloning your own narrator or a customer, read Controlled Voice. Closed models lead here too, with Qwen's QwenAudio4-TTS-Preview first at 1,263.

### Open-weight leaderboard

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Model</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Creator</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Elo</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">License</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen-Audio-3.1-TTS-Plus <em>(proprietary, for reference)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Alibaba</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,365</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Closed</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs Eleven v4 <em>(proprietary, for reference)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,345</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Closed</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Fish Audio Drama 3</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,281</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Community (free under $500k revenue)</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Breeze TTS 2</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">BreezeBlue</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,234</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Research (non-commercial)</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs Eleven v3 <em>(proprietary, for reference)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,198</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Closed</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Ming 3.0 TTS</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ant Group</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,175</td>
  <td style="border:1px solid #ddd;padding:0.5em;">MIT</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Phonon 31M (English)</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Gradium</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,105</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Apache 2.0</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Fish Audio S2 Pro</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,101</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Research (non-commercial)</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Step Audio EditX</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">StepFun</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,099</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Apache 2.0</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Voxtral TTS</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Mistral</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,095</td>
  <td style="border:1px solid #ddd;padding:0.5em;">CC BY-NC 4.0</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Magpie-Multilingual 357M</strong> (v2602)</td>
  <td style="border:1px solid #ddd;padding:0.5em;">NVIDIA</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,061</td>
  <td style="border:1px solid #ddd;padding:0.5em;">NVIDIA Open Model</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Kokoro 82M v1.0</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">hexgrad</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,060</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Apache 2.0</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Maya1</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Maya Research</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,048</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Apache 2.0</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Higgs Audio V3 TTS</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Boson AI</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,031</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Research (non-commercial)</td>
</tr>
</tbody>
</table>

> Three proprietary models are included as reference points: Qwen-Audio-3.1-TTS-Plus, the overall leader, and ElevenLabs Eleven v4 and v3. The board also has a separate entry for an earlier preview of Drama 3. For the current scores and the full list, visit the {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Speech Arena leaderboard{{< /link >}} directly.

## Best Open Source TTS Models

### 1. Fish Audio Drama 3 - the highest-ranked open model

{{< image "best_open_source_self_hosted_text_to_speech_models/drama_3.webp" "Fish Audio Drama 3 model card on Hugging Face showing 83 languages, 36B parameters and the Fish Audio Community License" >}}

{{< link href="https://huggingface.co/fishaudio/drama-3" >}}Drama 3{{< /link >}} is a text-to-speech model built for scenes with several characters and for long audio. If you want an audiobook where every character has their own voice, a podcast-style dialogue or a scene for a game, this is the one we'd try first.

You mark who is speaking with a tag, and write directions into the text where they should happen:

```
<|speaker:0|> Did you remember to buy the bread?
<|speaker:1|> [sighs] Of course I did, it is on the kitchen table.
```

One text can have up to 16 speakers. The model also clones voices from a short reference clip, and it can redo a take: send the earlier version along with the corrected line and it records the new one to match, which is handy when only one word in a long narration is wrong.

The catch is size, and it's the first thing we'd check on your own hardware. Drama 3 has 35B parameters in total. It's a mixture-of-experts model that uses only 3B of them at a time, so it generates quickly, but all the weights still have to fit in memory. The vLLM-Omni recipe asks for a single GPU with at least **48GB**. There is also an int4 version whose main weights take about 21GB instead of 37GB.

The license needs a careful read too. Under the **Fish Audio Community License**, commercial use is free while your company's yearly revenue is under $500,000. Above that you need a paid agreement, and you need one at any size if you want to offer the model to others as a speech service. Products that use it must show "Built with Fish Audio", and you can't imitate a real person's voice without their consent.

#### Key Specs

- **Architecture:** 35B mixture of experts, 3B active per token
- **License:** Fish Audio Community License (free commercial use under $500,000 yearly revenue)
- **Languages:** 80+
- **Speech Arena Elo:** 1,281 provider-voice / 1,072 controlled-voice
- **Self-hosting:** 48GB+ GPU, int4 version available; SGLang-Omni, vLLM-Omni or llama.cpp
- **Limits:** Revenue cap, attribution required, no hosted speech service without an agreement

### 2. Breeze TTS 2 (BreezeBlue) - three ways to get a voice on a 12GB card

{{< image "best_open_source_self_hosted_text_to_speech_models/breeze_tts_2.webp" "Breeze TTS 2 model card on Hugging Face showing the 3B parameter count and the research and non-commercial weights license" >}}

{{< link href="https://huggingface.co/BreezeBlue/Breeze-TTS-2" >}}Breeze TTS 2{{< /link >}} is a 3B model for people who want to direct a voice, not only have text read out. It's the only other open model that ranks above ElevenLabs Eleven v3 on Artificial Analysis, and it needs a much smaller GPU than Drama 3.

It has three distinct ways to get a voice: **cloning** from reference audio, **Voice Design** that builds a speaker from a written description with no reference at all, and **Voice Direction** that clones a voice *and* steers its tone, emotion and pace at once. That last one is the interesting part, since most models make you choose between copying a speaker and directing a performance. Vocal events go inline as `(laugh)`, `(cough)`, `(sigh)` in English or `[笑]`, `[咳嗽]`, `[叹气]` in Chinese.

It's cheap to run for something at this level: **about 7.7GiB of VRAM** in the normal mode, so a 12GB card is the stated minimum. Fast mode wants a 24GB card, and on an H100 BreezeBlue reports the first audio in **under 40ms**.

We'd weigh three real caveats.

**The license is non-commercial.** The inference code is Apache 2.0; the weights are under the BreezeBlue Research and Non-Commercial License, so commercial use needs written authorization.

**The language claim doesn't hold up.** {{< link href="https://breezeblue.ai/breeze-tts-2" >}}breezeblue.ai{{< /link >}} advertises "51 languages, with accent control." The Hugging Face model card tags exactly two, `en` and `zh`, and documents vocal-event tags for those two only. Treat anything past English and Mandarin as untested.

**The high rank is partly its voices, not its model.** On the Controlled Voice Arena, where every model clones the same voices, Breeze drops behind Ming 3.0 TTS and Drama 3 and lands close to Fish S2 Pro and Voxtral TTS.

#### Key Specs

- **Architecture:** 3B transformer, streaming, CFG guidance scale
- **License:** Apache 2.0 code, BreezeBlue Research and Non-Commercial License weights
- **Languages:** English and Mandarin documented (vendor claims 51)
- **Speech Arena Elo:** 1,234 provider-voice / 1,017 controlled-voice
- **Self-hosting:** 12GB VRAM minimum (~7.7GiB used), 24GB for the fast mode; PyTorch CLI, Docker or vLLM-Omni
- **Limits:** Non-commercial weights, two documented languages

### 3. Ming 3.0 TTS (Ant Group) - the best open model for cloning voices

{{< image "best_open_source_self_hosted_text_to_speech_models/ming_3_tts.webp" "Ming-3.0-tts-0.5B model card on Hugging Face showing seven languages, voice cloning and the MIT license" >}}

{{< link href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B" >}}Ming 3.0 TTS{{< /link >}} is a small multilingual model that can clone a voice from a short clip. If you want to clone a voice and use it in something you sell, start here. It has the best score of any open model on the Controlled Voice Arena, and the **MIT license** lets you ship it.

Cloning isn't the only way in. You can describe a speaker in plain language and get a new voice, pick one of the built-in English and Chinese voices, or write how a line should be delivered. There are also settings for emotion, speed, pitch and volume, and inline tags for things like a breath, a laugh or a moment of hesitation.

The whole download is about 3GB, so the weights don't need a big card, though the project publishes no VRAM figure. If you have more memory to spare, a larger mixture-of-experts version called Ming-3.0-tts-tiny exists as well.

A few things to know before you pick it. It covers only seven languages (Chinese, English, German, Spanish, French, Korean and Japanese) plus two Chinese dialects. The Hugging Face page holds only the weights, so you also clone the {{< link href="https://github.com/inclusionAI/Ming-3.0-tts" >}}GitHub repo{{< /link >}} to run it. And the controls don't all mix: a free-form direction can't be combined with voice design or a built-in voice.

#### Key Specs

- **Architecture:** 0.5B backbone based on Qwen2.5, 44.1kHz output
- **License:** MIT
- **Languages:** 7, plus Sichuanese and Cantonese
- **Speech Arena Elo:** 1,175 provider-voice / **1,074 controlled-voice (best open weights)**
- **Self-hosting:** ~3GB download, NVIDIA GPU; Python scripts from the repo or vLLM-Omni; no published VRAM figure

### 4. Phonon 31M (Gradium) - English speech without a GPU

{{< image "best_open_source_self_hosted_text_to_speech_models/phonon.webp" "Phonon 31M English model card on Hugging Face showing 41M parameters, GGUF weights and the Apache 2.0 license" >}}

{{< link href="https://huggingface.co/gradium/phonon-31m-en" >}}Phonon{{< /link >}} is a very small English model for apps that need a good voice on ordinary hardware: a screen reader, spoken alerts, a Home Assistant speaker or a voice inside a mobile app. The weights file is 64.5MB, and it runs on a laptop CPU, on a phone or in the browser. We can try it with one command:

```bash
uvx ptts --lang en --quant q8 --voice Easton "Hello from Phonon." -o speech.wav
```

For its size the quality is a surprise. On Artificial Analysis it scores above Kokoro, which is more than twice as big, and level with Fish S2 Pro and Step Audio EditX. It's easy to run as well: Ollama and llama.cpp support it, and Gradium has a Docker image with an OpenAI-compatible API.

The limits are clear. **There is no voice cloning in the open release.** You choose from about 40 English voices, and cloning is only in Gradium's hosted studio. The model speaks **English only**. Gradium has Phonon models for French, German, Spanish and Portuguese, but those are CC BY-NC 4.0, so you can't use them commercially.

#### Key Specs

- **Architecture:** 31M flow-matching transformer + Mimi codec, 24kHz
- **License:** Apache 2.0 (the English 31M model)
- **Languages:** English
- **Speech Arena Elo:** 1,105
- **Self-hosting:** CPU, browser, iOS or Android; Ollama, llama.cpp or Docker
- **Limits:** No voice cloning, other languages are non-commercial

### 5. Fish Audio S2 Pro - inline prosody tags with a non-commercial license

{{< image "best_open_source_self_hosted_text_to_speech_models/fish_audio.webp" "Fish Audio S2 Pro product page" >}}

{{< link href="https://fish.audio/s2/" >}}Fish Audio S2 Pro{{< /link >}} is the smaller model from the makers of Drama 3, and the one to look at if you like how Drama 3 works but can't fit it on your GPU. It's very pleasant to control. You write prosody directly into the text as free-form tags:

```
[clears throat] Hey chat, how do I solve merge conflicts again?
[whisper in small voice] I definitely knew the answer yesterday. [exhale]
```

There are 15,000+ recognized tags, and they accept natural-language descriptions rather than a fixed enum, so `[pitch up]` and `[flirty]` both work - much less friction than fiddling with conditioning vectors.

Architecturally it's a Dual-AR design: a 4B "Slow AR" built on Qwen3-4B predicts semantic tokens, and a 400M "Fast AR" fills in the acoustics. Fish reports a 0.54% word error rate on the Seed-TTS Chinese test set, with 80+ languages in tiers (Japanese, English and Chinese are tier 1). On a single H200 the first audio arrives in about 100ms.

The catch is the license, and we'd read it before anything else. The weights are under the **Fish Audio Research License**: free for research, but any commercial use requires a seperate agreement. That makes it stricter than Drama 3, which small companies can use for free. Fish doesn't publish a VRAM minimum.

#### Key Specs

- **Architecture:** Dual-AR - 4B Slow AR (Qwen3-4B based) + 400M Fast AR, 10 RVQ codebooks
- **License:** Fish Audio Research License (non-commercial)
- **Languages:** 80+ (tiered)
- **Speech Arena Elo:** 1,101 provider-voice / 1,009 controlled-voice
- **Vendor benchmarks:** 0.54% WER (Seed-TTS test-zh), 81.88% EmergentTTS-Eval win rate
- **Self-hosting:** SGLang-Omni, vLLM-Omni or llama.cpp; no published VRAM floor

### 6. Step Audio EditX (StepFun) - change the emotion after you generate

{{< image "best_open_source_self_hosted_text_to_speech_models/step_audio_editx.webp" "Step Audio EditX project page by StepFun" >}}

{{< link href="https://stepaudiollm.github.io/step-audio-editx/" >}}Step Audio EditX{{< /link >}} is an audio editing model that also does TTS. It suits you if you often like a take except for the mood, because you can adjust the emotion of a clip instead of generating it again from zero. The weights are Apache 2.0, so you can put it in a commercial product.

A dual-codebook tokenizer turns speech into discrete tokens, a 3B audio LLM manipulates them, and a flow-matching decoder turns them back into waveform. Because edits happen in token space rather than through waveform DSP, you can refine a take step by step: generate, adjust the emotion, adjust it again.

In practice that buys you a range of emotions and speaking styles, tags for breathing, laughter and sighing, zero-shot cloning, and utilities like denoise and silence trimming.

We'd go in knowing the tradeoffs are real. It's designed for clips under 30 seconds, so long-form narration means chunking the text yourself, and language coverage is narrow (Mandarin, English, Sichuanese, Cantonese, Japanese, Korean). Upstream has also gone quiet, and StepFun's newer TTS models are API-only. Not a reason to avoid it, but don't expect a v2.

#### Key Specs

- **Architecture:** Dual-codebook tokenizer, 3B audio LLM, flow-matching decoder
- **License:** Apache 2.0
- **Languages:** Mandarin, English, Sichuanese, Cantonese, Japanese, Korean
- **Speech Arena Elo:** 1,099
- **Self-hosting:** 12GB VRAM minimum, 16GB is safer; 6-8GB with 4-bit weights; vLLM supported

### 7. Voxtral TTS (Mistral) - voice cloning from three seconds of audio

{{< image "best_open_source_self_hosted_text_to_speech_models/voxtral.webp" "Mistral Voxtral TTS announcement page" >}}

{{< link href="https://mistral.ai/news/voxtral-tts/" >}}Voxtral TTS{{< /link >}} is a multilingual model with easy voice cloning, and one of the most straightforward here to actually run: a single GPU with **16GB VRAM**, served through vLLM-Omni.

It clones from **about three seconds of reference audio with no transcript required**, inferring prosody and emotion from the voice prompt rather than needing tags. That's useful when all you have is a short voice note. Mistral reports that listeners preferred it to ElevenLabs Flash v2.5 about two times out of three on blind zero-shot cloning. On the Controlled Voice Arena, Ming 3.0 TTS and Drama 3 clone better.

It's three pieces totalling ~4B parameters: a 3.4B decoder based on Ministral 3B predicts semantic tokens from text plus a voice prompt, a 390M flow-matching transformer handles acoustics, and a 300M neural codec produces the waveform at 24kHz.

We'd note two caveats. It's **CC BY-NC 4.0**, so non-commercial, and Mistral's newer Voxtral TTS 3.1 is closed. Mistral also publishes no WER or speaker-similarity numbers, saying it prioritized human naturalness evaluation - defensible, but you can't line it up against Fish's figures.

#### Key Specs

- **Architecture:** 3.4B decoder (Ministral 3B based) + 390M flow-matching acoustic model + 300M codec
- **License:** CC BY-NC 4.0 (non-commercial)
- **Languages:** 9 - English, French, German, Spanish, Dutch, Portuguese, Italian, Hindi, Arabic
- **Speech Arena Elo:** 1,095 provider-voice / 1,003 controlled-voice
- **Self-hosting:** Single GPU, 16GB+ VRAM, vLLM-Omni; ~9.7x real-time on an H200

### 8. NVIDIA Magpie-Multilingual 357M - the commercial-safe multilingual pick

{{< image "best_open_source_self_hosted_text_to_speech_models/magpie.webp" "NVIDIA Magpie TTS Multilingual model card" >}}

{{< link href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard" >}}Magpie-TTS Multilingual{{< /link >}} is 357M parameters, covers **12 languages**, and ships under the NVIDIA Open Model License, which permits commercial use. Small, multilingual and commercially usable is a rarer combination than it should be.

It's a transformer encoder-decoder predicting 8 codebooks of NanoCodec tokens at 22kHz, with CTC-based attention priors to enforce monotonic alignment - the standard fix for the skipping and repeating autoregressive TTS is prone to.

NVIDIA keeps improving it. The latest checkpoint, `v2607`, added Arabic, Korean and Portuguese. The score on Artificial Analysis is for the older `v2602`, so listen to the new one yourself.

We'd flag one deliberate omission before you pick this. **Zero-shot cloning was removed** - the model card says plainly "We have removed zero-shot capabilities," so you get 5 fixed speakers and nothing else. That's the point, presumably: it's aimed at voice agents and narration, where you want one consistent voice and no ability to impersonate anyone. If you want cloning from NVIDIA, that's a separate model, Magpie TTS Zeroshot.

Also note the 20-second cap per inference in standard mode. Longer text needs the long-form mode, which works best with proper punctuation and capital letters.

#### Key Specs

- **Architecture:** Transformer encoder-decoder, 8-codebook NanoCodec at 22kHz, 357M params
- **License:** NVIDIA Open Model License (commercial use permitted)
- **Languages:** 12 - English, Spanish, German, French, Italian, Vietnamese, Mandarin, Hindi, Japanese, Arabic, Korean, Portuguese
- **Speech Arena Elo:** 1,061 (v2602 checkpoint)
- **Self-hosting:** NVIDIA NeMo; A10/A100/H100; no published VRAM figure
- **Limits:** No voice cloning, 20s per inference in standard mode

### 9. Kokoro 82M v1.0 - 82 million parameters, still in the top ten

{{< image "best_open_source_self_hosted_text_to_speech_models/kokoro.webp" "Kokoro 82M TTS GitHub repository" >}}

{{< link href="https://github.com/hexgrad/kokoro" >}}Kokoro{{< /link >}} is a small multilingual model that reads text in a decent voice on almost any computer. At **82M parameters** it still scores above Maya1 (3B) and Higgs Audio V3 (4B). It's a StyleTTS 2 architecture with an ISTFTNet vocoder and no diffusion. It runs in **under 2GB of VRAM**, or CPU-only in about 4GB of RAM via ONNX, and it's Apache 2.0. It's also the most downloaded TTS model on Hugging Face, with **more than 13 million downloads a month**.

The tradeoff is stark: **no voice cloning and no emotion control.** You get 54 preset voices across 8 languages, and that's the whole menu. If your use case is "read this text in a decent voice, cheaply, at scale" - audiobooks, notifications, accessibility, an app's narrator - Kokoro does it well. For English alone, listeners prefer Phonon, which is smaller still. If you need a specific person's voice or a specific emotional read, neither can do it.

We'd add two practical notes. The speed figures commonly quoted (~0.03 RTF on an A100, ~2.4x real-time on CPU) come from third-party benchmarks, not hexgrad - there are no official numbers. And the reference repo no longer changes, with the ecosystem moved to {{< link href="https://github.com/thewh1teagle/kokoro-onnx" >}}kokoro-onnx{{< /link >}} and {{< link href="https://github.com/remsky/Kokoro-FastAPI" >}}Kokoro-FastAPI{{< /link >}}. Kokoro also has no official website: the model card disclaims any site with "kokoro" in the root domain, so GitHub and Hugging Face are the only canonical homes.

#### Key Specs

- **Architecture:** StyleTTS 2 + ISTFTNet vocoder, decoder-only, 82M params
- **License:** Apache 2.0
- **Languages:** 8 languages, 54 preset voices
- **Speech Arena Elo:** 1,060
- **Self-hosting:** Under 2GB VRAM, or CPU-only via ONNX; Apple Silicon MPS supported
- **Limits:** No voice cloning, no emotion control

We have a full walkthrough of running Kokoro on free hardware: [Self-Hosting Text-to-Speech AI for Free on Google Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

### 10. Maya1 - describe the voice you want in words

{{< image "best_open_source_self_hosted_text_to_speech_models/maya1.webp" "Maya Research homepage" >}}

{{< link href="https://www.mayaresearch.ai/" >}}Maya1{{< /link >}} is an English model that builds a voice from a description. Instead of cloning from a reference clip, you *describe* the voice you want:

`<description="40-year-old male, warm, low pitch, conversational">`

That's promptable voice design, and it sidesteps the consent problem reference-audio cloning creates - you're not copying anyone, you're specifying a synthetic speaker. It's a 3B Llama-style decoder feeding a SNAC neural codec at 24kHz mono, with 20+ inline emotion tags and streaming at a claimed sub-100ms latency on vLLM. It wants 16GB+ VRAM, and community GGUF quants exist if you want to go smaller.

We'd flag two things to know. It's **English-only**, with multilingual listed as future work. And Ming 3.0 TTS, Breeze TTS 2, Qwen3-TTS VoiceDesign and VoxCPM2 all do promptable voice design now, and most of those are free to ship too, so try them alongside Maya1.

Note that mayaresearch.ai is the only official page - maya1.org and similar high-ranking results are unaffiliated SEO sites.

#### Key Specs

- **Architecture:** 3B Llama-style decoder + SNAC neural codec, 24kHz
- **License:** Apache 2.0
- **Languages:** English only (multi-accent)
- **Speech Arena Elo:** 1,048
- **Self-hosting:** Single GPU, 16GB+ VRAM, vLLM; sub-100ms streaming latency claimed

### 11. Higgs Audio V3 TTS (Boson AI) - 100+ languages with the error rates published

{{< link href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b" >}}Higgs Audio V3 TTS{{< /link >}} is a 4B model with the widest tested language coverage in this ranking. If you need to dub a video or read an article in a language the others skip, look here. Boson AI also calls it "Higgs TTS 3"; it's the same model.

Unlike most language claims, this one comes with numbers. Boson evaluated 111 languages and reports single-digit error rates for 102 of them. 85 of those clear the under-5% bar it calls production quality. Nothing else here publishes a multilingual table that wide.

Control is inline and mid-utterance: emotion tags, styles including singing, shouting and whispering, sound effects, plus speed, pitch and pause markers. It also clones from a reference clip.

The code is Apache 2.0, but the weights are under the **Boson Higgs TTS 3 Research and Non-Commercial License**, and putting it in a product needs a separate agreement. There's one generous exception: creators can use it for podcasts, videos and social posts, including ones that make money, as long as they credit Boson AI. Cloning without consent, impersonation and fraud are prohibited.

Boson publishes **no VRAM figure** anywhere official, which for a 4B model probably means 12-16GB, but you'll have to measure it. For serving, use {{< link href="https://github.com/sgl-project/sglang-omni" >}}SGLang-Omni{{< /link >}} or vLLM-Omni.

#### Key Specs

- **Architecture:** 4B, Qwen3-based multimodal backbone, 8k context
- **License:** Apache 2.0 code, Boson Higgs TTS 3 Research and Non-Commercial License weights (free for creators with credit)
- **Languages:** 100+, 85 at under 5% error rate
- **Speech Arena Elo:** 1,031 provider-voice / 965 controlled-voice
- **Self-hosting:** SGLang-Omni or vLLM-Omni; no published VRAM floor

## Strong open models the Speech Arena hasn't scored

The Elo table above is the best signal in TTS, but it is not a census. Three good open-weight models aren't in it, and two of them are Apache 2.0, so they're worth testing next to Ming 3.0 TTS if you plan to ship.

Treat this section differently: these are vendor-reported numbers, not blind listening tests, so discount them accordingly.

### Qwen3-TTS - Apache 2.0, and one of the most downloaded TTS families

{{< link href="https://github.com/QwenLM/Qwen3-TTS" >}}Qwen3-TTS{{< /link >}} (Alibaba) is one of the models people are actually running. The 1.7B base checkpoint alone has **more than four million Hugging Face downloads a month**. Both the weights and the tokenizers are **Apache 2.0**.

It ships as a family rather than a single model: 0.6B and 1.7B sizes, in Base, CustomVoice and VoiceDesign flavors. Use Base for cloning, CustomVoice for ready-made speakers, and VoiceDesign to describe the voice you want. It covers ten languages, and the 1.7B base download is 4.54GB.

We've seen wide support for it too. vLLM-Omni serves it directly, LocalAI has a backend, and llama.cpp runs it from GGUF files.

The gap is the one that matters: we couldn't find a blind-listening score for the open weights. Artificial Analysis does list a hosted model called "Qwen3 TTS", near the bottom of the board at 929, but doesn't mark it as open weights, so we can't say it's the same thing. Try it on your own text before you commit. The repo has also gone quiet, and Alibaba's newer Qwen-Audio speech models are closed.

### VoxCPM2 - Apache 2.0, 30 languages, 48kHz, and it runs on a CPU

{{< link href="https://github.com/OpenBMB/VoxCPM" >}}VoxCPM2{{< /link >}} (OpenBMB, Apache 2.0) is the one to look at if the license section below worries you and you need more languages than Ming offers. It's a 2B model covering **30 languages** plus nine Chinese dialects, and it outputs at **48kHz** - the highest sample rate in this guide - from a 16kHz reference clip.

Architecturally it's the odd one out: tokenizer-free, a diffusion autoregressive model working in an AudioVAE V2 latent space. In practice it gives you three cloning modes - Voice Design from a written description alone, Controllable Cloning with reference audio plus style guidance, and Ultimate Cloning that also wants a transcript and preserves the most detail. OpenBMB reports **1.84% WER** on Seed-TTS-eval English, in about **8GB of VRAM**, at roughly three times real time on a 4090.

Deploying it is easy, and there are two ways we'd go about it. Besides PyTorch and vLLM-Omni, llama.cpp runs it from GGUF weights on CPU, Metal, CUDA or Vulkan with no PyTorch anywhere in the stack. On an Apple M4 Pro it is still slower than real time, so use that route for audio you prepare in advance, not for live conversation.

### GLM-TTS - Zhipu's RL-tuned cloner, permissively licensed

{{< link href="https://github.com/zai-org/GLM-TTS" >}}GLM-TTS{{< /link >}} (Zhipu AI / zai-org) is the GLM family's TTS entry, and its README explains that it is interesting for how it was trained rather than what it scores.

The architecture is conventional: a Llama-based LLM turns text into speech tokens, a flow-matching model turns those into a mel-spectrogram, a vocoder makes the waveform. What's unusual is the post-training. Zhipu used **reinforcement learning** with four rewards - speaker similarity, character error rate, emotion and laughter - and reports a lower error rate on Chinese than the same model without it.

It clones from 3 to 10 seconds of prompt audio, takes hybrid phoneme-plus-text input for pronunciation control, streams, and runs on Ascend 910B NPUs as well as CUDA.

Two things to know. The licensing is permissive but inconsistently stated: the GitHub repo is **Apache 2.0**, the Hugging Face model card says **MIT**. Either way you can ship it. And it's **Chinese and English only**, with no published VRAM figure, and a much smaller community than Qwen3-TTS or VoxCPM2.

### There is no DeepSeek TTS model

Worth stating plainly, because it's a common search and the answer is no. DeepSeek has never released a text-to-speech model. Its open models write text, and the newer DeepSeek V4.1 Flash can also read images, but none of them produce audio.

If you wanted a Chinese-lab open TTS model, look at Ming 3.0 TTS, Qwen3-TTS and GLM-TTS above. If you want DeepSeek for the text and a voice on top, pair it with Kokoro or Qwen3-TTS behind the same OpenAI-compatible server; that's the setup we'd run.

## "Open weights" and "open source" are not the same thing here

We'd read the license rather than the landing page. TTS is worse about this than the LLM world: **of the top two models on the board, one has a revenue cap and the other is non-commercial.**

Fish Audio is a good example, because it has two licenses for two models. **Drama 3** is free to use commercially while your company makes under $500,000 a year. **S2 Pro** allows no commercial use at all without an agreement. Mistral's Voxtral TTS is **CC BY-NC 4.0**, which also rules out a commercial product. All of them are genuinely downloadable and runnable on your own hardware; none is open source in the OSI sense, and Fish Audio says so itself.

There's another trick worth learning to spot. **Breeze TTS 2** and **Higgs Audio V3** both ship their *inference code* under Apache 2.0 and their *weights* under a bespoke research-and-non-commercial license. GitHub's sidebar reads "Apache-2.0" for both repos, and a glance at the repo will tell you the wrong thing. **The license that binds you is the one on the weights**, and you have to open the model card to find it.

If you need to ship commercially, the safe picks are **Ming 3.0 TTS** (MIT), **Phonon 31M** (Apache 2.0, English model only), **Step Audio EditX** (Apache 2.0), **Qwen3-TTS** (Apache 2.0), **VoxCPM2** (Apache 2.0), **Kokoro** (Apache 2.0), **Maya1** (Apache 2.0), **GLM-TTS** (MIT weights), and **NVIDIA Magpie** (NVIDIA Open Model License, which does permit commercial use).

The best of these on Artificial Analysis is **Ming 3.0 TTS**, and it's third overall, so a permissive license no longer costs you much quality. If your company is under the revenue cap, Drama 3 is an option as well.

## How to self-host these models

Self-hosting a TTS model used to mean a separate Python repo for every model. It's much easier now, and **Ollama can do it too**. We can install a voice and hear it with one command:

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

## Quick decision guide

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
  <td style="border:1px solid #ddd;padding:0.5em;">First among open weights on Artificial Analysis; needs a 48GB GPU, and free commercial use stops at $500,000 yearly revenue</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Best quality you can ship</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">The highest-ranked model with a permissive license (MIT)</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">High volume on a budget</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon or Kokoro 82M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Both run on a CPU for the price of electricity; Phonon for English, Kokoro for 8 languages</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Cloning a specific voice</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Leads the Controlled Voice Arena among open weights; VoxCPM2 if you need more languages</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">A scene with several speakers</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Drama 3</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Up to 16 speakers in one text, each with their own voice</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Fine-grained emotion direction</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Drama 3 or Step Audio EditX</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Directions written into the text, or changing the emotion of a clip you already have</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Multilingual and commercial</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2 or Magpie</td>
  <td style="border:1px solid #ddd;padding:0.5em;">30 and 12 languages, both allow commercial use; only VoxCPM2 clones voices</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Widest language coverage</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Higgs Audio V3 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">100+ languages with published error rates; free for creators, otherwise non-commercial</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">A voice with no reference audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS, Qwen3-TTS VoiceDesign or Maya1</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Describe the speaker in text, no consent problem to manage, all free to ship</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Voice agents, one consistent voice</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Magpie-Multilingual 357M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fixed speakers by design, 357M params, commercial-safe</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Highest audio fidelity</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Native 48kHz output, above the 44kHz of Drama 3 and Ming</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">No GPU at all</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon or Kokoro</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon via Ollama, Kokoro via ONNX; neither needs PyTorch</td>
</tr>
</tbody>
</table>

## Conclusion

Open-weight speech models are now good enough for most projects. If we had a large GPU and fit its license, we'd start with **Fish Audio Drama 3**. For a voice we clone and ship, we'd use **Ming 3.0 TTS**, and for English on a normal computer, **Phonon** is one Ollama command away. Whichever you choose, read the license on the weights first, and listen to a few samples of your own text before you decide.

