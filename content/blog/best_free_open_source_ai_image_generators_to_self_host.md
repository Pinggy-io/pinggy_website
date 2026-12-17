---
title: "The 6 Best Open-Weight AI Image Models to Self-Host in 2027"
description: "We rank the six best open-weight AI image models by blind-vote scores, show what each one is good at and how much GPU memory it needs. Ming-Image-0.2-Design leads, and FLUX 3 Image Klein runs on an 8 GB card."
date: 2025-08-28T14:15:25+05:30
lastmod: 2026-12-16T18:30:00+05:30
draft: false
tags: ["AI Image Generation", "self-hosted", "open source", "Machine Learning"]
og_image: "images/best_free_open_source_ai_image_generators/best_free_open_source_ai_image_generators_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIlRoZSA2IEJlc3QgT3Blbi1XZWlnaHQgQUkgSW1hZ2UgTW9kZWxzIHRvIFNlbGYtSG9zdCBpbiAyMDI3IiwKICAiZGVzY3JpcHRpb24iOiAiV2UgcmFuayB0aGUgc2l4IGJlc3Qgb3Blbi13ZWlnaHQgQUkgaW1hZ2UgbW9kZWxzIGJ5IGJsaW5kLXZvdGUgc2NvcmVzLCBzaG93IHdoYXQgZWFjaCBvbmUgaXMgZ29vZCBhdCBhbmQgaG93IG11Y2ggR1BVIG1lbW9yeSBpdCBuZWVkcy4gTWluZy1JbWFnZS0wLjItRGVzaWduIGxlYWRzLCBhbmQgRkxVWCAzIEltYWdlIEtsZWluIHJ1bnMgb24gYW4gOCBHQiBjYXJkLiIsCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNS0wOC0yOFQxNDoxNToyNSswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTE2VDE4OjMwOjAwKzA1OjMwIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2Jlc3RfZnJlZV9vcGVuX3NvdXJjZV9haV9pbWFnZV9nZW5lcmF0b3JzL2Jlc3RfZnJlZV9vcGVuX3NvdXJjZV9haV9pbWFnZV9nZW5lcmF0b3JzX2Jhbm5lci53ZWJwIiwKICAiYXJ0aWNsZVNlY3Rpb24iOiBbCiAgICAiVGVjaG5vbG9neSIsCiAgICAiQUkgVG9vbHMiLAogICAgIlNlbGYtSG9zdGluZyIKICBdLAogICJrZXl3b3JkcyI6IFsKICAgICJvcGVuLXdlaWdodCBpbWFnZSBtb2RlbHMiLAogICAgInNlbGYtaG9zdGVkIEFJIGltYWdlIGdlbmVyYXRpb24iLAogICAgImltYWdlIG1vZGVsIFZSQU0gcmVxdWlyZW1lbnRzIiwKICAgICJBcnRpZmljaWFsIEFuYWx5c2lzIGltYWdlIGFyZW5hIiwKICAgICJMTUFyZW5hIHRleHQtdG8taW1hZ2UiLAogICAgIk1pbmctSW1hZ2UtMC4yLURlc2lnbiIsCiAgICAiTWluaU1heCBIMy1JbWFnZSIsCiAgICAiUXdlbi1JbWFnZS0yLjEiLAogICAgIkZMVVggMyBJbWFnZSBLbGVpbiIsCiAgICAiRmlibyAyLjAiLAogICAgIklkZW9ncmFtIDQuMCIsCiAgICAiSWRlb2dyYW0gNC42IiwKICAgICJDb21meVVJIiwKICAgICJTd2FybVVJIiwKICAgICJGb3JnZSBOZW8iCiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "best_free_open_source_ai_image_generators/best_free_open_source_ai_image_generators_banner.webp" "Ranked chart of the six best open-weight image models by Artificial Analysis Elo, with each lab's logo and the VRAM it needs. Ming-Image-0.2-Design leads at 1,094, ahead of MiniMax H3-Image at 1,065 and Qwen-Image-2.1 at 1,046." >}}

