---
title: "Best Open Source Speech-to-Text Models to Self-Host in 2027"
description: "We compared the best open-weight speech-to-text models you can run on your own hardware, from Cohere Transcribe 2 to Whisper, so you can pick one for subtitles, meetings, live audio or a small device."
date: 2026-10-15T10:00:00+05:30
lastmod: 2026-12-23T10:00:00+05:30
draft: false
tags: ["speech to text", "self-hosted AI", "local AI", "open source AI", "AI Models"]
og_image: "images/best_open_source_self_hosted_speech_to_text_models/best_open_source_self_hosted_speech_to_text_models_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAZ3JhcGgiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgICAgICJoZWFkbGluZSI6ICJCZXN0IE9wZW4gU291cmNlIFNwZWVjaC10by1UZXh0IE1vZGVscyB0byBTZWxmLUhvc3QgaW4gMjAyNyIsCiAgICAgICJkZXNjcmlwdGlvbiI6ICJXZSBjb21wYXJlZCB0aGUgYmVzdCBvcGVuLXdlaWdodCBzcGVlY2gtdG8tdGV4dCBtb2RlbHMgeW91IGNhbiBydW4gb24geW91ciBvd24gaGFyZHdhcmUsIGZyb20gQ29oZXJlIFRyYW5zY3JpYmUgMiB0byBXaGlzcGVyLCBzbyB5b3UgY2FuIHBpY2sgb25lIGZvciBzdWJ0aXRsZXMsIG1lZXRpbmdzLCBsaXZlIGF1ZGlvIG9yIGEgc21hbGwgZGV2aWNlLiIsCiAgICAgICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvYmVzdF9vcGVuX3NvdXJjZV9zZWxmX2hvc3RlZF9zcGVlY2hfdG9fdGV4dF9tb2RlbHMvYmVzdF9vcGVuX3NvdXJjZV9zZWxmX2hvc3RlZF9zcGVlY2hfdG9fdGV4dF9tb2RlbHNfYmFubmVyLndlYnAiLAogICAgICAiYXV0aG9yIjogewogICAgICAgICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLAogICAgICAgICJuYW1lIjogIlBpbmdneSIKICAgICAgfSwKICAgICAgInB1Ymxpc2hlciI6IHsKICAgICAgICAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwKICAgICAgICAibmFtZSI6ICJQaW5nZ3kiLAogICAgICAgICJ1cmwiOiAiaHR0cHM6Ly9waW5nZ3kuaW8iCiAgICAgIH0sCiAgICAgICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTAtMTVUMTA6MDA6MDArMDU6MzAiLAogICAgICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMjNUMTA6MDA6MDArMDU6MzAiLAogICAgICAibWFpbkVudGl0eU9mUGFnZSI6IHsKICAgICAgICAiQHR5cGUiOiAiV2ViUGFnZSIsCiAgICAgICAgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL2Jlc3Rfb3Blbl9zb3VyY2Vfc2VsZl9ob3N0ZWRfc3BlZWNoX3RvX3RleHRfbW9kZWxzLyIKICAgICAgfSwKICAgICAgImFydGljbGVTZWN0aW9uIjogIkFJIiwKICAgICAgInByb2ZpY2llbmN5TGV2ZWwiOiAiSW50ZXJtZWRpYXRlIiwKICAgICAgImtleXdvcmRzIjogInNlbGYtaG9zdGVkIHNwZWVjaCB0byB0ZXh0LCBvcGVuIHNvdXJjZSBzcGVlY2ggcmVjb2duaXRpb24sIG9wZW4gc291cmNlIEFTUiBtb2RlbHMgMjAyNywgV2hpc3BlciBhbHRlcm5hdGl2ZXMsIENvaGVyZSBUcmFuc2NyaWJlIDIsIFNPVi1UcmFuc2NyaWJlLTEsIE5lbW90cm9uIDMuNSBUcmFuc2NyaWJlLCBRd2VuMy1BU1IsIEdyYW5pdGUgU3BlZWNoIDUuMCwgUGFyYWtlZXQgVERULCBXaGlzcGVyIGxhcmdlLXYzLXR1cmJvLCBPbW5pbGluZ3VhbCBBU1IsIE1PU1MtVHJhbnNjcmliZS1EaWFyaXplLCBWaWJlVm9pY2UtQVNSLCBOZW1vdHJvbiBBU1Igc3RyZWFtaW5nLCBWb3h0cmFsIFJlYWx0aW1lLCBNb29uc2hpbmUsIFdoaXN0bGUsIHdoaXNwZXIuY3BwLCBmYXN0ZXItd2hpc3BlciwgdkxMTSB0cmFuc2NyaXB0aW9uLCBPcGVuIEFTUiBMZWFkZXJib2FyZCIsCiAgICAgICJhYm91dCI6IFsKICAgICAgICB7CiAgICAgICAgICAiQHR5cGUiOiAiVGhpbmciLAogICAgICAgICAgIm5hbWUiOiAiQXV0b21hdGljIHNwZWVjaCByZWNvZ25pdGlvbiIsCiAgICAgICAgICAiZGVzY3JpcHRpb24iOiAiQ29udmVydGluZyBzcG9rZW4gYXVkaW8gaW50byB0ZXh0IHdpdGggYSBtYWNoaW5lIGxlYXJuaW5nIG1vZGVsLiIKICAgICAgICB9LAogICAgICAgIHsKICAgICAgICAgICJAdHlwZSI6ICJUaGluZyIsCiAgICAgICAgICAibmFtZSI6ICJXb3JkIGVycm9yIHJhdGUiLAogICAgICAgICAgImRlc2NyaXB0aW9uIjogIlRoZSBzaGFyZSBvZiB3b3JkcyBhIHNwZWVjaCByZWNvZ25pdGlvbiBtb2RlbCBnZXRzIHdyb25nLCB0aGUgbWFpbiBhY2N1cmFjeSBtZXRyaWMgb24gdGhlIE9wZW4gQVNSIExlYWRlcmJvYXJkLiIKICAgICAgICB9LAogICAgICAgIHsKICAgICAgICAgICJAdHlwZSI6ICJUaGluZyIsCiAgICAgICAgICAibmFtZSI6ICJSVEZ4IiwKICAgICAgICAgICJkZXNjcmlwdGlvbiI6ICJTZWNvbmRzIG9mIGF1ZGlvIHRyYW5zY3JpYmVkIHBlciBzZWNvbmQgb2YgY29tcHV0ZSwgdGhlIE9wZW4gQVNSIExlYWRlcmJvYXJkJ3MgdGhyb3VnaHB1dCBtZXRyaWMuIgogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgIkB0eXBlIjogIlRoaW5nIiwKICAgICAgICAgICJuYW1lIjogIk9wZW4td2VpZ2h0IG1vZGVscyIsCiAgICAgICAgICAiZGVzY3JpcHRpb24iOiAiTW9kZWxzIHdob3NlIHdlaWdodHMgY2FuIGJlIGRvd25sb2FkZWQgYW5kIHJ1biBvbiB5b3VyIG93biBoYXJkd2FyZSwgdW5kZXIgbGljZW5zZXMgc3VjaCBhcyBBcGFjaGUgMi4wLCBNSVQsIENDLUJZLTQuMCBhbmQgT3Blbk1EVy0xLjEuIgogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgIkB0eXBlIjogIlRoaW5nIiwKICAgICAgICAgICJuYW1lIjogIk9wZW5BSS1jb21wYXRpYmxlIHRyYW5zY3JpcHRpb24gQVBJIiwKICAgICAgICAgICJkZXNjcmlwdGlvbiI6ICJUaGUgUE9TVCAvdjEvYXVkaW8vdHJhbnNjcmlwdGlvbnMgcm91dGUgdGhhdCB2TExNLCB3aGlzcGVyLmNwcCBhbmQgb3RoZXIgc2VydmVycyBleHBvc2UuIgogICAgICAgIH0KICAgICAgXQogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvIiwKICAgICAgIm5hbWUiOiAiSG93IHRvIHNlbGYtaG9zdCBhIHNwZWVjaC10by10ZXh0IGVuZHBvaW50IHdpdGggd2hpc3Blci5jcHAgYW5kIHJlYWNoIGl0IGZyb20gYW55d2hlcmUiLAogICAgICAiZGVzY3JpcHRpb24iOiAiUnVuIFdoaXNwZXIgbGFyZ2UtdjMtdHVyYm8gd2l0aCB3aGlzcGVyLmNwcCdzIHdoaXNwZXItc2VydmVyIG9uIGFuIE9wZW5BSS1zdHlsZSB0cmFuc2NyaXB0aW9uIHJvdXRlLCB0aGVuIGV4cG9zZSBpdCB0aHJvdWdoIGEga2V5LXByb3RlY3RlZCBQaW5nZ3kgdHVubmVsIGFuZCBjYWxsIGl0IHdpdGggdGhlIE9wZW5BSSBTREsuIiwKICAgICAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9iZXN0X29wZW5fc291cmNlX3NlbGZfaG9zdGVkX3NwZWVjaF90b190ZXh0X21vZGVscy9iZXN0X29wZW5fc291cmNlX3NlbGZfaG9zdGVkX3NwZWVjaF90b190ZXh0X21vZGVsc19iYW5uZXIud2VicCIsCiAgICAgICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0yM1QxMDowMDowMCswNTozMCIsCiAgICAgICJ0b29sIjogWwogICAgICAgIHsKICAgICAgICAgICJAdHlwZSI6ICJIb3dUb1Rvb2wiLAogICAgICAgICAgIm5hbWUiOiAid2hpc3Blci5jcHAiCiAgICAgICAgfSwKICAgICAgICB7CiAgICAgICAgICAiQHR5cGUiOiAiSG93VG9Ub29sIiwKICAgICAgICAgICJuYW1lIjogIlBpbmdneSIKICAgICAgICB9LAogICAgICAgIHsKICAgICAgICAgICJAdHlwZSI6ICJIb3dUb1Rvb2wiLAogICAgICAgICAgIm5hbWUiOiAiT3BlbkFJIFB5dGhvbiBTREsiCiAgICAgICAgfQogICAgICBdLAogICAgICAic3RlcCI6IFsKICAgICAgICB7CiAgICAgICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgICAgICJuYW1lIjogIkluc3RhbGwgd2hpc3Blci5jcHAiLAogICAgICAgICAgInRleHQiOiAiUnVuIGJyZXcgaW5zdGFsbCB3aGlzcGVyLmNwcCBvbiBtYWNPUywgb3IgYnVpbGQgZnJvbSB0aGUgZ2dtbC1vcmcvd2hpc3Blci5jcHAgcmVwb3NpdG9yeSB3aXRoIENNYWtlIG9uIExpbnV4LiBJdCBpbnN0YWxscyB3aGlzcGVyLWNsaSBhbmQgd2hpc3Blci1zZXJ2ZXIuIgogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICAgICAibmFtZSI6ICJEb3dubG9hZCB0aGUgbW9kZWwiLAogICAgICAgICAgInRleHQiOiAiRG93bmxvYWQgZ2dtbC1sYXJnZS12My10dXJiby1xNV8wLmJpbiwgYSA1NzRNQiBmaWxlLCBmcm9tIGh0dHBzOi8vaHVnZ2luZ2ZhY2UuY28vZ2dlcmdhbm92L3doaXNwZXIuY3BwL3Jlc29sdmUvbWFpbi9nZ21sLWxhcmdlLXYzLXR1cmJvLXE1XzAuYmluLiIKICAgICAgICB9LAogICAgICAgIHsKICAgICAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAgICAgIm5hbWUiOiAiU3RhcnQgdGhlIHNlcnZlciBvbiBhbiBPcGVuQUktc3R5bGUgcm91dGUiLAogICAgICAgICAgInRleHQiOiAiUnVuIHdoaXNwZXItc2VydmVyIC1tIGdnbWwtbGFyZ2UtdjMtdHVyYm8tcTVfMC5iaW4gLS1wb3J0IDgwODAgLS1pbmZlcmVuY2UtcGF0aCAvdjEvYXVkaW8vdHJhbnNjcmlwdGlvbnMuIEl0IGRlY29kZXMgV0FWIGFuZCBGTEFDIGl0c2VsZjsgYWRkIC0tY29udmVydCwgd2hpY2ggbmVlZHMgZmZtcGVnLCBmb3IgZm9ybWF0cyBzdWNoIGFzIE00QS4iCiAgICAgICAgfSwKICAgICAgICB7CiAgICAgICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgICAgICJuYW1lIjogIlRlc3QgaXQgbG9jYWxseSIsCiAgICAgICAgICAidGV4dCI6ICJSdW4gY3VybCBodHRwOi8vbG9jYWxob3N0OjgwODAvdjEvYXVkaW8vdHJhbnNjcmlwdGlvbnMgLUYgZmlsZT1AamZrLndhdiAtRiByZXNwb25zZV9mb3JtYXQ9anNvbiBhbmQgY2hlY2sgdGhhdCB0aGUgSlNPTiBjb250YWlucyB0aGUgdHJhbnNjcmlwdC4iCiAgICAgICAgfSwKICAgICAgICB7CiAgICAgICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgICAgICJuYW1lIjogIk9wZW4gYSBrZXktcHJvdGVjdGVkIFBpbmdneSB0dW5uZWwiLAogICAgICAgICAgInRleHQiOiAiUnVuIHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDo4MDgwIC10IGZyZWUucGluZ2d5LmlvIGs6c3R0LWRlbW8ta2V5IGFuZCBjb3B5IHRoZSBIVFRQUyBVUkwgaXQgcHJpbnRzLiBQaW5nZ3kgcmVqZWN0cyByZXF1ZXN0cyB0aGF0IGRvIG5vdCBzZW5kIEF1dGhvcml6YXRpb246IEJlYXJlciBzdHQtZGVtby1rZXkuIgogICAgICAgIH0sCiAgICAgICAgewogICAgICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICAgICAibmFtZSI6ICJDYWxsIGl0IHdpdGggdGhlIE9wZW5BSSBTREsiLAogICAgICAgICAgInRleHQiOiAiQ3JlYXRlIE9wZW5BSShiYXNlX3VybD1cImh0dHBzOi8vPHlvdXItdXJsPi5ydW4ucGluZ2d5LWZyZWUubGluay92MVwiLCBhcGlfa2V5PVwic3R0LWRlbW8ta2V5XCIpIGFuZCBjYWxsIGNsaWVudC5hdWRpby50cmFuc2NyaXB0aW9ucy5jcmVhdGUobW9kZWw9XCJ3aGlzcGVyLTFcIiwgZmlsZT1mKS4gVGhlIFNESyBzZW5kcyB0aGUgYXBpX2tleSBhcyB0aGUgQmVhcmVyIGhlYWRlciBQaW5nZ3kgY2hlY2tzLiIKICAgICAgICB9CiAgICAgIF0KICAgIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "best_open_source_self_hosted_speech_to_text_models/best_open_source_self_hosted_speech_to_text_models_banner.webp" "Best self-hosted speech-to-text models, average WER on the Open ASR Leaderboard: Cohere Transcribe 2 4.97, SOV-Transcribe-1 5.96, Nemotron 3.5 Transcribe 6.13, Qwen3-ASR-1.7B 6.15, Whisper large-v3 8.24, above the waveform of jfk.wav and the JSON transcript whisper large-v3-turbo returned for it" >}}

