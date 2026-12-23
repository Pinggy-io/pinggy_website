---
title: "Los mejores modelos de texto a voz de código abierto para self-hosting en 2027"
slug: "mejores-modelos-texto-a-voz-codigo-abierto"
description: "Los mejores modelos de texto a voz de pesos abiertos que puedes ejecutar en tu propio hardware en 2027, ordenados por pruebas de escucha a ciegas. Comparamos calidad de voz, clonación, licencias y la GPU que necesita cada uno, para que elijas uno y lo sirvas desde tu propia máquina."
date: 2026-07-14T10:00:00+05:30
lastmod: 2026-12-22T10:00:00+05:30
draft: false
# Las etiquetas se mantienen en inglés (el sitio en español tiene las taxonomías
# desactivadas), así que el eyebrow se fija a mano para que no salga en inglés.
eyebrow: "Texto a voz"
tags: ["text to speech", "self-hosted AI", "Kokoro TTS", "voice cloning", "local AI"]
categories: ["Technology", "AI Tools", "Self-Hosting"]
og_image: "images/best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJBcnRpY2xlIiwKICAiaGVhZGxpbmUiOiAiTG9zIG1lam9yZXMgbW9kZWxvcyBkZSB0ZXh0byBhIHZveiBkZSBjw7NkaWdvIGFiaWVydG8gcGFyYSBzZWxmLWhvc3RpbmcgZW4gMjAyNyIsCiAgImRlc2NyaXB0aW9uIjogIkxvcyBtZWpvcmVzIG1vZGVsb3MgZGUgdGV4dG8gYSB2b3ogZGUgcGVzb3MgYWJpZXJ0b3MgcXVlIHB1ZWRlcyBlamVjdXRhciBlbiB0dSBwcm9waW8gaGFyZHdhcmUgZW4gMjAyNywgb3JkZW5hZG9zIHBvciBwcnVlYmFzIGRlIGVzY3VjaGEgYSBjaWVnYXMuIENvbXBhcmFtb3MgY2FsaWRhZCBkZSB2b3osIGNsb25hY2nDs24sIGxpY2VuY2lhcyB5IGxhIEdQVSBxdWUgbmVjZXNpdGEgY2FkYSB1bm8sIHBhcmEgcXVlIGVsaWphcyB1bm8geSBsbyBzaXJ2YXMgZGVzZGUgdHUgcHJvcGlhIG3DoXF1aW5hLiIsCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0wNy0xNFQxMDowMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTIyVDEwOjAwOjAwKzA1OjMwIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2Jlc3Rfb3Blbl9zb3VyY2Vfc2VsZl9ob3N0ZWRfdGV4dF90b19zcGVlY2hfbW9kZWxzL2Jlc3Rfb3Blbl9zb3VyY2Vfc2VsZl9ob3N0ZWRfdGV4dF90b19zcGVlY2hfbW9kZWxzX2Jhbm5lci53ZWJwIiwKICAiYXJ0aWNsZVNlY3Rpb24iOiBbCiAgICAiVGVjbm9sb2fDrWEiLAogICAgIkhlcnJhbWllbnRhcyBkZSBJQSIsCiAgICAiU2VsZi1Ib3N0aW5nIgogIF0sCiAgImtleXdvcmRzIjogWwogICAgInRleHRvIGEgdm96IiwKICAgICJUVFMgZGUgY8OzZGlnbyBhYmllcnRvIiwKICAgICJJQSBhdXRvYWxvamFkYSIsCiAgICAiRmlzaCBBdWRpbyBEcmFtYSAzIiwKICAgICJCcmVlemUgVFRTIDIiLAogICAgIk1pbmcgMy4wIFRUUyIsCiAgICAiUGhvbm9uIFRUUyIsCiAgICAiRmlzaCBBdWRpbyBTMiBQcm8iLAogICAgIlN0ZXAgQXVkaW8gRWRpdFgiLAogICAgIlZveHRyYWwgVFRTIiwKICAgICJRd2VuMy1UVFMiLAogICAgIlZveENQTTIiLAogICAgIkdMTS1UVFMiLAogICAgIkhpZ2dzIEF1ZGlvIFYzIiwKICAgICJLb2tvcm8gVFRTIiwKICAgICJNYXlhMSIsCiAgICAiTWFncGllIFRUUyIsCiAgICAiRGVlcFNlZWsgVFRTIiwKICAgICJjbG9uYWNpw7NuIGRlIHZveiIsCiAgICAidkxMTSIsCiAgICAiTG9jYWxBSSIsCiAgICAiT2xsYW1hIFRUUyIsCiAgICAibGxhbWEuY3BwIgogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "best_open_source_self_hosted_text_to_speech_models/best_open_source_self_hosted_text_to_speech_models_banner.webp" "Ranking del Speech Arena, tamaño del modelo y precio de la API alojada de los modelos de texto a voz de pesos abiertos" >}}

El texto a voz es una de esas cosas que todo proyecto acaba necesitando en algún momento: narración para un vídeo, una voz para un agente, una capa de accesibilidad, notificaciones que no necesitan pantalla. Durante casi toda la última década, la respuesta práctica era mandar tu texto a la API de alguien y pagar por carácter, porque los modelos que podías ejecutar tú mismo sonaban como un GPS.

Eso ha cambiado. **Fish Audio Drama 3** consigue **1,281 Elo** en el {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}Speech Arena de Artificial Analysis{{< /link >}}, por encima de **ElevenLabs Eleven v3**, el modelo por el que ElevenLabs cobra $100 por millón de caracteres. Puedes descargar Drama 3, ejecutarlo en una sola GPU grande y tu texto nunca sale de tu máquina.

Los modelos pequeños son igual de interesantes. **Phonon** tiene 31 millones de parámetros, es Apache 2.0 y funciona en la CPU de un portátil o en una pestaña del navegador. Aun así, quienes escuchan a ciegas lo puntúan igual que a modelos más de cien veces más grandes. En esta guía cubrimos cada modelo pensando en una sola GPU, y varios corren en hardware que ya tienes.

Los modelos cerrados siguen por delante. Qwen-Audio-3.1-TTS-Plus, de Alibaba, encabeza la tabla general, y Eleven v4, el modelo más nuevo de ElevenLabs, le sigue de cerca. La diferencia de precio es menor de lo que pensarías: Qwen-Audio sale por unos $19 por millón de caracteres. Pero Kokoro, el modelo abierto más barato de aquí, cuesta menos de un dólar alojado, y nada más que la electricidad si lo sirves tú.

