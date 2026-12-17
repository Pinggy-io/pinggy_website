---
title: "localhost:8888 - Guía del puerto de Jupyter Notebook y MAMP"
description: "Guía completa de localhost:8888 - el puerto por defecto de Jupyter Notebook y JupyterLab, del servidor Apache de MAMP, de Netlify Dev y de wp-env, con soluciones para la petición de token y los conflictos de puerto."
date: 2026-12-16T10:00:00+05:30
lastmod: 2026-12-16T10:00:00+05:30
draft: false
tags: ["localhost", "port", "developer tools", "web development"]
schemahowto: true
outputs:
  - HTML
  - AMP
---

<div class="kyp-hero">
  <p class="kyp-hero__port">localhost:8888</p>
  <p class="kyp-hero__sub">Puerto de Jupyter Notebook y MAMP</p>
  <a href="http://localhost:8888" target="_blank" class="kyp-hero__btn">
    Abrir localhost:8888
  </a>
  <p class="kyp-hero__note">
    Accede a Jupyter, MAMP o Netlify Dev en el puerto 8888
  </p>
</div>

**Localhost:8888** es el puerto por defecto de **Jupyter**. Ejecuta `jupyter lab` o `jupyter notebook` y arranca un servidor en el 8888 que abre `http://localhost:8888/lab?token=...` (o `/tree?token=...` en Notebook). El `token` largo de esa URL es tu acceso: si abres `localhost:8888` sin él, Jupyter te pide una contraseña o un token.

El mismo puerto tiene un segundo inquilino importante en el Mac: **MAMP** ejecuta su servidor web Apache en el 8888 y MySQL en el 8889, así que un proyecto PHP en el `htdocs` de MAMP se abre en `localhost:8888/miproyecto`. Netlify Dev y wp-env de WordPress también usan el 8888 por defecto, por lo que los choques entre estas herramientas son bastante habituales.

---

## Acceder a localhost:8888 desde otros dispositivos

Usa un {{< link href="https://pinggy.io/" >}}túnel de Pinggy{{< /link >}} para llegar al puerto 8888 desde cualquier sitio:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:8888 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:8888 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:8888 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Así funciona tal cual para MAMP y Netlify Dev. Jupyter necesita reescribir dos cabeceras: responde `403` a las peticiones cuyo `Host` no es un nombre local, y comprueba `Origin` antes de abrir una conexión con el kernel. Usa `ssh -p 443 -R0:localhost:8888 -t free.pinggy.io "u:Host:localhost:8888" "u:Origin:http://localhost:8888"`, abre la URL del túnel y pega tu token cuando te lo pida. Nuestra guía para [compartir notebooks de Jupyter](/blog/share_jupyter_notebook_from_localhost/) (en inglés) lo explica paso a paso.

**Aviso:** cualquiera con la URL y el token puede ejecutar código en tu equipo a través de Jupyter, así que comparte el token solo con gente de confianza.

---

## Servicios y programas que usan el puerto 8888

<div class="kyp-grid">

<div class="kyp-card">
<h3>Jupyter</h3>
<ul>
<li><strong>{{< link href="https://jupyter.org/" >}}JupyterLab{{< /link >}}:</strong> <code>jupyter lab</code>, en <code>localhost:8888/lab</code></li>
<li><strong>Jupyter Notebook:</strong> <code>jupyter notebook</code>, en <code>localhost:8888/tree</code>. Los dos funcionan sobre Jupyter Server</li>
<li><strong>{{< link href="https://github.com/jupyter/docker-stacks" >}}Jupyter Docker Stacks{{< /link >}}:</strong> <code>docker run -p 8888:8888 quay.io/jupyter/scipy-notebook</code>, con el token en el registro del contenedor</li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>{{< link href="https://www.mamp.info/" >}}MAMP{{< /link >}} en un Mac:</strong> Apache en el 8888, Nginx en el 7888 y MySQL en el 8889 por defecto</li>
<li><strong>Archivos:</strong> <code>/Applications/MAMP/htdocs</code>, servidos en <code>localhost:8888/</code></li>
<li><strong>Herramientas:</strong> phpMyAdmin desde la página WebStart (consulta <a href="/es/know_your_port/localhost_phpmyadmin/">localhost/phpmyadmin</a>), y WordPress en <code>localhost:8888/wordpress</code> (consulta <a href="/es/know_your_port/localhost_wordpress/">localhost/wordpress</a>)</li>
</ul>
</div>

<div class="kyp-card">
<h3>Herramientas de desarrollo web</h3>
<ul>
<li><strong>{{< link href="https://docs.netlify.com/cli/local-development/" >}}Netlify Dev{{< /link >}}:</strong> <code>netlify dev</code> sirve tu sitio, funciones y redirecciones en <code>localhost:8888</code>, delante del servidor de desarrollo de tu framework</li>
<li><strong>{{< link href="https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/" >}}wp-env{{< /link >}}:</strong> <code>npx @wordpress/env start</code> ejecuta WordPress en <code>localhost:8888</code>, con un sitio de pruebas en el 8889</li>
</ul>
</div>

</div>

---

## Cómo resolver problemas con localhost:8888

