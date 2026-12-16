---
title: "localhost/phpmyadmin - Default Login, Setup and Troubleshooting Guide"
description: "Complete guide to localhost/phpmyadmin - where phpMyAdmin lives on XAMPP, WampServer, MAMP, Linux and Docker, the default root login, and how to fix 404, 403 and #1045 access denied errors."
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
  <p class="kyp-hero__sub">phpMyAdmin Database Manager</p>
  <a href="http://localhost/phpmyadmin/" target="_blank" class="kyp-hero__btn">
    Open localhost/phpmyadmin
  </a>
  <p class="kyp-hero__note">
    Open phpMyAdmin on a local XAMPP, WampServer or Linux Apache install
  </p>
</div>

**localhost/phpmyadmin** is where **phpMyAdmin**, the browser tool for managing MySQL and MariaDB databases, lives on a local web server. It isn't a port. `localhost` is your own machine on port 80, the default HTTP port, which is why the browser doesn't show a number, and `/phpmyadmin` is a folder that Apache maps to the phpMyAdmin files. XAMPP, WampServer, Laragon and the Debian/Ubuntu `phpmyadmin` package all put it at exactly this address.

When it loads you get the phpMyAdmin interface: your databases in the left sidebar, and tabs to browse tables, run SQL, import and export `.sql` dumps, and manage users. Most people end up here because a WordPress, Laravel or PHP tutorial said "create a database in phpMyAdmin". If Apache runs on another port, add it to the address: `localhost:8080/phpmyadmin` after a port 80 conflict, or port 8888 on MAMP.

---

## Access localhost/phpmyadmin from Other Devices

phpMyAdmin is served by Apache on port 80, so point a {{< link href="https://pinggy.io/" >}}Pinggy tunnel{{< /link >}} at port 80 and add `/phpmyadmin/` to the URL it prints:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Then open `https://<your-url>.a.free.pinggy.link/phpmyadmin/` on the phone or laptop. On MAMP, tunnel port 8888 instead and use the phpMyAdmin path from the WebStart page.

This also gets around XAMPP's own block. XAMPP only lets phpMyAdmin answer requests from the machine it runs on (`Require local` in `httpd-xampp.conf`), which is why another computer on the same Wi-Fi gets a 403 page. The tunnel hands every request to Apache from the local machine itself, so you don't have to loosen that rule.

**Warning:** XAMPP's phpMyAdmin signs in as `root` with no password and no login page, so anyone with the tunnel URL gets full control of every database. Add basic auth to the tunnel with `ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password`, and set a MySQL root password before you share it.

---

## Where phpMyAdmin Lives on Each Local Stack

The address, the default login and the config file depend on how phpMyAdmin was installed:

<div class="kyp-grid">

<div class="kyp-card">
<h3>XAMPP</h3>
<ul>
<li><strong>URL:</strong> <code>http://localhost/phpmyadmin/</code>, also linked from <code>localhost/dashboard</code></li>
<li><strong>Login:</strong> none by default; it signs in as <code>root</code> with an empty password</li>
<li><strong>Config:</strong> <code>C:\xampp\phpMyAdmin\config.inc.php</code>, or <code>/opt/lampp/phpmyadmin/</code> on Linux</li>
<li><strong>Database:</strong> {{< link href="https://www.apachefriends.org/" >}}XAMPP{{< /link >}} ships MariaDB on port 3306</li>
</ul>
</div>

<div class="kyp-card">
<h3>WampServer</h3>
<ul>
<li><strong>URL:</strong> <code>http://localhost/phpmyadmin/</code>, or the tray icon menu</li>
<li><strong>Login:</strong> user <code>root</code>, leave the password empty</li>
<li><strong>Server Choice:</strong> the login page asks for MySQL or MariaDB. {{< link href="https://www.wampserver.com/en/" >}}WampServer{{< /link >}} runs both, the default one on 3306 and the other on a second port such as 3307</li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>URL:</strong> click <strong>WebStart</strong>, then phpMyAdmin under Tools. On a Mac it runs on port 8888 under a versioned path such as <code>/phpMyAdmin5/</code>, picked by your PHP version</li>
<li><strong>Login:</strong> user <code>root</code>, password <code>root</code></li>
<li><strong>Database:</strong> {{< link href="https://www.mamp.info/" >}}MAMP{{< /link >}} runs MySQL on port 8889</li>
</ul>
</div>

