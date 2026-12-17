---
title: "localhost/dashboard - Guía del panel de XAMPP"
description: "Guía completa de localhost/dashboard - la página de bienvenida de XAMPP, por qué localhost redirige a ella, cómo cambiarla por tu propio proyecto y cómo arreglarla cuando no carga."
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
  <p class="kyp-hero__port">localhost/dashboard</p>
  <p class="kyp-hero__sub">Panel de XAMPP</p>
  <a href="http://localhost/dashboard/" target="_blank" class="kyp-hero__btn">
    Abrir localhost/dashboard
  </a>
  <p class="kyp-hero__note">
    La página de bienvenida de una instalación local de XAMPP, con enlaces a PHPInfo y phpMyAdmin
  </p>
</div>

**localhost/dashboard** es la página de bienvenida de **XAMPP**, el paquete gratuito de Apache, MariaDB, PHP y Perl de {{< link href="https://www.apachefriends.org/" >}}Apache Friends{{< /link >}}. Arranca Apache, abre `http://localhost` y XAMPP te lleva a `localhost/dashboard/`: una página «Welcome to XAMPP» con la versión instalada y enlaces a las FAQ, las guías HOW-TO, PHPInfo y phpMyAdmin. Si la ves, Apache está instalado y responde en el puerto 80. Las versiones antiguas de XAMPP llevaban a `localhost/xampp/`.

La redirección sale de un archivo pequeño. XAMPP incluye `htdocs/index.php` con unas pocas líneas que mandan cada visita a `localhost/` a `/dashboard/`, y la página en sí está en `htdocs/dashboard`. Tus proyectos van en sus propias carpetas al lado: `htdocs/miproyecto` se abre en `localhost/miproyecto`.

---

## Acceder a localhost/dashboard desde otros dispositivos

Apache sirve el panel y todos los proyectos de `htdocs` en el puerto 80, así que un solo {{< link href="https://pinggy.io/" >}}túnel de Pinggy{{< /link >}} al puerto 80 los comparte todos:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

El panel en sí no tiene mucho que compartir, pero la misma URL llega a tu trabajo: abre `https://<tu-url>.a.free.pinggy.link/miproyecto/` en el móvil para probar el sitio que estás haciendo en `htdocs/miproyecto`.

**Aviso:** el túnel también expone PHPInfo, que muestra tu configuración de PHP y rutas de archivos, y el phpMyAdmin de XAMPP, que entra como `root` sin contraseña (consulta [localhost/phpmyadmin](/es/know_your_port/localhost_phpmyadmin/)). Añade autenticación básica al túnel con `ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password`.

---

## Qué hay en el panel de XAMPP

<div class="kyp-grid">

<div class="kyp-card">
<h3>Enlaces del panel</h3>
<ul>
<li><strong>PHPInfo:</strong> <code>localhost/dashboard/phpinfo.php</code>, la salida completa de <code>phpinfo()</code>: versión de PHP, extensiones cargadas y el <code>php.ini</code> en uso</li>
<li><strong>phpMyAdmin:</strong> <a href="/es/know_your_port/localhost_phpmyadmin/">localhost/phpmyadmin</a>, para crear y gestionar bases de datos</li>
<li><strong>FAQ y guías HOW-TO:</strong> copias locales de la documentación de XAMPP, en <code>localhost/dashboard/docs/</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Dónde están los archivos</h3>
<ul>
<li><strong>Windows:</strong> <code>C:\xampp\htdocs\dashboard</code>, con la redirección en <code>C:\xampp\htdocs\index.php</code></li>
<li><strong>Linux:</strong> <code>/opt/lampp/htdocs/dashboard</code></li>
<li><strong>macOS:</strong> <code>/Applications/XAMPP/xamppfiles/htdocs/dashboard</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Otros entornos y aplicaciones</h3>
<ul>
<li><strong>WampServer:</strong> no tiene <code>/dashboard</code>; su página de inicio con tus proyectos y herramientas es el propio <code>localhost/</code></li>
<li><strong>MAMP:</strong> su página de inicio es <strong>WebStart</strong>, en el puerto 8888 (consulta <a href="/es/know_your_port/localhost_8888/">localhost:8888</a>)</li>
<li><strong>{{< link href="https://doc.traefik.io/traefik/operations/dashboard/" >}}Traefik{{< /link >}}:</strong> sirve su panel en <code>localhost:8080/dashboard/</code> cuando arranca con <code>--api.insecure=true</code></li>
<li><strong>Laravel Breeze y Jetstream:</strong> te llevan a <code>/dashboard</code> después de iniciar sesión, en <code>localhost:8000/dashboard</code> con <code>php artisan serve</code></li>
</ul>
</div>

</div>

---

## Cómo resolver problemas con localhost/dashboard

<div class="kyp-step">
<h3>Paso 1: arranca Apache</h3>
<p><strong>Acción:</strong> pulsa <strong>Start</strong> junto a Apache en el XAMPP Control Panel y espera a que se ponga en verde. En Linux ejecuta <code>sudo /opt/lampp/lampp start</code>, y en un Mac usa la aplicación de gestión de XAMPP.</p>
</div>

