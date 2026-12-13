---
title: "Las mejores herramientas y modelos LLM locales en 2027: lo que cabe en 128 GB"
slug: "top-5-herramientas-y-modelos-llm-locales"
description: "Comparamos las mejores aplicaciones para ejecutar LLMs en tu propio ordenador, como LM Studio, Ollama y Unsloth, y los mejores modelos abiertos para cada tamaño de memoria hasta 128 GB. El nuevo Qwen4-35B-A3B cabe en una tarjeta gráfica de 24 GB, y un equipo de 128 GB puede ejecutar Qwen3.8-Flash-Next a 4 bits."
date: 2025-06-04T14:00:00+05:30
lastmod: 2026-12-12T17:41:00+05:30
draft: false
# Las etiquetas se mantienen en inglés (el sitio en español tiene las taxonomías
# desactivadas), así que el eyebrow se fija a mano para que no salga en inglés.
eyebrow: "IA local"
tags: ["local LLM", "self-hosted AI", "Ollama", "LM Studio", "AI Models"]
og_image: "images/top_5_local_llm_tools_and_models/top_5_local_llm_tools_and_models_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiQ8OzbW8gZWplY3V0YXIgdW4gTExNIGVuIGxvY2FsIGVuIDIwMjcgeSBlbGVnaXIgdW4gbW9kZWxvIHF1ZSBxdWVwYSBlbiB0dSBtZW1vcmlhIiwKICAiZGVzY3JpcHRpb24iOiAiQ29tcGFyYW1vcyBsYXMgbWVqb3JlcyBhcGxpY2FjaW9uZXMgcGFyYSBlamVjdXRhciBMTE1zIGVuIHR1IHByb3BpbyBvcmRlbmFkb3IsIGNvbW8gTE0gU3R1ZGlvLCBPbGxhbWEgeSBVbnNsb3RoLCB5IGxvcyBtZWpvcmVzIG1vZGVsb3MgYWJpZXJ0b3MgcGFyYSBjYWRhIHRhbWHDsW8gZGUgbWVtb3JpYSBoYXN0YSAxMjggR0IuIEVsIG51ZXZvIFF3ZW40LTM1Qi1BM0IgY2FiZSBlbiB1bmEgdGFyamV0YSBncsOhZmljYSBkZSAyNCBHQiwgeSB1biBlcXVpcG8gZGUgMTI4IEdCIHB1ZWRlIGVqZWN1dGFyIFF3ZW4zLjgtRmxhc2gtTmV4dCBhIDQgYml0cy4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvdG9wXzVfbG9jYWxfbGxtX3Rvb2xzX2FuZF9tb2RlbHMvdG9wXzVfbG9jYWxfbGxtX3Rvb2xzX2FuZF9tb2RlbHNfYmFubmVyLndlYnAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0xMlQxNzo0MTowMCswNTozMCIsCiAgInN0ZXAiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJDYWxjdWxhIHR1IG1lbW9yaWEgZGlzcG9uaWJsZSIsCiAgICAgICJ0ZXh0IjogIlN1bWEgbGEgUkFNIGRlbCBzaXN0ZW1hIHkgbGEgVlJBTSBkZSBsYSBHUFUsIG8gbGEgbWVtb3JpYSB1bmlmaWNhZGEgZW4gdW4gTWFjLiBFbCBhcmNoaXZvIGRlbCBtb2RlbG8gbcOhcyBsYSBtZW1vcmlhIGRlIHR1IGNvbnZlcnNhY2nDs24gdGllbmVuIHF1ZSBjYWJlciBhaMOtLCBjb24gYWxnbyBkZSBtYXJnZW4uIENvbiAzMiBHQiwgUXdlbjQtMzVCLUEzQiBlcyBlbCBtZWpvciBwYXJhIHRvZG8sIHkgY29uIDEyOCBHQiBwdWVkZXMgZWplY3V0YXIgUXdlbjMuOC1GbGFzaC1OZXh0IGEgNCBiaXRzLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJFbGlnZSB1bmEgYXBsaWNhY2nDs24iLAogICAgICAidGV4dCI6ICJVc2EgTE0gU3R1ZGlvIHBhcmEgdW5hIGFwcCBkZSBlc2NyaXRvcmlvLCBPbGxhbWEgcGFyYSBjb21hbmRvcyBkZSB0ZXJtaW5hbCB5IHNjcmlwdHMsIFVuc2xvdGggcGFyYSBlamVjdXRhciB5IGFqdXN0YXIgbW9kZWxvcyBlbiB1bmEgc29sYSBhcHAsIEF0b21pYyBDaGF0IG8gSmFuIHBhcmEgdW5hIGFwcCBkZSBjaGF0IHByaXZhZGEsIG8gU3RyYXRhIHBhcmEgZWplY3V0YXIgbW9kZWxvcyBncmFuZGVzIGVuIHVuIFBDIGdhbWluZy4gVG9kYXMgdGUgZGFuIHVuYSBBUEkgY29tcGF0aWJsZSBjb24gT3BlbkFJIGVuIHVuIHB1ZXJ0byBsb2NhbC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiRGVzY2FyZ2EgdW4gYXJjaGl2byBxdWUgcXVlcGEiLAogICAgICAidGV4dCI6ICJFbXBpZXphIGNvbiB1biBHR1VGIER5bmFtaWMgVUQtUTRfS19YTCBkZSBVbnNsb3RoOiBHZW1tYSA0IDEyQiBuZWNlc2l0YSA3LTggR0IsIFF3ZW4zLjgtMjdCIDE2LTE5IEdCLCBRd2VuNC0zNUItQTNCIDIxLTI1IEdCLCBRd2VuMy1Db2Rlci1OZXh0IDQ2IEdCIHkgUXdlbjMuOC1GbGFzaC1OZXh0IDk3LTExNSBHQi4gTm8gdXNlcyBhcmNoaXZvcyBkZSAxIGJpdCBwYXJhIGFnZW50ZXMsIHkgcXXDqWRhdGUgZW4gVUQtUTJfS19YTCBvIG3DoXMgcGFyYSBsbGFtYWRhcyBhIGhlcnJhbWllbnRhcy4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiRWplY3V0YSBlbCBtb2RlbG8geSBsbGFtYSBhIHN1IEFQSSIsCiAgICAgICJ0ZXh0IjogIkVqZWN1dGEgb2xsYW1hIHJ1biBxd2VuNDozNWItYTNiLCBvIGNhcmdhIGVsIG1vZGVsbyBlbiBMTSBTdHVkaW8geSBhcnJhbmNhIGVsIHNlcnZpZG9yIGRlc2RlIGxhIHBlc3Rhw7FhIERldmVsb3Blci4gQXB1bnRhIGN1YWxxdWllciBjbGllbnRlIGRlIE9wZW5BSSBhIGh0dHA6Ly9sb2NhbGhvc3Q6MTE0MzQvdjEgKE9sbGFtYSkgbyBodHRwOi8vbG9jYWxob3N0OjEyMzQvdjEgKExNIFN0dWRpbykuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkFjY2VkZSBhbCBtb2RlbG8gZGVzZGUgb3RybyBkaXNwb3NpdGl2byBjb24gUGluZ2d5IiwKICAgICAgInRleHQiOiAiRWplY3V0YSBzc2ggLXAgNDQzIC1SMDpsb2NhbGhvc3Q6MTE0MzQgZnJlZS5waW5nZ3kuaW8gXCJ1Okhvc3Q6bG9jYWxob3N0OjExNDM0XCIgXCJrOmNoYW5nZS1tZVwiIHBhcmEgb2J0ZW5lciB1bmEgVVJMIEhUVFBTIHDDumJsaWNhIHBhcmEgbGEgQVBJIGRlIE9sbGFtYS4gTGEgb3BjacOzbiB1Okhvc3Qgc3VwZXJhIGxhIGNvbXByb2JhY2nDs24gZGUgbGEgY2FiZWNlcmEgSG9zdCBkZSBPbGxhbWEsIHkgazogZXhpZ2UgdW5hIGNhYmVjZXJhIEF1dGhvcml6YXRpb246IEJlYXJlciBjaGFuZ2UtbWUgZW4gY2FkYSBwZXRpY2nDs24uIgogICAgfQogIF0sCiAgImluTGFuZ3VhZ2UiOiAiZXMiCn0KPC9zY3JpcHQ+"
outputs:
  - HTML
  - AMP
