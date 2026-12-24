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

Speech-to-text now sits under a lot of everyday software, from meeting notes and video subtitles to voice agents and the dictation button in your editor. The easy way is still a cloud API that bills by the minute, but open models are now accurate enough to do the same work on your own hardware, with recordings that never leave your network.

Below we compare the best open-weight models to self-host, from Cohere Transcribe 2, the most accurate of the group, to small models that run on a phone, and the ranking comes primarily from the scores on the Open ASR Leaderboard.

{{% tldr %}}

1. **Most accurate:** <a href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0" target="_blank">Cohere Transcribe 2</a>, with a Nano version for laptops
2. **Best at following instructions:** <a href="https://huggingface.co/salesforce-sovereign-intelligence/SOV-Transcribe-1" target="_blank">SOV-Transcribe-1</a> and <a href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B" target="_blank">Nemotron 3.5 Transcribe</a>
3. **Meetings with speaker labels:** <a href="https://huggingface.co/OpenMOSS-Team/MOSS-Transcribe-Diarize" target="_blank">MOSS-Transcribe-Diarize</a>
4. **Live audio:** <a href="https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b" target="_blank">Nemotron 3.5 ASR Streaming</a>
5. **Easiest to run, with 99 languages:** Whisper large-v3-turbo through <a href="https://github.com/ggml-org/whisper.cpp" target="_blank">whisper.cpp</a>

{{% /tldr %}}

## Speech-to-text models compared

The {{< link href="https://huggingface.co/spaces/hf-audio/open_asr_leaderboard" >}}Open ASR Leaderboard{{< /link >}} from Hugging Face runs every model on the same English recordings and counts the mistakes: **WER** (word error rate) is the share of words a model gets wrong, so lower is better. The chart below shows how many words a model gets wrong out of 100, alongside the time it needs for 100 hours of audio.

{{< image "best_open_source_self_hosted_speech_to_text_models/open_asr_wer_vs_rtfx.webp" "Bar chart of seven self-hosted speech-to-text models. Mistakes per 100 words: Cohere Transcribe 2 5.0, Cohere Nano 5.8, SOV-Transcribe-1 6.0, Qwen3-ASR-1.7B 6.2, Parakeet v3 7.0, Granite TurboCTC 7.4, Whisper turbo 8.8. Time for 100 hours of audio runs from 17 seconds for Granite TurboCTC to 10 minutes for SOV-Transcribe-1" >}}

*Cohere Transcribe 2 makes the fewest mistakes of the seven and finishes in under a minute. The times come from the leaderboard's speed scores on one NVIDIA H200, so a smaller GPU will need longer. Data: {{< link href="https://huggingface.co/spaces/hf-audio/open_asr_leaderboard" >}}Open ASR Leaderboard{{< /link >}}.*

And here are all ten models, with what each one is best for:

<div style="overflow-x:auto;">
<table style="width:100%;min-width:620px;border-collapse:collapse;table-layout:fixed;">
<colgroup>
  <col style="width:30%;">
  <col style="width:35%;">
  <col style="width:15%;">
  <col style="width:10%;">
  <col style="width:10%;">
</colgroup>
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Model</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Best for</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Languages</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Size</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">WER</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Cohere Transcribe 2</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Subtitles, interviews and long recordings</td>
  <td style="border:1px solid #ddd;padding:0.5em;">14</td>
  <td style="border:1px solid #ddd;padding:0.5em;">2B</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>4.97</strong></td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>SOV-Transcribe-1</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Dictation and calls full of special terms</td>
  <td style="border:1px solid #ddd;padding:0.5em;">7</td>
  <td style="border:1px solid #ddd;padding:0.5em;">27B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">5.96</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Nemotron 3.5 Transcribe</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Custom transcripts in many languages</td>
  <td style="border:1px solid #ddd;padding:0.5em;">40</td>
  <td style="border:1px solid #ddd;padding:0.5em;">34B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.13</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Qwen3-ASR-1.7B</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Chinese and its dialects</td>
  <td style="border:1px solid #ddd;padding:0.5em;">30 + 22 dialects</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1.7B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.15</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Granite Speech 5.0</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Long lists of names and product words</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6</td>
  <td style="border:1px solid #ddd;padding:0.5em;">2B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.68</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>MOSS-Transcribe-Diarize</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Meetings, with who said what</td>
  <td style="border:1px solid #ddd;padding:0.5em;">50+</td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.9B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">6.91</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Parakeet TDT 0.6B v3</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Big archives in European languages</td>
  <td style="border:1px solid #ddd;padding:0.5em;">25</td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.6B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">7.04</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Whisper large-v3-turbo</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">An easy setup on almost any machine</td>
  <td style="border:1px solid #ddd;padding:0.5em;">99</td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.8B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">8.75</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Nemotron 3.5 ASR Streaming</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Voice agents and live captions</td>
  <td style="border:1px solid #ddd;padding:0.5em;">40</td>
  <td style="border:1px solid #ddd;padding:0.5em;">0.6B</td>
  <td style="border:1px solid #ddd;padding:0.5em;">11.09</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Moonshine</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phones and small devices</td>
  <td style="border:1px solid #ddd;padding:0.5em;">English and others</td>
  <td style="border:1px solid #ddd;padding:0.5em;">34M to 245M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">-</td>
