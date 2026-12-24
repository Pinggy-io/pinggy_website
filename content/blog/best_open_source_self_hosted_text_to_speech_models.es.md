---
title: "Los mejores modelos de texto a voz de código abierto para self-hosting en 2027"
slug: "mejores-modelos-texto-a-voz-codigo-abierto"
description: "Los mejores modelos de texto a voz de pesos abiertos que puedes ejecutar en tu propio hardware en 2027, ordenados por pruebas de escucha a ciegas. Comparamos calidad de voz, clonación, idiomas y la GPU que necesita cada uno, para que elijas uno y lo sirvas desde tu propia máquina."
date: 2026-07-14T10:00:00+05:30
lastmod: 2026-12-23T10:00:00+05:30
draft: false
# Las etiquetas se mantienen en inglés (el sitio en español tiene las taxonomías
# desactivadas), así que el eyebrow se fija a mano para que no salga en inglés.
eyebrow: "Texto a voz"
tags: ["text to speech", "self-hosted AI", "Kokoro TTS", "voice cloning", "local AI"]
categories: ["Technology", "AI Tools", "Self-Hosting"]
og_image: "images/best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJBcnRpY2xlIiwKICAiaGVhZGxpbmUiOiAiTG9zIG1lam9yZXMgbW9kZWxvcyBkZSB0ZXh0byBhIHZveiBkZSBjw7NkaWdvIGFiaWVydG8gcGFyYSBzZWxmLWhvc3RpbmcgZW4gMjAyNyIsCiAgImRlc2NyaXB0aW9uIjogIkxvcyBtZWpvcmVzIG1vZGVsb3MgZGUgdGV4dG8gYSB2b3ogZGUgcGVzb3MgYWJpZXJ0b3MgcXVlIHB1ZWRlcyBlamVjdXRhciBlbiB0dSBwcm9waW8gaGFyZHdhcmUgZW4gMjAyNywgb3JkZW5hZG9zIHBvciBwcnVlYmFzIGRlIGVzY3VjaGEgYSBjaWVnYXMuIENvbXBhcmFtb3MgY2FsaWRhZCBkZSB2b3osIGNsb25hY2nDs24sIGlkaW9tYXMgeSBsYSBHUFUgcXVlIG5lY2VzaXRhIGNhZGEgdW5vLCBwYXJhIHF1ZSBlbGlqYXMgdW5vIHkgbG8gc2lydmFzIGRlc2RlIHR1IHByb3BpYSBtw6FxdWluYS4iLAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMDctMTRUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0yM1QxMDowMDowMCswNTozMCIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9iZXN0X29wZW5fc291cmNlX3NlbGZfaG9zdGVkX3RleHRfdG9fc3BlZWNoX21vZGVscy9iZXN0X29wZW5fc291cmNlX3NlbGZfaG9zdGVkX3RleHRfdG9fc3BlZWNoX21vZGVsc19iYW5uZXIud2VicCIsCiAgImFydGljbGVTZWN0aW9uIjogWwogICAgIlRlY25vbG9nw61hIiwKICAgICJIZXJyYW1pZW50YXMgZGUgSUEiLAogICAgIlNlbGYtSG9zdGluZyIKICBdLAogICJrZXl3b3JkcyI6IFsKICAgICJ0ZXh0byBhIHZveiIsCiAgICAiVFRTIGRlIGPDs2RpZ28gYWJpZXJ0byIsCiAgICAiSUEgYXV0b2Fsb2phZGEiLAogICAgIkZpc2ggQXVkaW8gRHJhbWEgMyIsCiAgICAiQnJlZXplIFRUUyAyIiwKICAgICJNaW5nIDMuMCBUVFMiLAogICAgIlBob25vbiBUVFMiLAogICAgIkZpc2ggQXVkaW8gUzIgUHJvIiwKICAgICJTdGVwIEF1ZGlvIEVkaXRYIiwKICAgICJWb3h0cmFsIFRUUyIsCiAgICAiUXdlbjMtVFRTIiwKICAgICJWb3hDUE0yIiwKICAgICJHTE0tVFRTIiwKICAgICJIaWdncyBBdWRpbyBWMyIsCiAgICAiS29rb3JvIFRUUyIsCiAgICAiTWF5YTEiLAogICAgIk1hZ3BpZSBUVFMiLAogICAgImNsb25hY2nDs24gZGUgdm96IiwKICAgICJ2TExNIiwKICAgICJMb2NhbEFJIiwKICAgICJPbGxhbWEgVFRTIiwKICAgICJsbGFtYS5jcHAiCiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp" "Ranking del Speech Arena, tamaño del modelo y precio de la API alojada de los modelos de texto a voz de pesos abiertos" >}}