<div class="kyp-step">
<h3>Paso 2: mira quién ocupa el puerto 80</h3>
<p><strong>Acción:</strong> ejecuta <code>netstat -ano | findstr :80</code> en Windows o <code>sudo lsof -i :80</code> en macOS y Linux. Si otra cosa ocupa el puerto, Apache no arranca, o responde otro servidor web en lugar de XAMPP.</p>
</div>

<div class="kyp-step">
<h3>Paso 3: prueba la redirección</h3>
<p><strong>Acción:</strong> ejecuta <code>curl -I http://localhost/</code>. XAMPP responde <code>302 Found</code> con <code>Location: http://localhost/dashboard/</code>. Cualquier otra respuesta significa que en el puerto 80 contesta otro servidor, u otro <code>index.php</code>.</p>
</div>

---

## Problemas habituales y sus soluciones

Estos son los problemas típicos con `localhost/dashboard` y cómo resolverlos:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>«Port 80 in use by ... with PID 4!»</h3>
<p><strong>Problema:</strong> el XAMPP Control Panel no arranca Apache. El PID 4 es el proceso System de Windows, normalmente IIS o el servicio World Wide Web Publishing.</p>
<p><strong>Solución:</strong> detén ese servicio con <code>net stop W3SVC</code> en una terminal de administrador y ponlo en Manual en Servicios. O mueve Apache: pulsa <strong>Config</strong>, abre <code>httpd.conf</code>, cambia <code>Listen 80</code> por <code>Listen 8080</code> y usa <code>localhost:8080/dashboard/</code>. Si el puerto 443 también está ocupado, cámbialo en <code>httpd-ssl.conf</code>.</p>
</div>

<div class="kyp-problem">
<h3>localhost muestra «It works!» u otra página por defecto</h3>
<p><strong>Problema:</strong> respondió otro servidor web en el puerto 80: el Apache que trae macOS, el <code>apache2</code> de Ubuntu («Apache2 Default Page») o IIS en Windows.</p>
<p><strong>Solución:</strong> detén el otro servidor (<code>sudo apachectl stop</code> en macOS, <code>sudo systemctl stop apache2</code> en Ubuntu, <code>net stop W3SVC</code> en Windows) y vuelve a arrancar el Apache de XAMPP.</p>
</div>

<div class="kyp-problem">
<h3>«Object not found!» en /dashboard</h3>
<p><strong>Problema:</strong> Apache funciona, pero la carpeta <code>htdocs/dashboard</code> se borró o se renombró.</p>
<p><strong>Solución:</strong> no hay nada roto. El panel es solo una página de bienvenida, y tus proyectos siguen funcionando en <code>localhost/miproyecto</code>. Si lo quieres de vuelta, copia la carpeta de una descarga nueva de XAMPP.</p>
</div>

<div class="kyp-problem">
<h3>localhost siempre salta al panel</h3>
<p><strong>Problema:</strong> quieres que <code>localhost/</code> abra tu propio sitio, pero el <code>htdocs/index.php</code> de XAMPP sigue redirigiendo a <code>/dashboard/</code>.</p>
<p><strong>Solución:</strong> renombra <code>htdocs/index.php</code> (por ejemplo a <code>index.php.bak</code>) y pon los archivos de tu proyecto directamente en <code>htdocs</code>. O deja cada proyecto en su carpeta, o apunta <code>DocumentRoot</code> en <code>httpd.conf</code> a tu proyecto.</p>
</div>

<div class="kyp-problem">
<h3>El panel es accesible desde internet</h3>
<p><strong>Problema:</strong> XAMPP está pensado para desarrollo, y su panel, PHPInfo y documentación aparecen en servidores públicos más a menudo de lo que parece.</p>
<p><strong>Solución:</strong> en un equipo expuesto a internet, borra <code>htdocs/dashboard</code> y el archivo de redirección, pon una contraseña al root de MySQL y deja phpMyAdmin limitado con <code>Require local</code>.</p>
</div>

</div>

---

## Resumen

* **Qué es**: `localhost/dashboard` es la página de bienvenida de XAMPP. `htdocs/index.php` redirige `localhost/` a ella, y los archivos están en `htdocs/dashboard`.
* **Qué te dice**: si carga, el Apache de XAMPP está funcionando en el puerto 80. PHPInfo y phpMyAdmin quedan a un clic.
* **Lo primero si falla**: arranca Apache en el Control Panel y luego mira quién ocupa el puerto 80. En Windows, el PID 4 significa IIS.

<div class="kyp-quick">
<h3>Comandos rápidos</h3>
<div class="kyp-quick__code">
<code>
# Mira adónde te manda localhost (XAMPP: 302 a /dashboard/)<br>
curl -I http://localhost/<br><br>
# Arranca XAMPP en Linux<br>
sudo /opt/lampp/lampp start<br><br>
# Windows: busca quién ocupa el puerto 80<br>
netstat -ano | findstr :80<br><br>
# Comparte tus proyectos de htdocs desde cualquier sitio, con autenticación básica<br>
ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password
</code>
</div>
<p class="kyp-quick__note">
Usa estos comandos para comprobar, arrancar y compartir XAMPP en localhost
</p>
</div>
