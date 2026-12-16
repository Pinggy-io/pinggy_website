---
title: "localhost/wordpress - Guía de WordPress en local y acceso a wp-admin"
description: "Guía completa de localhost/wordpress - dónde está un sitio WordPress local en XAMPP, WampServer, MAMP y Linux, cómo entrar en localhost/wordpress/wp-admin y cómo arreglar los errores de base de datos, redirecciones y 404."
date: 2026-12-15T10:00:00+05:30
lastmod: 2026-12-15T10:00:00+05:30
draft: false
tags: ["localhost", "WordPress", "web server", "database"]
schemahowto: true
outputs:
  - HTML
  - AMP
---

<div class="kyp-hero">
  <p class="kyp-hero__port">localhost/wordpress</p>
  <p class="kyp-hero__sub">Sitio WordPress local</p>
  <a href="http://localhost/wordpress/" target="_blank" class="kyp-hero__btn">
    Abrir localhost/wordpress
  </a>
  <p class="kyp-hero__note">
    Escritorio: <a href="http://localhost/wordpress/wp-admin/" target="_blank">localhost/wordpress/wp-admin</a>
  </p>
</div>

**localhost/wordpress** es la dirección de un sitio WordPress que funciona en tu propio ordenador, dentro de una carpeta llamada `wordpress` en la raíz de documentos del servidor web local. El nombre viene de la descarga: el zip de {{< link href="https://es.wordpress.org/download/" >}}wordpress.org{{< /link >}} se descomprime en una carpeta llamada `wordpress`, y casi todo el mundo la deja tal cual en el `htdocs` de XAMPP o en el `www` de WampServer. Apache la sirve en el puerto 80, el puerto HTTP por defecto, así que la dirección no lleva número de puerto.

El escritorio de WordPress está un nivel más abajo, en **localhost/wordpress/wp-admin**. Ahí escribes entradas, instalas temas y plugins y cambias los ajustes. Si llamaste a la carpeta de otra forma, la dirección sigue a la carpeta (`localhost/miblog/wp-admin`), y si pusiste los archivos de WordPress directamente en `htdocs`, es simplemente `localhost/wp-admin`.

---

## Acceder a localhost/wordpress desde otros dispositivos

Apunta un {{< link href="https://pinggy.io/" >}}túnel de Pinggy{{< /link >}} al puerto 80, donde Apache sirve el sitio (el 8888 en MAMP):

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

WordPress necesita un paso más. Guarda su propia dirección (`http://localhost/wordpress`) en la base de datos y manda allí a todos los visitantes, así que un móvil que abre la URL del túnel acaba redirigido a `localhost`, que en el móvil significa el propio móvil. Para que WordPress use la dirección desde la que lo abrieron, añade estas líneas a `wp-config.php`, encima de la línea `/* That's all, stop editing! */`:

```php
if (isset($_SERVER['HTTP_HOST'])) {
    if (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https') {
        $_SERVER['HTTPS'] = 'on';
    }
    $scheme = empty($_SERVER['HTTPS']) ? 'http' : 'https';
    define('WP_HOME', $scheme . '://' . $_SERVER['HTTP_HOST'] . '/wordpress');
    define('WP_SITEURL', WP_HOME);
}
```

Pinggy le dice al sitio que el visitante llegó por HTTPS con la cabecera `X-Forwarded-Proto`, y el primer `if` se lo pasa a WordPress. Sin él, el escritorio redirige una y otra vez a `https://` y el navegador se detiene con «demasiadas redirecciones». Ahora abre `https://<tu-url>.a.free.pinggy.link/wordpress/` en cualquier dispositivo, y añade `wp-admin/` para el escritorio, mientras `localhost/wordpress` sigue funcionando en tu equipo.

Las imágenes que ya pusiste en las entradas siguen apuntando a `http://localhost/wordpress/...`, porque WordPress escribe URL completas en el contenido, así que no cargarán en otros dispositivos. Las nuevas subidas funcionan bien. Quita estas líneas antes de mover el sitio a un servidor real. ¿Usas LocalWP? Consulta [Sharing LocalWP WordPress sites](/blog/sharing_localwp_wordpress_sites/) (en inglés).