Open image models are getting better every month, and now they produce some amazing results - getting ever so close to the state-of-the-art closed models from a few months back. The best open model, Ming-Image-0.2-Design, scores a respectable 1,094 on the Artificial Analysis leaderboard. And these models are like a superpower if you have a good GPU. You can self-host these models and you do not need to pay anything per image unlike the costly APIs. Also, your prompts never leave your machine. Below are the six open models worth your time, what each one is good at, and how much VRAM it really needs. If you'd rather skip the GPU part, a hosted <a href="https://higgsfield.ai/ai-image" target="_blank">AI Image Generator</a> like Higgsfield is the quicker path.

{{% tldr %}}

1. **The ranking:** Ming-Image-0.2-Design is a clear first on Artificial Analysis. Then come MiniMax H3-Image, Qwen-Image-2.1, FLUX 3 Image Klein, Fibo 2.0 and Ideogram 4.0. On LMArena, Qwen-Image-2.1 is the top open model.
2. **Which model to choose:** Ming-Image-0.2 for design work and text. H3-Image for realistic people and photo editing.
3. **8 to 16 GB card:** FLUX 3 Image Klein runs on 8 GB with its INT8 build. Qwen-Image-2.1 fits on 16 GB with INT8 and 4-bit files.
4. **24 GB card:** Ming-Image-0.2 with ComfyUI's INT8 files, Ideogram 4.6 in FP8 or NF4, or H3-Image with GGUF files at 1 megapixel.
5. **No GPU:** A hosted <a href="https://higgsfield.ai/ai-image" target="_blank">AI Image Generator</a> like Higgsfield saves you the setup.

{{% /tldr %}}

## Open-weight image model leaderboard

We have compared the best open-weight image models you can self-host today. The ranking is primarily based on the scores from <a href="https://artificialanalysis.ai/image/leaderboard/text-to-image/open-weights" target="_blank">Artificial Analysis</a>. Artificial Analysis shows people two images made from the same prompt and asks which one they like more. Voters don't know which model made which image. Thousands of these votes turn into an Elo score. <a href="https://arena.ai/leaderboard/image/text-to-image?license=open-source" target="_blank">LMArena</a> does the same thing with different voters and its own scale, wich is why its numbers look higher. We checked both on December 13, 2026. Below is a table with the top 6 open-weight models.

| # | Model | Maker | AA Elo | LMArena | VRAM to run it |
| ---: | --- | --- | ---: | ---: | --- |
| 1 | <a href="https://huggingface.co/inclusionAI/Ming-Image-0.2-Design" target="_blank">Ming-Image-0.2-Design</a> | Ant Group (InclusionAI) | 1,094 | - | 24 GB with INT8 files |
| 2 | <a href="https://huggingface.co/MiniMaxAI/MiniMax-H3-Image" target="_blank">MiniMax H3-Image</a> | MiniMax | 1,065 | 1,200 | 80 GB+ at 2K, 24 GB with GGUF at 1 MP |
| 3 | <a href="https://huggingface.co/Qwen/Qwen-Image-2.1" target="_blank">Qwen-Image-2.1</a> | Alibaba (Qwen) | 1,046 | 1,227 | 16 GB with INT8 and 4-bit files |
| 4 | <a href="https://huggingface.co/black-forest-labs/flux-3-image-klein" target="_blank">FLUX 3 Image Klein</a> | Black Forest Labs | 1,038 | - | 8 GB with INT8 |
| 5 | <a href="https://huggingface.co/briaai/Fibo-2.0-dev" target="_blank">Fibo 2.0 Dev</a> | Bria | 1,035 | - | ~32 GB |
| 6 | <a href="https://huggingface.co/ideogram-ai/ideogram-4-nf4" target="_blank">Ideogram 4.0</a> and <a href="https://huggingface.co/ideogram-ai/Ideogram-4.6-dev" target="_blank">4.6</a> | Ideogram | 1,024 | 1,197 | 24 GB with NF4 files |

Don't read too much into small gaps. Qwen-Image-2.1, FLUX 3 Image Klein and Fibo 2.0 are so close that thier order could change with the next batch of votes, so treat them as a tie. The top is a different story, and Ming-Image-0.2 is clearly ahead of H3-Image. A dash in the LMArena column means LMArena hasn't added the model yet, and a ~ in the VRAM column is our own estimate from the file sizes.

You can check the example images from the respective webpages of the models. But depending on your use case, some models may be better than others. We explore that below.