</tr>
</tbody>
</table>
</div>

For reference, the closed model Zoom Scribe v2.1 Pro scores 4.87, which puts the top open model very close to it. The current Moonshine models have no score on this leaderboard, and because the board changes its test recordings from time to time, don't compare these scores with the ones on an older model card.

## Best open source speech-to-text models

The first eight appear in order of accuracy on the leaderboard; the last two cover live audio and small devices.

### 1. Cohere Transcribe 2

{{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0" >}}Cohere Transcribe 2{{< /link >}} is the most accurate model on this list: it detects the language by itself, returns a timestamp for each word, and can drop repeated words and fillers like "uh". If subtitling videos or transcribing a folder of interviews is the job, we'd try this one first.

A {{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano" >}}Nano version{{< /link >}} is also available that is slightly less accurate but small enough for a laptop, though neither model labels speakers or works on live audio.

- **Best for:** subtitles, interviews and long recordings
- **Languages:** 14, including English, French, German, Spanish, Arabic, Chinese and Japanese
- **Runs on:** vLLM or llama.cpp

{{< image "best_open_source_self_hosted_speech_to_text_models/cohere_human_evaluations.webp" "Bar chart from the Cohere blog showing how often people preferred the Cohere Transcribe 2 transcript over ten other models, from 46.6% against ElevenLabs Scribe v3 to 70.8% against the previous Cohere Transcribe" >}}

*How often people preferred the Cohere Transcribe 2 transcript over another model's, in Cohere's own English test. Above 50 means they liked Cohere's more. Chart: {{< link href="https://cohere.com/blog/transcribe-2" >}}Cohere{{< /link >}}.*

### 2. SOV-Transcribe-1

{{< link href="https://huggingface.co/salesforce-sovereign-intelligence/SOV-Transcribe-1" >}}SOV-Transcribe-1{{< /link >}} from Salesforce is a large language model that can listen, so you can describe in plain words how the transcript should be written. It accepts names, technical words or a short topic description, which pays off on a medical dictation or an engineering call, and one run takes up to 30 minutes of audio and needs a large GPU.

- **Best for:** dictation and calls full of special terms
- **Languages:** 7 European languages
- **Runs on:** vLLM or Transformers

{{< image "best_open_source_self_hosted_speech_to_text_models/sov_transcribe_instructions.webp" "Three instructions for SOV-Transcribe-1: one for a verbatim transcript, one that lists names and special terms, and one that names the language of the audio" >}}

*Three of the instructions in {{< link href="https://huggingface.co/salesforce-sovereign-intelligence/SOV-Transcribe-1" >}}the Salesforce guide{{< /link >}}. The names and the language in green are our own examples.*

### 3. Nemotron 3.5 Transcribe

{{< link href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B" >}}Nemotron 3.5 Transcribe{{< /link >}} from NVIDIA follows instructions the same way, with broader language coverage and recordings of up to an hour, and it can also translate and tag who is speaking. NVIDIA recommends an 80 GB H100 for the full model and lists a compressed NVFP4 build for the RTX 5090.

- **Best for:** custom transcripts in many languages
- **Languages:** 40
- **Runs on:** vLLM, on an H100 or an RTX 5090

{{< image "best_open_source_self_hosted_speech_to_text_models/nemotron_transcribe_instructions.webp" "NVIDIA diagram of Nemotron 3.5 Transcribe: one audio clip and six instructions, verbatim, written form, context, speaker-attributed, rich and translation, each giving a different transcript" >}}

*The same recording written in six ways by Nemotron 3.5 Transcribe. With the place name given as context, "Teresa's Visa" becomes "Theresienwiese". Figure: {{< link href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B" >}}NVIDIA{{< /link >}}.*

### 4. Qwen3-ASR-1.7B

{{< link href="https://github.com/QwenLM/Qwen3-ASR" >}}Qwen3-ASR{{< /link >}} from Alibaba is the choice for Chinese: if recordings move between Mandarin, Cantonese and a regional dialect, we'd start here, and it can handle singing too. Timestamps require a second model beside it, Qwen3-ForcedAligner-0.6B, which works for 11 langauges.

- **Best for:** Chinese and its dialects
- **Languages:** 30, plus 22 Chinese dialects
- **Runs on:** vLLM or llama.cpp, with a smaller 0.6B version for modest GPUs

{{< image "best_open_source_self_hosted_speech_to_text_models/qwen3_asr_overview.webp" "Qwen3-ASR illustration from Alibaba with cartoon capybaras: transcribing in a noisy place, several languages, a sung line, fast streaming, and word timestamps from Qwen3-ForcedAligner" >}}

*Qwen3-ASR handles noisy recordings, many languages and singing, and the ForcedAligner model adds the timestamps. Illustration: {{< link href="https://huggingface.co/Qwen/Qwen3-ASR-1.7B" >}}Alibaba{{< /link >}}.*

### 5. Granite Speech 5.0

{{< link href="https://huggingface.co/ibm-granite/granite-speech-5.0-2b" >}}Granite Speech 5.0{{< /link >}} from IBM is strong with names: you can hand it a list of up to 2,000 words to watch for, such as product names, drug names or the people at your company, though it works best on clips of about two minutes or less, so split longer recordings first. IBM also ships a smaller {{< link href="https://huggingface.co/ibm-granite/granite-speech-5.0-470m-turboctc" >}}TurboCTC{{< /link >}} version, the fastest model in the chart above.

- **Best for:** long lists of names and product words
- **Languages:** English, French, German, Spanish, Portuguese and Japanese
- **Runs on:** vLLM or Transformers

{{< image "best_open_source_self_hosted_speech_to_text_models/granite_speech_word_list.webp" "Bar chart of the Granite Speech 5.0 keyword score without a word list and with a list of 2,000 words: earnings calls 67 and 83, English 78 and 88, French 77 and 89, German 82 and 92, Spanish 85 and 93" >}}

*How well Granite Speech 5.0 catches key words with and without a list. The list mixed the right words with many wrong ones. Data: {{< link href="https://huggingface.co/ibm-granite/granite-speech-5.0-2b" >}}IBM{{< /link >}}.*

### 6. MOSS-Transcribe-Diarize

{{< link href="https://huggingface.co/OpenMOSS-Team/MOSS-Transcribe-Diarize" >}}MOSS-Transcribe-Diarize{{< /link >}} writes down the words, who spoke them and when, all in a single pass, where most meeting setups need three separate models for those jobs. It handles recordings of up to 90 minutes and accepts the names and terms that are likely to come up.

If the audio doesn't have to stay on your own hardware, a hosted {{< link href="https://krisp.ai/meeting-transcription/" >}}AI meeting transcription{{< /link >}} tool delivers speaker-separated transcripts without a GPU to manage, leaving self-hosting for the recordings that cannot leave your network.

- **Best for:** meetings with speaker labels
- **Languages:** more than 50
- **Runs on:** vLLM or SGLang

{{< image "best_open_source_self_hosted_speech_to_text_models/moss_speaker_labels.webp" "A short conversation transcribed by MOSS-Transcribe-Diarize, with speaker 1 and speaker 2 labelled and a start and end time on each line" >}}

*Each line gets a speaker label, a start time and an end time. Example: {{< link href="https://huggingface.co/OpenMOSS-Team/MOSS-Transcribe-Diarize" >}}MOSS model card{{< /link >}}.*

### 7. Parakeet TDT 0.6B v3

{{< link href="https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3" >}}Parakeet TDT v3{{< /link >}} from NVIDIA runs many times faster than Whisper on the same GPU, which makes it a good fit for a large archive of calls or podcasts. It detects the language and adds word timestamps, and one pass covers up to 24 minutes of audio, or around three hours with the lighter attention setting.

- **Best for:** big archives of calls or podcasts
- **Languages:** 25 European languages
- **Runs on:** NVIDIA NeMo, sherpa-onnx, whisper.cpp, or {{< link href="https://github.com/senstella/parakeet-mlx" >}}parakeet-mlx{{< /link >}} on a Mac

{{< image "best_open_source_self_hosted_speech_to_text_models/parakeet_v3_demo.webp" "Parakeet TDT 0.6B v3 demo page on Hugging Face with a German podcast intro transcribed into three sentences, each with its start and end time, and buttons to download the transcript as CSV or SRT" >}}

*Parakeet v3 transcribing a short German clip we made with a computer voice. Screenshot: {{< link href="https://huggingface.co/spaces/nvidia/parakeet-tdt-0.6b-v3" >}}NVIDIA's demo{{< /link >}}.*

### 8. Whisper large-v3-turbo

Many newer models beat OpenAI's {{< link href="https://huggingface.co/openai/whisper-large-v3-turbo" >}}Whisper{{< /link >}} on accuracy, yet none is supported in as many places: it runs on CPUs, Macs and NVIDIA GPUs and inside a long list of desktop apps. Turbo was never trained for translation, so reach for the larger large-v3 when you need that, and a fine-tuned variant called {{< link href="https://huggingface.co/TheStageAI/thewhisper-large-v3-turbo" >}}TheWhisper{{< /link >}} makes fewer mistakes.

If your language isn't among the 99 Whisper covers, take a look at Meta's {{< link href="https://github.com/facebookresearch/omnilingual-asr" >}}Omnilingual ASR{{< /link >}}, which supports more than 1,600.

- **Best for:** an easy setup on almost any machine
- **Languages:** 99
- **Runs on:** whisper.cpp, faster-whisper or vLLM

{{< image "best_open_source_self_hosted_speech_to_text_models/whisper_four_languages.webp" "Whisper large-v3-turbo output for short English, Spanish, French and Chinese clips, with one mistake marked: it wrote Gvector instead of pgvector" >}}

*Whisper detected each language by itself. It got one word wrong, the database name pgvector.*

### 9. Nemotron 3.5 ASR Streaming

The models above wait for the complete clip; {{< link href="https://huggingface.co/nvidia/nemotron-3.5-asr-streaming-0.6b" >}}Nemotron 3.5 ASR Streaming{{< /link >}} from NVIDIA writes while the person is still speaking, which is what a voice agent or live captions need, and for English-only work the {{< link href="https://huggingface.co/nvidia/nemotron-speech-streaming-en-0.6b" >}}English-only version{{< /link >}} is clearly more accurate.

Mistral's {{< link href="https://huggingface.co/mistralai/Voxtral-Mini-4B-Realtime-2602" >}}Voxtral Mini 4B Realtime{{< /link >}} is the other solid option: larger, covering 13 languages, and it lets you choose the delay, with longer delays producing a better transcript.

- **Best for:** voice agents and live captions
- **Languages:** 40 languages and regional variants
- **Runs on:** NVIDIA NeMo or Transformers

{{< image "best_open_source_self_hosted_speech_to_text_models/nemotron_streaming_live_text.webp" "Diagram of live transcription: Nemotron 3.5 ASR Streaming adds words after one, two and three seconds of speech, while other models show the whole sentence only at the end" >}}

*The text grows while you talk. This is a simple illustration, not real output.*

### 10. Moonshine

{{< link href="https://github.com/moonshine-ai/moonshine" >}}Moonshine{{< /link >}} builds small models that transcribe as you speak without a GPU, so it's the place to start if you're adding voice commands to an app or a Raspberry Pi project. For something even smaller, {{< link href="https://cactuscompute.com/blog/whistle" >}}Whistle{{< /link >}} from Cactus Compute is a single 16.9 MB file, though expect more mistakes from it.

- **Best for:** phones and small devices
- **Languages:** English, Spanish, German, Japanese, Arabic and a few more
- **Runs on:** phones, laptop CPUs and Raspberry Pi

{{< image "best_open_source_self_hosted_speech_to_text_models/moonshine_three_sizes.webp" "Bar chart of mistakes per 100 words for the three Moonshine sizes: Tiny 12.0, Small 7.8 and Medium 6.7" >}}

*The medium model makes far fewer mistakes than the tiny one. The scores come from {{< link href="https://huggingface.co/moonshine-ai/moonshine-streaming-medium" >}}Moonshine's own test{{< /link >}}, so don't compare them with the table above.*

## How to self-host a speech-to-text model

Whisper is the easiest place to begin, so we use it in the steps below.

### Run Whisper on your own machine

Suppose you want a private transcription endpoint at home for a phone app, a script or an agent to call; whisper.cpp with large-v3-turbo is the shortest route:

```bash
brew install whisper.cpp
curl -L -o ggml-large-v3-turbo-q5_0.bin \
  https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3-turbo-q5_0.bin
whisper-server -m ggml-large-v3-turbo-q5_0.bin --port 8080 \
  --inference-path /v1/audio/transcriptions
```

On Linux, build from the {{< link href="https://github.com/ggml-org/whisper.cpp" >}}repo{{< /link >}} with CMake; in my tests the server decoded WAV and FLAC but turned down M4A with `Invalid request`, and `--convert` adds ffmpeg conversion. Try it on the 11-second `samples/jfk.wav` clip from the repo:

```bash
curl http://localhost:8080/v1/audio/transcriptions \
  -F file=@jfk.wav -F response_format=json
```

```
{"text":" And so, my fellow Americans, ask not what your country can do for you, ask what you can do for your country.\n"}
```

On an M3 Pro, warm requests for the 11-second clip took about 0.85 seconds on the Metal GPU.

### Reach it from anywhere

The server binds to localhost only, so reaching it from outside without opening a router port means starting a {{< link href="https://pinggy.io/docs/http_tunnels/key_auth/" >}}Pinggy tunnel with key authentication{{< /link >}} to keep strangers off your GPU:

```bash
ssh -p 443 -R0:localhost:8080 -t free.pinggy.io k:stt-demo-key
```

It prints an `https://<random>.run.pinggy-free.link` URL, and Pinggy blocks any request without `Authorization: Bearer stt-demo-key` before it reaches your machine; that's exactly the header the OpenAI SDK sends from `api_key`, so the standard client works unchanged:

```python
from openai import OpenAI

client = OpenAI(base_url="https://<your-url>.run.pinggy-free.link/v1", api_key="stt-demo-key")

with open("jfk.wav", "rb") as f:
    print(client.audio.transcriptions.create(model="whisper-1", file=f).text)
```

{{< image "best_open_source_self_hosted_speech_to_text_models/stt_endpoint_through_pinggy.webp" "Sequence diagram: an OpenAI SDK client sends POST /v1/audio/transcriptions with a bearer key to a Pinggy URL, Pinggy forwards it through the SSH tunnel to whisper-server on port 8080, the JSON transcript comes back, and a request without the key is blocked at Pinggy" >}}

whisper-server ignores the `model` field, so any value is accepted, and its README warns against running it with admin privileges. Free tunnels close after 60 minutes and receive a new URL on restart, while a Pro token keeps one URL. On an NVIDIA machine we'd replace whisper-server with vLLM serving Cohere Transcribe 2 and leave the client untouched, and for the other half of a voice loop see our {{< link href="/blog/best_open_source_self_hosted_text_to_speech_models/" >}}self-hosted text-to-speech guide{{< /link >}}.

### Servers for the other models

Most servers expose the same route as OpenAI, `POST /v1/audio/transcriptions`, so your app doesn't need to change when you switch models.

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

For Cohere Transcribe 2 on vLLM, use the {{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-vllm" >}}vLLM version of the model{{< /link >}}, which lists the right Docker image. If faster-whisper fails with `unexpected keyword argument 'metadata_errors'`, install it with `pip install faster-whisper "av<19"`, since a newer PyAV release breaks it and we still hit this error on a fresh install.

## Conclusion

Cohere Transcribe 2 is the best starting point for most people, and Whisper large-v3-turbo is the easy choice when you need another language or have no GPU. Before settling on one, we'd run a few of our own recordings through two models and compare the transcripts, because accents, background noise and jargon vary a lot accross recordings and no leaderboard can test yours.