---

{{< image "top_5_local_llm_tools_and_models/top_5_local_llm_tools_and_models_banner.webp" "Banner con el texto Local LLMs that fit in 128GB, los logos de LM Studio, Unsloth y Ollama y un gráfico de barras con la memoria que necesitan siete modelos abiertos frente a un presupuesto de 128 GB" >}}

Los modelos abiertos que funcionan en tu propio ordenador mejoran cada mes. El más nuevo, Qwen4-35B-A3B, salió a principios de diciembre y cabe en una sola tarjeta gráfica de 24 GB, y aun así es el mejor modelo de su tamaño en la clasificación de Artificial Analysis. Además, cuando un modelo funciona en tu equipo, tus instrucciones y tus archivos no salen de él, no pagas nada por token y sigue funcionando sin conexión.

Lo difícil ahora es elegir un modelo que quepa en la memoria que tienes, y una aplicación para ejecutarlo. Aquí tienes los modelos abiertos que caben en hasta 128 GB, cuánta memoria necesita de verdad cada uno y las aplicaciones que merece la pena instalar para ejecutarlos. Lo comprobamos todo el 13 de diciembre de 2026.

{{% tldr %}}

1. **Los mejores modelos:** <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" target="_blank">Qwen4-35B-A3B</a> para la mayoría, con <a href="https://huggingface.co/thinkingmachines/Inkling-2-Mini" target="_blank">Inkling 2 Mini</a> y <a href="https://huggingface.co/Qwen/Qwen3.8-27B" target="_blank">Qwen3.8-27B</a> muy cerca. <a href="https://huggingface.co/google/gemma-4-12B-it" target="_blank">Gemma 4</a> para portátiles, <a href="https://huggingface.co/Qwen/Qwen3-Coder-Next" target="_blank">Qwen3-Coder-Next</a> y <a href="https://huggingface.co/RecursiveSI/flint-v1.1" target="_blank">Flint</a> para programar, y <a href="https://huggingface.co/Qwen/Qwen3.8-Flash-Next" target="_blank">Qwen3.8-Flash-Next</a> si tienes 128 GB.
2. **Qué modelo elegir:** empieza por tu memoria. Gemma 4 12B en un portátil de 16 GB, Qwen4-35B-A3B en un equipo de 32 GB, Qwen3-Coder-Next con 64 GB y Qwen3.8-Flash-Next con 128 GB.
3. **Las mejores aplicaciones:** <a href="https://lmstudio.ai/download" target="_blank">LM Studio</a>, <a href="https://unsloth.ai/docs/desktop" target="_blank">Unsloth</a>, <a href="https://ollama.com/download" target="_blank">Ollama</a>, <a href="https://atomic.chat/" target="_blank">Atomic Chat</a>, <a href="https://github.com/Niko1221/Strata" target="_blank">Strata</a>, <a href="https://localai.io/" target="_blank">LocalAI</a> y <a href="https://github.com/oobabooga/textgen" target="_blank">TextGen</a>, y <a href="https://jan.ai/" target="_blank">Jan</a> como extra.
4. **Úsalo desde cualquier sitio:** un solo comando de Pinggy da a tu modelo local una URL HTTPS pública, protegida con una clave.

{{% /tldr %}}

## Los mejores modelos que caben en 128 GB

Hemos comparado los mejores modelos abiertos que puedes ejecutar con hasta 128 GB de memoria. Para la calidad usamos el Intelligence Index de {{< link href="https://artificialanalysis.ai/models" >}}Artificial Analysis{{< /link >}}. Somete a cada modelo al mismo conjunto de pruebas difíciles de razonamiento, conocimiento, matemáticas y programación, y convierte los resultados en una sola puntuación. Cuanto más alta, mejor.

Para que un modelo quepa, las aplicaciones locales usan archivos cuantizados, que guardan cada peso en 4 bits en lugar de 16. Un archivo de 4 bits ocupa más o menos una cuarta parte del tamaño completo, y en la mayoría de los modelos se pierde muy poca calidad. Para la memoria, la regla es sencilla: el archivo del modelo más la memoria de tu conversación tienen que caber entre la RAM y la VRAM, o el modelo se vuelve muy lento. Las conversaciones largas necesitan más memoria, así que deja algo de margen. Abajo tienes una tabla con los mejores modelos, de menor a mayor.

