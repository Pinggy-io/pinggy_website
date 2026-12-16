---
title: "localhost/phpmyadmin - Guía de acceso, configuración y errores de phpMyAdmin"
description: "Guía completa de localhost/phpmyadmin - dónde está phpMyAdmin en XAMPP, WampServer, MAMP, Linux y Docker, el usuario root por defecto y cómo arreglar los errores 404, 403 y #1045 de acceso denegado."
date: 2026-12-15T10:00:00+05:30
lastmod: 2026-12-15T10:00:00+05:30
draft: false
tags: ["localhost", "database", "web server", "sql", "MariaDB"]
schemahowto: true
outputs:
  - HTML
  - AMP
---

<div class="kyp-hero">
  <p class="kyp-hero__port">localhost/phpmyadmin</p>
  <p class="kyp-hero__sub">Gestor de bases de datos phpMyAdmin</p>
  <a href="http://localhost/phpmyadmin/" target="_blank" class="kyp-hero__btn">
    Abrir localhost/phpmyadmin
  </a>
  <p class="kyp-hero__note">
    Abre phpMyAdmin en una instalación local de XAMPP, WampServer o Apache en Linux
  </p>
</div>

**localhost/phpmyadmin** es la dirección de **phpMyAdmin**, la herramienta web para gestionar bases de datos MySQL y MariaDB, en un servidor web local. No es un puerto. `localhost` es tu propio equipo en el puerto 80, el puerto HTTP por defecto, y por eso el navegador no muestra ningún número, y `/phpmyadmin` es una carpeta que Apache asocia a los archivos de phpMyAdmin. XAMPP, WampServer, Laragon y el paquete `phpmyadmin` de Debian/Ubuntu lo colocan justo en esta dirección.

Cuando carga, ves la interfaz de phpMyAdmin: tus bases de datos en la barra lateral izquierda y pestañas para explorar tablas, lanzar SQL, importar y exportar volcados `.sql` y gestionar usuarios. La mayoría llega aquí porque un tutorial de WordPress, Laravel o PHP dice «crea una base de datos en phpMyAdmin». Si Apache usa otro puerto, añádelo a la dirección: `localhost:8080/phpmyadmin` tras un conflicto con el puerto 80, o el puerto 8888 en MAMP.

---

## Acceder a localhost/phpmyadmin desde otros dispositivos

Apache sirve phpMyAdmin en el puerto 80, así que apunta un {{< link href="https://pinggy.io/" >}}túnel de Pinggy{{< /link >}} al puerto 80 y añade `/phpmyadmin/` a la URL que te muestra:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Después abre `https://<tu-url>.a.free.pinggy.link/phpmyadmin/` en el móvil o el portátil. En MAMP, abre el túnel al puerto 8888 y usa la ruta de phpMyAdmin que aparece en la página WebStart.

Así también esquivas el bloqueo propio de XAMPP. XAMPP solo deja que phpMyAdmin responda a peticiones del equipo donde se ejecuta (`Require local` en `httpd-xampp.conf`), y por eso otro ordenador en la misma wifi recibe una página 403. El túnel entrega cada petición a Apache desde el propio equipo local, así que no hace falta relajar esa regla.

**Aviso:** el phpMyAdmin de XAMPP entra como `root` sin contraseña y sin página de inicio de sesión, así que cualquiera con la URL del túnel controla todas tus bases de datos. Añade autenticación básica al túnel con `ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password` y pon una contraseña al root de MySQL antes de compartirlo.

---

## Dónde está phpMyAdmin en cada entorno local

La dirección, el usuario por defecto y el archivo de configuración dependen de cómo se instaló phpMyAdmin:

<div class="kyp-grid">

<div class="kyp-card">
<h3>XAMPP</h3>
<ul>
<li><strong>URL:</strong> <code>http://localhost/phpmyadmin/</code>, también enlazada desde <code>localhost/dashboard</code></li>
<li><strong>Acceso:</strong> sin pantalla de inicio de sesión por defecto; entra como <code>root</code> con la contraseña vacía</li>
<li><strong>Configuración:</strong> <code>C:\xampp\phpMyAdmin\config.inc.php</code>, o <code>/opt/lampp/phpmyadmin/</code> en Linux</li>
<li><strong>Base de datos:</strong> {{< link href="https://www.apachefriends.org/" >}}XAMPP{{< /link >}} incluye MariaDB en el puerto 3306</li>
</ul>
</div>

<div class="kyp-card">
<h3>WampServer</h3>
<ul>
<li><strong>URL:</strong> <code>http://localhost/phpmyadmin/</code>, o desde el menú del icono de la bandeja</li>
<li><strong>Acceso:</strong> usuario <code>root</code> y la contraseña vacía</li>
<li><strong>Server Choice:</strong> la página de acceso pregunta si quieres MySQL o MariaDB. {{< link href="https://www.wampserver.com/" >}}WampServer{{< /link >}} ejecuta los dos, el principal en el 3306 y el otro en un segundo puerto como el 3307</li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>URL:</strong> pulsa <strong>WebStart</strong> y luego phpMyAdmin en Tools. En un Mac funciona en el puerto 8888, en una ruta con versión como <code>/phpMyAdmin5/</code> que depende de tu versión de PHP</li>
<li><strong>Acceso:</strong> usuario <code>root</code>, contraseña <code>root</code></li>
<li><strong>Base de datos:</strong> {{< link href="https://www.mamp.info/" >}}MAMP{{< /link >}} ejecuta MySQL en el puerto 8889</li>
</ul>
</div>