Speech-to-text sits underneath a lot of everyday software, from meeting notes and video subtitles to voice agents and the dictation button in your editor. The easy route is a cloud API billed per minute, though the open models are now accurate enough to do the same job on your own hardware, and your recordings never have to leave your network.

We compare the best open-weight models to self-host below, from Cohere Transcribe 2, which is the most accurate, down to small ones that run on a phone, and the ranking comes primarily from the scores on the Open ASR Leaderboard.

{{% tldr %}}

1. **Most accurate:** <a href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0" target="_blank">Cohere Transcribe 2</a>, with a Nano version for laptops
2. **Best at following instructions:** <a href="https://huggingface.co/salesforce-sovereign-intelligence/SOV-Transcribe-1" target="_blank">SOV-Transcribe-1</a> and <a href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B" target="_blank">Nemotron 3.5 Transcribe</a>
3. **Meetings with speaker labels:** <a href="https://huggingface.co/OpenMOSS-Team/MOSS-Transcribe-Diarize" target="_blank">MOSS-Transcribe-Diarize</a>
4. **Live audio:** <a href="https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b" target="_blank">Nemotron 3.5 ASR Streaming</a>
5. **Easiest to run, with 99 languages:** Whisper large-v3-turbo through <a href="https://github.com/ggml-org/whisper.cpp" target="_blank">whisper.cpp</a>