---

## Dónde está WordPress en cada entorno local

La carpeta, la dirección y el acceso a la base de datos dependen de la herramienta que ejecuta el sitio:

<div class="kyp-grid">

<div class="kyp-card">
<h3>XAMPP</h3>
<ul>
<li><strong>Carpeta:</strong> <code>C:\xampp\htdocs\wordpress</code>, o <code>/opt/lampp/htdocs/wordpress</code> en Linux</li>
<li><strong>URL:</strong> <code>http://localhost/wordpress/</code></li>
<li><strong>Base de datos para el instalador:</strong> usuario <code>root</code>, contraseña vacía, servidor <code>localhost</code>. Crea antes la base de datos en <a href="/es/know_your_port/localhost_phpmyadmin/">localhost/phpmyadmin</a></li>
</ul>
</div>

<div class="kyp-card">
<h3>WampServer</h3>
<ul>
<li><strong>Carpeta:</strong> <code>C:\wamp64\www\wordpress</code></li>
<li><strong>URL:</strong> <code>http://localhost/wordpress/</code></li>
<li><strong>Base de datos:</strong> usuario <code>root</code>, contraseña vacía, servidor <code>localhost</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>Carpeta:</strong> <code>/Applications/MAMP/htdocs/wordpress</code></li>
<li><strong>URL:</strong> <code>http://localhost:8888/wordpress/</code>, porque {{< link href="https://www.mamp.info/" >}}MAMP{{< /link >}} ejecuta Apache en el puerto 8888 en un Mac</li>
<li><strong>Base de datos:</strong> usuario <code>root</code>, contraseña <code>root</code>, servidor <code>localhost</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Linux (Apache)</h3>
<ul>
<li><strong>Carpeta:</strong> <code>/var/www/html/wordpress</code>, propiedad de <code>www-data</code> en Debian y Ubuntu</li>
<li><strong>URL:</strong> <code>http://localhost/wordpress/</code></li>
<li><strong>Base de datos:</strong> un usuario de MySQL que creas para el sitio, porque <code>root</code> entra con el usuario del sistema y aquí no sirve</li>
</ul>
</div>

<div class="kyp-card">
<h3>wp-env y Docker</h3>
<ul>
<li><strong>{{< link href="https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/" >}}wp-env{{< /link >}}:</strong> <code>npx @wordpress/env start</code> (necesita Docker) sirve el sitio en <code>http://localhost:8888</code>, con un sitio de pruebas en el 8889. Entra en <code>/wp-admin</code> con <code>admin</code> / <code>password</code></li>
<li><strong>{{< link href="https://hub.docker.com/_/wordpress" >}}Imagen de Docker{{< /link >}}:</strong> sirve WordPress en la raíz del puerto que publiques, así que <code>-p 8080:80</code> significa <code>http://localhost:8080/</code>, no <code>/wordpress</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>LocalWP y Studio</h3>
<ul>
<li><strong>{{< link href="https://localwp.com/" >}}LocalWP{{< /link >}}:</strong> da a cada sitio su propio dominio, como <code>http://misitio.local</code>, así que no hay ruta <code>/wordpress</code>. El escritorio está en <code>misitio.local/wp-admin</code></li>
<li><strong>{{< link href="https://developer.wordpress.com/studio/" >}}Studio{{< /link >}}:</strong> la aplicación local de WordPress.com elige un puerto libre de localhost para cada sitio, o un dominio propio. La aplicación muestra la dirección y tiene un botón para abrir wp-admin</li>
</ul>
</div>

</div>

---

## Entrar en localhost/wordpress/wp-admin

Si abres `localhost/wordpress/wp-admin` sin haber iniciado sesión, te lleva a `localhost/wordpress/wp-login.php`. El acceso ahí es el **usuario y la contraseña de WordPress que elegiste durante la instalación**, no la cuenta `root` de la base de datos. Una vez dentro, el escritorio está bajo `wp-admin/`, y `localhost/wordpress/` muestra el sitio tal como lo ven los visitantes.

Si WordPress aún no está instalado, `localhost/wordpress` abre el instalador:

