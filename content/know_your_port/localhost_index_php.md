---
title: "localhost/index.php - Default PHP Page and Troubleshooting Guide"
description: "Complete guide to localhost/index.php - which file it opens on XAMPP, WampServer, MAMP and Linux, how to run your own PHP page, and how to fix raw PHP code, blank pages and 404 errors."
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
  <p class="kyp-hero__sub">Default PHP Page</p>
  <a href="http://localhost/index.php" target="_blank" class="kyp-hero__btn">
    Open localhost/index.php
  </a>
  <p class="kyp-hero__note">
    Runs the index.php file in your local web server's root folder
  </p>
</div>

**localhost/index.php** runs the file `index.php` in the root folder of the web server on your own machine, on port 80. Apache treats `index.php` as a default page (its `DirectoryIndex` setting), so in most setups `localhost/` and `localhost/index.php` show the same thing. Typing `index.php` just asks for that file by name.

What you see depends on the stack, because each one ships its own `index.php`. XAMPP's only redirects you to [localhost/dashboard](/know_your_port/localhost_dashboard/). WampServer's is its home page, with the server configuration, tools and a list of your projects. On Ubuntu there's no `index.php` at all until you add one: `/var/www/html` starts with an `index.html`, Apache's "It works" page. And in PHP apps, `index.php` is usually the front controller: WordPress, Laravel and CodeIgniter send every request through it.

---

## Access localhost/index.php from Other Devices

Point a {{< link href="https://pinggy.io/" >}}Pinggy tunnel{{< /link >}} at port 80, where Apache runs your PHP:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

Then open `https://<your-url>.a.free.pinggy.link/index.php` on any device. Running PHP's built-in server instead (`php -S localhost:8000`)? Tunnel port 8000. On MAMP, tunnel port 8888.

---

## Where index.php Lives on Each Local Stack

<div class="kyp-grid">

<div class="kyp-card">
<h3>XAMPP</h3>
<ul>
<li><strong>File:</strong> <code>C:\xampp\htdocs\index.php</code>, or <code>/opt/lampp/htdocs/index.php</code> on Linux</li>
<li><strong>What it does:</strong> redirects to <code>localhost/dashboard/</code>. Rename it and put your own <code>index.php</code> in <code>htdocs</code> to replace it</li>
</ul>
</div>

<div class="kyp-card">
<h3>WampServer</h3>
<ul>
<li><strong>File:</strong> <code>C:\wamp64\www\index.php</code></li>
<li><strong>What it does:</strong> WampServer's home page, with Server Configuration, Tools (phpinfo, phpMyAdmin, Add a Virtual Host) and <strong>Your Projects</strong>, which lists every folder in <code>www</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>File:</strong> <code>/Applications/MAMP/htdocs/index.php</code>, a placeholder you can replace</li>
<li><strong>URL:</strong> <code>http://localhost:8888/index.php</code>, since MAMP runs Apache on port 8888 (see <a href="/know_your_port/localhost_8888/">localhost:8888</a>)</li>
</ul>
</div>

<div class="kyp-card">
<h3>Linux (Apache)</h3>
<ul>
<li><strong>Folder:</strong> <code>/var/www/html</code></li>
<li><strong>Catch:</strong> Debian and Ubuntu list <code>index.html</code> before <code>index.php</code> in <code>DirectoryIndex</code>, so the default <code>index.html</code> wins at <code>localhost/</code> until you delete it</li>
</ul>
</div>

<div class="kyp-card">
<h3>PHP Built-in Server</h3>
<ul>
<li><strong>Command:</strong> <code>php -S localhost:8000</code> in any folder serves its <code>index.php</code> at <code>localhost:8000</code>, no Apache needed (see <a href="/know_your_port/localhost_8000/">localhost:8000</a>)</li>
<li><strong>Use:</strong> quick tests and single-file scripts. It handles one request at a time and isn't meant for production</li>
</ul>
</div>

<div class="kyp-card">
<h3>PHP Frameworks and CMSs</h3>
<ul>
<li><strong>WordPress:</strong> <code>index.php</code> loads the site, at <a href="/know_your_port/localhost_wordpress/">localhost/wordpress</a></li>
<li><strong>{{< link href="https://laravel.com/" >}}Laravel{{< /link >}}:</strong> the entry point is <code>public/index.php</code>, so under XAMPP the app is at <code>localhost/myapp/public/</code>. <code>php artisan serve</code> is simpler</li>
<li><strong>{{< link href="https://codeigniter.com/" >}}CodeIgniter{{< /link >}}:</strong> puts <code>index.php</code> in its URLs (<code>localhost/myapp/index.php/welcome</code>) until you remove it with an <code>.htaccess</code> rewrite</li>
</ul>
</div>

</div>

---

## How to Troubleshoot localhost/index.php

<div class="kyp-step">
<h3>Step 1: Open It Through the Web Server</h3>
<p><strong>Action:</strong> Type <code>http://localhost/index.php</code> in the address bar. Double-clicking the file opens <code>file:///C:/xampp/htdocs/index.php</code>, and the browser can't run PHP on its own, so you get the source code or a download.</p>
</div>