<div class="kyp-card">
<h3>Debian and Ubuntu (apt)</h3>
<ul>
<li><strong>Install:</strong> <code>sudo apt install phpmyadmin</code>, and tick <strong>apache2</strong> with the space bar when asked</li>
<li><strong>URL:</strong> <code>http://localhost/phpmyadmin/</code></li>
<li><strong>Login:</strong> a MySQL user with a password. The <code>root</code> account uses socket login on these systems and is refused here</li>
<li><strong>Files:</strong> config in <code>/etc/phpmyadmin/</code>, code in <code>/usr/share/phpmyadmin/</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Docker and Laragon</h3>
<ul>
<li><strong>{{< link href="https://hub.docker.com/_/phpmyadmin" >}}Docker image{{< /link >}}:</strong> serves phpMyAdmin at the root of the port you map, so <code>-p 8080:80</code> means <code>http://localhost:8080/</code>, not <code>/phpmyadmin</code>. <code>PMA_HOST</code> sets the database server</li>
<li><strong>{{< link href="https://laragon.org/" >}}Laragon{{< /link >}}:</strong> phpMyAdmin is an add-on (Menu, Tools, Quick add). After that it is at <code>localhost/phpmyadmin</code> with <code>root</code> and no password</li>
</ul>
</div>

</div>

If you just installed one of these and the page doesn't load, start with the steps below. Most problems come down to Apache or MySQL not running, or something else holding port 80.

---

## How to Troubleshoot localhost/phpmyadmin

<div class="kyp-step">
<h3>Step 1: Check that Apache and MySQL are Running</h3>
<p><strong>Action:</strong> phpMyAdmin needs both. In the XAMPP Control Panel, Apache and MySQL should both be green. WampServer's tray icon turns green only when all its services run. On Linux, check <code>systemctl status apache2</code> and <code>systemctl status mysql</code> (or <code>mariadb</code>).</p>
</div>

<div class="kyp-step">
<h3>Step 2: See What Owns Port 80</h3>
<p><strong>Action:</strong> Run <code>netstat -ano | findstr :80</code> on Windows or <code>sudo lsof -i :80</code> on macOS and Linux. On Windows, PID 4 is the System process, usually IIS or the World Wide Web Publishing Service. Stop that service, or move Apache to 8080 by changing <code>Listen 80</code> to <code>Listen 8080</code> in <code>httpd.conf</code> and use <code>localhost:8080/phpmyadmin</code>.</p>
</div>

<div class="kyp-step">
<h3>Step 3: Test the URL</h3>
<p><strong>Action:</strong> Run <code>curl -I http://localhost/phpmyadmin/</code>. A <code>200</code> means phpMyAdmin answers. A <code>404</code> means Apache runs but doesn't know the <code>/phpmyadmin</code> path, and a <code>403</code> means an access rule blocks you. Both are covered below.</p>
</div>

---

## Common Problems and Solutions

Here are typical issues with `localhost/phpmyadmin` and how to resolve them:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>"404 Not Found" on Debian or Ubuntu</h3>
<p><strong>Problem:</strong> Apache works, but <code>/phpmyadmin</code> returns "The requested URL was not found on this server". This usually means <strong>apache2</strong> wasn't ticked during <code>apt install</code>, so Apache never got the phpMyAdmin config.</p>
<p><strong>Solution:</strong> Link the config in and reload Apache: <code>sudo ln -s /etc/phpmyadmin/apache.conf /etc/apache2/conf-available/phpmyadmin.conf</code>, then <code>sudo a2enconf phpmyadmin</code> and <code>sudo systemctl reload apache2</code>. On Nginx the package adds no config at all, so you have to add a <code>location</code> for <code>/usr/share/phpmyadmin</code> yourself.</p>
</div>

<div class="kyp-problem">
<h3>"403 Access forbidden!" from Another Device</h3>
<p><strong>Problem:</strong> phpMyAdmin works on the XAMPP machine but another computer on the network gets "Access forbidden!".</p>
<p><strong>Solution:</strong> That's the <code>Require local</code> rule for phpMyAdmin in <code>xampp\apache\conf\extra\httpd-xampp.conf</code>. Use the Pinggy tunnel above, or allow only your own network with <code>Require ip 192.168.1</code> and restart Apache. Avoid <code>Require all granted</code>, which opens phpMyAdmin to anyone who can reach the machine.</p>
</div>