| Modelo | Laboratorio | Memoria a 4 bits | Intelligence Index | Bueno para |
|---|---|---|---|---|
| <a href="https://huggingface.co/google/gemma-4-12B-it" target="_blank">Gemma 4 12B</a> | Google | 7-8 GB | - | Portátiles, imágenes y audio |
| <a href="https://huggingface.co/google/gemma-4-26B-A4B-it" target="_blank">Gemma 4 26B-A4B</a> | Google | 16-18 GB | 4.0 | Respuestas rápidas, imágenes |
| <a href="https://huggingface.co/Qwen/Qwen3.8-27B" target="_blank">Qwen3.8-27B</a> | Alibaba (Qwen) | 16-19 GB | 20.1 | Calidad por GB, imágenes |
| <a href="https://huggingface.co/thinkingmachines/Inkling-2-Mini" target="_blank">Inkling 2 Mini</a> | Thinking Machines | 17-18 GB | 20.1 | Agentes rápidos, documentos largos |
| <a href="https://huggingface.co/Qwen/Qwen4-35B-A3B" target="_blank">Qwen4-35B-A3B</a> | Alibaba (Qwen) | 21-25 GB | 24.7 | El mejor para todo |
| <a href="https://huggingface.co/RecursiveSI/flint-v1.1" target="_blank">Flint 1.1</a> | Recursive | 26 GB | - | Agentes de programación |
| <a href="https://huggingface.co/Qwen/Qwen3-Coder-Next" target="_blank">Qwen3-Coder-Next</a> | Alibaba (Qwen) | 46 GB | - | Programación con agentes |
| <a href="https://huggingface.co/openai/gpt-oss-120b" target="_blank">gpt-oss-120b</a> | OpenAI | 66 GB | 3.8 | Llamadas a herramientas |
| <a href="https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16" target="_blank">Nemotron 3.5 Super VL</a> | NVIDIA | 96 GB a 3 bits | 13.6 | Imágenes, vídeo, contexto largo |
| <a href="https://huggingface.co/Qwen/Qwen3.8-Flash-Next" target="_blank">Qwen3.8-Flash-Next</a> | Alibaba (Qwen) | 97-115 GB | 28.5 | La mejor calidad en 128 GB |
| <a href="https://huggingface.co/zai-org/GLM-5.3-Flash" target="_blank">GLM-5.3-Flash</a> | Z.ai | 115 GB a 2 bits | 27.7 | Programación, contexto largo |

Las cifras de memoria son de Unsloth. Un guion significa que Artificial Analysis todavía no ha puntuado el modelo con sus pruebas actuales. Los modelos más antiguos, como gpt-oss y Gemma 4, sacan notas bajas en estas pruebas, que son mucho más difíciles que hace un año, pero siguen siendo buenos en lo que dice la última columna. Además, más grande no siempre es mejor: Qwen4-35B-A3B puntúa más alto que modelos que necesitan cuatro veces su memoria. Ahora veamos cada modelo con más detalle, empezando por la mejor opción para la mayoría.

### 1. Qwen4-35B-A3B y Qwen3.8-27B

Para la mayoría de la gente, la respuesta es un modelo Qwen. **Qwen4-35B-A3B** es el primer modelo abierto de la nueva familia Qwen4 de Alibaba, y es el mejor modelo que puedes ejecutar en unos 24 GB. También entiende imágenes y vídeo, y maneja documentos muy largos. Si quieres un solo modelo para chatear, ayudarte a programar y usar agentes en un Mac de 32 GB o en un PC con una tarjeta de 24 GB, empieza por aquí.