<div class="kyp-step">
<h3>Step 2: Check Apache and the Folder</h3>
<p><strong>Action:</strong> Make sure Apache is running (green in the XAMPP Control Panel, or <code>systemctl status apache2</code> on Linux) and that <code>index.php</code> sits in the document root: <code>htdocs</code> on XAMPP and MAMP, <code>www</code> on WampServer, <code>/var/www/html</code> on Linux.</p>
</div>

<div class="kyp-step">
<h3>Step 3: Test PHP Itself</h3>
<p><strong>Action:</strong> Create <code>info.php</code> next to it containing <code>&lt;?php phpinfo();</code> and open <code>localhost/info.php</code>. A long page of PHP settings means PHP works and the problem is in your code. Delete the file afterwards.</p>
</div>

---

## Common Problems and Solutions

Here are typical issues with `localhost/index.php` and how to resolve them:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>The Browser Shows PHP Code or Downloads index.php</h3>
<p><strong>Problem:</strong> PHP isn't running. Either the file was opened directly instead of through <code>http://localhost</code>, or Apache has no PHP module.</p>
<p><strong>Solution:</strong> Open it through <code>http://localhost/</code>. On Ubuntu, install the module with <code>sudo apt install php libapache2-mod-php</code> and run <code>sudo systemctl restart apache2</code>. If only parts of the page show code, use <code>&lt;?php</code> instead of the short <code>&lt;?</code> tag, which the <code>php.ini</code> of most installs turns off.</p>
</div>

<div class="kyp-problem">
<h3>localhost Shows "Apache2 Default Page" Instead of index.php</h3>
<p><strong>Problem:</strong> On Debian and Ubuntu, <code>/var/www/html/index.html</code> is listed first in <code>DirectoryIndex</code>, so it wins over your <code>index.php</code>.</p>
<p><strong>Solution:</strong> Delete <code>index.html</code>, or move <code>index.php</code> to the front of the <code>DirectoryIndex</code> line in <code>/etc/apache2/mods-enabled/dir.conf</code> and reload Apache.</p>
</div>

<div class="kyp-problem">
<h3>Blank White Page</h3>
<p><strong>Problem:</strong> The script hit a fatal error, and <code>display_errors</code> is off, so PHP shows nothing.</p>
<p><strong>Solution:</strong> Read the Apache error log: <code>xampp\apache\logs\error.log</code> on XAMPP, <code>/var/log/apache2/error.log</code> on Ubuntu. While debugging, add <code>ini_set('display_errors', '1'); error_reporting(E_ALL);</code> at the top of <code>index.php</code>, and remove it when you're done.</p>
</div>

<div class="kyp-problem">
<h3>localhost/index.php Jumps to /dashboard</h3>
<p><strong>Problem:</strong> On XAMPP, you're running XAMPP's own <code>index.php</code>, which only redirects.</p>
<p><strong>Solution:</strong> Replace it with your file, or keep your project in a folder such as <code>htdocs/myproject</code> and open <code>localhost/myproject/index.php</code>.</p>
</div>

<div class="kyp-problem">
<h3>"404 Not Found" or "Object not found!"</h3>
<p><strong>Problem:</strong> There's no <code>index.php</code> where Apache looks.</p>
<p><strong>Solution:</strong> Check that the file is in the document root, not in a subfolder, and that the name is all lowercase. Linux treats <code>Index.php</code> and <code>index.php</code> as different files.</p>
</div>

<div class="kyp-problem">
<h3>"500 Internal Server Error"</h3>
<p><strong>Problem:</strong> Usually an <code>.htaccess</code> file next to <code>index.php</code> uses <code>RewriteRule</code> while <code>mod_rewrite</code> is off, or has a typo.</p>
<p><strong>Solution:</strong> The Apache error log names the line. On Ubuntu, enable rewrites with <code>sudo a2enmod rewrite</code> and set <code>AllowOverride All</code> for <code>/var/www/</code> in <code>apache2.conf</code>.</p>
</div>

</div>

---

## Summary

* **What it is**: `localhost/index.php` runs the `index.php` in your local web server's root folder on port 80. It's XAMPP's redirect to the dashboard, WampServer's home page, or your own code, depending on the stack.
* **No web server needed for a quick test**: `php -S localhost:8000` serves any folder's `index.php`.
* **First thing to try when it's broken**: open it through `http://localhost`, not as a file, then check the Apache error log.

<div class="kyp-quick">
<h3>Quick Start Commands</h3>
<div class="kyp-quick__code">
<code>
# Serve the current folder with PHP's built-in server<br>
php -S localhost:8000<br><br>
# Check that index.php answers through Apache<br>
curl -I http://localhost/index.php<br><br>
# Ubuntu: let Apache run PHP<br>
sudo apt install php libapache2-mod-php &amp;&amp; sudo systemctl restart apache2<br><br>
# Ubuntu: read the latest Apache errors<br>
sudo tail -n 20 /var/log/apache2/error.log
</code>
</div>
<p class="kyp-quick__note">
Use these commands to run and debug index.php on localhost
</p>
</div>