<div class="kyp-step">
<h3>Paso 1: comprueba qué debería estar en marcha</h3>
<p><strong>Acción:</strong> para Jupyter, <code>jupyter server list</code> muestra cada servidor en marcha con su puerto y su token. MAMP enciende una luz verde junto a Apache cuando funciona, y Netlify Dev imprime <code>Server now ready on http://localhost:8888</code>.</p>
</div>

<div class="kyp-step">
<h3>Paso 2: mira quién ocupa el puerto</h3>
<p><strong>Acción:</strong> ejecuta <code>lsof -iTCP:8888 -sTCP:LISTEN</code> en macOS y Linux, o <code>netstat -ano | findstr :8888</code> en Windows. El nombre del proceso te dice si lo tiene Jupyter (<code>python</code>), MAMP (<code>httpd</code>) o Netlify (<code>node</code>).</p>
</div>

<div class="kyp-step">
<h3>Paso 3: prueba la conexión</h3>
<p><strong>Acción:</strong> ejecuta <code>curl -I http://localhost:8888</code>. Jupyter responde con una redirección a <code>/lab</code> o <code>/tree</code>, y MAMP y Netlify Dev con la página de tu sitio. «Connection refused» significa que no hay nada escuchando.</p>
</div>

---

## Problemas habituales y sus soluciones

Estos son los problemas típicos con `localhost:8888` y cómo resolverlos:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>Jupyter pide «Password or token»</h3>
<p><strong>Problema:</strong> abriste <code>localhost:8888</code> sin el token de la URL de arranque.</p>
<p><strong>Solución:</strong> copia el token de la terminal donde arrancó Jupyter, o ejecuta <code>jupyter server list</code> para ver otra vez la URL completa. Para entrar con contraseña, defínela con <code>jupyter server password</code> y reinicia Jupyter.</p>
</div>

<div class="kyp-problem">
<h3>Jupyter se abrió en el 8889</h3>
<p><strong>Problema:</strong> el 8888 estaba ocupado, así que Jupyter avisó «The port 8888 is already in use, trying another port» y subió de puerto. Prueba hasta 50 puertos más. Normalmente un Jupyter anterior sigue en marcha en una terminal olvidada.</p>
<p><strong>Solución:</strong> encuéntralo con <code>jupyter server list</code> y detenlo con <code>jupyter server stop 8888</code>. Para que falle en lugar de cambiar de puerto, arranca con <code>jupyter lab --port 8888 --ServerApp.port_retries=0</code>.</p>
</div>

<div class="kyp-problem">
<h3>MAMP no arranca Apache</h3>
<p><strong>Problema:</strong> otra cosa, a menudo Jupyter o Netlify Dev, ya ocupa el 8888 cuando arranca MAMP.</p>
<p><strong>Solución:</strong> detén la otra herramienta, o dale a MAMP otro puerto en Settings, Ports. El botón <strong>80 &amp; 3306</strong> pasa MAMP a los puertos estándar, así tus sitios se abren en <code>localhost/</code> sin número de puerto.</p>
</div>

<div class="kyp-problem">
<h3>«403 Forbidden» al abrir Jupyter en remoto</h3>
<p><strong>Problema:</strong> a través de un túnel o un proxy inverso, Jupyter registra «Blocking request with non-local 'Host'» o bloquea el WebSocket del kernel por su <code>Origin</code>.</p>
<p><strong>Solución:</strong> reescribe <code>Host</code> y <code>Origin</code> a <code>localhost:8888</code>, como en el comando del túnel de arriba. En una red local de confianza, arranca Jupyter con <code>--ip 0.0.0.0</code> y mantén el token.</p>
</div>

<div class="kyp-problem">
<h3>Jupyter en Docker rechaza la conexión</h3>
<p><strong>Problema:</strong> el contenedor funciona, pero <code>localhost:8888</code> no responde.</p>
<p><strong>Solución:</strong> publica el puerto con <code>-p 8888:8888</code> y lee el token con <code>docker logs &lt;contenedor&gt;</code>.</p>
</div>

</div>

---

## Resumen

* **Qué es**: `localhost:8888` es el puerto por defecto de Jupyter (JupyterLab en `/lab`, Notebook en `/tree`), el puerto de Apache de MAMP en un Mac y el de Netlify Dev y wp-env.
* **Entrar en Jupyter**: con el token de la URL de arranque, o con `jupyter server list` para verlo otra vez.
* **Lo primero si falla**: `lsof -iTCP:8888 -sTCP:LISTEN` para ver cuál de estas herramientas tiene el puerto.

<div class="kyp-quick">
<h3>Comandos rápidos</h3>
<div class="kyp-quick__code">
<code>
# Arranca JupyterLab en el 8888 sin abrir el navegador<br>
jupyter lab --no-browser --port 8888<br><br>
# Lista los servidores de Jupyter en marcha con sus tokens<br>
jupyter server list<br><br>
# Detén el servidor de Jupyter del 8888<br>
jupyter server stop 8888<br><br>
# Mira quién ocupa el puerto 8888<br>
lsof -iTCP:8888 -sTCP:LISTEN<br><br>
# Comparte Jupyter desde cualquier sitio<br>
ssh -p 443 -R0:localhost:8888 -t free.pinggy.io "u:Host:localhost:8888" "u:Origin:http://localhost:8888"
</code>
</div>
<p class="kyp-quick__note">
Usa estos comandos para ejecutar, encontrar y compartir lo que hay en localhost:8888
</p>
</div>