<div class="kyp-problem">
<h3>"#1045 - Access denied for user 'root'@'localhost'"</h3>
<p><strong>Problem:</strong> With <code>(using password: NO)</code>, you gave MySQL's root user a password, but XAMPP's <code>config.inc.php</code> still sends an empty one. With <code>(using password: YES)</code>, the password is wrong.</p>
<p><strong>Solution:</strong> Put the new password in <code>$cfg['Servers'][$i]['password']</code>, or set <code>$cfg['Servers'][$i]['auth_type'] = 'cookie';</code> so phpMyAdmin shows a login form instead of signing in on its own.</p>
</div>

<div class="kyp-problem">
<h3>"#1698 - Access denied for user 'root'@'localhost'" on Ubuntu</h3>
<p><strong>Problem:</strong> MySQL's <code>root</code> account on Ubuntu and Debian logs in through the system user (<code>auth_socket</code> or <code>unix_socket</code>), not a password, so phpMyAdmin can't use it.</p>
<p><strong>Solution:</strong> Leave root alone and make a separate admin user: run <code>sudo mysql</code>, then <code>CREATE USER 'admin'@'localhost' IDENTIFIED BY 'a-strong-password';</code> and <code>GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost' WITH GRANT OPTION;</code>. Log in to phpMyAdmin as <code>admin</code>.</p>
</div>

<div class="kyp-problem">
<h3>"#2002 - No such file or directory" or "Connection Refused"</h3>
<p><strong>Problem:</strong> phpMyAdmin loads but can't reach the database server. On Windows the message is "No connection could be made because the target machine actively refused it".</p>
<p><strong>Solution:</strong> Start MySQL or MariaDB. If XAMPP says "MySQL shutdown unexpectedly", another MySQL service often holds port 3306, so stop it in Windows Services and read <code>mysql\data\mysql_error.log</code>. If the server runs but phpMyAdmin looks in the wrong place, set <code>$cfg['Servers'][$i]['host'] = '127.0.0.1';</code> to connect over TCP instead of a socket.</p>
</div>

<div class="kyp-problem">
<h3>Import Fails: "You probably tried to upload a file that is too large"</h3>
<p><strong>Problem:</strong> The <code>.sql</code> dump is bigger than PHP's upload limit, which phpMyAdmin shows as "Max:" next to the file picker.</p>
<p><strong>Solution:</strong> Raise <code>upload_max_filesize</code> and <code>post_max_size</code> in <code>php.ini</code> (XAMPP: <code>xampp\php\php.ini</code>) and restart Apache. For very large dumps, skip the browser and import from a terminal: <code>mysql -u root -p dbname &lt; dump.sql</code>.</p>
</div>

</div>

---

## Summary

* **What it is**: `localhost/phpmyadmin` is phpMyAdmin served by your local Apache on port 80, the default address on XAMPP, WampServer, Laragon and Debian/Ubuntu. MAMP uses port 8888, and the Docker image serves it at the root of whatever port you map.
* **Default login**: `root` with an empty password on XAMPP, WampServer and Laragon, `root`/`root` on MAMP, and a user you create yourself on Ubuntu.
* **First thing to try when it's broken**: check that Apache and MySQL both run, then `curl -I http://localhost/phpmyadmin/` to tell a 404 (missing config) from a 403 (access rule).

<div class="kyp-quick">
<h3>Quick Start Commands</h3>
<div class="kyp-quick__code">
<code>
# Check that phpMyAdmin answers (200 is good)<br>
curl -I http://localhost/phpmyadmin/<br><br>
# Install on Debian/Ubuntu with Apache<br>
sudo apt install phpmyadmin<br><br>
# Fix a 404 on Debian/Ubuntu: link and enable the Apache config<br>
sudo ln -s /etc/phpmyadmin/apache.conf /etc/apache2/conf-available/phpmyadmin.conf<br>
sudo a2enconf phpmyadmin &amp;&amp; sudo systemctl reload apache2<br><br>
# Run phpMyAdmin in Docker on localhost:8080<br>
docker run -d --name phpmyadmin -e PMA_ARBITRARY=1 -p 8080:80 phpmyadmin<br><br>
# Share it from anywhere, behind basic auth<br>
ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password
</code>
</div>
<p class="kyp-quick__note">
Use these commands to check, install and share phpMyAdmin on localhost
</p>
</div>
