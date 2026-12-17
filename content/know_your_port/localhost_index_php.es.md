---
title: "localhost/index.php - Guía de la página PHP por defecto y sus errores"
description: "Guía completa de localhost/index.php - qué archivo abre en XAMPP, WampServer, MAMP y Linux, cómo ejecutar tu propia página PHP y cómo arreglar código PHP sin ejecutar, páginas en blanco y errores 404."
date: 2026-12-16T10:00:00+05:30
lastmod: 2026-12-16T10:00:00+05:30
draft: false
tags: ["localhost", "web server", "web development", "troubleshooting"]
schemahowto: true
outputs:
  - HTML
  - AMP
---

<div class="kyp-hero">
  <p class="kyp-hero__port">localhost/index.php</p>
  <p class="kyp-hero__sub">Página PHP por defecto</p>
  <a href="http://localhost/index.php" target="_blank" class="kyp-hero__btn">
    Abrir localhost/index.php
  </a>
  <p class="kyp-hero__note">
    Ejecuta el archivo index.php de la carpeta raíz de tu servidor web local
  </p>
</div>

**localhost/index.php** ejecuta el archivo `index.php` de la carpeta raíz del servidor web de tu propio equipo, en el puerto 80. Apache trata `index.php` como página por defecto (su ajuste `DirectoryIndex`), así que en la mayoría de instalaciones `localhost/` y `localhost/index.php` muestran lo mismo. Escribir `index.php` solo pide ese archivo por su nombre.

Lo que ves depende del entorno, porque cada uno trae su propio `index.php`. El de XAMPP solo te redirige a [localhost/dashboard](/es/know_your_port/localhost_dashboard/). El de WampServer es su página de inicio, con la configuración del servidor, herramientas y la lista de tus proyectos. En Ubuntu no hay ningún `index.php` hasta que añades uno: `/var/www/html` empieza con un `index.html`, la página «It works» de Apache. Y en las aplicaciones PHP, `index.php` suele ser el controlador frontal: WordPress, Laravel y CodeIgniter pasan todas las peticiones por él.

---

## Acceder a localhost/index.php desde otros dispositivos

Apunta un {{< link href="https://pinggy.io/" >}}túnel de Pinggy{{< /link >}} al puerto 80, donde Apache ejecuta tu PHP:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Después abre `https://<tu-url>.a.free.pinggy.link/index.php` en cualquier dispositivo. ¿Usas el servidor integrado de PHP (`php -S localhost:8000`)? Abre el túnel al puerto 8000. En MAMP, al puerto 8888.

---

## Dónde está index.php en cada entorno local

<div class="kyp-grid">

<div class="kyp-card">
<h3>XAMPP</h3>
<ul>
<li><strong>Archivo:</strong> <code>C:\xampp\htdocs\index.php</code>, o <code>/opt/lampp/htdocs/index.php</code> en Linux</li>
<li><strong>Qué hace:</strong> redirige a <code>localhost/dashboard/</code>. Renómbralo y pon tu propio <code>index.php</code> en <code>htdocs</code> para sustituirlo</li>
</ul>
</div>

<div class="kyp-card">
<h3>WampServer</h3>
<ul>
<li><strong>Archivo:</strong> <code>C:\wamp64\www\index.php</code></li>
<li><strong>Qué hace:</strong> es la página de inicio de WampServer, con Server Configuration, Tools (phpinfo, phpMyAdmin, Add a Virtual Host) y <strong>Your Projects</strong>, que lista cada carpeta de <code>www</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>Archivo:</strong> <code>/Applications/MAMP/htdocs/index.php</code>, una página provisional que puedes sustituir</li>
<li><strong>URL:</strong> <code>http://localhost:8888/index.php</code>, porque MAMP ejecuta Apache en el puerto 8888 (consulta <a href="/es/know_your_port/localhost_8888/">localhost:8888</a>)</li>
</ul>
</div>