1. Crea una base de datos vacía, por ejemplo `wordpress`, en phpMyAdmin.
2. Abre `localhost/wordpress`. Sin `wp-config.php` todavía, va a `wp-admin/setup-config.php` y pide el idioma, y después el nombre de la base de datos, el usuario, la contraseña, el servidor (`localhost`) y el prefijo de tablas (`wp_`).
3. En la siguiente pantalla, elige el título del sitio, tu usuario de administrador, la contraseña y el correo, y pulsa **Instalar WordPress**.
4. Entra en `localhost/wordpress/wp-admin` con ese usuario y esa contraseña.

---

## Cómo resolver problemas con localhost/wordpress

<div class="kyp-step">
<h3>Paso 1: comprueba que Apache y MySQL están en marcha</h3>
<p><strong>Acción:</strong> WordPress necesita los dos. En el XAMPP Control Panel, Apache y MySQL deben aparecer en verde, y el icono de WampServer en la bandeja debe estar verde. En Linux, revisa <code>systemctl status apache2</code> y <code>systemctl status mysql</code> (o <code>mariadb</code>).</p>
</div>

<div class="kyp-step">
<h3>Paso 2: revisa la carpeta</h3>
<p><strong>Acción:</strong> la dirección tiene que coincidir con la ruta de la carpeta bajo la raíz de documentos. <code>wp-config.php</code> (o, antes de instalar, <code>wp-config-sample.php</code>) debe estar directamente en <code>htdocs\wordpress</code>. Si descomprimiste dentro de una carpeta que ya se llamaba <code>wordpress</code>, puede que tengas <code>htdocs\wordpress\wordpress</code>, y el sitio esté en <code>localhost/wordpress/wordpress</code>.</p>
</div>

<div class="kyp-step">
<h3>Paso 3: prueba la URL</h3>
<p><strong>Acción:</strong> ejecuta <code>curl -I http://localhost/wordpress/</code>. Un <code>200</code> significa que el sitio funciona. Un <code>302</code> a <code>setup-config.php</code> significa que WordPress aún no está instalado. Un <code>301</code> muestra, en su cabecera <code>Location</code>, la dirección que WordPress tiene guardada, que es lo primero que hay que mirar cuando te manda una y otra vez a otro sitio.</p>
</div>

---

## Problemas habituales y sus soluciones

Estos son los problemas típicos con `localhost/wordpress` y cómo resolverlos:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>«Error establishing a database connection»</h3>
<p><strong>Problema:</strong> WordPress no consigue entrar en MySQL, porque MySQL no está en marcha o porque los datos de <code>wp-config.php</code> están mal.</p>
<p><strong>Solución:</strong> arranca MySQL y revisa <code>DB_NAME</code>, <code>DB_USER</code>, <code>DB_PASSWORD</code> y <code>DB_HOST</code> en <code>wp-config.php</code>. En XAMPP y WampServer la contraseña está vacía, en MAMP es <code>root</code>. Comprueba también que la base de datos existe en phpMyAdmin. Si <code>localhost</code> falla como servidor, prueba <code>127.0.0.1</code>, o <code>127.0.0.1:8889</code> en MAMP.</p>
</div>

<div class="kyp-problem">
<h3>«404 Not Found» u «Object not found!»</h3>
<p><strong>Problema:</strong> Apache funciona, pero no hay nada en <code>/wordpress</code>.</p>
<p><strong>Solución:</strong> revisa el nombre y el anidamiento de la carpeta del paso 2. En Linux los nombres de carpeta distinguen mayúsculas, así que <code>WordPress</code> y <code>wordpress</code> son direcciones distintas. Si los archivos están directamente en <code>htdocs</code>, usa <code>localhost/</code> y <code>localhost/wp-admin</code>.</p>
</div>

