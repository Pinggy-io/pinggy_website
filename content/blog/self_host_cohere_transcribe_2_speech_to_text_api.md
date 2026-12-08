---
title: "Self-Host Cohere Transcribe 2 as a Speech-to-Text API"
description: "Cohere Transcribe 2 Nano is an open-weight speech-to-text model small enough to run on a laptop CPU. We can put it behind an OpenAI-compatible API with a short Python file, then share that API with a Pinggy tunnel using one command."
date: 2026-12-08T10:00:00+05:30
lastmod: 2026-12-08T10:00:00+05:30
draft: false
tags: ["Cohere Transcribe", "speech to text", "self-hosted AI", "Pinggy", "API"]
og_image: "images/self_host_cohere_transcribe_2_speech_to_text_api/self_host_cohere_transcribe_2_speech_to_text_api_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiU2VsZi1ob3N0IENvaGVyZSBUcmFuc2NyaWJlIDIgYXMgYSBzcGVlY2gtdG8tdGV4dCBBUEkgYW5kIHNoYXJlIGl0IHdpdGggUGluZ2d5IiwKICAiZGVzY3JpcHRpb24iOiAiQ29oZXJlIFRyYW5zY3JpYmUgMiBOYW5vIGlzIGFuIG9wZW4td2VpZ2h0IHNwZWVjaC10by10ZXh0IG1vZGVsIHNtYWxsIGVub3VnaCB0byBydW4gb24gYSBsYXB0b3AgQ1BVLiBXZSBjYW4gcHV0IGl0IGJlaGluZCBhbiBPcGVuQUktY29tcGF0aWJsZSBBUEkgd2l0aCBhIHNob3J0IFB5dGhvbiBmaWxlLCB0aGVuIHNoYXJlIHRoYXQgQVBJIHdpdGggYSBQaW5nZ3kgdHVubmVsIHVzaW5nIG9uZSBjb21tYW5kLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9zZWxmX2hvc3RfY29oZXJlX3RyYW5zY3JpYmVfMl9zcGVlY2hfdG9fdGV4dF9hcGkvc2VsZl9ob3N0X2NvaGVyZV90cmFuc2NyaWJlXzJfc3BlZWNoX3RvX3RleHRfYXBpX2Jhbm5lci53ZWJwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMDhUMTA6MDA6MDArMDU6MzAiLAogICJzdGVwIjogWwogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiSW5zdGFsbCB0aGUgZGVwZW5kZW5jaWVzIiwgInRleHQiOiAiSW4gYSBQeXRob24gMy4xMSsgdmlydHVhbCBlbnZpcm9ubWVudCBydW46IHBpcCBpbnN0YWxsIFwidHJhbnNmb3JtZXJzW3RvcmNoLGF1ZGlvXSBAIGdpdCtodHRwczovL2dpdGh1Yi5jb20vaHVnZ2luZ2ZhY2UvdHJhbnNmb3JtZXJzXCIgZmFzdGFwaSB1dmljb3JuIHB5dGhvbi1tdWx0aXBhcnQuIE9uIGEgbWFjaGluZSB3aXRoIG5vIEdQVSwgZmlyc3QgcnVuIHBpcCBpbnN0YWxsIHRvcmNoIHRvcmNoYXVkaW8gLS1pbmRleC11cmwgaHR0cHM6Ly9kb3dubG9hZC5weXRvcmNoLm9yZy93aGwvY3B1LiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIldyYXAgdGhlIG1vZGVsIGluIGFuIE9wZW5BSS1jb21wYXRpYmxlIEFQSSIsICJ0ZXh0IjogIlNhdmUgYSBzZXJ2ZXIucHkgdGhhdCBsb2FkcyBDb2hlcmVMYWJzL2NvaGVyZS10cmFuc2NyaWJlLTIuMC1uYW5vIHdpdGggQXV0b1Byb2Nlc3NvciBhbmQgQXV0b01vZGVsRm9yU3BlZWNoU2VxMlNlcSBhbmQgZXhwb3NlcyBQT1NUIC92MS9hdWRpby90cmFuc2NyaXB0aW9ucyB3aXRoIEZhc3RBUEksIHRoZW4gc3RhcnQgaXQgd2l0aCB1dmljb3JuIHNlcnZlcjphcHAgLS1wb3J0IDgwMDAuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiVGVzdCB0aGUgQVBJIG9uIGxvY2FsaG9zdCIsICJ0ZXh0IjogIlJ1biBjdXJsIC1zIGxvY2FsaG9zdDo4MDAwL3YxL2F1ZGlvL3RyYW5zY3JpcHRpb25zIC1GIG1vZGVsPWNvaGVyZSAtRiBsYW5ndWFnZT1lbiAtRiBmaWxlPUBmbGV1cnNfZW5fdXNfdGVzdF8wMzQ2Lndhdi4gQWRkIC1GIHJlc3BvbnNlX2Zvcm1hdD12ZXJib3NlX2pzb24gZm9yIHdvcmQtbGV2ZWwgdGltZXN0YW1wcy4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJTaGFyZSB0aGUgQVBJIHdpdGggYSBQaW5nZ3kgdHVubmVsIiwgInRleHQiOiAiSW4gYSBzZWNvbmQgdGVybWluYWwgcnVuIHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDo4MDAwIGZyZWUucGluZ2d5LmlvIC1UIC0tIGs6bXlzZWNyZXRrZXkgYW5kIGNvcHkgdGhlIEhUVFBTIFVSTCBpdCBwcmludHMuIFJlcXVlc3RzIG11c3QgY2FycnkgdGhlIGhlYWRlciBBdXRob3JpemF0aW9uOiBCZWFyZXIgbXlzZWNyZXRrZXkuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiQ2FsbCBpdCBmcm9tIGFuIE9wZW5BSSBjbGllbnQiLCAidGV4dCI6ICJDcmVhdGUgdGhlIE9wZW5BSSBjbGllbnQgd2l0aCBiYXNlX3VybCBzZXQgdG8gdGhlIFBpbmdneSBVUkwgcGx1cyAvdjEgYW5kIGFwaV9rZXkgc2V0IHRvIHRoZSB0dW5uZWwga2V5LCB0aGVuIGNhbGwgY2xpZW50LmF1ZGlvLnRyYW5zY3JpcHRpb25zLmNyZWF0ZShtb2RlbD1cImNvaGVyZVwiLCBmaWxlPWYsIGxhbmd1YWdlPVwiZW5cIikuIiB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "self_host_cohere_transcribe_2_speech_to_text_api/self_host_cohere_transcribe_2_speech_to_text_api_banner.webp" "A phone holding a voice recording sends it through Pinggy to a laptop running Cohere Transcribe 2 Nano, which turns the audio into text" >}}