<div class="kyp-card">
<h3>Debian y Ubuntu (apt)</h3>
<ul>
<li><strong>Instalación:</strong> <code>sudo apt install phpmyadmin</code>, y marca <strong>apache2</strong> con la barra espaciadora cuando te lo pregunte</li>
<li><strong>URL:</strong> <code>http://localhost/phpmyadmin/</code></li>
<li><strong>Acceso:</strong> un usuario de MySQL con contraseña. La cuenta <code>root</code> entra por socket en estos sistemas y aquí la rechaza</li>
<li><strong>Archivos:</strong> configuración en <code>/etc/phpmyadmin/</code>, código en <code>/usr/share/phpmyadmin/</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Docker y Laragon</h3>
<ul>
<li><strong>{{< link href="https://hub.docker.com/_/phpmyadmin" >}}Imagen de Docker{{< /link >}}:</strong> sirve phpMyAdmin en la raíz del puerto que publiques, así que <code>-p 8080:80</code> significa <code>http://localhost:8080/</code>, no <code>/phpmyadmin</code>. <code>PMA_HOST</code> indica el servidor de base de datos</li>
<li><strong>{{< link href="https://laragon.org/" >}}Laragon{{< /link >}}:</strong> phpMyAdmin es un complemento (Menu, Tools, Quick add). Después queda en <code>localhost/phpmyadmin</code> con <code>root</code> y sin contraseña</li>
</ul>
</div>

</div>

Si acabas de instalar uno de estos y la página no carga, empieza por los pasos de abajo. Casi todos los problemas se reducen a que Apache o MySQL no están en marcha, o a que otra cosa ocupa el puerto 80.

---

## Cómo resolver problemas con localhost/phpmyadmin

<div class="kyp-step">
<h3>Paso 1: comprueba que Apache y MySQL están en marcha</h3>
<p><strong>Acción:</strong> phpMyAdmin necesita los dos. En el XAMPP Control Panel, Apache y MySQL deben aparecer en verde. El icono de WampServer en la bandeja solo se pone verde cuando todos sus servicios funcionan. En Linux, revisa <code>systemctl status apache2</code> y <code>systemctl status mysql</code> (o <code>mariadb</code>).</p>
</div>

<div class="kyp-step">
<h3>Paso 2: mira quién ocupa el puerto 80</h3>
<p><strong>Acción:</strong> ejecuta <code>netstat -ano | findstr :80</code> en Windows o <code>sudo lsof -i :80</code> en macOS y Linux. En Windows, el PID 4 es el proceso System, normalmente IIS o el servicio World Wide Web Publishing. Detén ese servicio, o mueve Apache al 8080 cambiando <code>Listen 80</code> por <code>Listen 8080</code> en <code>httpd.conf</code> y usa <code>localhost:8080/phpmyadmin</code>.</p>
</div>

<div class="kyp-step">
<h3>Paso 3: prueba la URL</h3>
<p><strong>Acción:</strong> ejecuta <code>curl -I http://localhost/phpmyadmin/</code>. Un <code>200</code> significa que phpMyAdmin responde. Un <code>404</code> significa que Apache funciona pero no conoce la ruta <code>/phpmyadmin</code>, y un <code>403</code> significa que una regla de acceso te bloquea. Los dos se explican abajo.</p>
</div>

---

## Problemas habituales y sus soluciones

Estos son los problemas típicos con `localhost/phpmyadmin` y cómo resolverlos:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>«404 Not Found» en Debian o Ubuntu</h3>
<p><strong>Problema:</strong> Apache funciona, pero <code>/phpmyadmin</code> devuelve «The requested URL was not found on this server». Suele significar que no marcaste <strong>apache2</strong> durante el <code>apt install</code>, así que Apache nunca recibió la configuración de phpMyAdmin.</p>
<p><strong>Solución:</strong> enlaza la configuración y recarga Apache: <code>sudo ln -s /etc/phpmyadmin/apache.conf /etc/apache2/conf-available/phpmyadmin.conf</code>, después <code>sudo a2enconf phpmyadmin</code> y <code>sudo systemctl reload apache2</code>. En Nginx el paquete no añade ninguna configuración, así que tienes que añadir tú un <code>location</code> para <code>/usr/share/phpmyadmin</code>.</p>
</div>

<div class="kyp-problem">
<h3>«403 Access forbidden!» desde otro dispositivo</h3>
<p><strong>Problema:</strong> phpMyAdmin funciona en el equipo de XAMPP, pero otro ordenador de la red recibe «Access forbidden!».</p>
<p><strong>Solución:</strong> es la regla <code>Require local</code> de phpMyAdmin en <code>xampp\apache\conf\extra\httpd-xampp.conf</code>. Usa el túnel de Pinggy de arriba, o permite solo tu propia red con <code>Require ip 192.168.1</code> y reinicia Apache. Evita <code>Require all granted</code>, que abre phpMyAdmin a cualquiera que llegue al equipo.</p>
</div>