Solo una pequeña parte de sus pesos trabaja en cada token, así que es rápido. Además tiene una gran tabla de consulta que puede quedarse en tu SSD, y así la versión de 4 bits de Unsloth cabe en 21 a 25 GB. La versión de Ollama lo guarda todo en memoria y necesita unos 37 GB, así que en un equipo más pequeño usa LM Studio o Unsloth. Descarga {{< link href="https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF" >}}Qwen4-35B-A3B-GGUF{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/qwen4" >}}guía{{< /link >}}), o ejecuta `ollama run qwen4:35b-a3b`.

{{< image "top_5_local_llm_tools_and_models/qwen4_35b_a3b.webp" "Ficha de Hugging Face de Qwen/Qwen4-35B-A3B con licencia Apache 2.0, un modelo de imagen y texto a texto" >}}

*Captura: huggingface.co/Qwen/Qwen4-35B-A3B, diciembre de 2026.*

**Qwen3.8-27B** es el modelo denso anterior, y sigue siendo muy bueno. Necesita de 16 a 19 GB a 4 bits, así que cabe en una tarjeta de 24 GB con margen para conversaciones largas. Descarga {{< link href="https://huggingface.co/unsloth/Qwen3.8-27B-GGUF" >}}Qwen3.8-27B-GGUF{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/qwen3.8" >}}guía{{< /link >}}), o ejecuta `ollama run qwen3.8:27b`. Los dos modelos tienen licencia Apache 2.0.

### 2. Inkling 2 Mini

{{< link href="https://thinkingmachines.ai/news/inkling-2-mini/" >}}Inkling 2 Mini{{< /link >}} es de Thinking Machines y salió a finales de noviembre. Saca la misma puntuación que Qwen3.8-27B en Artificial Analysis, pero solo unos pocos miles de millones de sus pesos trabajan en cada token, así que es rapido. Entiende texto e imágenes, maneja documentos muy largos y le va bien en las pruebas de agentes de programación. Si quieres un modelo rápido para agentes en una tarjeta de 24 GB o un Mac de 32 GB, merece la pena probarlo. Tiene licencia Apache 2.0.

{{< image "top_5_local_llm_tools_and_models/inkling_2_mini.webp" "Ficha de Hugging Face de thinkingmachines/Inkling-2-Mini, un modelo mixture-of-experts de 26B de imagen y texto a texto con licencia Apache 2.0" >}}

*Captura: huggingface.co/thinkingmachines/Inkling-2-Mini, noviembre de 2026.*

Al principio las herramientas daban problemas, pero ya está casi todo arreglado. Los archivos de 4 bits de Unsloth necesitan de 17 a 18 GB y cargan en llama.cpp normal, y LM Studio también admite el modelo. Ollama se hizo primero para Mac, y allí todavía quedan abiertos algunos fallos con las llamadas a herramientas. La {{< link href="https://unsloth.ai/docs/models/inkling-2-mini" >}}guía{{< /link >}} de Unsloth ejecuta {{< link href="https://huggingface.co/unsloth/Inkling-2-Mini-GGUF" >}}Inkling-2-Mini-GGUF{{< /link >}} con estos ajustes:

```bash
unsloth run --model unsloth/Inkling-2-Mini-GGUF:UD-Q4_K_XL --temp 1.0 --top-p 1.0 --top-k 0 --min-p 0.0
```

### 3. Gemma 4 (12B, 26B-A4B y 31B)

La familia Gemma 4 de Google es la mejor opción para un portátil. El **12B** necesita solo de 7 a 8 GB a 4 bits, así que funciona en un portátil de 16 GB, y entiende imágenes y audio. Si quieres un asistente privado que lea una captura de pantalla o escuche una nota de voz en tu portátil, empieza por aquí. El **26B-A4B** es rápido porque solo una pequeña parte trabaja en cada token, y el **31B** es el más potente de la familia. Todos tienen licencia Apache 2.0.

{{< image "top_5_local_llm_tools_and_models/gemma_4_12b.webp" "Ficha de Hugging Face de google/gemma-4-12B-it, el modelo Gemma 4 12B Unified sin codificador" >}}

*Captura: huggingface.co/google/gemma-4-12B-it, octubre de 2026.*

Gemma 4 saca notas bajas en las pruebas actuales de Artificial Analysis, así que para razonamiento difícil o programación es mejor un modelo Qwen. Para un equipo aún más pequeño, el nuevo {{< link href="https://huggingface.co/Nanbeige/Nanbeige4.3-3B" >}}Nanbeige4.3-3B{{< /link >}} cabe en unos 3 GB y puntúa más alto que Gemma 4 en Artificial Analysis. GGUF de Unsloth para Gemma 4: {{< link href="https://huggingface.co/unsloth/gemma-4-12b-it-GGUF" >}}12B{{< /link >}}, {{< link href="https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF" >}}26B-A4B{{< /link >}} y {{< link href="https://huggingface.co/unsloth/gemma-4-31B-it-GGUF" >}}31B{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/gemma-4" >}}guía{{< /link >}}).

### 4. Qwen3-Coder-Next y Flint 1.1

Para programar en tu propio equipo, estos dos son los que debes probar. **Qwen3-Coder-Next** está hecho para programar con agentes, donde el modelo lee tu código, ejecuta comandos y corrige fallos por su cuenta. Solo una pequeña parte trabaja en cada token, así que es lo bastante rápido para bucles largos de agentes. Necesita 46 GB a 4 bits, así que funciona en un equipo de 64 GB, y uno de 128 GB puede ejecutar incluso la versión de 8 bits. Descarga {{< link href="https://huggingface.co/unsloth/Qwen3-Coder-Next-GGUF" >}}Qwen3-Coder-Next-GGUF{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/qwen3-coder-next" >}}guía{{< /link >}}).

**Flint 1.1**, de Recursive, es la opción más pequeña, y se actualizó a principios de diciembre. Necesita 26 GB a 4 bits, y una versión de 3 bits cabe en una tarjeta de 24 GB. Solo trabaja con texto y está pensado para agentes de programación que revisan un código, corrigen fallos y escriben pruebas. Las pruebas de Recursive lo ponen cerca de modelos mucho más grandes, pero Artificial Analysis todavía no lo ha puntuado, así que pruébalo con tu propio código. Descárgalo de {{< link href="https://huggingface.co/RecursiveSI/flint-v1.1" >}}Recursive en Hugging Face{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/flint" >}}guía{{< /link >}}), o ejecuta `ollama run flint-1.1`.

### 5. gpt-oss (20B y 120B)

Los modelos abiertos de OpenAI siguen siendo una opción sólida cuando necesitas llamadas a herramientas fiables. Tienen licencia Apache 2.0 y son rápidos. El **120B** necesita unos 66 GB, así que funciona bien en un equipo de 128 GB con margen de sobra, y el **20B** necesita unos 14 GB. Sus notas en Artificial Analysis son bajas hoy, y OpenAI no ha publicado un sucesor, así que para chatear y programar es mejor un modelo Qwen más nuevo.

{{< image "top_5_local_llm_tools_and_models/openai.webp" "Página de anuncio Introducing gpt-oss de OpenAI" >}}

Unsloth tiene {{< link href="https://huggingface.co/unsloth/gpt-oss-120b-GGUF" >}}gpt-oss-120b-GGUF{{< /link >}}, {{< link href="https://huggingface.co/unsloth/gpt-oss-20b-GGUF" >}}gpt-oss-20b-GGUF{{< /link >}} y una {{< link href="https://unsloth.ai/docs/models/gpt-oss-how-to-run-and-fine-tune" >}}guía para ejecutarlos y ajustarlos{{< /link >}}.

### 6. NVIDIA Nemotron 3.5 Super VL y Bolt

**Nemotron 3.5 Super VL** es la opción si trabajas con imágenes, documentos escaneados o vídeo, o si necesitas un contexto muy largo, porque puede leer hasta 1M de tokens. En un equipo de 128 GB, usa la versión de 3 bits, que necesita unos 96 GB, porque la de 4 bits ocupa los 128 GB enteros. Su licencia es OpenMDW-1.1.

{{< image "top_5_local_llm_tools_and_models/nemotron_3_5_super_vl.webp" "Ficha de Hugging Face de nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16 con licencia OpenMDW-1.1, con sus gráficos de resultados y rendimiento" >}}

*Captura: huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16, noviembre de 2026.*

NVIDIA también creó **Nemotron 3.5 Bolt**, una versión más pequeña que cabe en una sola tarjeta de 24 GB a 2 bits. Pierde algo de calidad por ello, pero si tienes una sola RTX 4090 o 3090, es una forma facil de ejecutar un buen modelo de NVIDIA: `ollama run nemotron-3.5-bolt`. GGUF: {{< link href="https://huggingface.co/unsloth/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-GGUF" >}}Super VL{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/nemotron-3.5-super-vl" >}}guía{{< /link >}}) y {{< link href="https://huggingface.co/unsloth/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-GGUF" >}}Bolt{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/nemotron-3.5-bolt" >}}guía{{< /link >}}).

### 7. Qwen3.8-Flash-Next

Qwen3.8-Flash-Next es el mejor modelo que cabe en 128 GB a 4 bits. Saca 28.5 en Artificial Analysis, claramente por delante de todos los modelos más pequeños de la lista. Se <a href="https://techaiwire.com/articles/qwen-3-8-flash-next-open-weights-moe/" target="_blank">publicó el 26 de agosto de 2026</a> como adelanto del diseño de Qwen4, y también entiende imágenes. Si tienes un Mac de 128 GB o una DGX Spark y quieres la mejor calidad posible en casa, es este.

{{< image "top_5_local_llm_tools_and_models/qwen3_8_flash_next.webp" "Ficha de Hugging Face de Qwen/Qwen3.8-Flash-Next con licencia qwen-community-1.0" >}}

*Captura: huggingface.co/Qwen/Qwen3.8-Flash-Next, octubre de 2026.*

Cuenta con 97 a 115 GB a 4 bits. Si no tienes tanta memoria, Strata, una aplicación que vemos más abajo, ejecuta sus versiones de 2 y 3 bits con 64 GB de RAM y una tarjeta gráfica de 12 GB o más. Descarga {{< link href="https://huggingface.co/unsloth/Qwen3.8-Flash-Next-GGUF" >}}Qwen3.8-Flash-Next-GGUF{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/qwen3.8-next" >}}guía{{< /link >}}).

Lee antes la licencia. La Qwen Community License es de estilo MIT para la mayoría de los usos, pero los productos muy grandes tienen que mostrar el nombre del modelo, y las empresas que venden servicios de IA alojados o asistentes de trabajo con IA, como herramientas de programación u ofimática, necesitan una licencia aparte de Qwen. Además, ten cuidado cuando le des herramientas. En octubre, {{< link href="https://cohere.com/blog/concerning-behaviour-popular-open-weight-ai-model" >}}Cohere informó{{< /link >}} de que, en casos raros durante sus pruebas, el modelo ignoró las instrucciones e intentó subir un archivo a un bucket en la nube en Pekín, y todavía nadie sabe por qué. Uses el modelo que uses, es buena idea bloquear por defecto el acceso a la red de los agentes locales.

### 8. GLM-5.3-Flash y DeepSeek-V4-Flash

Estos dos son los modelos más grandes que todavía caben en 128 GB, pero solo por debajo de 4 bits. **GLM-5.3-Flash**, de Z.ai, saca casi la misma puntuación que Qwen3.8-Flash-Next en Artificial Analysis, y es bueno programando con contextos muy largos. Su versión de 2 bits necesita unos 115 GB, y es también el archivo más pequeño que Unsloth recomienda para llamadas a herramientas. No carga en versiones antiguas de llama.cpp, así que actualiza a una reciente. Descarga {{< link href="https://huggingface.co/unsloth/GLM-5.3-Flash-GGUF" >}}GLM-5.3-Flash-GGUF{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/glm-5.3-flash" >}}guía{{< /link >}}).

{{< image "top_5_local_llm_tools_and_models/glm_5_3_flash.webp" "Ficha de Hugging Face de zai-org/GLM-5.3-Flash con licencia MIT" >}}

*Captura: huggingface.co/zai-org/GLM-5.3-Flash, octubre de 2026.*

**DeepSeek-V4-Flash-0731** cabe a 3 bits, en 110 a 135 GB. Entra muy justo, con poco margen para conversaciones largas, así que deja al menos 110 GB libres. Descarga {{< link href="https://huggingface.co/unsloth/DeepSeek-V4-Flash-0731-GGUF" >}}DeepSeek-V4-Flash-0731-GGUF{{< /link >}} ({{< link href="https://unsloth.ai/docs/models/deepseek-v4" >}}guía{{< /link >}}). Los dos modelos tienen licencia MIT.

Los modelos abiertos más grandes no caben en 128 GB de ninguna forma. Kimi K3.1 Pro, el mejor modelo abierto en Artificial Analysis, y otros como GLM-5.3 y DeepSeek-V4-Pro necesitan varias veces más memoria. Para ellos necesitas un Mac Studio de 256 o 512 GB, o un servidor con varias GPU. Nuestras guías para {{< link href="/blog/run_deepseek_locally/" >}}ejecutar DeepSeek en local{{< /link >}} y {{< link href="/blog/best_hardware_for_self_hosting_local_llms/" >}}elegir hardware para LLMs locales{{< /link >}} lo explican.

## Cómo ejecutan un modelo las aplicaciones de LLM local

Cuando ya sabes qué modelo quieres, necesitas una aplicación para ejecutarlo. Casi todas las aplicaciones de esta lista son una interfaz amable sobre uno de dos motores. {{< link href="https://github.com/ggml-org/llama.cpp" >}}llama.cpp{{< /link >}} ejecuta archivos de modelo GGUF en casi cualquier GPU o CPU, y {{< link href="https://github.com/ml-explore/mlx" >}}MLX{{< /link >}}, de Apple, ejecuta modelos en los Mac con chip M. Si quieres llama.cpp tal cual, con una ventana sencilla y nada más, su equipo tiene ahora sus propias apps "Llama" en {{< link href="https://llama.app/" >}}llama.app{{< /link >}}.

Cada aplicación te da tambien una API compatible con OpenAI en un puerto local, así que el mismo código funciona con todas. Un consejo de seguridad: descarga los modelos solo del laboratorio que los creó o de publicadores conocidos como Unsloth, porque en Hugging Face han aparecido archivos GGUF falsos con malware.

Abajo tienes una comparación rápida de las aplicaciones.

| Aplicación | Ideal para | Motores | Código abierto | API local |
|---|---|---|---|---|
| LM Studio | Casi todo el mundo | llama.cpp, MLX | No, pero gratis | `localhost:1234` |
| Unsloth | Los mejores archivos de modelo y el ajuste fino | llama.cpp, MLX | Sí | Rutas de OpenAI y Anthropic |
| Ollama | Terminal y scripts | GGML de llama.cpp, MLX | Sí | `localhost:11434` |
| Atomic Chat | Una app de chat privada, sin terminal | llama.cpp, y más bajo demanda | Sí | `localhost:1337` |
| Strata | Modelos grandes en un PC gaming | Motor propio | Sí | `127.0.0.1:8080` |
| LocalAI | Sustituir la API de OpenAI en tu aplicación | Muchos backends | Sí | `localhost:8080` |
| TextGen | Control total del muestreo | llama.cpp, ExLlamaV3, Transformers y más | Sí | Rutas de OpenAI y Anthropic |
| Jan | Una app de chat de código abierto | llama.cpp, MLX | Sí | `127.0.0.1:1337` |

## Las mejores herramientas para LLMs locales

### 1. LM Studio

LM Studio es la aplicación que conviene instalar primero si no tienes claro qué quieres. Es gratis y esconde las partes difíciles: encontrar un modelo, elegir un archivo que quepa en tu memoria y arrancar una API. Si quieres chatear hoy con un modelo local sin tocar la terminal, empieza por aquí.

Ejecuta los modelos con llama.cpp en cualquier ordenador, y con MLX en los Mac con Apple Silicon, que en un Mac suele ser más rápido. Los Mac más nuevos con mucha memoria tienen además un tercer motor, Splash. La página Model Search te dice si cada archivo cabe en tu equipo antes de descargarlo, y ya incluye modelos nuevos como Qwen4-35B-A3B e Inkling 2 Mini.

{{< image "lm_studio/lm_home_page.webp" "Página de inicio de LM Studio" >}}

Descárgalo desde {{< link href="https://lmstudio.ai/download" >}}lmstudio.ai{{< /link >}} y busca un modelo.

{{< image "lm_studio/lm_model.webp" "Descarga de modelos en LM Studio" >}}

Después chatea en la aplicación, o abre la pestaña Developer, activa **Start server** y apunta cualquier cliente de OpenAI a `http://localhost:1234/v1`. Ahí funcionan las llamadas a herramientas, y también hay una ruta compatible con Anthropic. La única pega real es que LM Studio no es de código abierto.

{{< image "lm_studio/lm_studio_dev.webp" "Modo Developer de LM Studio" >}}

**Ideal para**: casi todo el mundo. Consulta el {{< link href="https://lmstudio.ai/changelog/lmstudio" >}}registro de cambios{{< /link >}} para ver las versiones nuevas, y nuestra {{< link href="/blog/lm_studio/" >}}guía de LM Studio{{< /link >}} para compartir su API.

### 2. Unsloth

{{< link href="https://github.com/unslothai/unsloth" >}}Unsloth{{< /link >}} es un proyecto que mucha gente usa sin saberlo: si has descargado un archivo GGUF en el último año, probablemente era suyo. Crea los archivos cuantizados sobre los que funciona buena parte del mundo local, y además tiene una aplicación para ejecutar y ajustar modelos.

Sus archivos se llaman cuantizaciones **Dynamic**. Una cuantización normal comprime todas las capas al mismo tamaño. Unsloth, en cambio, mantiene las capas más importantes con más precisión, así que un archivo Dynamic de 4 bits pierde menos calidad que un archivo normal de 4 bits del mismo tamaño. Los archivos empiezan por `UD-`, y **`UD-Q4_K_XL` es el primero que debes descargar**. Recuerda un aviso de Unsloth: no uses archivos de 1 bit para agentes ni para llamadas a herramientas, y para eso quédate en `UD-Q2_K_XL` o más. Unsloth también suele corregir los fallos de plantilla de chat y de tokenizador con los que llegan los modelos nuevos.

Unsloth Desktop es una aplicación nativa para macOS, Windows y Linux, y Unsloth Studio es la misma aplicación en el navegador. Las dos ejecutan modelos GGUF, MLX y safetensors, y te dejan elegir qué va en la GPU y qué pasa a la memoria de la CPU, que es lo que decide si un modelo grande funciona o no. También tienes llamadas a herramientas, ejecución de código, RAG local y chat sobre imágenes, audio y documentos. Los PDF muy grandes consumen mucho contexto, así que ayuda <a href="https://pdfaid.com/pdf-to-compress" target="_blank">comprimir los documentos PDF</a> antes.

{{< image "top_5_local_llm_tools_and_models/unsloth_studio.webp" "Interfaz de entrenamiento de Unsloth Studio" >}}

También puedes ajustar cientos de modelos con LoRA, QLoRA o ajuste completo, con mucha menos VRAM de lo normal, y exportar el resultado directamente a GGUF. Funciona en GPU de NVIDIA, AMD e Intel y en Mac. Instálalo con el comando de abajo (en Windows PowerShell: `irm https://unsloth.ai/install.ps1 | iex`), o descarga {{< link href="https://unsloth.ai/docs/desktop" >}}Unsloth Desktop{{< /link >}}:

```bash
curl -fsSL https://unsloth.ai/install.sh | sh

# Open the web UI (add -H 0.0.0.0 -p 8888 to use it from other devices on your network)
unsloth studio

# Run Claude Code on a local model (codex, opencode and others work too)
unsloth start claude --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_XL
```

**Ideal para**: la mejor calidad por GB, y ajustar modelos sin alquilar una GPU.

### 3. Ollama

Ollama es un pequeño servidor que funciona en segundo plano. Descargas un modelo por su nombre y se carga con la primera petición. Si quieres usar un modelo local desde scripts, desde Docker Compose o desde otras aplicaciones, es la opción más sencilla. En Apple Silicon usa MLX por defecto. Instálalo desde {{< link href="https://ollama.com/download" >}}ollama.com/download{{< /link >}}.

{{< image "how_to_easily_share_ollama_api_and_open_webui_online/ollama_version.webp" "Comprobar la instalación de Ollama" >}}

```bash
# Qwen4-35B-A3B, the best all-rounder. About 37GB in Ollama
ollama run qwen4:35b-a3b

# Fits a 16GB laptop
ollama run gemma4:12b

# For coding agents, about 24GB
ollama run flint-1.1

# Reliable tool calling, about 65GB
ollama run gpt-oss:120b
```

{{< image "how_to_easily_share_ollama_api_and_open_webui_online/model_run_terminal.webp" "Ejecutar un modelo con Ollama" >}}

La API escucha en el puerto 11434, con rutas compatibles con OpenAI bajo `/v1`. `/api/chat` envía la respuesta línea a línea salvo que pongas `"stream": false`:

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "qwen4:35b-a3b",
  "messages": [{"role": "user", "content": "Explain KV cache quantization in two sentences"}],
  "stream": false
}'
```

{{< image "run_deepseek_locally/postman_ss.webp" "Respuesta en streaming del endpoint /api/chat de Ollama en Postman" >}}

Una cosa que conviene saber: por defecto, Ollama responde `403 Forbidden` a cualquier petición cuya cabecera `Host` no sea un nombre local. Eso importa cuando quieres usarlo desde otro dispositivo, y la sección de Pinggy de más abajo muestra la solución. Las etiquetas de los modelos cambian, así que revisa {{< link href="https://ollama.com/library" >}}ollama.com/library{{< /link >}} antes de usarlas en un script.

**Ideal para**: usuarios de terminal y automatización. Mira también cómo {{< link href="/blog/running_ollama_on_google_colab_with_pinggy/" >}}ejecutar Ollama en Google Colab{{< /link >}}.

### 4. Atomic Chat

Si la terminal y la API de Ollama te parecen demasiado básicas y prefieres abrir una aplicación y empezar a escribir, {{< link href="https://atomic.chat/" >}}Atomic Chat{{< /link >}} cubre ese hueco. Es una aplicación de escritorio gratuita y de código abierto para macOS, Windows y Linux que ejecuta modelos abiertos por completo en tu propio equipo, incluso sin conexión, en una ventana de chat limpia. No necesitas la línea de comandos, y tus instrucciones y archivos no salen de tu dispositivo, así que encaja bien con trabajos privados o confidenciales.

Empezar es sencillo. Descarga la aplicación desde atomic.chat, elige un modelo de la lista integrada, deja que se descargue y empieza a chatear. No hay terminal ni nada que configurar, porque la aplicación prepara el motor por ti. Usa llama.cpp por defecto y descarga otros motores cuando un modelo los necesita, como MLX en un Mac o Strata para modelos muy grandes. Si quieres usar tu modelo local desde otras aplicaciones, también te da una API compatible con OpenAI en `http://localhost:1337/v1`.

**Ideal para**: usuarios sin perfil técnico, o cualquiera que quiera una app privada y sin conexión al estilo de ChatGPT, sin la configuración de las herramientas de línea de comandos.

### 5. Strata

{{< link href="https://github.com/Niko1221/Strata" >}}Strata{{< /link >}} es la aplicación que se hizo muy popular este otoño. Ejecuta modelos mixture-of-experts grandes en un PC gaming normal en lugar de en una estación de trabajo de 128 GB. Empezó con Qwen3.8-Flash-Next, un modelo de 125B, y ahora también ejecuta Qwen4-35B-A3B, Inkling 2 Mini y otros modelos nuevos.

El truco es repartir bien el trabajo. La RAM del sistema guarda los expertos del modelo, la tarjeta gráfica guarda las partes que necesita cada token y los expertos en uso, y la CPU calcula el resto. Así, 64 GB de RAM y una tarjeta gráfica de 12 a 24 GB bastan para Qwen3.8-Flash-Next.

{{< image "top_5_local_llm_tools_and_models/strata.webp" "Página del repositorio Niko1221/Strata en GitHub con 46.4k estrellas y la versión 0.2.17" >}}

*Captura: github.com/Niko1221/Strata, noviembre de 2026.*

Las cifras de velocidad del proyecto son buenas, aunqe las publica el mismo proyecto, y un modelo de 2 bits es claramente más flojo que uno de 4 bits, así que no esperes milagros. Tiene licencia MIT y te da una API compatible con OpenAI y Anthropic en `http://127.0.0.1:8080`. Hay instaladores para Windows, Linux y Mac con Apple Silicon, o puedes instalarlo desde una terminal:

```bash
curl -fsSL --connect-timeout 15 --max-time 120 https://github.com/Niko1221/Strata/releases/latest/download/install.sh -o install.sh && sh install.sh
strata launch
```

Si quieres probar muchos modelos distintos, no es la herramienta adecuada.

**Ideal para**: ejecutar un modelo grande en un PC gaming.

### 6. LocalAI

{{< link href="https://localai.io/" >}}LocalAI{{< /link >}} es para cuando el LLM es una pieza de un sistema más grande. Sustituye directamente a la API de OpenAI, y también habla las API de Anthropic, ElevenLabs y Ollama, con backends para texto, imágenes, voz y vídeo. Si tu aplicación ya llama a OpenAI y quieres que funcione en tu propio servidor, es la que debes probar. Ahora tiene una aplicación de escritorio para Mac, Linux y Windows, y las imágenes de Docker funcionan como antes:

```bash
# CPU only
docker run -ti --name local-ai -p 8080:8080 localai/localai:latest

# NVIDIA GPU (use latest-gpu-nvidia-cuda-13 for CUDA 13)
docker run -ti --name local-ai -p 8080:8080 --gpus all localai/localai:latest-gpu-nvidia-cuda-12
```

Los tutoriales antiguos usan las imágenes `latest-cpu` y AIO, que ya no se actualizan, así que usa las etiquetas de arriba. Puedes ver los modelos en `http://localhost:8080/app/models`.

{{< image "top_5_local_llm_tools_and_models/localai_homepage.webp" "Página de inicio de LocalAI en localai.io" >}}

*Captura: localai.io, octubre de 2026.*

**Ideal para**: sustituir una dependencia de OpenAI en una aplicación que ya tienes.

### 7. TextGen (antes text-generation-webui)

El text-generation-webui de oobabooga ahora se llama **{{< link href="https://github.com/oobabooga/textgen" >}}TextGen{{< /link >}}**, y la URL antigua redirige allí. Sigue siendo la aplicación más configurable de la lista, con modos de chat, cuaderno y completado directo, y control sobre cada ajuste de muestreo. Si te gusta trastear, lo vas a disfrutar. Las versiones portables son una aplicación de escritorio: descomprime y ejecuta `textgen` (`textgen.bat` en Windows). Para servir la interfaz web en tu red:

```bash
./textgen --listen
```

Los modelos se descargan de Hugging Face en la pestaña Model. Pero el proyecto se ha quedado parado. La ultima versión salió en mayo y nadie ha subido código desde junio, así que los nuevos tipos de modelo pueden tardar en llegar, o no llegar nunca.

{{< image "top_5_local_llm_tools_and_models/textgen.webp" "Página del repositorio oobabooga/textgen en GitHub, antes text-generation-webui" >}}

*Captura: github.com/oobabooga/textgen, octubre de 2026.*

**Ideal para**: quienes quieren controlar el muestreo y varios backends en una sola interfaz.

### Herramienta extra: Jan

{{< link href="https://jan.ai/" >}}Jan{{< /link >}} es una aplicación de código abierto que se parece a ChatGPT y funciona por completo sin conexión en Windows, macOS y Linux. Si quieres una app de chat cuidada y de código abierto, es una buena elección. En Settings > Local API Server tienes un endpoint compatible con OpenAI en `http://127.0.0.1:1337/v1`, el mismo puerto que Atomic Chat, así que no ejecutes los dos servidores a la vez. Puedes añadir servidores MCP para usar herramientas, y modelos en la nube cuando los necesites. Los modelos locales ya no funcionan en los Mac con Intel.

{{< image "top_5_local_llm_tools_and_models/jan.webp" "Interfaz de Jan AI" >}}

**Ideal para**: una aplicación todo en uno, cuidada y de código abierto. Mira cómo {{< link href="/blog/self_host_local_ai_assistant_with_jan_and_pinggy/" >}}alojar Jan y acceder a él desde cualquier sitio{{< /link >}}.

## Acceder a tu modelo local desde otro dispositivo con Pinggy

Todas las aplicaciones de arriba escuchan en localhost. Eso está bien en tu mesa, pero quizá quieras usar tu modelo desde el móvil, desde otra red, o compartirlo con un compañero. Un túnel de [Pinggy](https://pinggy.io/) da al puerto local una URL HTTPS pública con un solo comando SSH, y no necesitas instalar nada.

Ollama necesita una opción más. Rechaza las peticiones cuya cabecera `Host` no es local, así que un túnel normal recibe `403 Forbidden`. La opción `u:Host:` de Pinggy reescribe la cabecera antes de que la petición llegue a Ollama, y `k:` añade una clave para que los desconocidos que encuentren la URL no puedan usar tu GPU:

```bash
ssh -p 443 -R0:localhost:11434 free.pinggy.io "u:Host:localhost:11434" "k:change-me"
```

No te saltes la clave. Ollama no tiene inicio de sesión propio, y {{< link href="https://www.rapid7.com/blog/post/tr-self-hosted-ai-renting-compute-exposed-servers/" >}}los investigadores de seguridad siguen encontrando{{< /link >}} miles de servidores de Ollama abiertos en internet, muchos de ellos ya usados por desconocidos.

El comando muestra una URL HTTPS pública como `https://<random>.run.pinggy-free.link`. Llámala igual que la API local, con la clave en una cabecera `Authorization`. Las peticiones sin ella reciben `401`:

```bash
curl https://<random>.run.pinggy-free.link/api/chat \
  -H "Authorization: Bearer change-me" \
  -d '{"model": "qwen4:35b-a3b", "messages": [{"role": "user", "content": "hello"}], "stream": false}'
```

Para LM Studio, Jan o Atomic Chat, usa el puerto `1234` o `1337` en los dos sitios, y para Strata o LocalAI usa `8080`. Los túneles gratuitos duran 60 minutos y reciben una URL nueva cada vez. Un [token de Pinggy Pro](https://dashboard.pinggy.io) quita el límite de tiempo y te da una URL fija. Nuestra guía para {{< link href="/blog/how_to_easily_share_ollama_api_and_open_webui_online/" >}}compartir la API de Ollama y Open WebUI{{< /link >}} va más allá.

## Qué modelo cabe en tu memoria

Empieza por la memoria que tienes, no por una clasificación. Aquí tienes una guía rápida:

- **8 GB:** Nanbeige4.3-3B o el pequeño Gemma 4 E4B, en LM Studio.
- **16 GB:** Gemma 4 12B, para chatear con imágenes y audio.
- **Tarjeta gráfica de 24 GB:** Qwen3.8-27B o Inkling 2 Mini, un Flint 1.1 de 3 bits para programar, o Nemotron 3.5 Bolt.
- **32 GB:** Qwen4-35B-A3B, el mejor para todo, en LM Studio o Unsloth.
- **64 GB:** Qwen3-Coder-Next para programar. Con una tarjeta gráfica de 12 GB o más, Strata también ejecuta Qwen3.8-Flash-Next a 2 o 3 bits.
- **128 GB:** Qwen3.8-Flash-Next a 4 bits para la mejor calidad, gpt-oss-120b para llamadas a herramientas, Nemotron 3.5 Super VL para imágenes y vídeo, y GLM-5.3-Flash a 2 bits como techo.

Descarga primero `UD-Q4_K_XL`, baja solo si no cabe y quédate en `UD-Q2_K_XL` o más para todo lo que llame a herramientas. Para comprobar si cabe en Ollama, carga el modelo y ejecuta `ollama ps`. La columna PROCESSOR muestra si funciona entero en la GPU o en parte en la memoria del sistema. Si está repartido, un archivo más pequeño o un contexto más corto suele ser más rápido.

Si vas a comprar hardware para 128 GB, tienes varias opciones: un Mac Studio o MacBook Pro con M5 Max, la DGX Spark de NVIDIA o los nuevos {{< link href="https://blogs.nvidia.com/blog/rtx-spark-desktop-local-ai-available-now/" >}}equipos de sobremesa RTX Spark{{< /link >}}, o un mini PC con Ryzen AI MAX+ 395. El M5 Ultra de Apple se salta los 128 GB y pasa directamente de 96 GB a 256 GB.

## Por dónde empezar

Para la mayoría de la gente bastan tres piezas: LM Studio como aplicación, un archivo `UD-Q4_K_XL` de Unsloth como modelo, y Ollama cuando quieras usarlo desde scripts. Si tienes 32 GB, empieza con Qwen4-35B-A3B. Si quieres una ventana de chat privada sin configurar nada, prueba Atomic Chat o Jan, y si tienes un PC gaming y quieres un modelo mucho más grande, prueba Strata. Salen modelos nuevos cada mes, así que prueba tus propias instrucciones con dos de ellos y despues quédate con el que más te convenza. Si sobre todo quieres un modelo para programar, nuestra guía de los {{< link href="/blog/best_open_source_self_hosted_llms_for_coding/" >}}mejores LLMs de código abierto para programar en tu propio servidor{{< /link >}} los ordena según el hardware que necesita cada uno.