## What each model is best at

One overall score hides a lot. Each model might be better at some tasks than others, such as text, product photos or human anatomy. And an image model is not only about turning a prompt into an image. You may want to design websites and app screens, or edit an image to fix a small issue, such as removing noise or removing an unwanted crowd to get a clean shot. The table below shows which model did best at each task on Artificial Analysis. Portraits come from LMArena, which rates them on their own.

| What you want to make | Best | Close behind |
| --- | --- | --- |
| Text inside the image | Ming-Image-0.2 | Qwen-Image-2.1 |
| Posters and page layouts | Ming-Image-0.2 | H3-Image |
| Websites and app screens | Ming-Image-0.2 | H3-Image |
| Product photos for shops | Ming-Image-0.2 | H3-Image, Fibo 2.0 |
| Film-like scenes | H3-Image | Ming-Image-0.2, Fibo 2.0 |
| Correct bodies and hands | H3-Image | Ming-Image-0.2 |
| Cartoons and game art | Ming-Image-0.2 | H3-Image, FLUX 3 Image Klein |
| Portraits (LMArena) | Qwen-Image-2.1 | H3-Image |
| Editing a photo | H3-Image | Fibo 2.0, Qwen-Image-2.1 |

In short, Ming-Image-0.2 is the best at most tasks, and H3-Image is the one to beat for realistic people and scenes. LMArena hasn't added Ming-Image-0.2 or FLUX 3 Image Klein yet, and there Qwen-Image-2.1 comes first at every task. Now let's look at each model in more detail.

## The six best models

### 1. Ming-Image-0.2-Design (Ant Group)

{{< image "best_free_open_source_ai_image_generators/ming_image_0_2_design_samples.webp" "Three Ming-Image-0.2-Design samples: a music festival web page with a lineup, schedule and ticket prices, a whisky bottle on a barrel, and a cut-away drawing of a cabin on a cliff" >}}

*Frames from the Ming-Image-0.2-Design showcase on its model card. Source: {{< link href="https://huggingface.co/inclusionAI/Ming-Image-0.2-Design" >}}InclusionAI on Hugging Face{{< /link >}}.*

<a href="https://huggingface.co/inclusionAI/Ming-Image-0.2-Design" target="_blank">Ming-Image-0.2-Design</a> is the best open image model right now, and it is made for design work. If you want to make a poster for an event, a menu for a cafe, a mockup of a landing page or a product shot for your online store, this is the model to try first.

It comes from InclusionAI, the AI lab of Ant Group, and it came out in late November. The jump from the last version is huge. Version 0.1 was in the middle of the leaderboard, and only two months later version 0.2 went straight to first place on Artificial Analysis.

You can check the samples on its model card. They look like the work of a design studio, with clean layouts and text that is sharp and spelled correctly. Text is where it is far ahead of every other open model. It is not as strong with realistic people, and H3-Image does better with bodies and hands. So if you realy want portraits, try a few prompts before you settle on it. There is also a companion model, Ming-Image-0.2-Design-Layer, which splits a finished design into layers so that you can edit each part on its own.

The image model itself is small, but it uses a large language model to read your prompt. So the official files are big, and the makers tested it on a GPU with 80 GB of memory. You don't need that much, though. ComfyUI now supports it with much smaller <a href="https://comfyui-wiki.com/en/models/ming-image/ming-image-0.2-design" target="_blank">INT8 files</a>, and these fit on a 24 GB card like the RTX 4090. The makers also suggest rewriting short prompts with a second LLM for better results, so keep some memory free if you want to do that.

### 2. MiniMax H3-Image

{{< image "best_free_open_source_ai_image_generators/minimax_h3_moka_pot.webp" "White line drawings on a blue grid show a moka pot in cross section and its parts in an exploded view." >}}

*H3-Image turned two reference images of a moka pot and its parts into this blueprint-style poster. Source: {{< link href="https://github.com/MiniMax-AI/MiniMax-H3-Image/blob/main/showcase/instruction-following.md#moka-pot-blueprint" >}}MiniMax{{< /link >}}.*