{{% /tldr %}}

## How these models are ranked

The {{< link href="https://huggingface.co/spaces/hf-audio/open_asr_leaderboard" >}}Open ASR Leaderboard{{< /link >}} from Hugging Face runs every model over the same English recordings and reports two numbers: **WER** (word error rate) is the share of words a model gets wrong, so lower is better, while **RTFx** is how many seconds of audio it gets through in one second on an NVIDIA H200 GPU. Higher RTFx means faster, and since the board changes its test recordings from time to time, don't compare these scores with the ones printed on an older model card.

A low score doesn't always mean good results on your own audio either: in {{< link href="https://huggingface.co/blog/asr-benchmark-optimization" >}}one study{{< /link >}}, six of 11 models repeated a mistake from a benchmark's reference transcript instead of writing what the speaker actually said. We'd still test a model on a handful of your own recordings before trusting it.

The chart below turns those two scores into plain numbers: how many words a model gets wrong out of 100, and how long it needs for 100 hours of audio.

{{< image "best_open_source_self_hosted_speech_to_text_models/open_asr_wer_vs_rtfx.webp" "Bar chart of seven self-hosted speech-to-text models. Mistakes per 100 words: Cohere Transcribe 2 5.0, Cohere Nano 5.8, SOV-Transcribe-1 6.0, Qwen3-ASR-1.7B 6.2, Parakeet v3 7.0, Granite TurboCTC 7.4, Whisper turbo 8.8. Time for 100 hours of audio runs from 17 seconds for Granite TurboCTC to 10 minutes for SOV-Transcribe-1" >}}