<div class="kyp-problem">
<h3>«#1045 - Access denied for user 'root'@'localhost'»</h3>
<p><strong>Problema:</strong> con <code>(using password: NO)</code>, le pusiste contraseña al root de MySQL, pero el <code>config.inc.php</code> de XAMPP sigue enviando una vacía. Con <code>(using password: YES)</code>, la contraseña es incorrecta.</p>
<p><strong>Solución:</strong> pon la nueva contraseña en <code>$cfg['Servers'][$i]['password']</code>, o define <code>$cfg['Servers'][$i]['auth_type'] = 'cookie';</code> para que phpMyAdmin muestre un formulario de acceso en lugar de entrar por su cuenta.</p>
</div>

<div class="kyp-problem">
<h3>«#1698 - Access denied for user 'root'@'localhost'» en Ubuntu</h3>
<p><strong>Problema:</strong> la cuenta <code>root</code> de MySQL en Ubuntu y Debian entra con el usuario del sistema (<code>auth_socket</code> o <code>unix_socket</code>), no con contraseña, así que phpMyAdmin no puede usarla.</p>
<p><strong>Solución:</strong> deja root como está y crea un usuario administrador aparte: ejecuta <code>sudo mysql</code>, luego <code>CREATE USER 'admin'@'localhost' IDENTIFIED BY 'a-strong-password';</code> y <code>GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost' WITH GRANT OPTION;</code>. Entra en phpMyAdmin como <code>admin</code>.</p>
</div>

<div class="kyp-problem">
<h3>«#2002 - No such file or directory» o conexión rechazada</h3>
<p><strong>Problema:</strong> phpMyAdmin carga pero no llega al servidor de base de datos. En Windows el mensaje es «No connection could be made because the target machine actively refused it».</p>
<p><strong>Solución:</strong> arranca MySQL o MariaDB. Si XAMPP dice «MySQL shutdown unexpectedly», muchas veces otro servicio de MySQL ocupa el puerto 3306, así que detenlo en los Servicios de Windows y lee <code>mysql\data\mysql_error.log</code>. Si el servidor funciona pero phpMyAdmin lo busca en otro sitio, define <code>$cfg['Servers'][$i]['host'] = '127.0.0.1';</code> para conectar por TCP en lugar de por socket.</p>
</div>

<div class="kyp-problem">
<h3>La importación falla: «You probably tried to upload a file that is too large»</h3>
<p><strong>Problema:</strong> el volcado <code>.sql</code> supera el límite de subida de PHP, que phpMyAdmin muestra como «Max:» junto al selector de archivo.</p>
<p><strong>Solución:</strong> sube <code>upload_max_filesize</code> y <code>post_max_size</code> en <code>php.ini</code> (en XAMPP: <code>xampp\php\php.ini</code>) y reinicia Apache. Para volcados muy grandes, olvídate del navegador e importa desde una terminal: <code>mysql -u root -p dbname &lt; dump.sql</code>.</p>
</div>

</div>

---

## Resumen

* **Qué es**: `localhost/phpmyadmin` es phpMyAdmin servido por tu Apache local en el puerto 80, la dirección por defecto en XAMPP, WampServer, Laragon y Debian/Ubuntu. MAMP usa el puerto 8888, y la imagen de Docker lo sirve en la raíz del puerto que publiques.
* **Acceso por defecto**: `root` con la contraseña vacía en XAMPP, WampServer y Laragon, `root`/`root` en MAMP, y un usuario que creas tú en Ubuntu.
* **Lo primero si falla**: comprueba que Apache y MySQL están en marcha y luego ejecuta `curl -I http://localhost/phpmyadmin/` para distinguir un 404 (falta la configuración) de un 403 (regla de acceso).

<div class="kyp-quick">
<h3>Comandos rápidos</h3>
<div class="kyp-quick__code">
<code>
# Comprueba que phpMyAdmin responde (200 es buena señal)<br>
curl -I http://localhost/phpmyadmin/<br><br>
# Instálalo en Debian/Ubuntu con Apache<br>
sudo apt install phpmyadmin<br><br>
# Arregla un 404 en Debian/Ubuntu: enlaza y activa la configuración de Apache<br>
sudo ln -s /etc/phpmyadmin/apache.conf /etc/apache2/conf-available/phpmyadmin.conf<br>
sudo a2enconf phpmyadmin &amp;&amp; sudo systemctl reload apache2<br><br>
# Ejecuta phpMyAdmin en Docker en localhost:8080<br>
docker run -d --name phpmyadmin -e PMA_ARBITRARY=1 -p 8080:80 phpmyadmin<br><br>
# Compártelo desde cualquier sitio, con autenticación básica<br>
ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password
</code>
</div>
<p class="kyp-quick__note">
Usa estos comandos para comprobar, instalar y compartir phpMyAdmin en localhost
</p>
</div>