<a href="https://huggingface.co/MiniMaxAI/MiniMax-H3-Image" target="_blank">H3-Image</a> is second on both Artificial Analysis and LMArena, and it is the best open model for realistic images. If you want photos of people that look real, or scenes that look like they come from a film, this is the one to look at. It is also a great choice if you edit a lot of photos. But you need a big GPU to get the most out of it.

It does better than every other open model with bodies and hands, which many image models still get wrong. It is also the best open model for editing on Artificial Analysis, and nearly as good as Qwen-Image-2.1 on LMArena. You can give it several reference images and ask it to combine them, like the moka pot poster above, which it made from two reference images. Text is its weak point, and smaller models like Qwen-Image-2.1 and FLUX 3 Image Klein handle text better.

H3-Image can also make very large images, up to 4096 x 4096, without an upscaler. This needs a lot of memory, because both the image model and its text encoder are huge. The <a href="https://recipes.vllm.ai/MiniMaxAI/MiniMax-H3-Image" target="_blank">vLLM-Omni team</a> used most of an 80 GB GPU to make one 2048 x 2048 image, even with the text encoder moved to CPU memory. So for the full size, you need an 80 or 96 GB card and a lot of system RAM.

If you have a 24 GB card, you can still try it with <a href="https://huggingface.co/unsloth/MiniMax-H3-Image-GGUF" target="_blank">Unsloth's GGUF build</a>. It works at 1024 x 1024, but at that size you lose one of the main reasons to choose H3-Image.

### 3. Qwen-Image-2.1 (Alibaba)

{{< image "best_free_open_source_ai_image_generators/qwen_image_2_1_text_rendering.webp" "Qwen-Image-2.1 sample: an architectural infographic of Olavinlinna Castle with a Chinese title and labels, an English subtitle, a floor plan, elevation drawings and detail callouts" >}}

*Text-rendering sample from the Qwen-Image-2.1 model card. Source: {{< link href="https://huggingface.co/Qwen/Qwen-Image-2.1" >}}Qwen on Hugging Face{{< /link >}}.*

<a href="https://huggingface.co/Qwen/Qwen-Image-2.1" target="_blank">Qwen-Image-2.1</a> is a good choice for almost any task, and it is the one we would try first on a 16 GB card.

It is third on Artificial Analysis, but on LMArena it is the favorite open model. It comes first there in every task, and it is furthest ahead in portraits. People in its images look natural, with soft and real-looking light. So it is a good pick for a profile photo, a character for a story or a picture for a blog post. It also writes text well, in both English and Chinese. It is weaker with physics and with human bodies.

It is also very good at editing. It is the top open model on LMArena's editing board, and it keeps a person's face the same from one edit to the next. So you can change the background, the clothes or the light in a portrait, and it will still look like the same person. It can also save transparent PNG files directly, which is useful for logos and stickers.

The full model is too big for most home GPUs. But with ComfyUI's <a href="https://huggingface.co/Comfy-Org/Qwen-Image-2.1" target="_blank">INT8 files</a> it fits on a 24 GB card, and if you also use the 4-bit text encoder, it fits on 16 GB. There is also a Turbo version that makes images much faster.

### 4. FLUX 3 Image Klein (Black Forest Labs)

{{< image "best_free_open_source_ai_image_generators/flux3_klein_text_to_image.webp" "Eight FLUX 3 Image Klein samples include a stained-glass owl, an astronaut beside a flower, a vintage railway poster and an embroidered hummingbird." >}}

*The same model renders the owl as stained glass and the hummingbird as embroidery in these text-to-image examples. Source: {{< link href="https://github.com/black-forest-labs/flux-3-image-klein#text-to-image-examples" >}}Black Forest Labs{{< /link >}}.*

<a href="https://huggingface.co/black-forest-labs/flux-3-image-klein" target="_blank">FLUX 3 Image Klein</a> is the best choice if you have a normal gaming GPU. Its INT8 build runs on GeForce RTX cards with only 8 GB of memory, and <a href="https://bfl.ai/blog/flux-3-image-klein" target="_blank">Black Forest Labs says</a> it makes an image in seconds, even on an RTX 4070.