{{< llm-context >}}To self-host Cohere Transcribe 2 Nano as a speech-to-text API and share it with Pinggy - install `transformers` from GitHub main plus `fastapi uvicorn python-multipart`, run the FastAPI wrapper with `uvicorn server:app --port 8000` (OpenAI-compatible `/v1/audio/transcriptions` on port 8000), then in a new terminal run `ssh -p 443 -R0:localhost:8000 free.pinggy.io` to get a public HTTPS URL.{{< /llm-context >}}

Cohere released {{< link href="https://cohere.com/blog/transcribe-2" >}}Transcribe 2{{< /link >}} on December 7, 2026: two open-weight speech recognition models under Apache 2.0, a 2B-parameter one and a 450M-parameter one called Nano. Nano's weights are a 912 MB file. On a 4-core cloud VM with no GPU, it transcribed a 29-second clip in about 2 seconds and a 5-minute file in under 9.

Most apps that need transcripts send audio to a hosted API. That means an account, an API key, a bill per minute, and every recording leaving our network. Running a model ourselves used to mean a GPU box and a serving stack, and even then teh server only listens on `localhost`, so the phone or the teammate who wants to use it can't reach it.

Nano removes the hardware part. This guide shows how we can run it on an ordinary laptop behind the same `/v1/audio/transcriptions` endpoint OpenAI clients already speak, and then share that endpoint with a [Pinggy](https://pinggy.io) tunnel. For example, say we record voice notes on a phone and want them transcribed by the laptop sitting at home.

{{% tldr %}}
1. **Install the model's dependencies**: `pip install "transformers[torch,audio] @ git+https://github.com/huggingface/transformers" fastapi uvicorn python-multipart`. The model code is on the `transformers` main branch, not in a release yet.
2. **Save the 44-line `server.py` below and start it** with `uvicorn server:app --port 8000`. The first start downloads about 900 MB of weights.
3. **Check it locally**: `curl -s localhost:8000/v1/audio/transcriptions -F model=cohere -F language=en -F file=@sample.wav`
4. **Share it with one command**: `ssh -p 443 -R0:localhost:8000 free.pinggy.io -T -- k:mysecretkey` prints a public HTTPS URL that only accepts requests carrying that key.
5. **Point any OpenAI client at the URL**. Add `response_format=verbose_json` when we want a start and end time for every word.
{{% /tldr %}}

## What Transcribe 2 Nano is

Both Transcribe 2 models are encoder-decoder speech recognisers trained from scratch on 14 languages: English, French, German, Italian, Spanish, Portuguese, Greek, Dutch, Polish, Mandarin, Japanese, Korean, Vietnamese and Arabic. A FastConformer encoder turns the audio into acoustic features and a small Transformer decoder writes the text. Two extra heads on the encoder time the words, so timestamps come out of the same pass as the transcript.

The earlier Cohere Transcribe from March 2026 had no timestamps at all, which sent a lot of people back to Whisper for subtitles. The new models add word-level timestamps, automatic language detection, and a choice between verbatim transcripts (with every "uh") and clean ones.

Nano is the interesting one for self-hosting. The {{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano" >}}model card{{< /link >}} puts it at 5.77% average word error rate on the Open ASR Leaderboard's nine English sets, against 4.97% for the 2B model and 6.72% for the March release, which is four times Nano's size. On long recordings the gap to the old model is wider: 8.20% against 14.07%.

{{< image "self_host_cohere_transcribe_2_speech_to_text_api/transcribe_2_nano_word_error_rate.webp" "Bar chart of word error rate for Cohere Transcribe 2, Transcribe 2 Nano and Transcribe 03-2026 on the Open ASR Leaderboard, long-form English and FLEURS, with Nano ahead of the older 2B model on all three" >}}

*Data: {{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano" >}}Cohere model card for cohere-transcribe-2.0-nano{{< /link >}}, December 2026.*

These are Cohere's own numbers. The leaderboard rows are published by the leaderboards, the rest are Cohere's runs. Unlike the March model, neither repository is gated, so there's no access form and no Hugging Face token needed.

## Install the dependencies

The model's code lives on the main branch of `transformers` and will ship in its next release, so for now we install from GitHub. It needs Python 3.11 or newer.

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install "transformers[torch,audio] @ git+https://github.com/huggingface/transformers" \
  fastapi uvicorn python-multipart
```

On my machine this gave `transformers 5.28.0.dev0`, `fastapi 0.165.2` and `uvicorn 0.56.0`.

On a Linux box with no GPU, the default `torch` wheel pulls in a few gigabytes of CUDA libraries we'll never use. To avoid that, install the CPU build first, and take `torchaudio` from the same index:

```bash
pip install torch torchaudio --index-url https://download.pytorch.org/whl/cpu
```

Don't mix the two. I first ended up with a CPU `torch` next to a CUDA `torchaudio`, and loading the processor failed with `OSError: Could not load this library: .../torchaudio/lib/_torchaudio.so`. Reinstalling `torchaudio` from the CPU index fixed it.

## Wrap the model in an OpenAI-compatible API

Cohere's recommended server is vLLM, and that's the right choice on an NVIDIA GPU (more on it below). On a laptop we don't need it. The `transformers` API is three calls: build the request, generate, decode. We can put those behind FastAPI and keep OpenAI's request shape, so existing clients work unchanged.

Save this as `server.py`:

```python
import tempfile
from typing import Annotated

from fastapi import FastAPI, File, Form, UploadFile
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

MODEL_ID = "CohereLabs/cohere-transcribe-2.0-nano"
processor = AutoProcessor.from_pretrained(MODEL_ID)
model = AutoModelForSpeechSeq2Seq.from_pretrained(MODEL_ID, device_map="auto")
app = FastAPI()


@app.post("/v1/audio/transcriptions")
def transcribe(
    file: Annotated[UploadFile, File()],
    model_name: Annotated[str, Form(alias="model")] = "cohere",
    language: Annotated[str | None, Form()] = None,
    response_format: Annotated[str, Form()] = "json",
):
    if language == "auto":
        language = None  # None lets the model detect the language
    with tempfile.NamedTemporaryFile(suffix=file.filename) as tmp:
        tmp.write(file.file.read())
        tmp.flush()
        inputs = processor.apply_transcription_request(tmp.name, language=language)
    inputs = inputs.to(model.device, dtype=model.dtype)
    index = inputs["audio_chunk_index"]

    if response_format != "verbose_json":
        out = model.generate(**inputs)
        text = processor.decode(out, skip_special_tokens=True, audio_chunk_index=index)[0]
        return {"text": text}

    out = model.generate(**inputs, return_alignment_logits=True)
    texts = processor.decode(out.sequences, skip_special_tokens=True)
    timed = processor.align_word_timestamps(
        texts, out.alignment_logits, inputs["attention_mask"],
        language=language, audio_chunk_index=index,
    )[0]
    words = [
        {"word": w["text"], "start": w["timestamp"][0], "end": w["timestamp"][1]}
        for w in timed["chunks"]
    ]
    return {"text": timed["text"], "words": words}
```

A few things in there are worth knowing. `apply_transcription_request` takes a file path, resamples to 16 kHz and averages stereo down to mono, which is why the upload goes through a temp file. Audio longer than 35 seconds is split at quiet points, and `audio_chunk_index` is what lets `decode` stitch the pieces back into one transcript. The `model` form field is accepted and ignored, because clients always send it.

Start it:

```bash
uvicorn server:app --port 8000
```

The first run downloads the weights into `~/.cache/huggingface` (874 MB on disk for me). After that the model loaded in about 6 seconds, and the process sat at roughly 1.9 GB of RAM while serving.

## Test the API on localhost

Grab the sample clip the model card uses, 29.3 seconds of English, and send it:

```bash
curl -sLO https://huggingface.co/datasets/hf-internal-testing/dummy-audio-samples/resolve/main/fleurs_en_us_test_0346.wav
curl -s localhost:8000/v1/audio/transcriptions \
  -F model=cohere -F language=en -F file=@fleurs_en_us_test_0346.wav
```

```json
{"text":"Their thermal behavior is not as steady as large caves on Earth that often maintain a fairly constant temperature, but is consistent with these being deep holes in the ground, said Glenn Cushing of the United States Geological Survey Astrogeology Team and of Northern Arizona University located in Flagstaff, Arizona."}
```

That matches the reference output on the model card word for word. Timings for the whole HTTP request on a 4-vCPU Intel Xeon at 2.1 GHz, no GPU:

| Audio | Plain transcript | With word timestamps |
|---|---|---|
| 29.3 s clip | 2.1 to 2.2 s | 2.1 to 2.4 s |
| 293 s file (the clip repeated 10 times) | 8.7 s | 9.3 s |

So roughly 14 to 34 times faster than real time on CPU, with the longer file doing better because the fixed overhead matters less. An hour-long meeting should take around two minutes, though I only tested up to 5 minutes.

For timestamps, add `response_format=verbose_json`:

```bash
curl -s localhost:8000/v1/audio/transcriptions -F model=cohere -F language=en \
  -F response_format=verbose_json -F file=@fleurs_en_us_test_0346.wav
```

```json
{"text":"Their thermal behavior is not as steady ...",
 "words":[{"word":"Their","start":0.98,"end":1.14},
          {"word":"thermal","start":1.14,"end":1.58},
          {"word":"behavior","start":1.58,"end":2.27},
          {"word":"is","start":2.76,"end":2.92}, ...]}
```

Times are in seconds at a 10 ms resolution. Leave out `language` (or send `language=auto`) and the model detects it. I sent it an MP3 with no language set and got the right English transcript back, fillers included: "Yesterday it was, uh, 35 degrees in Barcelona, but today the temperature will go go down to minus, uh, 20 degrees." The card says detection is reliable on clips of 4 seconds or longer; for shorter ones, pass the language when we know it.

## Share the API with a Pinggy tunnel

The server is bound to `127.0.0.1`, so nothing outside the laptop can reach it. Pinggy gives a local port a public HTTPS URL over a plain SSH connection, with nothing to install. Since this URL will be on the open internet and every request costs us CPU, we add a key so strangers can't use it. In a second terminal:

```bash
ssh -p 443 -R0:localhost:8000 free.pinggy.io -T -- k:mysecretkey
```

Pinggy prints an HTTP and an HTTPS URL of the form `https://abc123.run.pinggy-free.link`. The `k:mysecretkey` part makes Pinggy reject any request that doesn't carry `Authorization: Bearer mysecretkey`, before it ever reaches our server. Pick a long random value instead of this one.

{{< image "self_host_cohere_transcribe_2_speech_to_text_api/transcribe_request_through_pinggy.webp" "Sequence diagram: a phone posts audio with a bearer key to Pinggy, Pinggy checks the key and forwards the audio down the SSH connection to localhost:8000 on the laptop, and the JSON transcript returns the same way" >}}

*The laptop opens the connection outward, so no port is opened on the router.*

Now the same request works from anywhere, with the key added:

```bash
curl -s https://abc123.run.pinggy-free.link/v1/audio/transcriptions \
  -H "Authorization: Bearer mysecretkey" \
  -F model=cohere -F language=en -F file=@voice-note.mp3
```

I should be upfront about one thing: the machine I wrote this on blocks outbound SSH, so I ran the server and every request above on localhost and took the tunnel command from Pinggy's docs instead of timing it end to end. The `k:` flag is covered in the [bearer token docs](https://pinggy.io/docs/http_tunnels/key_auth/).

Free tunnels last 60 minutes and get a new random URL each time. That's fine for trying this out. For an endpoint we leave running, a Pro token keeps the tunnel up and gives it a fixed subdomain.

## Call it from an OpenAI client

Because the endpoint and the response follow OpenAI's transcription API, the official SDK works by changing the base URL. The API key the SDK sends becomes the bearer token Pinggy checks:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://abc123.run.pinggy-free.link/v1",
    api_key="mysecretkey",
)
with open("voice-note.mp3", "rb") as f:
    out = client.audio.transcriptions.create(model="cohere", file=f, language="en")
print(out.text)
```

I ran this with `openai 3.66.0` against the local port and got the same transcript as curl. The same trick covers most tools that have a "custom OpenAI endpoint" setting for speech-to-text: dictation apps, note takers, n8n nodes, a phone shortcut that uploads the last voice memo.

## What this setup won't do

The FastAPI wrapper is deliberately small, and it shows.

- **One request at a time, really.** There's no batching and no queue. Two uploads at once will fight for the same CPU cores. For a personal endpoint that's fine; for a team it isn't.
- **No streaming.** We send a whole file and recieve a whole transcript. Live captions need a different setup.
- **No speaker labels.** The model doesn't do diarization, so a meeting comes back as one block of text. Word timestamps make it possible to line the transcript up with a separate diarizer.
- **14 languages, not 99.** Whisper still covers far more. If the audio is Hindi or Turkish, this isn't the model.
- **Nano trails the 2B model on hard audio.** On code-switched speech (SwitchLingua) Cohere reports 14.91% for Nano against 7.05% for the 2B model, and on far-field recordings 12.95% against 8.13%.

For the bigger model, change `MODEL_ID` to `CohereLabs/cohere-transcribe-2.0`. It's a 4.3 GB download and will be noticably slower on CPU; I didn't benchmark it here.

## Moving to vLLM on a GPU

When one request at a time stops being enough, Cohere publishes vLLM builds of both models. I haven't run this part, since it needs an NVIDIA GPU, so treat it as the card's instructions and not my measurements. The {{< link href="https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano-vllm" >}}vLLM repository{{< /link >}} holds the same weights in vLLM's layout, plus a `docker run` command for the `vllm/vllm-openai:cohere-asr-v2` image with flags tuned for many concurrent requests. Cohere reports 8,120 times real time for Nano on one H100 that way, and 6,115 with word timestamps on.

The useful part for us: it serves the same `/v1/audio/transcriptions` route on the same port 8000, under the model name `cohere`. So the Pinggy command and every client above stay exactly as they are.

If you're still choosing a model, our [roundup of open speech-to-text models](/blog/best_open_source_self_hosted_speech_to_text_models/) compares Qwen3-ASR, Parakeet, Whisper and the rest. And if the goal is a full voice loop, the [self-hosted text-to-speech guide](/blog/best_open_source_self_hosted_text_to_speech_models/) covers the other direction.

A good first test is the least glamorous one: take the longest voice memo on your phone, send it through the tunnel, and read what comes back next to what you remember saying.