<div class="kyp-problem">
<h3>wp-admin redirige a otra dirección, o «demasiadas redirecciones»</h3>
<p><strong>Problema:</strong> cambiaste el nombre de la carpeta, moviste Apache a otro puerto o cambiaste la <strong>Dirección de WordPress</strong> o la <strong>Dirección del sitio</strong> en Ajustes, Generales. WordPress sigue redirigiendo a la dirección que tiene guardada.</p>
<p><strong>Solución:</strong> corrige <code>siteurl</code> y <code>home</code> en la tabla <code>wp_options</code> con phpMyAdmin, o fuerza las dos en <code>wp-config.php</code> con <code>define('WP_HOME', 'http://localhost/wordpress');</code> y <code>define('WP_SITEURL', 'http://localhost/wordpress');</code>. Después borra las cookies de localhost en el navegador. Nuestra guía del <a href="/blog/too_many_redirects/">error Too Many Redirects</a> (en inglés) explica las demás causas.</p>
</div>

<div class="kyp-problem">
<h3>Olvidaste la contraseña de wp-admin</h3>
<p><strong>Problema:</strong> el enlace de contraseña olvidada envía un correo, y un servidor local normalmente no puede enviar correo.</p>
<p><strong>Solución:</strong> con {{< link href="https://wp-cli.org/" >}}WP-CLI{{< /link >}}, ejecuta <code>wp user update admin --user_pass=new-password</code> en la carpeta de WordPress. Sin él, abre la tabla <code>wp_users</code> en phpMyAdmin, edita tu usuario, elige <code>MD5</code> en la columna de función de <code>user_pass</code>, escribe una contraseña nueva y guarda. WordPress acepta el hash MD5 una vez y lo cambia por uno más seguro al entrar.</p>
</div>

<div class="kyp-problem">
<h3>La portada funciona, pero cada entrada da 404</h3>
<p><strong>Problema:</strong> tras cambiar los enlaces permanentes a «Nombre de la entrada», URL como <code>localhost/wordpress/hello-world/</code> devuelven el 404 de Apache. Pasa en Linux, donde Apache ignora por defecto las reglas del <code>.htaccess</code> de WordPress.</p>
<p><strong>Solución:</strong> ejecuta <code>sudo a2enmod rewrite</code>, pon <code>AllowOverride All</code> en el bloque <code>&lt;Directory /var/www/&gt;</code> de <code>/etc/apache2/apache2.conf</code> y recarga Apache. Después guarda de nuevo los ajustes de enlaces permanentes. XAMPP y WampServer ya lo permiten.</p>
</div>

<div class="kyp-problem">
<h3>Instalar un plugin pide credenciales FTP</h3>
<p><strong>Problema:</strong> en Linux, instalar un plugin o un tema muestra «To perform the requested action, WordPress needs to access your web server». WordPress no puede escribir en su propia carpeta, así que pide FTP.</p>
<p><strong>Solución:</strong> dale la carpeta al usuario del servidor web: <code>sudo chown -R www-data:www-data /var/www/html/wordpress</code>. Así la instalación se hace directamente, sin FTP.</p>
</div>

</div>

---

## Resumen

* **Qué es**: `localhost/wordpress` es un sitio WordPress en una carpeta `wordpress` bajo la raíz de documentos de tu servidor web local, servido en el puerto 80. MAMP usa el puerto 8888, wp-env sirve en `localhost:8888`, y LocalWP y Studio dan a cada sitio su propia dirección.
* **El escritorio**: `localhost/wordpress/wp-admin`, con el usuario y la contraseña de la instalación, no con el acceso a la base de datos.
* **Lo primero si falla**: comprueba que Apache y MySQL están en marcha y luego ejecuta `curl -I http://localhost/wordpress/` para ver si WordPress responde, pide instalarse o redirige a una dirección que tiene guardada.

<div class="kyp-quick">
<h3>Comandos rápidos</h3>
<div class="kyp-quick__code">
<code>
# Comprueba qué responde WordPress (200, o una redirección y su Location)<br>
curl -I http://localhost/wordpress/<br><br>
# Arranca un WordPress local con wp-env en localhost:8888 (necesita Docker)<br>
npx @wordpress/env start<br><br>
# Cambia la contraseña del administrador con WP-CLI<br>
wp user update admin --user_pass=new-password<br><br>
# Compártelo desde cualquier sitio (añade antes las líneas de wp-config.php de arriba)<br>
ssh -p 443 -R0:localhost:80 free.pinggy.io
</code>
</div>
<p class="kyp-quick__note">
Usa estos comandos para comprobar, ejecutar y compartir WordPress en localhost
</p>
</div>