*Cohere Transcribe 2 makes the fewest mistakes of the seven, and it takes less than a minute. The times are worked out from RTFx on one H200, so a smaller GPU will need longer. Data: {{< link href="https://huggingface.co/spaces/hf-audio/open_asr_leaderboard" >}}Open ASR Leaderboard{{< /link >}}.*

Below is a table with the top open-weight models, plus one closed model for reference.

<div style="overflow-x:auto;">
<table style="width:100%;min-width:600px;border-collapse:collapse;table-layout:fixed;">
<colgroup>
  <col style="width:40%;">
  <col style="width:12%;">
  <col style="width:22%;">
  <col style="width:13%;">
  <col style="width:13%;">
</colgroup>
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Model</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Size</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Languages</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Avg WER</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">RTFx</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Zoom Scribe v2.1 Pro <em>(closed, reference)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">-</td>
  <td style="border:1px solid #ddd;padding:0.5em;">-</td>
  <td style="border:1px solid #ddd;padding:0.5em;">4.87</td>
  <td style="border:1px solid #ddd;padding:0.5em;">-</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Cohere Transcribe 2</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">2B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">14</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>4.97</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">8,718</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Cohere Transcribe 2 Nano</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">450M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">14</td>
  <td style="border:1px solid #ddd;padding:0.5em;">5.77</td>
  <td style="border:1px solid #ddd;padding:0.5em;">20,472</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>SOV-Transcribe-1</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">27B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">7</td>
  <td style="border:1px solid #ddd;padding:0.5em;">5.96</td>
  <td style="border:1px solid #ddd;padding:0.5em;">601</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Nemotron 3.5 Transcribe</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">34B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">40</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.13</td>
  <td style="border:1px solid #ddd;padding:0.5em;">473</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Qwen3-ASR-1.7B</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">1.7B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">30 + 22 dialects</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.15</td>
  <td style="border:1px solid #ddd;padding:0.5em;">836</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Granite Speech 5.0 2B</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">2B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.68</td>
  <td style="border:1px solid #ddd;padding:0.5em;">548</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>MOSS-Transcribe-Diarize</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.9B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">50+</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.91</td>
  <td style="border:1px solid #ddd;padding:0.5em;">387</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Parakeet TDT 0.6B v3</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.6B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">25 European</td>
  <td style="border:1px solid #ddd;padding:0.5em;">7.04</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6,322</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Granite Speech 5.0 TurboCTC</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">470M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">7</td>
  <td style="border:1px solid #ddd;padding:0.5em;">7.41</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>21,435</strong></td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Whisper large-v3</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">1.5B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">99</td>
  <td style="border:1px solid #ddd;padding:0.5em;">8.24</td>
  <td style="border:1px solid #ddd;padding:0.5em;">471</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Whisper large-v3-turbo</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.8B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">99</td>
  <td style="border:1px solid #ddd;padding:0.5em;">8.75</td>
  <td style="border:1px solid #ddd;padding:0.5em;">809</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Voxtral Mini 4B Realtime</strong> <em>(live)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">4B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">13</td>
  <td style="border:1px solid #ddd;padding:0.5em;">9.72</td>
  <td style="border:1px solid #ddd;padding:0.5em;">103</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Nemotron 3.5 ASR Streaming</strong> <em>(live)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.6B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">40 locales</td>
  <td style="border:1px solid #ddd;padding:0.5em;">11.09</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,353</td>