<div class="kyp-card">
<h3>Linux (Apache)</h3>
<ul>
<li><strong>Carpeta:</strong> <code>/var/www/html</code></li>
<li><strong>Trampa:</strong> Debian y Ubuntu ponen <code>index.html</code> antes que <code>index.php</code> en <code>DirectoryIndex</code>, así que el <code>index.html</code> por defecto gana en <code>localhost/</code> hasta que lo borras</li>
</ul>
</div>

<div class="kyp-card">
<h3>Servidor integrado de PHP</h3>
<ul>
<li><strong>Comando:</strong> <code>php -S localhost:8000</code> en cualquier carpeta sirve su <code>index.php</code> en <code>localhost:8000</code>, sin Apache (consulta <a href="/es/know_your_port/localhost_8000/">localhost:8000</a>)</li>
<li><strong>Uso:</strong> pruebas rápidas y scripts de un solo archivo. Atiende una petición cada vez y no está pensado para producción</li>
</ul>
</div>

<div class="kyp-card">
<h3>Frameworks y CMS de PHP</h3>
<ul>
<li><strong>WordPress:</strong> <code>index.php</code> carga el sitio, en <a href="/es/know_your_port/localhost_wordpress/">localhost/wordpress</a></li>
<li><strong>{{< link href="https://laravel.com/" >}}Laravel{{< /link >}}:</strong> el punto de entrada es <code>public/index.php</code>, así que con XAMPP la aplicación está en <code>localhost/miapp/public/</code>. <code>php artisan serve</code> es más sencillo</li>
<li><strong>{{< link href="https://codeigniter.com/" >}}CodeIgniter{{< /link >}}:</strong> pone <code>index.php</code> en sus URL (<code>localhost/miapp/index.php/welcome</code>) hasta que lo quitas con una regla de reescritura en <code>.htaccess</code></li>
</ul>
</div>

</div>

---

## Cómo resolver problemas con localhost/index.php

<div class="kyp-step">
<h3>Paso 1: ábrelo a través del servidor web</h3>
<p><strong>Acción:</strong> escribe <code>http://localhost/index.php</code> en la barra de direcciones. Si haces doble clic en el archivo se abre <code>file:///C:/xampp/htdocs/index.php</code>, y el navegador no puede ejecutar PHP por sí solo, así que ves el código fuente o se descarga.</p>
</div>

<div class="kyp-step">
<h3>Paso 2: revisa Apache y la carpeta</h3>
<p><strong>Acción:</strong> comprueba que Apache está en marcha (en verde en el XAMPP Control Panel, o <code>systemctl status apache2</code> en Linux) y que <code>index.php</code> está en la raíz de documentos: <code>htdocs</code> en XAMPP y MAMP, <code>www</code> en WampServer, <code>/var/www/html</code> en Linux.</p>
</div>

<div class="kyp-step">
<h3>Paso 3: prueba PHP en sí</h3>
<p><strong>Acción:</strong> crea al lado un <code>info.php</code> con <code>&lt;?php phpinfo();</code> y abre <code>localhost/info.php</code>. Una página larga con la configuración de PHP significa que PHP funciona y que el problema está en tu código. Borra el archivo después.</p>
</div>

---

## Problemas habituales y sus soluciones

Estos son los problemas típicos con `localhost/index.php` y cómo resolverlos:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>El navegador muestra código PHP o descarga index.php</h3>
<p><strong>Problema:</strong> PHP no se está ejecutando. O abriste el archivo directamente en lugar de por <code>http://localhost</code>, o Apache no tiene el módulo de PHP.</p>
<p><strong>Solución:</strong> ábrelo por <code>http://localhost/</code>. En Ubuntu, instala el módulo con <code>sudo apt install php libapache2-mod-php</code> y ejecuta <code>sudo systemctl restart apache2</code>. Si solo partes de la página muestran código, usa <code>&lt;?php</code> en lugar de la etiqueta corta <code>&lt;?</code>, que el <code>php.ini</code> de la mayoría de instalaciones desactiva.</p>
</div>

