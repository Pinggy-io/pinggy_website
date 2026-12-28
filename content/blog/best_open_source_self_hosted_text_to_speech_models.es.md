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

El texto a voz se ha convertido en uno de esos requisitos silenciosos con los que tarde o temprano tropieza casi cualquier proyecto: narración para un vídeo, una voz para un agente, avisos hablados que nunca necesitaron pantalla. Hasta hace poco, la respuesta más fácil era enviar el texto a una API alojada y pagar por carácter, porque los modelos que podías ejecutar en tu propia máquina sonaban a navegador de GPS.

Los modelos de pesos abiertos han cambiado eso. Abajo comparamos los que merece la pena alojar tú mismo, desde **Fish Audio Drama 3**, un modelo grande que pide una GPU seria, hasta **Phonon**, que habla inglés en la CPU de un portátil o en una pestaña del navegador, y el ranking sigue lo que dicen los oyentes a ciegas en el {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Speech Arena de Artificial Analysis{{< /link >}}.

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

El ranking sale del Speech Arena de Artificial Analysis, donde alguien escucha dos clips del mismo texto sin saber qué modelo ha hecho cada uno y luego elige el mejor. Sigue siendo la señal más útil en TTS porque mide cómo suena la salida para una persona y no un número contra el que un fabricante puede entrenar. **Fish Audio Drama 3 lidera a todos los modelos abiertos**, con Breeze TTS 2 segundo y Ming 3.0 TTS tercero. Después de esos tres hay un hueco, y luego cuatro modelos, de Phonon a Voxtral TTS, que los oyentes puntúan casi a la par. El tamaño explica muy poco: Drama 3 lleva 35B parámetros, Ming 3.0 TTS queda tercero con un backbone de 0.5B y el diminuto Phonon puntúa más o menos igual que modelos de cuatro mil millones de parámetros. Se puede conseguir una voz decente con una tarjeta pequeña o sin ninguna GPU.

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

> Se incluyen dos modelos propietarios como punto de referencia: Qwen-Audio-3.1-TTS-Plus, líder de la clasificación general, y ElevenLabs Eleven v4. La tabla también tiene una entrada aparte para una versión preliminar de Drama 3. Para ver las puntuaciones actuales y la lista completa, abre la {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}clasificación del Speech Arena{{< /link >}}.

## Los mejores modelos TTS de código abierto

### 1. Fish Audio Drama 3 - el modelo abierto mejor clasificado

{{< image "best_open_source_self_hosted_text_to_speech_models/drama_3.webp" "Ficha del modelo Fish Audio Drama 3 en Hugging Face con 83 idiomas y 36B parámetros" >}}

{{< link href="https://huggingface.co/fishaudio/drama-3" >}}Drama 3{{< /link >}} es un modelo de texto a voz creado para escenas con varios personajes y para audio largo. Si quieres un audiolibro en el que cada personaje tenga una voz distinta, un diálogo de estilo pódcast o una escena para un videojuego, este es el primero al que echaríamos mano. Marcas los turnos de palabra con una etiqueta y las indicaciones van en el propio texto, justo donde debe cambiar la entrega:

```
<|speaker:0|> Did you remember to buy the bread?
<|speaker:1|> [sighs] Of course I did, it is on the kitchen table.
```

Un mismo texto puede llevar hasta 16 locutores, y el modelo clona voces a partir de un clip corto de referencia. También puede rehacer una sola línea para que la nueva toma encaje con la anterior. El problema es el tamaño: los 35B parámetros tienen que caber en memoria a la vez, así que la receta de vLLM-Omni pide una sola GPU con al menos **48GB**; una versión int4 baja los pesos principales de 37GB a unos 21GB.

#### Especificaciones clave

- **Arquitectura:** mixture of experts de 35B, 3B activos por token
- **Idiomas:** más de 80
- **Elo en Speech Arena:** 1,281
- **Self-hosting:** GPU de 48GB o más, versión int4 disponible; SGLang-Omni, vLLM-Omni o llama.cpp

### 2. Breeze TTS 2 (BreezeBlue) - tres formas de conseguir una voz en una tarjeta de 12GB

{{< image "best_open_source_self_hosted_text_to_speech_models/breeze_tts_2.webp" "Ficha del modelo Breeze TTS 2 en Hugging Face con sus 3B parámetros" >}}

{{< link href="https://huggingface.co/BreezeBlue/Breeze-TTS-2" >}}Breeze TTS 2{{< /link >}} es un modelo de 3B pensado para quien quiere dirigir una actuación y no solo que le lean un texto en voz alta. Hay tres formas de conseguir una voz: **clonación** a partir de audio de referencia, **Voice Design**, que construye un locutor a partir de una descripción escrita, y **Voice Direction**, que copia una voz *y* a la vez controla su tono, emoción y ritmo. Los eventos vocales van en línea como `(laugh)`, `(cough)` o `(sigh)`.

El modo normal usa **unos 7.7GiB de VRAM**, así que el mínimo indicado es una tarjeta de 12GB. Señalaríamos dos pegas. {{< link href="https://breezeblue.ai/breeze-tts-2" >}}breezeblue.ai{{< /link >}} anuncia 51 idiomas, aunque la ficha del modelo en Hugging Face solo documenta inglés y mandarín, así que da el resto por no probado. Y su buen puesto se debe en parte a sus voces integradas, porque cuando todos los modelos clonan las mismas voces, Ming 3.0 TTS y Drama 3 puntúan más alto.

#### Especificaciones clave

- **Arquitectura:** transformer de 3B, streaming, escala de guía CFG
- **Idiomas:** inglés y mandarín documentados (el fabricante dice 51)
- **Elo en Speech Arena:** 1,234
- **Self-hosting:** mínimo 12GB de VRAM (usa ~7.7GiB), 24GB para el modo rápido; CLI de PyTorch, Docker o vLLM-Omni
- **Limitaciones:** solo dos idiomas documentados

### 3. Ming 3.0 TTS (Ant Group) - el mejor modelo abierto para clonar voces

{{< image "best_open_source_self_hosted_text_to_speech_models/ming_3_tts.webp" "Ficha del modelo Ming-3.0-tts-0.5B en Hugging Face con siete idiomas y clonación de voz" >}}

{{< link href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B" >}}Ming 3.0 TTS{{< /link >}} es un modelo multilingüe pequeño que clona una voz a partir de un clip corto, y tiene la mejor puntuación de cualquier modelo abierto en la {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice" >}}clasificación Controlled Voice{{< /link >}}, donde todos los modelos clonan las mismas voces. Eso lo convierte en el sitio natural por el que empezar cuando el trabajo es clonar. También puedes describir una voz nueva con lenguaje normal, elegir una de las voces integradas en inglés y chino, o ajustar a mano la emoción, la velocidad, el tono y el volumen.

La descarga completa ocupa unos 3GB, aunque el proyecto no publica ninguna cifra de VRAM. Sus siete idiomas son chino, inglés, alemán, español, francés, coreano y japonés, y como la página de Hugging Face solo contiene los pesos, también tendrás que clonar el {{< link href="https://github.com/inclusionAI/Ming-3.0-tts" >}}repo de GitHub{{< /link >}} para ejecutarlo.

#### Especificaciones clave

- **Arquitectura:** backbone de 0.5B basado en Qwen2.5, salida a 44.1kHz
- **Idiomas:** 7, más sichuanés y cantonés
- **Elo en Speech Arena:** 1,175
- **Self-hosting:** descarga de ~3GB, GPU NVIDIA; scripts de Python del repo o vLLM-Omni; sin cifra de VRAM publicada

### 4. Phonon 31M (Gradium) - voz en inglés sin GPU

{{< image "best_open_source_self_hosted_text_to_speech_models/phonon.webp" "Ficha del modelo Phonon 31M English en Hugging Face con 41M parámetros y pesos GGUF" >}}

{{< link href="https://huggingface.co/gradium/phonon-31m-en" >}}Phonon{{< /link >}} es un modelo de inglés diminuto para aplicaciones que necesitan una buena voz en hardware corriente: un lector de pantalla, avisos hablados o la voz dentro de una app móvil. El archivo de pesos ocupa 64.5MB y funciona en la CPU de un portátil, en un móvil o en una pestaña del navegador. Podemos probarlo con un comando:

```bash
uvx ptts --lang en --quant q8 --voice Easton "Hello from Phonon." -o speech.wav
```

Para su tamaño la calidad sorprende, con una puntuación por encima de Kokoro, que tiene más del doble de parámetros, y a la altura de Fish S2 Pro y Step Audio EditX. Los límites están claros: habla **solo inglés**, ofrece unas 40 voces entre las que elegir y la versión abierta **no incluye clonación de voz**.

#### Especificaciones clave

- **Arquitectura:** transformer de flow matching de 31M + códec Mimi, 24kHz
- **Idiomas:** inglés
- **Elo en Speech Arena:** 1,105
- **Self-hosting:** CPU, navegador, iOS o Android; Ollama, llama.cpp o Docker
- **Limitaciones:** sin clonación de voz, solo inglés

### 5. Fish Audio S2 Pro - etiquetas de prosodia escritas en el texto

{{< image "best_open_source_self_hosted_text_to_speech_models/fish_audio.webp" "Página de producto de Fish Audio S2 Pro" >}}

{{< link href="https://fish.audio/s2/" >}}Fish Audio S2 Pro{{< /link >}} viene del mismo equipo que Drama 3, con un tamaño que cabe en una GPU que el modelo grande no puede usar. Si te gusta cómo dirige Drama 3 pero no tienes sitio para 48GB de pesos, este es el que mirar. La prosodia va directamente en el texto como etiquetas libres:

```
[clears throat] Hey chat, how do I solve merge conflicts again?
[whisper in small voice] I definitely knew the answer yesterday. [exhale]
```

El vocabulario de etiquetas pasa de 15,000 entradas y acepta descripciones normales, así que `[pitch up]` y `[flirty]` funcionan igual. Cubre más de 80 idiomas, con japonés, inglés y chino en el nivel más alto, y en una sola H200 el primer audio vuelve en unos 100ms. Fish no publica un mínimo de VRAM, así que lo mediríamos en nuestra propia tarjeta antes de planificar con él.

#### Especificaciones clave

- **Arquitectura:** Dual-AR - Slow AR de 4B (basado en Qwen3-4B) + Fast AR de 400M, 10 codebooks RVQ
- **Idiomas:** más de 80 (por niveles)
- **Elo en Speech Arena:** 1,101
- **Benchmarks del fabricante:** 0.54% de WER (Seed-TTS test-zh), 81.88% de victorias en EmergentTTS-Eval
- **Self-hosting:** SGLang-Omni, vLLM-Omni o llama.cpp; sin mínimo de VRAM publicado

### 6. Step Audio EditX (StepFun) - cambia la emoción después de generar

{{< image "best_open_source_self_hosted_text_to_speech_models/step_audio_editx.webp" "Página del proyecto Step Audio EditX de StepFun" >}}

{{< link href="https://stepaudiollm.github.io/step-audio-editx/" >}}Step Audio EditX{{< /link >}} empezó como modelo de edición de audio y también hace texto a voz, lo que lo convierte en la excepción de esta lista. Se gana su sitio cuando una toma te gusta salvo por el ánimo, porque puedes cambiar la emoción de un clip que ya tienes en lugar de generar la línea otra vez desde cero. También trae etiquetas en línea para respiración, risa y suspiros, clonación zero-shot a partir de un clip de referencia y herramientas para quitar ruido y recortar silencios.

Sus clips son cortos por diseño, menos de 30 segundos cada uno, así que una narración larga implica que partas el texto tú. La cobertura de idiomas también es estrecha, con mandarín, inglés, japonés, coreano y dos dialectos chinos, y StepFun ha pasado sus modelos TTS más nuevos a una API cerrada, así que no esperes una v2.

#### Especificaciones clave

- **Arquitectura:** tokenizador de doble codebook, LLM de audio de 3B, decodificador de flow matching
- **Idiomas:** mandarín, inglés, sichuanés, cantonés, japonés, coreano
- **Elo en Speech Arena:** 1,099
- **Self-hosting:** mínimo 12GB de VRAM, 16GB es más seguro; 6-8GB con pesos de 4 bits; compatible con vLLM

### 7. Voxtral TTS (Mistral) - clonación de voz con tres segundos de audio

{{< image "best_open_source_self_hosted_text_to_speech_models/voxtral.webp" "Página de anuncio de Voxtral TTS de Mistral" >}}

{{< link href="https://mistral.ai/news/voxtral-tts/" >}}Voxtral TTS{{< /link >}} es el modelo que elegir si quieres voz multilingüe y clonación sencilla con la mínima configuración posible: cabe en una sola GPU con **16GB de VRAM** y se sirve con vLLM-Omni. La clonación es muy permisiva, porque **bastan unos tres segundos de audio de referencia y no hace falta transcripción**, algo que importa cuando lo único que tienes es una nota de voz corta.

En voces clonadas, los oyentes a ciegas siguen poniendo a Ming 3.0 TTS y Drama 3 por delante. Mistral no publica cifras de tasa de error de palabras ni de similitud de locutor, y la versión más nueva, Voxtral TTS 3.1, es de código cerrado.

#### Especificaciones clave

- **Arquitectura:** decodificador de 3.4B (basado en Ministral 3B) + modelo acústico de flow matching de 390M + códec de 300M
- **Idiomas:** 9 - inglés, francés, alemán, español, neerlandés, portugués, italiano, hindi, árabe
- **Elo en Speech Arena:** 1,095
- **Self-hosting:** una sola GPU, 16GB+ de VRAM, vLLM-Omni; ~9.7x tiempo real en una H200

### 8. NVIDIA Magpie-Multilingual 357M - 12 idiomas en un modelo pequeño

{{< image "best_open_source_self_hosted_text_to_speech_models/magpie.webp" "Ficha del modelo NVIDIA Magpie TTS Multilingual" >}}

{{< link href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard" >}}Magpie-TTS Multilingual{{< /link >}} mete **12 idiomas** en 357M parámetros y apunta a agentes de voz y narración, el tipo de tarea donde una voz estable importa más que un reparto enorme de personajes. NVIDIA da 5 locutores fijos y ha **eliminado la clonación de voz** a propósito; si lo que necesitas es clonar, eso vive en otro modelo, Magpie TTS Zeroshot.

El modo estándar limita cada ejecución a 20 segundos, así que los textos más largos tienen que pasar por el modo de formato largo. La puntuación de Artificial Analysis pertenece al checkpoint anterior, `v2602`, así que escucha tú el actual, `v2607`, antes de decidirte.

#### Especificaciones clave

- **Arquitectura:** transformer encoder-decoder, NanoCodec de 8 codebooks a 22kHz, 357M parámetros
- **Idiomas:** 12 - inglés, español, alemán, francés, italiano, vietnamita, mandarín, hindi, japonés, árabe, coreano, portugués
- **Elo en Speech Arena:** 1,061 (checkpoint v2602)
- **Self-hosting:** NVIDIA NeMo; A10/A100/H100; sin cifra de VRAM publicada
- **Limitaciones:** sin clonación de voz, 20s por inferencia en modo estándar

### 9. Kokoro 82M v1.0 - 82 millones de parámetros, y sigue entre los diez primeros

{{< image "best_open_source_self_hosted_text_to_speech_models/kokoro.webp" "Repositorio de GitHub de Kokoro 82M TTS" >}}

{{< link href="https://github.com/hexgrad/kokoro" >}}Kokoro{{< /link >}} es el modelo que más gente ya ha escuchado sin saberlo: 82M parámetros, **menos de 2GB de VRAM** o una CPU con unos 4GB de RAM, y aun así por delante de Maya1 y Higgs Audio V3 en el Arena, que son mucho más grandes. Con **más de 13 millones de descargas al mes** en Hugging Face, es además el modelo TTS más descargado de la plataforma.

Lo que renuncias es al control, porque **no hay clonación de voz ni ajuste de emociones**. Las 54 voces predefinidas en 8 idiomas sobran para audiolibros, avisos y el narrador de un producto, y como el repo original ya no cambia, ejecútalo con {{< link href="https://github.com/thewh1teagle/kokoro-onnx" >}}kokoro-onnx{{< /link >}} o {{< link href="https://github.com/remsky/Kokoro-FastAPI" >}}Kokoro-FastAPI{{< /link >}}.

Tenemos una guía completa para ejecutar Kokoro en hardware gratuito: [Self-hosting de una IA de texto a voz gratis en Google Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

### 10. Maya1 - describe con palabras la voz que quieres

{{< image "best_open_source_self_hosted_text_to_speech_models/maya1.webp" "Página de inicio de Maya Research" >}}

{{< link href="https://www.mayaresearch.ai/" >}}Maya1{{< /link >}} es un modelo de inglés que construye un locutor a partir de una descripción escrita y no de una muestra. En vez de clonar a alguien de un clip de referencia, *describes* la voz que quieres:

`<description="40-year-old male, warm, low pitch, conversational">`

Como no se copia la voz de nadie, no hay ningún problema de consentimiento que gestionar. Lleva más de 20 etiquetas de emoción en línea, hace streaming con una latencia declarada por debajo de 100ms en vLLM y pide 16GB+ de VRAM. Ming 3.0 TTS, Breeze TTS 2, Qwen3-TTS VoiceDesign y VoxCPM2 tambien pueden diseñar una voz a partir de texto, así que prueba unos cuantos con el mismo prompt.

#### Especificaciones clave

- **Arquitectura:** decodificador de 3B estilo Llama + códec neuronal SNAC, 24kHz
- **Idiomas:** solo inglés (varios acentos)
- **Elo en Speech Arena:** 1,048
- **Self-hosting:** una sola GPU, 16GB+ de VRAM, vLLM; latencia de streaming declarada por debajo de 100ms

### 11. Higgs Audio V3 TTS (Boson AI) - más de 100 idiomas con las tasas de error publicadas

{{< link href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b" >}}Higgs Audio V3 TTS{{< /link >}} es un modelo de 4B con la cobertura de idiomas probada más amplia de este ranking, lo que lo convierte en lo primero que probaríamos si tienes que doblar vídeo o leer un artículo en un idioma que los modelos pequeños se saltan. Boson AI evaluó 111 idiomas e indica tasas de error de un solo dígito en 102 de ellos. La empresa también vende los mismos pesos con el nombre "Higgs TTS 3", así que no te despistes si ves los dos nombres.

Todo se dirige en línea: etiquetas de emoción, estilos como cantar, gritar y susurrar, efectos de sonido, velocidad, tono y pausas, además de clonación a partir de un clip de referencia. Boson no publica **ninguna cifra de VRAM**, así que tendrás que medirlo en tu hardware, y se sirve con {{< link href="https://github.com/sgl-project/sglang-omni" >}}SGLang-Omni{{< /link >}} o vLLM-Omni.

#### Especificaciones clave

- **Arquitectura:** 4B, backbone multimodal basado en Qwen3, contexto de 8k
- **Idiomas:** más de 100, 85 con menos del 5% de tasa de error
- **Elo en Speech Arena:** 1,031
- **Self-hosting:** SGLang-Omni o vLLM-Omni; sin mínimo de VRAM publicado

## Modelos abiertos sólidos que el Speech Arena no ha puntuado

Hay otros tres modelos de pesos abiertos que merecen un sitio en tu lista aunque todavía no tengan puntuación de escucha a ciegas, lo que significa que no podemos clasificarlos y que deberías juzgarlos con tu propio texto.

### Qwen3-TTS - una de las familias TTS más descargadas

{{< link href="https://github.com/QwenLM/Qwen3-TTS" >}}Qwen3-TTS{{< /link >}} (Alibaba) está entre los modelos TTS que la gente de verdad ejecuta a escala: solo el checkpoint base de 1.7B suma **más de cuatro millones de descargas al mes en Hugging Face**. Cubre diez idiomas, y la familia se divide en tres versiones: Base para clonar, CustomVoice para locutores ya hechos y VoiceDesign para describir una voz con palabras.

El soporte está ahí, con vLLM-Omni, LocalAI y llama.cpp, aunque el repo se ha quedado parado y los modelos de voz más nuevos de Alibaba, Qwen-Audio, son cerrados. Ojo: la entrada "Qwen3 TTS" de la clasificación de Artificial Analysis es un modelo alojado que no está marcado como pesos abiertos, así que esa puntuación no dice nada de esta versión.

### VoxCPM2 - 30 idiomas, 48kHz, y funciona en una CPU

{{< link href="https://github.com/OpenBMB/VoxCPM" >}}VoxCPM2{{< /link >}} (OpenBMB) es nuestra opción cuando siete idiomas no bastan: un modelo de 2B que cubre **30 idiomas** más nueve dialectos chinos y genera audio a **48kHz**, la frecuencia de muestreo más alta de esta guía. Puede describir una voz con texto, clonarla de un clip de referencia o tomar la transcripción de ese clip para acercarse más.

El consumo es contenido, unos **8GB de VRAM**, y llama.cpp puede ejecutarlo en una CPU sin PyTorch siquiera. En un Apple M4 Pro sigue siendo más lento que el tiempo real, así que prevé tareas que renderizas por adelantado y no conversaciones en directo.

### GLM-TTS - el clonador de Zhipu ajustado con RL

{{< link href="https://github.com/zai-org/GLM-TTS" >}}GLM-TTS{{< /link >}} (Zhipu AI) merece una prueba si tu idioma principal es el chino. Zhipu lo entrenó con **aprendizaje por refuerzo** centrado en la similitud de locutor, la precisión, la emoción y la risa, e indica menos errores en chino que el modelo base sin ese ajuste.

La clonación toma de 3 a 10 segundos de audio, y puedes mezclar fonemas en el texto para dirigir la pronunciación. Solo maneja **chino e inglés**, no publica cifra de VRAM y tiene una comunidad mucho más pequeña que los otros dos.

## Cómo alojar estos modelos tú mismo

Ejecutar un modelo TTS por tu cuenta solía significar un repo de Python separado para cada modelo, cada uno con sus instrucciones de instalación. Hoy es bastante menos trabajo, y **Ollama también puede hacerlo**. Instalar una voz y escucharla es un solo comando:

```bash
ollama run phonon "Hello from Ollama."
```

Ollama también expone el endpoint `POST /v1/audio/speech` de OpenAI, así que la mayoría de apps que permiten configurar una URL base personalizada se entienden con él. Lo que le limita es la lista de modelos: están Phonon y los {{< link href="https://ollama.com/library/lfm3-audio" >}}modelos de audio LFM3{{< /link >}} de Liquid AI, pero no Drama 3, Breeze, Ming ni Kokoro.

Cuando quieres más donde elegir y seguir sin Python, echaríamos mano de **llama.cpp**. Su herramienta `llama-tts` y `llama-server` ejecutan Qwen3-TTS, Phonon, Kokoro, VoxCPM2, Fish S2 Pro y Drama 3 desde archivos GGUF, aunque un par de ellos tienes que convertirlos tú primero.

Hugging Face Transformers cubre menos de lo que cabría esperar: incluye Phonon, pero Kokoro sigue viviendo en su propio repositorio con su propia ruta de inferencia.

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

**Con vLLM en concreto, el detalle importa:** el texto a voz vive en un subproyecto oficial aparte, **{{< link href="https://github.com/vllm-project/vllm-omni" >}}vLLM-Omni{{< /link >}}**, y es ahí donde están de verdad `/v1/audio/speech`, `/v1/audio/voices`, los endpoints de batch y un endpoint de streaming por WebSocket. Si un tutorial te dice que sirvas Fish S2 Pro o Voxtral TTS desde vLLM a secas, está desactualizado.

Merece la pena rodear unas cuantas minas:

- **openedai-speech está archivado y muerto**, y uno de los cuatro sucesores que recomienda su README lleva mucho tiempo muerto también. No empieces por aquí.
- **{{< link href="https://github.com/speaches-ai/speaches" >}}Speaches{{< /link >}}** se presenta como "Ollama, pero para TTS/STT", aunque solo ejecuta Kokoro y Piper, y su rama `master` se ha quedado parada.
- **Drama 3 es más seguro en SGLang-Omni.** vLLM-Omni tiene una receta para él, pero su propia lista de modelos marca como no validado el servicio en el motor actual.

Si todavía estás montando la máquina, nuestras guías sobre [cómo alojar cualquier LLM tú mismo](/blog/how_to_self_host_any_llm_step_by_step_guide/) y [cómo elegir hardware para modelos locales](/blog/best_hardware_for_self_hosting_local_llms/) cubren la base de GPU, cuantización y drivers, qeu aquí también se aplica.

### Cómo llegar a tu servidor TTS desde fuera de tu red

Una vez que el modelo sirve en `localhost:8880` o donde lo hayas puesto, lo normal es que quieras llegar a él desde otro sitio: un móvil, una app de staging, un compañero de equipo o un agente de IA que necesita una voz. Un túnel de Pinggy te lleva en una línea:

```bash
ssh -p 443 -R0:localhost:8880 free.pinggy.io
```

Eso imprime una URL HTTPS pública como `https://abc123.a.pinggy.link` que reenvía a tu endpoint local, así que un cliente compatible con OpenAI puede llamar a `/v1/audio/speech` desde cualquier sitio sin que abras un puerto ni configures un proxy inverso. Lo hemos explicado con más detalle para [Voicebox, un estudio de voz con IA que funciona en local](/blog/self_host_voicebox_with_pinggy/), y para [Kokoro en una GPU gratuita de Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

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

Los modelos de voz de pesos abiertos ya son lo bastante buenos como para que la mayoría de proyectos no necesiten una API alojada. Con una GPU grande en la máquina, empezaríamos por **Fish Audio Drama 3**. Si el trabajo es clonar, la elección es **Ming 3.0 TTS**, y para inglés en hardware corriente, **Phonon** está a un comando de Ollama. Elijas el que elijas, genera unas cuantas muestras con tu propio texto y escúchalas antes de decidirte.