El texto a voz es una de esas cosas que todo proyecto acaba necesitando en algún momento: narración para un vídeo, una voz para un agente, notificaciones que no necesitan pantalla. Los modelos de pesos abiertos ya son lo bastante buenos para hacerlo en tu propia máquina, sin pagar por carácter y sin mandar tu texto a la API de nadie.

Comparamos abajo los mejores para self-hosting, desde **Fish Audio Drama 3**, que necesita una GPU grande, hasta **Phonon**, que funciona en la CPU de un portátil. El ranking se basa sobre todo en las puntuaciones del {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Speech Arena de Artificial Analysis{{< /link >}}.

{{% tldr %}}

**Los mejores modelos TTS de pesos abiertos, en el orden en que los colocan los oyentes a ciegas:**
1. **Fish Audio Drama 3** - escenas con hasta 16 locutores, necesita una GPU de 48GB - <a target="_blank" href="https://huggingface.co/fishaudio/drama-3">Hugging Face</a>
2. **Breeze TTS 2** - clonación y diseño de voz en una tarjeta de 12GB - <a target="_blank" href="https://huggingface.co/BreezeBlue/Breeze-TTS-2">Hugging Face</a>
3. **Ming 3.0 TTS** - el mejor modelo abierto para clonar - <a target="_blank" href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B">Hugging Face</a>
4. **Phonon 31M** - inglés en una CPU o un móvil - <a target="_blank" href="https://huggingface.co/gradium/phonon-31m-en">Hugging Face</a>
5. **Fish Audio S2 Pro** - prosodia con `[tag]` en línea - <a target="_blank" href="https://fish.audio/s2/">fish.audio/s2</a>
6. **Step Audio EditX** - edición de emociones - <a target="_blank" href="https://stepaudiollm.github.io/step-audio-editx/">Página del proyecto</a>
7. **Voxtral TTS** - clonación con tres segundos de audio - <a target="_blank" href="https://mistral.ai/news/voxtral-tts/">Mistral</a>
8. **Magpie-Multilingual 357M** - 12 idiomas con voces fijas - <a target="_blank" href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard">NVIDIA</a>
9. **Kokoro 82M v1.0** - 8 idiomas en CPU - <a target="_blank" href="https://github.com/hexgrad/kokoro">GitHub</a>
10. **Maya1** - diseña una voz a partir de texto - <a target="_blank" href="https://www.mayaresearch.ai/">mayaresearch.ai</a>
11. **Higgs Audio V3 TTS** - más de 100 idiomas - <a target="_blank" href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b">Hugging Face</a>

**Buenos modelos que el Speech Arena no ha puntuado:** <a target="_blank" href="https://github.com/QwenLM/Qwen3-TTS">Qwen3-TTS</a>, <a target="_blank" href="https://github.com/OpenBMB/VoxCPM">VoxCPM2</a> y <a target="_blank" href="https://github.com/zai-org/GLM-TTS">GLM-TTS</a>.

**Las mejores herramientas para self-hosting:** <a target="_blank" href="https://docs.ollama.com/capabilities/speech">Ollama</a> para empezar rápido, <a target="_blank" href="https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal/tts.md">llama.cpp</a> para modelos GGUF sin PyTorch, <a target="_blank" href="https://github.com/vllm-project/vllm-omni">vLLM-Omni</a> para GPU en producción, <a target="_blank" href="https://github.com/mudler/LocalAI">LocalAI</a> para tener más modelos y <a target="_blank" href="https://github.com/remsky/Kokoro-FastAPI">Kokoro-FastAPI</a> para Kokoro.

{{% /tldr %}}

## Dónde están hoy los modelos de pesos abiertos

El ranking sale del Speech Arena de Artificial Analysis. Quien escucha oye dos clips del mismo texto, no sabe qué modelo generó cada uno y elige el mejor. Sigue siendo la señal más útil en TTS, porque mide si el resultado le suena bien a una persona, y no una métrica contra la que un fabricante puede entrenar. **Fish Audio Drama 3 va claramente por delante de todos los demás modelos abiertos**, Breeze TTS 2 es segundo y Ming 3.0 TTS tercero. Después hay un hueco, y luego cuatro modelos, de Phonon a Voxtral TTS, que los oyentes puntúan casi igual. El tamaño dice muy poco sobre la calidad: Drama 3 es enorme, con 35B parámetros, pero Ming 3.0 TTS solo tiene un backbone de 0.5B, y el diminuto Phonon puntúa más o menos como modelos de cuatro mil millones de parámetros. Podemos conseguir una buena voz con una tarjeta pequeña, o sin ninguna GPU.

### Clasificación de pesos abiertos

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Modelo</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Creador</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Elo</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen-Audio-3.1-TTS-Plus <em>(propietario, como referencia)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Alibaba</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,365</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs Eleven v4 <em>(propietario, como referencia)</em></td>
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

> Se incluyen dos modelos propietarios como punto de referencia: Qwen-Audio-3.1-TTS-Plus, líder de la clasificación general, y ElevenLabs Eleven v4. La tabla también tiene una entrada aparte para una versión preliminar de Drama 3. Para ver las puntuaciones actuales y la lista completa, consulta directamente la {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}clasificación del Speech Arena{{< /link >}}.

## Los mejores modelos TTS de código abierto

### 1. Fish Audio Drama 3 - el modelo abierto mejor clasificado

{{< image "best_open_source_self_hosted_text_to_speech_models/drama_3.webp" "Ficha del modelo Fish Audio Drama 3 en Hugging Face con 83 idiomas y 36B parámetros" >}}

{{< link href="https://huggingface.co/fishaudio/drama-3" >}}Drama 3{{< /link >}} es un modelo de texto a voz pensado para escenas con varios personajes y para audio largo. Si quieres un audiolibro en el que cada personaje tenga su propia voz, un diálogo tipo pódcast o una escena para un juego, este es el primero que probaríamos. Marcas quién habla con una etiqueta y escribes las indicaciones en el texto, justo donde deben ocurrir:

```
<|speaker:0|> Did you remember to buy the bread?
<|speaker:1|> [sighs] Of course I did, it is on the kitchen table.
```

Un mismo texto puede tener hasta 16 locutores. El modelo también clona voces a partir de un clip corto de referencia, y puede repetir una sola línea para que encaje con una toma anterior. La pega es el tamaño: los 35B parámetros tienen que caber en memoria, así que la receta de vLLM-Omni pide una sola GPU con al menos **48GB**. Una versión int4 reduce los pesos principales de 37GB a unos 21GB.

#### Especificaciones clave

- **Arquitectura:** mixture of experts de 35B, 3B activos por token
- **Idiomas:** más de 80
- **Elo en Speech Arena:** 1,281
- **Self-hosting:** GPU de 48GB o más, versión int4 disponible; SGLang-Omni, vLLM-Omni o llama.cpp

### 2. Breeze TTS 2 (BreezeBlue) - tres formas de conseguir una voz en una tarjeta de 12GB

{{< image "best_open_source_self_hosted_text_to_speech_models/breeze_tts_2.webp" "Ficha del modelo Breeze TTS 2 en Hugging Face con sus 3B parámetros" >}}

{{< link href="https://huggingface.co/BreezeBlue/Breeze-TTS-2" >}}Breeze TTS 2{{< /link >}} es un modelo de 3B para quien quiere dirigir una voz, no solo que le lean un texto. Hay tres formas de conseguir una voz: **clonación** a partir de audio de referencia, **Voice Design**, que construye un locutor a partir de una descripción escrita, y **Voice Direction**, que clona una voz *y* controla su tono, emoción y ritmo. Los eventos vocales van en línea como `(laugh)`, `(cough)` o `(sigh)`.

Usa **unos 7.7GiB de VRAM** en el modo normal, así que una tarjeta de 12GB es el mínimo indicado. Nos fijaríamos en dos pegas. {{< link href="https://breezeblue.ai/breeze-tts-2" >}}breezeblue.ai{{< /link >}} anuncia 51 idiomas, pero la ficha del modelo en Hugging Face solo indica inglés y mandarín, así que da el resto por no probado. Y su buen puesto se debe en parte a sus voces integradas: cuando todos los modelos clonan las mismas voces, Ming 3.0 TTS y Drama 3 puntúan más alto.

#### Especificaciones clave

- **Arquitectura:** transformer de 3B, streaming, escala de guía CFG
- **Idiomas:** inglés y mandarín documentados (el fabricante dice 51)
- **Elo en Speech Arena:** 1,234
- **Self-hosting:** mínimo 12GB de VRAM (usa ~7.7GiB), 24GB para el modo rápido; CLI de PyTorch, Docker o vLLM-Omni
- **Limitaciones:** solo dos idiomas documentados

### 3. Ming 3.0 TTS (Ant Group) - el mejor modelo abierto para clonar voces

{{< image "best_open_source_self_hosted_text_to_speech_models/ming_3_tts.webp" "Ficha del modelo Ming-3.0-tts-0.5B en Hugging Face con siete idiomas y clonación de voz" >}}

{{< link href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B" >}}Ming 3.0 TTS{{< /link >}} es un modelo multilingüe pequeño que puede clonar una voz a partir de un clip corto. Tiene la mejor puntuación de todos los modelos abiertos en la {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice" >}}clasificación Controlled Voice{{< /link >}}, donde todos clonan las mismas voces, así que empieza por aquí si lo que necesitas es clonar. También puedes describir una voz nueva con tus palabras, elegir una de las voces integradas en inglés y chino, o ajustar la emoción, la velocidad, el tono y el volumen.

La descarga completa ocupa unos 3GB, aunque el proyecto no publica ninguna cifra de VRAM. Cubre siete idiomas: chino, inglés, alemán, español, francés, coreano y japonés. La página de Hugging Face solo contiene los pesos, así que para ejecutarlo tienes que clonar tambien el {{< link href="https://github.com/inclusionAI/Ming-3.0-tts" >}}repo de GitHub{{< /link >}}.

#### Especificaciones clave

- **Arquitectura:** backbone de 0.5B basado en Qwen2.5, salida a 44.1kHz
- **Idiomas:** 7, más sichuanés y cantonés
- **Elo en Speech Arena:** 1,175
- **Self-hosting:** descarga de ~3GB, GPU NVIDIA; scripts de Python del repo o vLLM-Omni; sin cifra de VRAM publicada

### 4. Phonon 31M (Gradium) - voz en inglés sin GPU

{{< image "best_open_source_self_hosted_text_to_speech_models/phonon.webp" "Ficha del modelo Phonon 31M English en Hugging Face con 41M parámetros y pesos GGUF" >}}

{{< link href="https://huggingface.co/gradium/phonon-31m-en" >}}Phonon{{< /link >}} es un modelo de inglés muy pequeño para aplicaciones que necesitan una buena voz en hardware normal: un lector de pantalla, avisos hablados o la voz de una app móvil. El archivo de pesos ocupa 64.5MB, y funciona en la CPU de un portátil, en un móvil o en el navegador. Podemos probarlo con un comando:

```bash
uvx ptts --lang en --quant q8 --voice Easton "Hello from Phonon." -o speech.wav
```

Para su tamaño, la calidad sorprende. Puntúa por encima de Kokoro, que es más del doble de grande, y al nivel de Fish S2 Pro y Step Audio EditX. Pero los límites están claros. Habla **solo inglés**, eliges entre unas 40 voces y la versión abierta **no incluye clonación de voz**.

#### Especificaciones clave

- **Arquitectura:** transformer de flow matching de 31M + códec Mimi, 24kHz
- **Idiomas:** inglés
- **Elo en Speech Arena:** 1,105
- **Self-hosting:** CPU, navegador, iOS o Android; Ollama, llama.cpp o Docker
- **Limitaciones:** sin clonación de voz, solo inglés

### 5. Fish Audio S2 Pro - etiquetas de prosodia escritas en el texto

{{< image "best_open_source_self_hosted_text_to_speech_models/fish_audio.webp" "Página de producto de Fish Audio S2 Pro" >}}

{{< link href="https://fish.audio/s2/" >}}Fish Audio S2 Pro{{< /link >}} es el modelo más pequeño de los creadores de Drama 3, y el que deberías mirar si te gusta cómo funciona Drama 3 pero no te cabe en la GPU. Escribes la prosodia directamente en el texto como etiquetas libres:

```
[clears throat] Hey chat, how do I solve merge conflicts again?
[whisper in small voice] I definitely knew the answer yesterday. [exhale]
```

Reconoce más de 15,000 etiquetas, y aceptan descripciones normales, así que tanto `[pitch up]` como `[flirty]` funcionan. Cubre más de 80 idiomas, con japonés, inglés y chino en el nivel más alto, y en una sola H200 el primer audio llega en unos 100ms. Fish no publica un mínimo de VRAM.

#### Especificaciones clave

- **Arquitectura:** Dual-AR - Slow AR de 4B (basado en Qwen3-4B) + Fast AR de 400M, 10 codebooks RVQ
- **Idiomas:** más de 80 (por niveles)
- **Elo en Speech Arena:** 1,101
- **Benchmarks del fabricante:** 0.54% de WER (Seed-TTS test-zh), 81.88% de victorias en EmergentTTS-Eval
- **Self-hosting:** SGLang-Omni, vLLM-Omni o llama.cpp; sin mínimo de VRAM publicado

### 6. Step Audio EditX (StepFun) - cambia la emoción después de generar

{{< image "best_open_source_self_hosted_text_to_speech_models/step_audio_editx.webp" "Página del proyecto Step Audio EditX de StepFun" >}}

{{< link href="https://stepaudiollm.github.io/step-audio-editx/" >}}Step Audio EditX{{< /link >}} es un modelo de edición de audio que también hace TTS. Te conviene si a menudo te gusta una toma salvo por el tono emocional, porque puedes ajustar la emoción de un clip en lugar de generarlo otra vez desde cero. También tiene etiquetas de respiración, risa y suspiros, clonación zero-shot y herramientas para quitar ruido y recortar silencios.

Está pensado para clips de menos de 30 segundos, así que para una narración larga tienes que dividir el texto tú mismo. La cobertura de idiomas también es limitada: mandarín, inglés, japonés, coreano y dos dialectos chinos. Los modelos TTS más nuevos de StepFun solo están disponibles por API, así que no esperes una v2.

#### Especificaciones clave

- **Arquitectura:** tokenizador de doble codebook, LLM de audio de 3B, decodificador de flow matching
- **Idiomas:** mandarín, inglés, sichuanés, cantonés, japonés, coreano
- **Elo en Speech Arena:** 1,099
- **Self-hosting:** mínimo 12GB de VRAM, 16GB es más seguro; 6-8GB con pesos de 4 bits; compatible con vLLM

### 7. Voxtral TTS (Mistral) - clonación de voz con tres segundos de audio

{{< image "best_open_source_self_hosted_text_to_speech_models/voxtral.webp" "Página de anuncio de Voxtral TTS de Mistral" >}}

{{< link href="https://mistral.ai/news/voxtral-tts/" >}}Voxtral TTS{{< /link >}} es un modelo multilingüe con una clonación de voz muy sencilla, y uno de los más fáciles de esta lista a la hora de ponerlo en marcha: una sola GPU con **16GB de VRAM**, servido con vLLM-Omni. Clona a partir de **unos tres segundos de audio de referencia sin necesidad de transcripción**, algo útil cuando lo único que tienes es una nota de voz corta.

En las pruebas a ciegas con voces clonadas, Ming 3.0 TTS y Drama 3 puntúan más alto. Además, Mistral no publica cifras de tasa de error de palabras ni de similitud de locutor, y su modelo más nuevo, Voxtral TTS 3.1, es cerrado.

#### Especificaciones clave

- **Arquitectura:** decodificador de 3.4B (basado en Ministral 3B) + modelo acústico de flow matching de 390M + códec de 300M
- **Idiomas:** 9 - inglés, francés, alemán, español, neerlandés, portugués, italiano, hindi, árabe
- **Elo en Speech Arena:** 1,095
- **Self-hosting:** una sola GPU, 16GB+ de VRAM, vLLM-Omni; ~9.7x tiempo real en una H200

### 8. NVIDIA Magpie-Multilingual 357M - 12 idiomas en un modelo pequeño

{{< image "best_open_source_self_hosted_text_to_speech_models/magpie.webp" "Ficha del modelo NVIDIA Magpie TTS Multilingual" >}}

{{< link href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard" >}}Magpie-TTS Multilingual{{< /link >}} es un modelo de 357M que cubre **12 idiomas**. Está pensado para agentes de voz y narración, donde quieres una voz coherente. Tienes 5 locutores fijos, y NVIDIA ha **eliminado la clonación de voz** a propósito. Si necesitas clonar, es otro modelo, Magpie TTS Zeroshot.

Cada ejecución tiene un límite de 20 segundos en modo estándar, y los textos más largos necesitan el modo de formato largo. La puntuación de Artificial Analysis es la del checkpoint anterior, `v2602`, así que escucha tú mismo el más reciente, `v2607`.

#### Especificaciones clave

- **Arquitectura:** transformer encoder-decoder, NanoCodec de 8 codebooks a 22kHz, 357M parámetros
- **Idiomas:** 12 - inglés, español, alemán, francés, italiano, vietnamita, mandarín, hindi, japonés, árabe, coreano, portugués
- **Elo en Speech Arena:** 1,061 (checkpoint v2602)
- **Self-hosting:** NVIDIA NeMo; A10/A100/H100; sin cifra de VRAM publicada
- **Limitaciones:** sin clonación de voz, 20s por inferencia en modo estándar

### 9. Kokoro 82M v1.0 - 82 millones de parámetros, y sigue entre los diez primeros

{{< image "best_open_source_self_hosted_text_to_speech_models/kokoro.webp" "Repositorio de GitHub de Kokoro 82M TTS" >}}

{{< link href="https://github.com/hexgrad/kokoro" >}}Kokoro{{< /link >}} es un modelo multilingüe pequeño que lee texto con una voz decente en casi cualquier ordenador. Funciona con **menos de 2GB de VRAM**, o en una CPU con unos 4GB de RAM, y sigue puntuando por encima de Maya1 y Higgs Audio V3, que son mucho más grandes. Además es el modelo TTS más descargado de Hugging Face, con **más de 13 millones de descargas al mes**.

La contrapartida es que **no tiene clonación de voz ni control de emociones**. Tienes 54 voces predefinidas en 8 idiomas, que van bien para audiolibros, notificaciones o el narrador de una app. El repositorio original ya no cambia, así que ejecútalo con {{< link href="https://github.com/thewh1teagle/kokoro-onnx" >}}kokoro-onnx{{< /link >}} o {{< link href="https://github.com/remsky/Kokoro-FastAPI" >}}Kokoro-FastAPI{{< /link >}}.

#### Especificaciones clave

- **Arquitectura:** StyleTTS 2 + vocoder ISTFTNet, solo decodificador, 82M parámetros
- **Idiomas:** 8 idiomas, 54 voces predefinidas
- **Elo en Speech Arena:** 1,060
- **Self-hosting:** menos de 2GB de VRAM, o solo CPU mediante ONNX; compatible con MPS en Apple Silicon
- **Limitaciones:** sin clonación de voz, sin control de emociones

Tenemos una guía completa para ejecutar Kokoro en hardware gratuito: [Self-hosting de una IA de texto a voz gratis en Google Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

### 10. Maya1 - describe con palabras la voz que quieres

{{< image "best_open_source_self_hosted_text_to_speech_models/maya1.webp" "Página de inicio de Maya Research" >}}

{{< link href="https://www.mayaresearch.ai/" >}}Maya1{{< /link >}} es un modelo de inglés que construye una voz a partir de una descripción. En lugar de clonar a partir de un clip de referencia, *describes* la voz que quieres:

`<description="40-year-old male, warm, low pitch, conversational">`

No estás copiando a nadie, así que no hay ningún problema de consentimiento que gestionar. Tiene más de 20 etiquetas de emoción en línea, hace streaming con una latencia que, según dicen, baja de 100ms en vLLM, y pide 16GB+ de VRAM. Ming 3.0 TTS, Breeze TTS 2, Qwen3-TTS VoiceDesign y VoxCPM2 también pueden diseñar una voz a partir de texto, así que pruébalos junto a Maya1.

#### Especificaciones clave

- **Arquitectura:** decodificador de 3B estilo Llama + códec neuronal SNAC, 24kHz
- **Idiomas:** solo inglés (varios acentos)
- **Elo en Speech Arena:** 1,048
- **Self-hosting:** una sola GPU, 16GB+ de VRAM, vLLM; latencia de streaming declarada por debajo de 100ms

### 11. Higgs Audio V3 TTS (Boson AI) - más de 100 idiomas con las tasas de error publicadas

{{< link href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b" >}}Higgs Audio V3 TTS{{< /link >}} es un modelo de 4B con la cobertura de idiomas probada más amplia de este ranking. Si necesitas doblar un vídeo o leer un artículo en un idioma que los demás no cubren, mira aquí. Boson AI evaluó 111 idiomas e indica tasas de error de un solo dígito en 102 de ellos. También lo llama "Higgs TTS 3"; es el mismo modelo.

Los controles van en línea: etiquetas de emoción, estilos como cantar, gritar y susurrar, efectos de sonido, velocidad, tono y pausas. También clona a partir de un clip de referencia. Boson no publica **ninguna cifra de VRAM**, así que tendrás que medirlo tú. Para servirlo, usa {{< link href="https://github.com/sgl-project/sglang-omni" >}}SGLang-Omni{{< /link >}} o vLLM-Omni.

#### Especificaciones clave

- **Arquitectura:** 4B, backbone multimodal basado en Qwen3, contexto de 8k
- **Idiomas:** más de 100, 85 con menos del 5% de tasa de error
- **Elo en Speech Arena:** 1,031
- **Self-hosting:** SGLang-Omni o vLLM-Omni; sin mínimo de VRAM publicado

## Modelos abiertos sólidos que el Speech Arena no ha puntuado

Hay otros tres buenos modelos de pesos abiertos que merece la pena probar. Todavía no tienen puntuación de escucha a ciegas, así que no podemos clasificarlos, y lo mejor es probarlos con tu propio texto.

### Qwen3-TTS - una de las familias TTS más descargadas

{{< link href="https://github.com/QwenLM/Qwen3-TTS" >}}Qwen3-TTS{{< /link >}} (Alibaba) es uno de los modelos que la gente de verdad está ejecutando: solo el checkpoint base de 1.7B tiene **más de cuatro millones de descargas al mes en Hugging Face**. Cubre diez idiomas y viene en varias versiones. Usa Base para clonar, CustomVoice para locutores ya preparados y VoiceDesign para describir la voz que quieres.

Funciona con vLLM-Omni, LocalAI y llama.cpp. Eso sí, el repo lleva tiempo sin movimiento, y los modelos de voz más nuevos de Alibaba, Qwen-Audio, son cerrados. El "Qwen3 TTS" que aparece en la clasificación de Artificial Analysis es un modelo alojado que no está marcado como pesos abiertos, así que no juzgues este por esa puntuación.

### VoxCPM2 - 30 idiomas, 48kHz, y funciona en una CPU

{{< link href="https://github.com/OpenBMB/VoxCPM" >}}VoxCPM2{{< /link >}} (OpenBMB) es el que deberías mirar si necesitas más idiomas de los que ofrece Ming. Es un modelo de 2B que cubre **30 idiomas** más nueve dialectos chinos, y genera audio a **48kHz**, la frecuencia de muestreo más alta de esta guía. Puedes describir una voz con texto, clonarla a partir de un clip de referencia o añadir la transcripción del clip para que la copia sea más fiel.

Necesita unos **8GB de VRAM**, y llama.cpp puede ejecutarlo en una CPU sin PyTorch. En un Apple M4 Pro eso sigue siendo más lento que el tiempo real, así que úsalo para audio que preparas con antelación, no para conversaciones en directo.

### GLM-TTS - el clonador de Zhipu ajustado con RL

{{< link href="https://github.com/zai-org/GLM-TTS" >}}GLM-TTS{{< /link >}} (Zhipu AI) merece un vistazo si lo que más necesitas es voz en chino. Zhipu lo ajustó con **aprendizaje por refuerzo** para mejorar la similitud de locutor, la precisión, la emoción y la risa, e indica menos errores en chino que el mismo modelo sin ese ajuste.

Clona a partir de 3 a 10 segundos de audio, y puedes mezclar fonemas con el texto para controlar la pronunciación. Funciona **solo en chino e inglés**, sin cifra de VRAM publicada y con una comunidad mucho más pequeña que la de los otros dos.

## Cómo alojar estos modelos tú mismo

Alojar tú mismo un modelo TTS suponía un repo de Python distinto para cada modelo. Ahora es mucho más fácil, y **Ollama también puede hacerlo**. Podemos instalar una voz y escucharla con un solo comando:

```bash
ollama run phonon "Hello from Ollama."
```

También responde en el endpoint `POST /v1/audio/speech` de OpenAI, así que casi cualquier app que permita configurar la URL base puede usarlo. La limitación es la lista de modelos: están Phonon y los {{< link href="https://ollama.com/library/lfm3-audio" >}}modelos de audio LFM3{{< /link >}} de Liquid AI, pero no Drama 3, Breeze, Ming ni Kokoro.

Para tener más donde elegir sin Python, usaríamos **llama.cpp**. Su herramienta `llama-tts` y `llama-server` ejecutan Qwen3-TTS, Phonon, Kokoro, VoxCPM2, Fish S2 Pro y Drama 3 desde archivos GGUF. Algunos tienes que convertirlos tú antes.

Hugging Face Transformers está menos completo. Incluye Phonon, pero Kokoro sigue viviendo en su propio repo con su propia ruta de inferencia.

### Los servidores que merece la pena usar

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Herramienta</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Ideal para</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Modelos cubiertos</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/mudler/LocalAI">LocalAI</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">La mayor cobertura, un solo servidor para TTS + LLM + más</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen3-TTS, Kokoro, VoxCPM, Magpie y muchos modelos más antiguos</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/vllm-project/vllm-omni">vLLM-Omni</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Servicio en GPU para producción, streaming, batching</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Breeze TTS 2, Ming 3.0 TTS, Qwen3-TTS, Fish S2 Pro, Voxtral TTS, VoxCPM2, Higgs Audio V3, GLM-TTS, Phonon</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/ggml-org/llama.cpp">llama.cpp</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">GGUF en CPU, Metal, CUDA o Vulkan, sin PyTorch</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen3-TTS, Phonon, Kokoro, VoxCPM2, Fish S2 Pro, Drama 3</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/sgl-project/sglang-omni">SGLang-Omni</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Servir Drama 3 y otros modelos grandes a muchos usuarios</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Drama 3, Fish S2 Pro, Higgs Audio V3, Ming 3.0 TTS, Qwen3-TTS, Voxtral TTS</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://docs.ollama.com/capabilities/speech">Ollama</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Probar una voz con un solo comando</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon, audio de LFM3</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/remsky/Kokoro-FastAPI">Kokoro-FastAPI</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">El camino más rápido hacia un endpoint de Kokoro</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Solo Kokoro-82M</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><a target="_blank" href="https://github.com/thewh1teagle/kokoro-onnx">kokoro-onnx</a></td>
  <td style="border:1px solid #ddd;padding:0.5em;">CPU y edge, sin dependencia de PyTorch</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Solo Kokoro-82M</td>
</tr>
</tbody>
</table>

**Con vLLM en concreto, el detalle importa:** el texto a voz vive en un subproyecto oficial aparte, **{{< link href="https://github.com/vllm-project/vllm-omni" >}}vLLM-Omni{{< /link >}}**, que es donde encontrarás `/v1/audio/speech`, `/v1/audio/voices`, endpoints de batch y un endpoint de streaming por WebSocket. Si un tutorial te dice que sirvas Fish S2 Pro o Voxtral TTS desde vLLM a secas, está desactualizado.

También nos alejaríamos de unas cuantas minas:

- **openedai-speech está archivado y muerto**, y uno de los cuatro sucesores que recomienda su README lleva mucho tiempo muerto también. No empieces por aquí.
- **{{< link href="https://github.com/speaches-ai/speaches" >}}Speaches{{< /link >}}** se presenta como "Ollama, pero para TTS/STT", pero solo ejecuta Kokoro y Piper y su rama `master` se ha quedado parada.
- **Drama 3 es más seguro en SGLang-Omni.** vLLM-Omni tiene una receta para él, pero su propia lista de modelos marca como no validado el servicio en el motor actual.

Para el panorama más amplio del self-hosting, nuestras guías sobre [cómo alojar cualquier LLM tú mismo](/blog/how_to_self_host_any_llm_step_by_step_guide/) y [cómo elegir hardware para modelos locales](/blog/best_hardware_for_self_hosting_local_llms/) cubren la base de GPU, cuantización y drivers, qeu aquí también se aplica.

### Cómo llegar a tu servidor TTS desde fuera de tu red

Una vez que tu modelo esté sirviendo en `localhost:8880` o donde sea, normalmente querrás acceder a él desde otro sitio: un móvil, una app de staging, un compañero de equipo o un agente de IA que necesita una voz. Un túnel de Pinggy lo resuelve con una sola línea:

```bash
ssh -p 443 -R0:localhost:8880 free.pinggy.io
```

Eso imprime una URL HTTPS pública como `https://abc123.a.pinggy.link` que apunta a tu endpoint local, así que un cliente compatible con OpenAI puede llamar a `/v1/audio/speech` desde cualquier sitio sin que tengas que abrir un puerto ni configurar un proxy inverso. Lo hemos explicado con más detalle para [Voicebox, un estudio de voz con IA que funciona en local](/blog/self_host_voicebox_with_pinggy/), y para [Kokoro en una GPU gratuita de Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

## Guía rápida de decisión para self-hosting

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Lo que necesitas</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Modelo recomendado</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Por qué</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">La mejor calidad, sin más</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Drama 3</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Primero entre los pesos abiertos en Artificial Analysis; necesita una GPU de 48GB</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Mucho volumen con poco presupuesto</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon o Kokoro 82M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Los dos funcionan en una CPU por el precio de la electricidad; Phonon para inglés, Kokoro para 8 idiomas</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Clonar una voz concreta</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">El mejor modelo abierto cuando todos clonan las mismas voces; VoxCPM2 si necesitas más idiomas</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Una escena con varios locutores</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Drama 3</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Hasta 16 locutores en un mismo texto, cada uno con su propia voz</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Dirección emocional fina</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Drama 3 o Step Audio EditX</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Indicaciones escritas en el texto, o cambiar la emoción de un clip que ya tienes</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Varios idiomas en un solo modelo</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2 o Magpie</td>
  <td style="border:1px solid #ddd;padding:0.5em;">30 y 12 idiomas; solo VoxCPM2 clona voces</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">La mayor cobertura de idiomas</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Higgs Audio V3 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Más de 100 idiomas con tasas de error publicadas</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Una voz sin audio de referencia</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS, Qwen3-TTS VoiceDesign o Maya1</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Describes al locutor con texto, sin problemas de consentimiento que gestionar</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Agentes de voz, una voz coherente</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Magpie-Multilingual 357M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Locutores fijos por diseño, 357M parámetros</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">La máxima fidelidad de audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Salida nativa a 48kHz, por encima de los 44kHz de Drama 3 y Ming</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Sin GPU</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon o Kokoro</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon con Ollama, Kokoro con ONNX; ninguno necesita PyTorch</td>
</tr>
</tbody>
</table>

## Conclusión

Los modelos de voz de pesos abiertos ya son lo bastante buenos para la mayoría de proyectos. Si tuviéramos una GPU grande, empezaríamos por **Fish Audio Drama 3**. Para clonar una voz, usaríamos **Ming 3.0 TTS**, y si solo necesitas inglés en un ordenador normal, **Phonon** está a un comando de Ollama. Elijas el que elijas, escucha unas cuantas muestras con tu propio texto antes de decidirte.