<div class="kyp-problem">
<h3>localhost muestra «Apache2 Default Page» en lugar de index.php</h3>
<p><strong>Problema:</strong> en Debian y Ubuntu, <code>/var/www/html/index.html</code> va primero en <code>DirectoryIndex</code>, así que gana a tu <code>index.php</code>.</p>
<p><strong>Solución:</strong> borra <code>index.html</code>, o mueve <code>index.php</code> al principio de la línea <code>DirectoryIndex</code> en <code>/etc/apache2/mods-enabled/dir.conf</code> y recarga Apache.</p>
</div>

<div class="kyp-problem">
<h3>Página en blanco</h3>
<p><strong>Problema:</strong> el script tuvo un error fatal y <code>display_errors</code> está desactivado, así que PHP no muestra nada.</p>
<p><strong>Solución:</strong> lee el registro de errores de Apache: <code>xampp\apache\logs\error.log</code> en XAMPP, <code>/var/log/apache2/error.log</code> en Ubuntu. Mientras depuras, añade <code>ini_set('display_errors', '1'); error_reporting(E_ALL);</code> al principio de <code>index.php</code>, y quítalo al terminar.</p>
</div>

<div class="kyp-problem">
<h3>localhost/index.php salta a /dashboard</h3>
<p><strong>Problema:</strong> en XAMPP estás ejecutando el propio <code>index.php</code> de XAMPP, que solo redirige.</p>
<p><strong>Solución:</strong> sustitúyelo por tu archivo, o deja tu proyecto en una carpeta como <code>htdocs/miproyecto</code> y abre <code>localhost/miproyecto/index.php</code>.</p>
</div>

<div class="kyp-problem">
<h3>«404 Not Found» u «Object not found!»</h3>
<p><strong>Problema:</strong> no hay ningún <code>index.php</code> donde Apache lo busca.</p>
<p><strong>Solución:</strong> comprueba que el archivo está en la raíz de documentos, no en una subcarpeta, y que el nombre va todo en minúsculas. Linux trata <code>Index.php</code> e <code>index.php</code> como archivos distintos.</p>
</div>

<div class="kyp-problem">
<h3>«500 Internal Server Error»</h3>
<p><strong>Problema:</strong> normalmente un archivo <code>.htaccess</code> junto a <code>index.php</code> usa <code>RewriteRule</code> con <code>mod_rewrite</code> desactivado, o tiene una errata.</p>
<p><strong>Solución:</strong> el registro de errores de Apache indica la línea. En Ubuntu, activa las reescrituras con <code>sudo a2enmod rewrite</code> y pon <code>AllowOverride All</code> para <code>/var/www/</code> en <code>apache2.conf</code>.</p>
</div>

</div>

---

## Resumen

* **Qué es**: `localhost/index.php` ejecuta el `index.php` de la carpeta raíz de tu servidor web local en el puerto 80. Según el entorno, es la redirección de XAMPP al panel, la página de inicio de WampServer o tu propio código.
* **Sin servidor web para una prueba rápida**: `php -S localhost:8000` sirve el `index.php` de cualquier carpeta.
* **Lo primero si falla**: ábrelo por `http://localhost`, no como archivo, y luego revisa el registro de errores de Apache.

<div class="kyp-quick">
<h3>Comandos rápidos</h3>
<div class="kyp-quick__code">
<code>
# Sirve la carpeta actual con el servidor integrado de PHP<br>
php -S localhost:8000<br><br>
# Comprueba que index.php responde a través de Apache<br>
curl -I http://localhost/index.php<br><br>
# Ubuntu: deja que Apache ejecute PHP<br>
sudo apt install php libapache2-mod-php &amp;&amp; sudo systemctl restart apache2<br><br>
# Ubuntu: lee los últimos errores de Apache<br>
sudo tail -n 20 /var/log/apache2/error.log
</code>
</div>
<p class="kyp-quick__note">
Usa estos comandos para ejecutar y depurar index.php en localhost
</p>
</div>
