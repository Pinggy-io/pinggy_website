---
title: "localhost/dashboard - XAMPP Dashboard Guide"
description: "Complete guide to localhost/dashboard - the XAMPP welcome page, why localhost redirects to it, how to replace it with your own project, and how to fix it when it won't load."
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
  <p class="kyp-hero__sub">XAMPP Dashboard</p>
  <a href="http://localhost/dashboard/" target="_blank" class="kyp-hero__btn">
    Open localhost/dashboard
  </a>
  <p class="kyp-hero__note">
    The welcome page of a local XAMPP install, with links to PHPInfo and phpMyAdmin
  </p>
</div>

**localhost/dashboard** is the welcome page of **XAMPP**, the free Apache, MariaDB, PHP and Perl bundle from {{< link href="https://www.apachefriends.org/" >}}Apache Friends{{< /link >}}. Start Apache, open `http://localhost`, and XAMPP sends you to `localhost/dashboard/`: a "Welcome to XAMPP" page with the installed version and links to the FAQs, HOW-TO guides, PHPInfo and phpMyAdmin. If you can see it, Apache is installed and answering on port 80. Older XAMPP releases sent you to `localhost/xampp/` instead.

The redirect comes from one small file. XAMPP ships `htdocs/index.php` with a few lines that send every visit to `localhost/` on to `/dashboard/`, and the page itself lives in `htdocs/dashboard`. Your own projects go in their own folders next to it: `htdocs/myproject` opens at `localhost/myproject`.

---

## Access localhost/dashboard from Other Devices

Apache serves the dashboard and every project in `htdocs` on port 80, so one {{< link href="https://pinggy.io/" >}}Pinggy tunnel{{< /link >}} to port 80 shares them all:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

The dashboard itself isn't much to share, but the same URL reaches your work: open `https://<your-url>.a.free.pinggy.link/myproject/` on a phone to test the site you're building in `htdocs/myproject`.

**Warning:** the tunnel also exposes PHPInfo, which lists your PHP setup and file paths, and XAMPP's phpMyAdmin, which signs in as `root` with no password (see [localhost/phpmyadmin](/know_your_port/localhost_phpmyadmin/)). Add basic auth to the tunnel with `ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password`.

---

## What's on the XAMPP Dashboard

<div class="kyp-grid">

<div class="kyp-card">
<h3>Dashboard Links</h3>
<ul>
<li><strong>PHPInfo:</strong> <code>localhost/dashboard/phpinfo.php</code>, the full <code>phpinfo()</code> output: PHP version, loaded extensions and the <code>php.ini</code> in use</li>
<li><strong>phpMyAdmin:</strong> <a href="/know_your_port/localhost_phpmyadmin/">localhost/phpmyadmin</a>, to create and manage databases</li>
<li><strong>FAQs and HOW-TO guides:</strong> local copies of XAMPP's docs, under <code>localhost/dashboard/docs/</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Where the Files Live</h3>
<ul>
<li><strong>Windows:</strong> <code>C:\xampp\htdocs\dashboard</code>, with the redirect in <code>C:\xampp\htdocs\index.php</code></li>
<li><strong>Linux:</strong> <code>/opt/lampp/htdocs/dashboard</code></li>
<li><strong>macOS:</strong> <code>/Applications/XAMPP/xamppfiles/htdocs/dashboard</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Other Stacks and Apps</h3>
<ul>
<li><strong>WampServer:</strong> no <code>/dashboard</code>; its start page with your projects and tools is <code>localhost/</code> itself</li>
<li><strong>MAMP:</strong> its start page is <strong>WebStart</strong>, on port 8888 (see <a href="/know_your_port/localhost_8888/">localhost:8888</a>)</li>
<li><strong>{{< link href="https://doc.traefik.io/traefik/operations/dashboard/" >}}Traefik{{< /link >}}:</strong> serves its dashboard at <code>localhost:8080/dashboard/</code> when started with <code>--api.insecure=true</code></li>
<li><strong>Laravel Breeze and Jetstream:</strong> send you to <code>/dashboard</code> after login, at <code>localhost:8000/dashboard</code> with <code>php artisan serve</code></li>
</ul>
</div>

</div>

---

## How to Troubleshoot localhost/dashboard

<div class="kyp-step">
<h3>Step 1: Start Apache</h3>
<p><strong>Action:</strong> Click <strong>Start</strong> next to Apache in the XAMPP Control Panel and wait for it to turn green. On Linux run <code>sudo /opt/lampp/lampp start</code>, and on a Mac use the XAMPP manager app.</p>
</div>