</tr>
</tbody>
</table>
</div>

## Cohere Transcribe 2: the most accurate open model

{{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0" >}}Cohere Transcribe 2{{< /link >}} is a 2B model for 14 languages, including English, French, German, Spanish, Arabic, Chinese and Japanese. It has the lowest error rate of any single open model on the leaderboard (only two open entries, which combine several models, score lower), and it's also the best open model there on long recordings. It detects the language by itself, gives you a timestamp for each word, and can leave out repeated words and fillers like "uh". If you want to subtitle your videos or transcribe a folder of interviews, we'd try this one first, and there's a {{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano" >}}Nano version{{< /link >}} with the same features that is a little less accurate but small enough for a laptop. Neither of them labels speakers, streams live audio or accepts a list of custom words.

{{< image "best_open_source_self_hosted_speech_to_text_models/cohere_human_evaluations.webp" "Bar chart from the Cohere blog showing how often people preferred the Cohere Transcribe 2 transcript over ten other models, from 46.6% against ElevenLabs Scribe v3 to 70.8% against the previous Cohere Transcribe" >}}

*How often people preferred the Cohere Transcribe 2 transcript over another model's, in Cohere's own English test. Above 50 means they liked Cohere's more. Chart: {{< link href="https://cohere.com/blog/transcribe-2" >}}Cohere{{< /link >}}.*

## SOV-Transcribe-1 and Nemotron 3.5 Transcribe: models that follow instructions

These two are large language models that can listen, so you can tell them in plain words how to write the transcript. {{< link href="https://huggingface.co/salesforce-sovereign-intelligence/SOV-Transcribe-1" >}}SOV-Transcribe-1{{< /link >}} from Salesforce covers seven European languages and takes up to 30 minutes of audio. You can give it names, technical words or a short description of the topic, which helps on a medical dictation or an engineering call, and it's also the most accurate open model on {{< link href="https://artificialanalysis.ai/speech-to-text" >}}Artificial Analysis{{< /link >}}, which runs a separate leaderboard.