Comparamos abajo los modelos TTS de pesos abiertos que merece la pena alojar tú mismo: en qué destaca cada uno, dónde aprietan las licencias y qué herramientas los despliegan. El ranking se basa sobre todo en las puntuaciones de Artificial Analysis.

{{% tldr %}}

**Los mejores modelos TTS de pesos abiertos, en el orden en que los colocan los oyentes a ciegas:**
1. **Fish Audio Drama 3** - escenas con hasta 16 locutores, gratis para empresas pequeñas - <a target="_blank" href="https://huggingface.co/fishaudio/drama-3">Hugging Face</a>
2. **Breeze TTS 2** - clonación y diseño de voz, **no comercial** - <a target="_blank" href="https://huggingface.co/BreezeBlue/Breeze-TTS-2">Hugging Face</a>
3. **Ming 3.0 TTS** - el mejor modelo abierto para clonar, MIT - <a target="_blank" href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B">Hugging Face</a>
4. **Phonon 31M** - inglés en una CPU o un móvil, Apache 2.0 - <a target="_blank" href="https://huggingface.co/gradium/phonon-31m-en">Hugging Face</a>
5. **Fish Audio S2 Pro** - prosodia con `[tag]` en línea, **no comercial** - <a target="_blank" href="https://fish.audio/s2/">fish.audio/s2</a>
6. **Step Audio EditX** - edición de emociones, Apache 2.0 - <a target="_blank" href="https://stepaudiollm.github.io/step-audio-editx/">Página del proyecto</a>
7. **Voxtral TTS** - clonación con tres segundos de audio, **no comercial** - <a target="_blank" href="https://mistral.ai/news/voxtral-tts/">Mistral</a>
8. **Magpie-Multilingual 357M** - 12 idiomas, seguro para uso comercial - <a target="_blank" href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard">NVIDIA</a>
9. **Kokoro 82M v1.0** - 8 idiomas en CPU, Apache 2.0 - <a target="_blank" href="https://github.com/hexgrad/kokoro">GitHub</a>
10. **Maya1** - diseña una voz a partir de texto, Apache 2.0 - <a target="_blank" href="https://www.mayaresearch.ai/">mayaresearch.ai</a>
11. **Higgs Audio V3 TTS** - más de 100 idiomas, **no comercial** salvo para creadores - <a target="_blank" href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b">Hugging Face</a>

**Buenos modelos que el Speech Arena no ha puntuado:** <a target="_blank" href="https://github.com/QwenLM/Qwen3-TTS">Qwen3-TTS</a>, <a target="_blank" href="https://github.com/OpenBMB/VoxCPM">VoxCPM2</a> y <a target="_blank" href="https://github.com/zai-org/GLM-TTS">GLM-TTS</a>.

**Fíjate en la licencia.** Drama 3 solo es gratis mientras tu empresa facture menos de $500,000 al año. Ming 3.0 TTS es el modelo mejor clasificado que puedes usar en un producto sin una condición así.

**Las mejores herramientas para self-hosting:** <a target="_blank" href="https://docs.ollama.com/capabilities/speech">Ollama</a> para empezar rápido, <a target="_blank" href="https://github.com/ggml-org/llama.cpp/blob/master/docs/multimodal/tts.md">llama.cpp</a> para modelos GGUF sin PyTorch, <a target="_blank" href="https://github.com/vllm-project/vllm-omni">vLLM-Omni</a> para GPU en producción, <a target="_blank" href="https://github.com/mudler/LocalAI">LocalAI</a> para tener más modelos y <a target="_blank" href="https://github.com/remsky/Kokoro-FastAPI">Kokoro-FastAPI</a> para Kokoro.

{{% /tldr %}}

## Dónde están hoy los modelos de pesos abiertos

El ranking sale del Speech Arena de Artificial Analysis. Quien escucha oye dos clips del mismo texto, no sabe qué modelo generó cada uno y elige el mejor. Sigue siendo la señal más útil en TTS, porque mide si el resultado le suena bien a una persona, y no una métrica contra la que un fabricante puede entrenar. Tomamos las cifras de Provider Voices salvo que indiquemos otra cosa.

**Fish Audio Drama 3 va claramente por delante de todos los demás modelos abiertos.** Breeze TTS 2 es segundo, y esos dos son los únicos modelos abiertos que además superan a ElevenLabs Eleven v3. Ming 3.0 TTS queda justo por detrás de Eleven v3. Después hay un hueco, y luego cuatro modelos, de Phonon a Voxtral TTS, que los oyentes puntúan casi igual.

**El tamaño dice muy poco sobre la calidad.** Drama 3 es enorme, con 35B parámetros, pero Ming 3.0 TTS es tercero con un backbone de 0.5B, y el diminuto Phonon puntúa más o menos como modelos de cuatro mil millones de parámetros. Podemos conseguir una buena voz con una tarjeta pequeña, o sin ninguna GPU.

### Dos tablas con respuestas distintas