<div class="kyp-step">
<h3>Step 2: See What Owns Port 80</h3>
<p><strong>Action:</strong> Run <code>netstat -ano | findstr :80</code> on Windows or <code>sudo lsof -i :80</code> on macOS and Linux. If something else holds the port, Apache can't start, or another web server answers instead of XAMPP.</p>
</div>

<div class="kyp-step">
<h3>Step 3: Test the Redirect</h3>
<p><strong>Action:</strong> Run <code>curl -I http://localhost/</code>. XAMPP answers <code>302 Found</code> with <code>Location: http://localhost/dashboard/</code>. Anything else means a different server, or a different <code>index.php</code>, is answering on port 80.</p>
</div>

---

## Common Problems and Solutions

Here are typical issues with `localhost/dashboard` and how to resolve them:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>"Port 80 in use by ... with PID 4!"</h3>
<p><strong>Problem:</strong> The XAMPP Control Panel won't start Apache. PID 4 is the Windows System process, usually IIS or the World Wide Web Publishing Service.</p>
<p><strong>Solution:</strong> Stop that service with <code>net stop W3SVC</code> in an admin terminal and set it to Manual in Services. Or move Apache: click <strong>Config</strong>, open <code>httpd.conf</code>, change <code>Listen 80</code> to <code>Listen 8080</code>, and use <code>localhost:8080/dashboard/</code>. If port 443 is also taken, change it in <code>httpd-ssl.conf</code>.</p>
</div>

<div class="kyp-problem">
<h3>localhost Shows "It works!" or Another Default Page</h3>
<p><strong>Problem:</strong> A different web server answered on port 80: the Apache built into macOS, Ubuntu's <code>apache2</code> ("Apache2 Default Page"), or IIS on Windows.</p>
<p><strong>Solution:</strong> Stop the other server (<code>sudo apachectl stop</code> on macOS, <code>sudo systemctl stop apache2</code> on Ubuntu, <code>net stop W3SVC</code> on Windows), then start XAMPP's Apache again.</p>
</div>

<div class="kyp-problem">
<h3>"Object not found!" at /dashboard</h3>
<p><strong>Problem:</strong> Apache runs, but the <code>htdocs/dashboard</code> folder was deleted or renamed.</p>
<p><strong>Solution:</strong> Nothing is broken. The dashboard is only a welcome page, and your projects still work at <code>localhost/myproject</code>. Copy the folder back from a fresh XAMPP download if you want it.</p>
</div>

<div class="kyp-problem">
<h3>localhost Always Jumps to the Dashboard</h3>
<p><strong>Problem:</strong> You want <code>localhost/</code> to open your own site, but XAMPP's <code>htdocs/index.php</code> keeps redirecting to <code>/dashboard/</code>.</p>
<p><strong>Solution:</strong> Rename <code>htdocs/index.php</code> (to <code>index.php.bak</code>, say) and put your project's files directly in <code>htdocs</code>. Or keep each project in its own folder, or point <code>DocumentRoot</code> in <code>httpd.conf</code> at your project.</p>
</div>

<div class="kyp-problem">
<h3>The Dashboard Is Reachable from the Internet</h3>
<p><strong>Problem:</strong> XAMPP is built for development, and its dashboard, PHPInfo and docs show up on public servers more often than you'd think.</p>
<p><strong>Solution:</strong> On a machine that faces the internet, delete <code>htdocs/dashboard</code> and the redirect file, set a MySQL root password, and keep phpMyAdmin limited to <code>Require local</code>.</p>
</div>

</div>

---

## Summary

* **What it is**: `localhost/dashboard` is XAMPP's welcome page. `htdocs/index.php` redirects `localhost/` to it, and the files live in `htdocs/dashboard`.
* **What it tells you**: if it loads, XAMPP's Apache is running on port 80. PHPInfo and phpMyAdmin are one click away.
* **First thing to try when it's broken**: start Apache in the Control Panel, then check what holds port 80. On Windows, PID 4 means IIS.

<div class="kyp-quick">
<h3>Quick Start Commands</h3>
<div class="kyp-quick__code">
<code>
# See where localhost sends you (XAMPP: 302 to /dashboard/)<br>
curl -I http://localhost/<br><br>
# Start XAMPP on Linux<br>
sudo /opt/lampp/lampp start<br><br>
# Windows: find what holds port 80<br>
netstat -ano | findstr :80<br><br>
# Share your htdocs projects from anywhere, behind basic auth<br>
ssh -p 443 -R0:localhost:80 -t free.pinggy.io b:username:password
</code>
</div>
<p class="kyp-quick__note">
Use these commands to check, start and share XAMPP on localhost
</p>
</div>