NVIDIA's {{< link href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B" >}}Nemotron 3.5 Transcribe{{< /link >}} covers 40 languages and recordings of up to an hour, and it can also translate and tag who is speaking, but both models need serious hardware: NVIDIA recommends an 80 GB H100 for the full model, and lists a compressed NVFP4 version for the RTX 5090.

{{< image "best_open_source_self_hosted_speech_to_text_models/nemotron_transcribe_instructions.webp" "NVIDIA diagram of Nemotron 3.5 Transcribe: one audio clip and six instructions, verbatim, written form, context, speaker-attributed, rich and translation, each giving a different transcript" >}}

*The same recording written in six ways by Nemotron 3.5 Transcribe. With the place name given as context, "Teresa's Visa" becomes "Theresienwiese". Figure: {{< link href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B" >}}NVIDIA{{< /link >}}.*

## Qwen3-ASR-1.7B: the pick for Chinese dialects

{{< link href="https://github.com/QwenLM/Qwen3-ASR" >}}Qwen3-ASR{{< /link >}} from Alibaba transcribes 30 languages and 22 Chinese dialects, and since it can handle singing as well, we'd start here if your recordings switch between Mandarin, Cantonese and a regional dialect. There is a smaller 0.6B version for modest GPUs.

Both run on vLLM and llama.cpp, and if you need timestamps you also have to run a second model next to it, Qwen3-ForcedAligner-0.6B, which works for 11 langauges.

{{< image "best_open_source_self_hosted_speech_to_text_models/qwen3_asr_overview.webp" "Qwen3-ASR illustration from Alibaba with cartoon capybaras: transcribing in a noisy place, several languages, a sung line, fast streaming, and word timestamps from Qwen3-ForcedAligner" >}}

*Qwen3-ASR handles noisy recordings, many languages and singing, and the ForcedAligner model adds the timestamps. Illustration: {{< link href="https://huggingface.co/Qwen/Qwen3-ASR-1.7B" >}}Alibaba{{< /link >}}.*

## Granite Speech 5.0: long lists of names and jargon

IBM's {{< link href="https://huggingface.co/ibm-granite/granite-speech-5.0-2b" >}}Granite Speech 5.0 2B{{< /link >}} transcribes English, French, German, Spanish, Portuguese and Japanese, and translates between English and the others. You can give it a list of up to 2,000 words to watch for, such as product names, drug names or the people in your company. It works best on pieces of up to about two minutes, so split longer recordings first, and the smaller {{< link href="https://huggingface.co/ibm-granite/granite-speech-5.0-470m-turboctc" >}}TurboCTC{{< /link >}} model is the fastest in the table, though Cohere's Nano is almost as fast and makes fewer mistakes.

## Parakeet TDT 0.6B v3: fast transcription for European languages

{{< link href="https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3" >}}Parakeet TDT v3{{< /link >}} from NVIDIA covers 25 European languages, detects which one it hears and adds word timestamps, and since it's many times faster than Whisper on the same GPU, it suits a big archive of calls or podcasts. One pass takes up to 24 minutes of audio, or about three hours with its lighter attention setting.

It runs through NVIDIA NeMo, sherpa-onnx, the `parakeet-cli` tool in whisper.cpp, or {{< link href="https://github.com/senstella/parakeet-mlx" >}}parakeet-mlx{{< /link >}} on a Mac.

{{< image "best_open_source_self_hosted_speech_to_text_models/parakeet_v3_demo.webp" "Parakeet TDT 0.6B v3 demo page on Hugging Face with a German podcast intro transcribed into three sentences, each with its start and end time, and buttons to download the transcript as CSV or SRT" >}}

*Parakeet v3 transcribing a short German clip we made with a computer voice. Screenshot: {{< link href="https://huggingface.co/spaces/nvidia/parakeet-tdt-0.6b-v3" >}}NVIDIA's demo{{< /link >}}.*

## Whisper large-v3 and turbo: still the easiest to run

Many newer models are more accurate than OpenAI's {{< link href="https://huggingface.co/openai/whisper-large-v3-turbo" >}}Whisper{{< /link >}}, but none of them is supported in as many places: it covers 99 languages, runs on CPUs and Macs with whisper.cpp, on NVIDIA GPUs with faster-whisper, and inside many desktop apps. Turbo is the smaller and faster version, and its compressed file is only 574 MB. It wasn't trained for translation, so use large-v3 for that, and if you already use Whisper, look at {{< link href="https://huggingface.co/TheStageAI/thewhisper-large-v3-turbo" >}}TheWhisper{{< /link >}} too: it's a fine-tuned version of turbo that scores 5.65 on the Open ASR Leaderboard, against 8.75 for the original.

## Omnilingual ASR: for languages nobody else covers

Meta's {{< link href="https://github.com/facebookresearch/omnilingual-asr" >}}Omnilingual ASR{{< /link >}} supports more than 1,600 languages, and hundreds of them had no speech recognition at all before it. It comes in sizes from 300M to 7B, and since the standard versions only take clips shorter than 40 seconds, pick an "Unlimited" one for longer audio.

## MOSS-Transcribe-Diarize and VibeVoice-ASR: meetings with speaker labels

Most meeting setups need three models: one for the words, one for the speakers and one for the timestamps. {{< link href="https://huggingface.co/OpenMOSS-Team/MOSS-Transcribe-Diarize" >}}MOSS-Transcribe-Diarize{{< /link >}} does all three in a single pass, for recordings of up to 90 minutes in more than 50 languages, and you can also give it the names and terms that will come up. At 0.9B it's a small model for this job.

Microsoft's {{< link href="https://huggingface.co/microsoft/VibeVoice-ASR" >}}VibeVoice-ASR{{< /link >}} does the same for up to an hour of audio, but it's much bigger and makes more mistakes on the leaderboard. If the audio doesn't have to stay on your own hardware, a hosted {{< link href="https://krisp.ai/meeting-transcription/" >}}AI meeting transcription{{< /link >}} tool gives you speaker-separated transcripts without managing a GPU, and you can save self-hosting for the recordings that can't leave your network.

## Real-time streaming: Nemotron 3.5 ASR and Voxtral Realtime

The models above wait for the whole clip, so for a voice agent or live captions you need one that writes while the person is still talking. NVIDIA's {{< link href="https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b" >}}Nemotron 3.5 ASR Streaming{{< /link >}} is a small 0.6B model for 40 languages and regional variants, and if you only need English, the {{< link href="https://huggingface.co/nvidia/nemotron-speech-streaming-en-0.6b" >}}English-only version{{< /link >}} is clearly more accurate.

Mistral's {{< link href="https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602" >}}Voxtral Mini 4B Realtime{{< /link >}} covers 13 languages and lets you choose the delay from 240 ms to 2.4 seconds, where a longer delay gives you a better transcript and Mistral recommends 480 ms.

## On-device: Moonshine and Whistle

{{< link href="https://github.com/moonshine-ai/moonshine" >}}Moonshine{{< /link >}} makes small models that transcribe as you speak on a phone, a laptop CPU or a Raspberry Pi. The English streaming model comes in three sizes, and there are versions for other languages such as Spanish, German, Japanese and Arabic.

{{< link href="https://cactuscompute.com/blog/whistle" >}}Whistle{{< /link >}} from Cactus Compute is smaller still: the whole model is one 16.9 MB file, it covers seven European languages, and you can try it in the browser. We'd reach for it on short voice commands and notes, though expect more mistakes than with the big models.

## How to serve a speech-to-text model

Most servers use the same route as OpenAI, `POST /v1/audio/transcriptions`, so your app doesn't need to change when you switch models, and the table below lists the main options.

<div style="overflow-x:auto;">
<table style="width:100%;min-width:600px;border-collapse:collapse;table-layout:fixed;">
<colgroup>
  <col style="width:20%;">
  <col style="width:42%;">
  <col style="width:38%;">
</colgroup>
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Runtime</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Models</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">How you call it</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://docs.vllm.ai/en/stable/serving/online_serving/speech_to_text/">vLLM</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Cohere Transcribe 2, Qwen3-ASR, Nemotron 3.5 Transcribe, Granite Speech, MOSS, Voxtral, Whisper</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><code>/v1/audio/transcriptions</code>, <code>/v1/realtime</code></td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/ggml-org/llama.cpp">llama.cpp</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Cohere Transcribe 2 and Nano, Qwen3-ASR</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><code>llama-server</code>, <code>/v1/audio/transcriptions</code></td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/ggml-org/whisper.cpp">whisper.cpp</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Whisper, Parakeet via <code>parakeet-cli</code></td>
  <td style="border:1px solid #ddd;padding:0.5em;"><code>/inference</code>, renamable with <code>--inference-path</code></td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/SYSTRAN/faster-whisper">faster-whisper</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Whisper</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Python library; <a target="_blank" href="https://github.com/speaches-ai/speaches">Speaches</a> adds a server</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/NVIDIA-NeMo/Speech">NeMo Speech</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Parakeet, Nemotron</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Python; NVIDIA NIM containers for HTTP</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/k2-fsa/sherpa-onnx">sherpa-onnx</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Whisper, Parakeet, Moonshine</td>
  <td style="border:1px solid #ddd;padding:0.5em;">On-device: Android, iOS, Raspberry Pi</td>
</tr>
</tbody>
</table>
</div>

For Cohere Transcribe 2 on vLLM, use the {{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-vllm" >}}vLLM version of the model{{< /link >}}, which lists the right Docker image. And if faster-whisper fails with `unexpected keyword argument 'metadata_errors'`, install it with `pip install faster-whisper "av<19"`, because a newer PyAV release breaks it and we still hit this error on a fresh install.

## Self-host Whisper and reach it from anywhere

Say you want a private transcription endpoint at home that a phone app, a script or an agent can call; whisper.cpp with large-v3-turbo is the shortest path:

```bash
brew install whisper.cpp
curl -L -o ggml-large-v3-turbo-q5_0.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo-q5_0.bin
whisper-server -m ggml-large-v3-turbo-q5_0.bin --port 8080 \
  --inference-path /v1/audio/transcriptions
```

On Linux, build from the {{< link href="https://github.com/ggml-org/whisper.cpp" >}}repo{{< /link >}} with CMake; in my tests the server decoded WAV and FLAC but rejected M4A with `Invalid request`, and `--convert` adds ffmpeg conversion. Test it with the 11-second `samples/jfk.wav` clip from the repo:

```bash
curl http://localhost:8080/v1/audio/transcriptions \
  -F file=@jfk.wav -F response_format=json
```

```
{"text":" And so, my fellow Americans, ask not what your country can do for you, ask what you can do for your country.\n"}
```

On an M3 Pro, warm requests took about 0.85 seconds for the 11-second clip on the Metal GPU.

The server listens on localhost only, so to reach it from outside without opening a router port, start a {{< link href="https://pinggy.io/docs/http_tunnels/key_auth/" >}}Pinggy tunnel with key authentication{{< /link >}} so strangers can't use your GPU:

```bash
ssh -p 443 -R0:localhost:8080 -t free.pinggy.io k:stt-demo-key
```

It prints an `https://<random>.run.pinggy-free.link` URL, and Pinggy blocks any request without `Authorization: Bearer stt-demo-key` before it reaches your machine. That's exactly the header the OpenAI SDK sends from `api_key`, so the standard client works unchanged:

```python
from openai import OpenAI

client = OpenAI(base_url="https://<your-url>.run.pinggy-free.link/v1", api_key="stt-demo-key")

with open("jfk.wav", "rb") as f:
    print(client.audio.transcriptions.create(model="whisper-1", file=f).text)
```

{{< image "best_open_source_self_hosted_speech_to_text_models/stt_endpoint_through_pinggy.webp" "Sequence diagram: an OpenAI SDK client sends POST /v1/audio/transcriptions with a bearer key to a Pinggy URL, Pinggy forwards it through the SSH tunnel to whisper-server on port 8080, the JSON transcript comes back, and a request without the key is blocked at Pinggy" >}}

whisper-server ignores the `model` field, so any value works, and its README warns against running it with admin privileges. Free tunnels close after 60 minutes and get a new URL on restart; a Pro token keeps one URL. On an NVIDIA box, we'd swap whisper-server for vLLM serving Cohere Transcribe 2 and keep the client as is, and for the other half of a voice loop, see our {{< link href="/blog/best_open_source_self_hosted_text_to_speech_models/" >}}self-hosted text-to-speech guide{{< /link >}}.

## How to choose

<div style="overflow-x:auto;">
<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<colgroup>
  <col style="width:50%;">
  <col style="width:50%;">
</colgroup>
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Your need</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Pick</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Best accuracy, including long recordings</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Cohere Transcribe 2</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Transcripts on a laptop</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Cohere Transcribe 2 Nano</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Following instructions about style, names and jargon</td>
  <td style="border:1px solid #ddd;padding:0.5em;">SOV-Transcribe-1, or Nemotron 3.5 Transcribe for more languages</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Chinese dialects</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen3-ASR-1.7B</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Large archives in European languages</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Parakeet TDT 0.6B v3</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Many languages</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Whisper large-v3, or Omnilingual ASR beyond 99 languages</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Meetings with speaker labels</td>
  <td style="border:1px solid #ddd;padding:0.5em;">MOSS-Transcribe-Diarize</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Voice agents and live captions</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Nemotron 3.5 ASR Streaming or Voxtral Mini 4B Realtime</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Phones and small devices</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Moonshine or Whistle</td>
</tr>
</tbody>
</table>
</div>

## Conclusion

Cohere Transcribe 2 is the best place to start for most people, and Whisper large-v3-turbo is the easy choice when you need another language or don't have a GPU. Before you settle on one, we'd run a few of our own recordings through two models and compare the transcripts, because accents, background noise and jargon vary a lot accross recordings, and no leaderboard can test yours.