El arena principal, **Provider Voices**, deja que cada modelo compita con sus propias voces integradas, así que estás votando el modelo *y* las voces que eligieron sus creadores. El **{{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice" >}}Controlled Voice Arena{{< /link >}}** da a todos los modelos las mismas voces clonadas. Solo incluye modelos capaces de clonar, así que Phonon, Kokoro, Maya1 y Magpie no aparecen. Así puntúan los modelos abiertos en las dos:

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Modelo</th>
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

Ming 3.0 TTS sube al primer puesto cuando todos los modelos clonan las mismas voces, casi empatado con Drama 3. Breeze hace el camino contrario, y eso dice algo práctico: **las voces propias de BreezeBlue son excelentes y su clonación está más cerca de la media.** Elige la tabla según tu caso de uso. Si vas a usar voces de serie, mira Provider Voices. Si vas a clonar a tu propio narrador o a un cliente, mira Controlled Voice. Los modelos cerrados también van por delante aquí, con QwenAudio4-TTS-Preview, de Qwen, primero con 1,263.

### Clasificación de pesos abiertos

<table style="width:100%;border-collapse:collapse;table-layout:fixed;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Modelo</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Creador</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Elo</th>
  <th style="border:1px solid #ddd;padding:0.5em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Licencia</th>
</tr>
</thead>
<tbody>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Qwen-Audio-3.1-TTS-Plus <em>(propietario, como referencia)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Alibaba</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,365</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Cerrado</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs Eleven v4 <em>(propietario, como referencia)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,345</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Cerrado</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Fish Audio Drama 3</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,281</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Community (gratis con menos de $500k de facturación)</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>Breeze TTS 2</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">BreezeBlue</td>
  <td style="border:1px solid #ddd;padding:0.5em;"><strong>1,234</strong></td>
  <td style="border:1px solid #ddd;padding:0.5em;">Investigación (no comercial)</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs Eleven v3 <em>(propietario, como referencia)</em></td>
  <td style="border:1px solid #ddd;padding:0.5em;">ElevenLabs</td>
  <td style="border:1px solid #ddd;padding:0.5em;">1,198</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Cerrado</td>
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
  <td style="border:1px solid #ddd;padding:0.5em;">Investigación (no comercial)</td>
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
  <td style="border:1px solid #ddd;padding:0.5em;">Investigación (no comercial)</td>
</tr>
</tbody>
</table>

> Se incluyen tres modelos propietarios como punto de referencia: Qwen-Audio-3.1-TTS-Plus, líder de la clasificación general, y ElevenLabs Eleven v4 y v3. La tabla también tiene una entrada aparte para una versión preliminar de Drama 3. Para ver las puntuaciones actuales y la lista completa, consulta directamente la {{< link href="https://artificialanalysis.ai/text-to-speech/leaderboard/provider-voice/open-weights" >}}clasificación del Speech Arena{{< /link >}}.

## Los mejores modelos TTS de código abierto

### 1. Fish Audio Drama 3 - el modelo abierto mejor clasificado

{{< image "best_open_source_self_hosted_text_to_speech_models/drama_3.webp" "Ficha del modelo Fish Audio Drama 3 en Hugging Face con 83 idiomas, 36B parámetros y la Fish Audio Community License" >}}

{{< link href="https://huggingface.co/fishaudio/drama-3" >}}Drama 3{{< /link >}} es un modelo de texto a voz pensado para escenas con varios personajes y para audio largo. Si quieres un audiolibro en el que cada personaje tenga su propia voz, un diálogo tipo pódcast o una escena para un juego, este es el primero que probaríamos.

Marcas quién habla con una etiqueta y escribes las indicaciones en el texto, justo donde deben ocurrir:

```
<|speaker:0|> Did you remember to buy the bread?
<|speaker:1|> [sighs] Of course I did, it is on the kitchen table.
```

Un mismo texto puede tener hasta 16 locutores. El modelo también clona voces a partir de un clip corto de referencia, y puede repetir una toma: le envías la versión anterior junto con la línea corregida y graba la nueva para que encaje, algo muy práctico cuando solo hay una palabra mal en una narración larga.

La pega es el tamaño, y es lo primero que comprobaríamos en tu propio hardware. Drama 3 tiene 35B parámetros en total. Es un modelo mixture-of-experts que solo usa 3B a la vez, así que genera rápido, pero todos los pesos tienen que caber en memoria. La receta de vLLM-Omni pide una sola GPU con al menos **48GB**. También hay una versión int4 cuyos pesos principales ocupan unos 21GB en lugar de 37GB.

La licencia también hay que leerla con cuidado, y la leeríamos antes que nada. Con la **Fish Audio Community License**, el uso comercial es gratis mientras tu empresa facture menos de $500,000 al año. Por encima de esa cifra necesitas un acuerdo de pago, y lo necesitas con cualquier facturación si quieres ofrecer el modelo a otros como servicio de voz. Los productos que lo usan deben mostrar "Built with Fish Audio", y no puedes imitar la voz de una persona real sin su consentimiento.

#### Especificaciones clave

- **Arquitectura:** mixture of experts de 35B, 3B activos por token
- **Licencia:** Fish Audio Community License (uso comercial gratis con menos de $500,000 de facturación anual)
- **Idiomas:** más de 80
- **Elo en Speech Arena:** 1,281 provider-voice / 1,072 controlled-voice
- **Self-hosting:** GPU de 48GB o más, versión int4 disponible; SGLang-Omni, vLLM-Omni o llama.cpp
- **Limitaciones:** tope de facturación, atribución obligatoria, no se puede ofrecer como servicio de voz sin un acuerdo

### 2. Breeze TTS 2 (BreezeBlue) - tres formas de conseguir una voz en una tarjeta de 12GB

{{< image "best_open_source_self_hosted_text_to_speech_models/breeze_tts_2.webp" "Ficha del modelo Breeze TTS 2 en Hugging Face con sus 3B parámetros y la licencia de pesos de investigación y uso no comercial" >}}

{{< link href="https://huggingface.co/BreezeBlue/Breeze-TTS-2" >}}Breeze TTS 2{{< /link >}} es un modelo de 3B para quien quiere dirigir una voz, no solo que le lean un texto. Es el único otro modelo abierto que queda por encima de ElevenLabs Eleven v3 en Artificial Analysis, y necesita una GPU mucho más pequeña que Drama 3.

Tiene tres formas distintas de conseguir una voz: **clonación** a partir de audio de referencia, **Voice Design**, que construye un locutor a partir de una descripción escrita sin ninguna referencia, y **Voice Direction**, que clona una voz *y* controla a la vez su tono, emoción y ritmo. Esto último es lo interesante, porque la mayoría de modelos te obligan a elegir entre copiar a un locutor y dirigir una interpretación. Los eventos vocales van en línea como `(laugh)`, `(cough)`, `(sigh)` en inglés o `[笑]`, `[咳嗽]`, `[叹气]` en chino.

Es barato de ejecutar para el nivel que tiene: **unos 7.7GiB de VRAM** en el modo normal, así que una tarjeta de 12GB es el mínimo indicado. El modo rápido pide una tarjeta de 24GB, y en una H100 BreezeBlue indica el primer audio en **menos de 40ms**.

Nos fijaríamos en tres pegas reales.

**La licencia es no comercial.** El código de inferencia es Apache 2.0; los pesos están bajo la BreezeBlue Research and Non-Commercial License, y el uso comercial requiere autorización por escrito.

**Lo de los idiomas no se sostiene.** {{< link href="https://breezeblue.ai/breeze-tts-2" >}}breezeblue.ai{{< /link >}} anuncia "51 idiomas, con control de acento". La ficha del modelo en Hugging Face etiqueta exactamente dos, `en` y `zh`, y documenta etiquetas de eventos vocales solo para esos dos. Da por no probado cualquier idioma que no sea inglés o mandarín.

**El buen puesto se debe en parte a sus voces, no a su modelo.** En el Controlled Voice Arena, donde todos los modelos clonan las mismas voces, Breeze cae por detrás de Ming 3.0 TTS y Drama 3 y queda cerca de Fish S2 Pro y Voxtral TTS.

#### Especificaciones clave

- **Arquitectura:** transformer de 3B, streaming, escala de guía CFG
- **Licencia:** código Apache 2.0, pesos bajo la BreezeBlue Research and Non-Commercial License
- **Idiomas:** inglés y mandarín documentados (el fabricante dice 51)
- **Elo en Speech Arena:** 1,234 provider-voice / 1,017 controlled-voice
- **Self-hosting:** mínimo 12GB de VRAM (usa ~7.7GiB), 24GB para el modo rápido; CLI de PyTorch, Docker o vLLM-Omni
- **Limitaciones:** pesos no comerciales, dos idiomas documentados

### 3. Ming 3.0 TTS (Ant Group) - el mejor modelo abierto para clonar voces

{{< image "best_open_source_self_hosted_text_to_speech_models/ming_3_tts.webp" "Ficha del modelo Ming-3.0-tts-0.5B en Hugging Face con siete idiomas, clonación de voz y licencia MIT" >}}

{{< link href="https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B" >}}Ming 3.0 TTS{{< /link >}} es un modelo multilingüe pequeño que puede clonar una voz a partir de un clip corto. Si quieres clonar una voz y usarla en algo que vendes, empieza por aquí. Tiene la mejor puntuación de todos los modelos abiertos en el Controlled Voice Arena, y la **licencia MIT** te permite usarlo en un producto.

La clonación no es la única forma de usarlo. Puedes describir a un locutor con tus palabras y obtener una voz nueva, elegir una de las voces integradas en inglés y chino, o escribir cómo se debe decir una frase. También hay ajustes de emoción, velocidad, tono y volumen, y etiquetas en línea para cosas como una respiración, una risa o un momento de duda.

La descarga completa ocupa unos 3GB, así que los pesos no necesitan una tarjeta grande, aunque el proyecto no publica ninguna cifra de VRAM. Si te sobra memoria, también existe una versión mixture-of-experts más grande, llamada Ming-3.0-tts-tiny.

Algunas cosas que conviene saber antes de elegirlo. Cubre solo siete idiomas (chino, inglés, alemán, español, francés, coreano y japonés), más dos dialectos chinos. La página de Hugging Face solo contiene los pesos, así que para ejecutarlo tienes que clonar tambien el {{< link href="https://github.com/inclusionAI/Ming-3.0-tts" >}}repo de GitHub{{< /link >}}. Y no todos los controles se pueden mezclar: una indicación de estilo libre no se puede combinar con el diseño de voz ni con una voz integrada.

#### Especificaciones clave

- **Arquitectura:** backbone de 0.5B basado en Qwen2.5, salida a 44.1kHz
- **Licencia:** MIT
- **Idiomas:** 7, más sichuanés y cantonés
- **Elo en Speech Arena:** 1,175 provider-voice / **1,074 controlled-voice (el mejor de pesos abiertos)**
- **Self-hosting:** descarga de ~3GB, GPU NVIDIA; scripts de Python del repo o vLLM-Omni; sin cifra de VRAM publicada

### 4. Phonon 31M (Gradium) - voz en inglés sin GPU

{{< image "best_open_source_self_hosted_text_to_speech_models/phonon.webp" "Ficha del modelo Phonon 31M English en Hugging Face con 41M parámetros, pesos GGUF y licencia Apache 2.0" >}}

{{< link href="https://huggingface.co/gradium/phonon-31m-en" >}}Phonon{{< /link >}} es un modelo de inglés muy pequeño para aplicaciones que necesitan una buena voz en hardware normal: un lector de pantalla, avisos hablados, un altavoz de Home Assistant o la voz de una app móvil. El archivo de pesos ocupa 64.5MB, y funciona en la CPU de un portátil, en un móvil o en el navegador. Podemos probarlo con un comando:

```bash
uvx ptts --lang en --quant q8 --voice Easton "Hello from Phonon." -o speech.wav
```

Para su tamaño, la calidad sorprende. En Artificial Analysis puntúa por encima de Kokoro, que es más del doble de grande, y al nivel de Fish S2 Pro y Step Audio EditX. Además es fácil de ejecutar: Ollama y llama.cpp lo soportan, y Gradium ofrece una imagen de Docker con una API compatible con OpenAI.

Los límites están claros. **La versión abierta no incluye clonación de voz.** Eliges entre unas 40 voces en inglés, y la clonación solo está en el estudio alojado de Gradium. El modelo habla **solo inglés**. Gradium tiene modelos Phonon para francés, alemán, español y portugués, pero son CC BY-NC 4.0, así que no puedes darles uso comercial.

#### Especificaciones clave

- **Arquitectura:** transformer de flow matching de 31M + códec Mimi, 24kHz
- **Licencia:** Apache 2.0 (el modelo de inglés de 31M)
- **Idiomas:** inglés
- **Elo en Speech Arena:** 1,105
- **Self-hosting:** CPU, navegador, iOS o Android; Ollama, llama.cpp o Docker
- **Limitaciones:** sin clonación de voz, los demás idiomas son no comerciales

### 5. Fish Audio S2 Pro - etiquetas de prosodia en línea con licencia no comercial

{{< image "best_open_source_self_hosted_text_to_speech_models/fish_audio.webp" "Página de producto de Fish Audio S2 Pro" >}}

{{< link href="https://fish.audio/s2/" >}}Fish Audio S2 Pro{{< /link >}} es el modelo más pequeño de los creadores de Drama 3, y el que deberías mirar si te gusta cómo funciona Drama 3 pero no te cabe en la GPU. Es muy agradable de controlar. Escribes la prosodia directamente en el texto como etiquetas libres:

```
[clears throat] Hey chat, how do I solve merge conflicts again?
[whisper in small voice] I definitely knew the answer yesterday. [exhale]
```

Reconoce más de 15,000 etiquetas, y aceptan descripciones en lenguaje natural en lugar de un enum fijo, así que tanto `[pitch up]` como `[flirty]` funcionan, con mucha menos fricción que pelearte con vectores de condicionamiento.

En cuanto a arquitectura, es un diseño Dual-AR: un "Slow AR" de 4B construido sobre Qwen3-4B predice tokens semánticos, y un "Fast AR" de 400M completa la acústica. Fish indica una tasa de error de palabras del 0.54% en el conjunto de prueba chino de Seed-TTS, con más de 80 idiomas organizados por niveles (japonés, inglés y chino son de nivel 1). En una sola H200, el primer audio llega en unos 100ms.

La pega es la licencia, y la leeríamos antes que nada. Los pesos están bajo la **Fish Audio Research License**: gratis para investigación, pero cualquier uso comercial requiere un acuerdo aparte. Eso la hace más estricta que la de Drama 3, que las empresas pequeñas pueden usar gratis. Fish no publica un mínimo de VRAM.

#### Especificaciones clave

- **Arquitectura:** Dual-AR - Slow AR de 4B (basado en Qwen3-4B) + Fast AR de 400M, 10 codebooks RVQ
- **Licencia:** Fish Audio Research License (no comercial)
- **Idiomas:** más de 80 (por niveles)
- **Elo en Speech Arena:** 1,101 provider-voice / 1,009 controlled-voice
- **Benchmarks del fabricante:** 0.54% de WER (Seed-TTS test-zh), 81.88% de victorias en EmergentTTS-Eval
- **Self-hosting:** SGLang-Omni, vLLM-Omni o llama.cpp; sin mínimo de VRAM publicado

### 6. Step Audio EditX (StepFun) - cambia la emoción después de generar

{{< image "best_open_source_self_hosted_text_to_speech_models/step_audio_editx.webp" "Página del proyecto Step Audio EditX de StepFun" >}}

{{< link href="https://stepaudiollm.github.io/step-audio-editx/" >}}Step Audio EditX{{< /link >}} es un modelo de edición de audio que también hace TTS. Te conviene si a menudo te gusta una toma salvo por el tono emocional, porque puedes ajustar la emoción de un clip en lugar de generarlo otra vez desde cero. Los pesos son Apache 2.0, así que puedes meterlo en un producto comercial.

Un tokenizador de doble codebook convierte la voz en tokens discretos, un LLM de audio de 3B los manipula y un decodificador de flow matching los vuelve a convertir en forma de onda. Como las ediciones ocurren en el espacio de tokens y no mediante DSP sobre la forma de onda, puedes refinar una toma paso a paso: generar, ajustar la emoción, volver a ajustarla.

En la práctica, eso te da varias emociones y estilos de habla, etiquetas de respiración, risa y suspiros, clonación zero-shot y utilidades como eliminación de ruido y recorte de silencios.

Las contrapartidas son reales, y conviene conocerlas antes de empezar. Está pensado para clips de menos de 30 segundos, así que la narración larga implica trocear el texto tú mismo, y la cobertura de idiomas es limitada (mandarín, inglés, sichuanés, cantonés, japonés, coreano). Además, el proyecto se ha quedado en silencio, y los modelos TTS más nuevos de StepFun solo están disponibles por API. No es motivo para evitarlo, pero no esperes una v2.

#### Especificaciones clave

- **Arquitectura:** tokenizador de doble codebook, LLM de audio de 3B, decodificador de flow matching
- **Licencia:** Apache 2.0
- **Idiomas:** mandarín, inglés, sichuanés, cantonés, japonés, coreano
- **Elo en Speech Arena:** 1,099
- **Self-hosting:** mínimo 12GB de VRAM, 16GB es más seguro; 6-8GB con pesos de 4 bits; compatible con vLLM

### 7. Voxtral TTS (Mistral) - clonación de voz con tres segundos de audio

{{< image "best_open_source_self_hosted_text_to_speech_models/voxtral.webp" "Página de anuncio de Voxtral TTS de Mistral" >}}

{{< link href="https://mistral.ai/news/voxtral-tts/" >}}Voxtral TTS{{< /link >}} es un modelo multilingüe con una clonación de voz muy sencilla, y uno de los más fáciles de esta lista a la hora de ponerlo en marcha: una sola GPU con **16GB de VRAM**, servido con vLLM-Omni.

Clona a partir de **unos tres segundos de audio de referencia sin necesidad de transcripción**, deduciendo la prosodia y la emoción del prompt de voz en lugar de necesitar etiquetas. Es útil cuando lo único que tienes es una nota de voz corta. Mistral indica que los oyentes lo prefirieron a ElevenLabs Flash v2.5 unas dos de cada tres veces en clonación zero-shot a ciegas. En el Controlled Voice Arena, Ming 3.0 TTS y Drama 3 clonan mejor.

Son tres piezas que suman ~4B parámetros: un decodificador de 3.4B basado en Ministral 3B predice tokens semánticos a partir del texto y un prompt de voz, un transformer de flow matching de 390M se encarga de la acústica y un códec neuronal de 300M produce la forma de onda a 24kHz.

Nos fijaríamos en dos pegas. Es **CC BY-NC 4.0**, o sea, no comercial, y el modelo más nuevo de Mistral, Voxtral TTS 3.1, es cerrado. Y Mistral no publica cifras de WER ni de similitud de locutor, con el argumento de que priorizó la evaluación humana de naturalidad: defendible, pero no puedes ponerlo al lado de las cifras de Fish.

#### Especificaciones clave

- **Arquitectura:** decodificador de 3.4B (basado en Ministral 3B) + modelo acústico de flow matching de 390M + códec de 300M
- **Licencia:** CC BY-NC 4.0 (no comercial)
- **Idiomas:** 9 - inglés, francés, alemán, español, neerlandés, portugués, italiano, hindi, árabe
- **Elo en Speech Arena:** 1,095 provider-voice / 1,003 controlled-voice
- **Self-hosting:** una sola GPU, 16GB+ de VRAM, vLLM-Omni; ~9.7x tiempo real en una H200

### 8. NVIDIA Magpie-Multilingual 357M - la opción multilingüe segura para uso comercial

{{< image "best_open_source_self_hosted_text_to_speech_models/magpie.webp" "Ficha del modelo NVIDIA Magpie TTS Multilingual" >}}

{{< link href="https://build.nvidia.com/nvidia/magpie-tts-multilingual/modelcard" >}}Magpie-TTS Multilingual{{< /link >}} tiene 357M parámetros, cubre **12 idiomas** y se distribuye bajo la NVIDIA Open Model License, que permite el uso comercial. Pequeño, multilingüe y apto para uso comercial es una combinación más rara de lo que debería.

Es un transformer encoder-decoder que predice 8 codebooks de tokens NanoCodec a 22kHz, con priors de atención basados en CTC para forzar un alineamiento monótono: el arreglo habitual para los saltos y repeticiones a los que tiende el TTS autorregresivo.

NVIDIA lo sigue mejorando. El checkpoint más reciente, `v2607`, añadió árabe, coreano y portugués. La puntuación de Artificial Analysis es la del anterior, `v2602`, así que escucha tú mismo el nuevo.

Nos gustaría señalar una omisión deliberada antes de que lo elijas. **Se eliminó la clonación zero-shot**: la ficha del modelo lo dice sin rodeos, "hemos eliminado las capacidades zero-shot", así que tienes 5 locutores fijos y nada más. Esa es la idea, supongo: está pensado para agentes de voz y narración, donde quieres una voz coherente y ninguna posibilidad de suplantar a nadie. Si quieres clonación de NVIDIA, es otro modelo, Magpie TTS Zeroshot.

Ten en cuenta también el límite de 20 segundos por inferencia en modo estándar. Para textos más largos está el modo de formato largo, que funciona mejor con la puntuación y las mayúsculas bien puestas.

#### Especificaciones clave

- **Arquitectura:** transformer encoder-decoder, NanoCodec de 8 codebooks a 22kHz, 357M parámetros
- **Licencia:** NVIDIA Open Model License (se permite el uso comercial)
- **Idiomas:** 12 - inglés, español, alemán, francés, italiano, vietnamita, mandarín, hindi, japonés, árabe, coreano, portugués
- **Elo en Speech Arena:** 1,061 (checkpoint v2602)
- **Self-hosting:** NVIDIA NeMo; A10/A100/H100; sin cifra de VRAM publicada
- **Limitaciones:** sin clonación de voz, 20s por inferencia en modo estándar

### 9. Kokoro 82M v1.0 - 82 millones de parámetros, y sigue entre los diez primeros

{{< image "best_open_source_self_hosted_text_to_speech_models/kokoro.webp" "Repositorio de GitHub de Kokoro 82M TTS" >}}

{{< link href="https://github.com/hexgrad/kokoro" >}}Kokoro{{< /link >}} es un modelo multilingüe pequeño que lee texto con una voz decente en casi cualquier ordenador. Con **82M parámetros** sigue puntuando por encima de Maya1 (3B) y Higgs Audio V3 (4B). Usa una arquitectura StyleTTS 2 con un vocoder ISTFTNet, sin difusión. Funciona con **menos de 2GB de VRAM**, o solo con CPU en unos 4GB de RAM mediante ONNX, y es Apache 2.0. Además es el modelo TTS más descargado de Hugging Face, con **más de 13 millones de descargas al mes**.

La contrapartida es tajante: **ni clonación de voz ni control de emociones.** Tienes 54 voces predefinidas en 8 idiomas, y ese es todo el menú. Si tu caso de uso es "lee este texto con una voz decente, barato y a escala" (audiolibros, notificaciones, accesibilidad, el narrador de una app), Kokoro lo hace bien. Solo para inglés, los oyentes prefieren Phonon, que es todavía más pequeño. Si necesitas la voz de una persona concreta o una lectura con una emoción concreta, ninguno de los dos puede hacerlo.

Añadiríamos dos notas prácticas. Las cifras de velocidad que se citan a menudo (~0.03 RTF en una A100, ~2.4x tiempo real en CPU) vienen de benchmarks de terceros, no de hexgrad: no hay cifras oficiales. Y el repositorio de referencia ya no cambia, con el ecosistema trasladado a {{< link href="https://github.com/thewh1teagle/kokoro-onnx" >}}kokoro-onnx{{< /link >}} y {{< link href="https://github.com/remsky/Kokoro-FastAPI" >}}Kokoro-FastAPI{{< /link >}}. Kokoro, con sus 54 voces en 8 idiomas, tampoco tiene web oficial: la ficha del modelo se desvincula de cualquier sitio con "kokoro" en el dominio raíz, así que GitHub y Hugging Face son sus únicas casas canónicas.

#### Especificaciones clave

- **Arquitectura:** StyleTTS 2 + vocoder ISTFTNet, solo decodificador, 82M parámetros
- **Licencia:** Apache 2.0
- **Idiomas:** 8 idiomas, 54 voces predefinidas
- **Elo en Speech Arena:** 1,060
- **Self-hosting:** menos de 2GB de VRAM, o solo CPU mediante ONNX; compatible con MPS en Apple Silicon
- **Limitaciones:** sin clonación de voz, sin control de emociones

Tenemos una guía completa para ejecutar Kokoro en hardware gratuito: [Self-hosting de una IA de texto a voz gratis en Google Colab](/blog/self_hosting_text_to_speech_ai_on_google_colab/).

### 10. Maya1 - describe con palabras la voz que quieres

{{< image "best_open_source_self_hosted_text_to_speech_models/maya1.webp" "Página de inicio de Maya Research" >}}

{{< link href="https://www.mayaresearch.ai/" >}}Maya1{{< /link >}} es un modelo de inglés que construye una voz a partir de una descripción. En lugar de clonar a partir de un clip de referencia, *describes* la voz que quieres:

`<description="40-year-old male, warm, low pitch, conversational">`

Eso es diseño de voz mediante prompt, y esquiva el problema de consentimiento que crea la clonación con audio de referencia: no estás copiando a nadie, estás especificando un locutor sintético. Es un decodificador de 3B estilo Llama que alimenta un códec neuronal SNAC a 24kHz mono, con más de 20 etiquetas de emoción en línea y streaming con una latencia que, según dicen, baja de 100ms en vLLM. Pide 16GB+ de VRAM, y hay cuantizaciones GGUF de la comunidad si quieres algo más pequeño.

Nos fijaríamos en dos cosas. Es **solo en inglés**, y el soporte multilingüe figura como trabajo futuro. Y Ming 3.0 TTS, Breeze TTS 2, Qwen3-TTS VoiceDesign y VoxCPM2 ya hacen diseño de voz por prompt, y casi todos se pueden usar en un producto, así que pruébalos junto a Maya1.

Ten en cuenta que mayaresearch.ai es la única página oficial: maya1.org y otros resultados parecidos que salen arriba en los buscadores son sitios SEO sin relación con el proyecto.

#### Especificaciones clave

- **Arquitectura:** decodificador de 3B estilo Llama + códec neuronal SNAC, 24kHz
- **Licencia:** Apache 2.0
- **Idiomas:** solo inglés (varios acentos)
- **Elo en Speech Arena:** 1,048
- **Self-hosting:** una sola GPU, 16GB+ de VRAM, vLLM; latencia de streaming declarada por debajo de 100ms

### 11. Higgs Audio V3 TTS (Boson AI) - más de 100 idiomas con las tasas de error publicadas

{{< link href="https://huggingface.co/bosonai/higgs-audio-v3-tts-4b" >}}Higgs Audio V3 TTS{{< /link >}} es un modelo de 4B con la cobertura de idiomas probada más amplia de este ranking. Si necesitas doblar un vídeo o leer un artículo en un idioma que los demás no cubren, mira aquí. Boson AI también lo llama "Higgs TTS 3"; es el mismo modelo.

A diferencia de casi todas las afirmaciones sobre idiomas, esta viene con cifras. Boson evaluó 111 idiomas e indica tasas de error de un solo dígito en 102 de ellos. 85 superan el listón de menos del 5% que consideran calidad de producción. Ningún otro modelo de esta lista publica una tabla multilingüe tan amplia.

El control va en línea y a mitad de frase: etiquetas de emoción, estilos que incluyen cantar, gritar y susurrar, efectos de sonido, además de marcadores de velocidad, tono y pausa. También clona a partir de un clip de referencia.

El código es Apache 2.0, pero los pesos están bajo la **Boson Higgs TTS 3 Research and Non-Commercial License**, y meterlo en un producto requiere un acuerdo aparte. Hay una excepción generosa: los creadores pueden usarlo en pódcasts, vídeos y publicaciones en redes, incluso si ganan dinero con ellos, siempre que den crédito a Boson AI. Están prohibidos la clonación sin consentimiento, la suplantación de identidad y el fraude.

Boson no publica **ninguna cifra de VRAM** en ningún canal oficial, lo que para un modelo de 4B probablemente signifique 12-16GB, pero tendrás que medirlo tú. Para servirlo, usa {{< link href="https://github.com/sgl-project/sglang-omni" >}}SGLang-Omni{{< /link >}} o vLLM-Omni.

#### Especificaciones clave

- **Arquitectura:** 4B, backbone multimodal basado en Qwen3, contexto de 8k
- **Licencia:** código Apache 2.0, pesos bajo la Boson Higgs TTS 3 Research and Non-Commercial License (gratis para creadores que den crédito)
- **Idiomas:** más de 100, 85 con menos del 5% de tasa de error
- **Elo en Speech Arena:** 1,031 provider-voice / 965 controlled-voice
- **Self-hosting:** SGLang-Omni o vLLM-Omni; sin mínimo de VRAM publicado

## Modelos abiertos sólidos que el Speech Arena no ha puntuado

La tabla de Elo de arriba es la mejor señal en TTS, pero no es un censo. Tres buenos modelos de pesos abiertos no están en ella, y dos son Apache 2.0, así que merece la pena probarlos junto a Ming 3.0 TTS si vas a lanzar un producto.

Trata esta sección de otra manera: son cifras que da el propio fabricante, no pruebas de escucha a ciegas, así que tómalas con cautela.

### Qwen3-TTS - Apache 2.0, y una de las familias TTS más descargadas

{{< link href="https://github.com/QwenLM/Qwen3-TTS" >}}Qwen3-TTS{{< /link >}} (Alibaba) es uno de los modelos que la gente de verdad está ejecutando. Solo el checkpoint base de 1.7B tiene **más de cuatro millones de descargas al mes en Hugging Face**. Tanto los pesos como los tokenizadores son **Apache 2.0**.

Se distribuye como una familia y no como un único modelo: tamaños de 0.6B y 1.7B, en versiones Base, CustomVoice y VoiceDesign. Usa Base para clonar, CustomVoice para locutores ya preparados y VoiceDesign para describir la voz que quieres. Cubre diez idiomas, y la descarga base de 1.7B ocupa 4.54GB.

El soporte también es amplio. vLLM-Omni lo sirve directamente, LocalAI tiene un backend y llama.cpp lo ejecuta desde archivos GGUF.

La carencia es la que importa: no encontramos una puntuación de escucha a ciegas para los pesos abiertos. Artificial Analysis sí lista un modelo alojado llamado "Qwen3 TTS", cerca del final de la tabla con 929, pero no lo marca como pesos abiertos, así que no podemos decir que sea lo mismo. Pruébalo con tu propio texto antes de decidirte. El repo, además, lleva tiempo sin movimiento, y los modelos de voz más nuevos de Alibaba, Qwen-Audio, son cerrados.

### VoxCPM2 - Apache 2.0, 30 idiomas, 48kHz, y funciona en una CPU

{{< link href="https://github.com/OpenBMB/VoxCPM" >}}VoxCPM2{{< /link >}} (OpenBMB, Apache 2.0) es el que deberías mirar si la sección de licencias de más abajo te preocupa y necesitas más idiomas de los que ofrece Ming. Es un modelo de 2B que cubre **30 idiomas** más nueve dialectos chinos, y genera audio a **48kHz** (la frecuencia de muestreo más alta de esta guía) a partir de un clip de referencia de 16kHz.

En arquitectura es el bicho raro: sin tokenizador, un modelo autorregresivo de difusión que trabaja en el espacio latente de AudioVAE V2. En la práctica, te da tres modos de clonación: Voice Design solo a partir de una descripción escrita, Controllable Cloning con audio de referencia más indicaciones de estilo, y Ultimate Cloning, que además pide una transcripción y conserva el mayor detalle. OpenBMB indica un **1.84% de WER** en Seed-TTS-eval en inglés, con unos **8GB de VRAM** y a unas tres veces el tiempo real en una 4090.

Desplegarlo es fácil, y hay dos caminos que tomaríamos. Además de PyTorch y vLLM-Omni, llama.cpp lo ejecuta desde pesos GGUF en CPU, Metal, CUDA o Vulkan sin PyTorch en ninguna parte del stack. En un Apple M4 Pro sigue siendo más lento que el tiempo real, así que usa esa vía para audio que preparas con antelación, no para conversaciones en directo.

### GLM-TTS - el clonador de Zhipu ajustado con RL, con licencia permisiva

{{< link href="https://github.com/zai-org/GLM-TTS" >}}GLM-TTS{{< /link >}} (Zhipu AI / zai-org) es la apuesta TTS de la familia GLM, publicada en Apache 2.0 en GitHub, y su README explica que resulta interesante por cómo se entrenó más que por lo que puntúa.

La arquitectura es la habitual: un LLM basado en Llama convierte el texto en tokens de voz, un modelo de flow matching los convierte en un espectrograma mel y un vocoder genera la forma de onda. Lo inusual es el post-entrenamiento. Zhipu usó **aprendizaje por refuerzo** con cuatro recompensas (similitud de locutor, tasa de error de caracteres, emoción y risa) e indica una tasa de error en chino más baja que la del mismo modelo sin él.

Clona a partir de 3 a 10 segundos de audio de prompt, acepta entrada híbrida de fonemas más texto para controlar la pronunciación, hace streaming y funciona en NPUs Ascend 910B además de en CUDA.

Dos cosas que debes saber. La licencia es permisiva, pero se indica de forma inconsistente: el repo de GitHub dice **Apache 2.0** y la ficha del modelo en Hugging Face dice **MIT**. En cualquier caso, puedes usarlo en un producto. Y funciona **solo en chino e inglés**, sin cifra de VRAM publicada y con una comunidad mucho más pequeña que la de Qwen3-TTS o VoxCPM2.

### No existe ningún modelo TTS de DeepSeek

Conviene decirlo claramente, porque es una búsqueda habitual y la respuesta es no. DeepSeek nunca ha publicado un modelo de texto a voz. Sus modelos abiertos escriben texto, y DeepSeek V4.1 Flash, más nuevo, también lee imágenes, pero ninguno genera audio.

Si buscabas un modelo TTS abierto de un laboratorio chino, mira Ming 3.0 TTS, Qwen3-TTS y GLM-TTS, más arriba. Si quieres DeepSeek para el texto y una voz encima, combínalo con Kokoro o Qwen3-TTS detrás del mismo servidor compatible con OpenAI; esa es la configuración que usaríamos.

## "Pesos abiertos" y "código abierto" no son lo mismo aquí

Leeríamos la licencia, no la landing page. El TTS es peor en esto que el mundo de los LLM: **de los dos primeros modelos de la tabla, uno tiene un tope de facturación y el otro es no comercial.**

Fish Audio es un buen ejemplo, porque tiene dos licencias para dos modelos. **Drama 3** se puede usar comercialmente gratis mientras tu empresa facture menos de $500,000 al año. **S2 Pro** no permite ningún uso comercial sin un acuerdo. Voxtral TTS de Mistral es **CC BY-NC 4.0**, que también descarta un producto comercial. Todos se pueden descargar y ejecutar de verdad en tu propio hardware; ninguno es open source en el sentido de la OSI, y la propia Fish Audio lo dice.

Hay otro truco que merece la pena aprender a detectar. **Breeze TTS 2** y **Higgs Audio V3** publican su *código de inferencia* bajo Apache 2.0 y sus *pesos* bajo una licencia propia de investigación y uso no comercial. La barra lateral de GitHub dice "Apache-2.0" en ambos repos, y un vistazo rápido al repo te llevará a la conclusión equivocada. **La licencia que te obliga es la de los pesos**, y tienes que abrir la ficha del modelo para encontrarla.

Si necesitas uso comercial, las opciones seguras son **Ming 3.0 TTS** (MIT), **Phonon 31M** (Apache 2.0, solo el modelo de inglés), **Step Audio EditX** (Apache 2.0), **Qwen3-TTS** (Apache 2.0), **VoxCPM2** (Apache 2.0), **Kokoro** (Apache 2.0), **Maya1** (Apache 2.0), **GLM-TTS** (pesos MIT) y **NVIDIA Magpie** (NVIDIA Open Model License, que sí permite el uso comercial).

El mejor de estos en Artificial Analysis es **Ming 3.0 TTS**, y es tercero en total, así que una licencia permisiva ya no te cuesta mucha calidad. Si tu empresa está por debajo del tope de facturación, Drama 3 también es una opción.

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

## Guía rápida para decidir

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
  <td style="border:1px solid #ddd;padding:0.5em;">Primero entre los pesos abiertos en Artificial Analysis; necesita una GPU de 48GB, y el uso comercial gratis termina en $500,000 de facturación anual</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">La mejor calidad que puedes usar en un producto</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">El modelo mejor clasificado con licencia permisiva (MIT)</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Mucho volumen con poco presupuesto</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon o Kokoro 82M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Los dos funcionan en una CPU por el precio de la electricidad; Phonon para inglés, Kokoro para 8 idiomas</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Clonar una voz concreta</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Lidera el Controlled Voice Arena entre los pesos abiertos; VoxCPM2 si necesitas más idiomas</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Una escena con varios locutores</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Fish Audio Drama 3</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Hasta 16 locutores en un mismo texto, cada uno con su propia voz</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Dirección emocional fina</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Drama 3 o Step Audio EditX</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Indicaciones escritas en el texto, o cambiar la emoción de un clip que ya tienes</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Multilingüe y comercial</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2 o Magpie</td>
  <td style="border:1px solid #ddd;padding:0.5em;">30 y 12 idiomas, los dos permiten el uso comercial; solo VoxCPM2 clona voces</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">La mayor cobertura de idiomas</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Higgs Audio V3 TTS</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Más de 100 idiomas con tasas de error publicadas; gratis para creadores, en lo demás no comercial</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">Una voz sin audio de referencia</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Ming 3.0 TTS, Qwen3-TTS VoiceDesign o Maya1</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Describes al locutor con texto, sin problemas de consentimiento que gestionar, todos se pueden usar en un producto</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Agentes de voz, una voz coherente</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Magpie-Multilingual 357M</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Locutores fijos por diseño, 357M parámetros, seguro para uso comercial</td>
</tr>
<tr style="background:#f9fbfd;">
  <td style="border:1px solid #ddd;padding:0.5em;">La máxima fidelidad de audio</td>
  <td style="border:1px solid #ddd;padding:0.5em;">VoxCPM2</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Salida nativa a 48kHz, por encima de los 44kHz de Drama 3 y Ming</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.5em;">Sin GPU</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon o Kokoro</td>
  <td style="border:1px solid #ddd;padding:0.5em;">Phonon con Ollama, Kokoro con ONNX; ninguno necesita PyTorch</td>
</tr>
</tbody>
</table>

## Conclusión

Los modelos de voz de pesos abiertos ya son lo bastante buenos para la mayoría de proyectos. Si tuviéramos una GPU grande y encajáramos en su licencia, empezaríamos por **Fish Audio Drama 3**. Para una voz que clonamos y usamos en un producto, usaríamos **Ming 3.0 TTS**, y si solo necesitas inglés en un ordenador normal, **Phonon** está a un comando de Ollama. Elijas el que elijas, lee primero la licencia de los pesos y escucha unas cuantas muestras con tu propio texto antes de decidirte.