It is the smallest model in this list, but on Artificial Analysis its score is almost the same as Qwen-Image-2.1 and Fibo 2.0. It can draw in many styles, from stained glass to embroidery, as you can see in the samples above. That makes it good for game art, cartoons and illustrations, where it ties with H3-Image. It also knows a lot about the world, so it does well with prompts about a famous building or a well-known object. Only Ming-Image-0.2 does better there. It is weaker with product photos and human bodies.

Klein can make 4K images, work from your reference images and place an object inside a box that you draw. If you want to train it on your own style, there is a base model for fine-tuning, and a faster distilled model for everyday use.

### 5. Fibo 2.0 (Bria)

{{< image "best_free_open_source_ai_image_generators/fibo.webp" "Images from Bria's FIBO repository: a stag, a perfume bottle, a yellow hot rod and a latte" >}}

*Samples from the first FIBO model, which Fibo 2.0 replaces. Source: {{< link href="https://huggingface.co/briaai/FIBO" >}}Bria AI on Hugging Face{{< /link >}}.*

<a href="https://huggingface.co/briaai/Fibo-2.0-dev" target="_blank">Fibo 2.0</a> is for people who need exact control over the image, especially for product photos.

Most models take a sentence and guess the rest. Fibo 2.0 reads a structured JSON prompt instead, where the camera, the light and the place of each object are seperate fields. So you can change only the camera angle, or only the light, and keep everything else the same. This is very useful if you sell products online and need the same item from many angles or in different settings.

Its scores on Artificial Analysis match this. It is as good as Ming-Image-0.2 and H3-Image for film-like scenes, and close to the top for product photos and editing. But it is weak with text, so it is not the right model for posters. Bria also trained it only on licensed images, which matters to some companies.

Bria does not say how much VRAM the Dev model needs. Based on the file sizes, we would plan for a 32 GB card like the RTX 5090, or a 24 GB card with CPU offload. It was also trained at a lower resolution than the other models here.

### 6. Ideogram 4.0 and 4.6

{{< image "best_free_open_source_ai_image_generators/ideogram4.webp" "Collage of Ideogram 4.0 sample generations, from photoreal portraits to a typographic food logo and a circus poster" >}}

<a href="https://huggingface.co/ideogram-ai" target="_blank">Ideogram</a> is made for designers. It is good at posters, logos and anything where the text has to sit in an exact place, like a flyer or a social media post.

Like Fibo, it works best with a JSON prompt, where you set the layout, the colors and each text box. Version 4.0 is sixth on Artificial Analysis and almost level with H3-Image on LMArena. LMArena voters rate it highly for product and brand design and for text. On Artificial Analysis it does best with layouts and with work images like slides and diagrams. It is weaker with realistic scenes and product photos.

The 4.6 Dev weights came out in December, and they won't have their own score untill enough votes come in. But the hosted version of 4.6 gives a hint. It scores below 4.0 for text-to-image on Artificial Analysis, but it leads Rapidata's multi-step editing board, so 4.6 is mainly better at editing. The Dev model can do both, and in FP8 or NF4 it fits on one 24 GB GPU. You also don't have to write JSON by hand. By default, a small helper model on your machine turns your plain prompt into JSON. There is an optional mode that sends your prompts to OpenRouter instead, so keep the default if you want everything to stay on your machine.

If you prefer a hosted service, {{< link href="https://ideogram.ai/" >}}Ideogram AI{{< /link >}} gives you the same text and layout control without a GPU. With a commercial agreement in place, the brochures and brand assets it makes can be turned into an interactive digital {{< link href="https://www.flipsnack.com/" >}}flipbook{{< /link >}}.

## Which model fits your GPU

Below is a quick guide to which model you can run on your GPU:

- **8 GB** (RTX 4060, RTX 3070): FLUX 3 Image Klein with the INT8 build.
- **12 to 16 GB** (RTX 4070, RTX 4080, RTX 5070 Ti): Klein in FP8, or Qwen-Image-2.1 with INT8 and 4-bit files.
- **24 GB** (RTX 3090, RTX 4090): Ming-Image-0.2 with ComfyUI's INT8 files, Ideogram 4.6 in FP8 or NF4, Qwen-Image-2.1 with INT8 files, and H3-Image with GGUF files at 1024 x 1024.
- **32 GB** (RTX 5090): Fibo 2.0 in BF16.
- **80 to 96 GB** (H100, RTX PRO 6000): H3-Image at 2048 x 2048 and above, and Ming-Image-0.2 in BF16 as its makers tested it.

Also, when you move a text encoder to CPU memory, you need that much free system RAM. For H3-Image, that is 67 GB.

If your GPU is too small for these models, or you mostly want character portraits and anime art without any setup, a hosted studio like {{< link href="https://uncensia.com/en/" >}}Uncensia{{< /link >}} runs in the browser instead.

## A short note on licenses

Before you use these images in paid work, check the license, because they are very different from each other:

- **Free for commercial use:** Ming-Image-0.2 (MIT).
- **Free under a revenue limit:** FLUX 3 Image Klein (under US$5 million a year) and Ideogram 4.6 (under US$1 million). H3-Image also has a US$1 million limit, its license excludes the US, the EU, the UK and South Korea, and hosting it for others needs written permission from MiniMax.
- **Non-commercial:** Qwen-Image-2.1 (research and evaluation only), Fibo 2.0 Dev (Bria sells a commercial license) and Ideogram 4.0.

Please read the license file yourself before you use a model in a product. This is only a summary, not legal advice.

## Apps to run them

You need an app to run these models on your machine. Below are three good options.

### ComfyUI

{{< image "best_free_open_source_ai_image_generators/comfyui.webp" "ComfyUI default text-to-image workflow: Load Checkpoint, two CLIP Text Encode nodes, KSampler, VAE Decode and Save Image joined in a node graph" >}}

ComfyUI is usually the first app to support new models. It shows each step of the image pipeline as a node in a graph. This can look confusing at first, but it lets you change any step you want. It already has ready files for Ming-Image-0.2, H3-Image, Qwen-Image-2.1 and FLUX 3 Image Klein. It runs on port 8188. Source: {{< link href="https://github.com/Comfy-Org/ComfyUI" >}}ComfyUI on GitHub{{< /link >}}.

### SwarmUI

{{< image "best_free_open_source_ai_image_generators/swarmui.webp" "SwarmUI generate tab with a cat image, from SwarmUI 0.6.4" >}}

If the node graph is too much for you, SwarmUI gives you a simpler interface on top of ComfyUI. Its Grid tool is very useful for comparing models, because it shows the same prompt across several models or settings side by side. It can also split the work across several GPUs. It runs on port 7801. Source: {{< link href="https://github.com/mcmonkeyprojects/SwarmUI" >}}SwarmUI on GitHub{{< /link >}}.

### Forge Neo

Forge Neo is the maintained version of Forge, with the classic one-page interface. It is the easiest app for beginners, but out of the six models here it only supports Qwen-Image-2.1 for now. It runs on port 7860. Source: {{< link href="https://github.com/Haoming02/sd-webui-forge-classic" >}}Haoming02/sd-webui-forge-classic (Forge Neo) on GitHub{{< /link >}}.

## Sharing your self-hosted instance online

Once ComfyUI, SwarmUI or Forge Neo is running on your GPU machine, you may want to use it from somewhere else. For example, a client may want to see the results, or you may want to check a batch from your phone. But an app that runs on `localhost` can't be reached from outside your machine.

[Pinggy](https://pinggy.io/) solves this with one SSH command. You don't need to sign up or install anything. For ComfyUI on its default port, run:

```bash
ssh -p 443 -R0:localhost:8188 free.pinggy.io
```

It gives you a public HTTPS URL that you can share. You don't need to open ports in your firewall or set up a reverse proxy. For SwarmUI or Forge Neo, use port 7801 or 7860 instead. Free tunnels last 60 minutes, and you recieve a new URL each time you reconnect. Our guides on {{< link href="/blog/how_to_easily_share_comfyui_online/" >}}sharing ComfyUI online{{< /link >}} and {{< link href="/blog/run_and_share_comfyui_on_google_colab/" >}}running ComfyUI on Google Colab{{< /link >}} cover passwords, custom domains and free Colab GPUs.

## Where to start

The leaderboard is a good starting point, but don't choose a model from it alone. Pick the two models that fit your GPU and suit your work. Then run the same ten prompts on both, with the kind of images you really need, and compare the results side by side. Small gaps in the ranking mean very little, so what you see with your own prompts matters more.
