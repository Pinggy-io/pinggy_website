---
title: "localhost/wordpress - Local WordPress Setup and wp-admin Login Guide"
description: "Complete guide to localhost/wordpress - where a local WordPress site lives on XAMPP, WampServer, MAMP and Linux, how to log in at localhost/wordpress/wp-admin, and how to fix database, redirect and 404 errors."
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
  <p class="kyp-hero__sub">Local WordPress Site</p>
  <a href="http://localhost/wordpress/" target="_blank" class="kyp-hero__btn">
    Open localhost/wordpress
  </a>
  <p class="kyp-hero__note">
    Dashboard: <a href="http://localhost/wordpress/wp-admin/" target="_blank">localhost/wordpress/wp-admin</a>
  </p>
</div>

**localhost/wordpress** is the address of a WordPress site running on your own computer, in a folder called `wordpress` inside the local web server's document root. The name comes from the download: the zip from {{< link href="https://wordpress.org/download/" >}}wordpress.org{{< /link >}} unpacks into a folder called `wordpress`, and most people drop that folder into XAMPP's `htdocs` or WampServer's `www` as it is. Apache serves it on port 80, the default HTTP port, so the address has no port number.

The WordPress dashboard is one level down, at **localhost/wordpress/wp-admin**. That's where you write posts, install themes and plugins, and change settings. If you named the folder something else, the address follows the folder (`localhost/myblog/wp-admin`), and if you put the WordPress files straight into `htdocs`, it's just `localhost/wp-admin`.

---

## Access localhost/wordpress from Other Devices

Point a {{< link href="https://pinggy.io/" >}}Pinggy tunnel{{< /link >}} at port 80, where Apache serves the site (port 8888 on MAMP):

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:80 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:80 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:80 free.pinggy.io\"}}}"
{{</ ssh_command >}}

WordPress needs one more step. It saves its own address (`http://localhost/wordpress`) in the database and sends every visitor back to it, so a phone that opens the tunnel URL gets redirected to `localhost`, which on the phone means the phone itself. To make WordPress use whatever address it was opened on, add these lines to `wp-config.php`, above the line `/* That's all, stop editing! */`:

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

Pinggy tells the site the visitor came in over HTTPS through the `X-Forwarded-Proto` header, and the first `if` passes that on to WordPress. Without it, the dashboard keeps redirecting to `https://` and the browser stops with "too many redirects". Now open `https://<your-url>.a.free.pinggy.link/wordpress/` on any device, and add `wp-admin/` for the dashboard, while `localhost/wordpress` keeps working on your machine.

Images you already placed in posts still point at `http://localhost/wordpress/...`, because WordPress writes full URLs into post content, so they won't load on other devices. New uploads are fine. Remove these lines before you move the site to a real server. Using LocalWP instead? See [Sharing LocalWP WordPress sites](/blog/sharing_localwp_wordpress_sites/).

---

## Where WordPress Lives on Each Local Stack

The folder, the address and the database login depend on the tool that runs the site:

<div class="kyp-grid">

<div class="kyp-card">
<h3>XAMPP</h3>
<ul>
<li><strong>Folder:</strong> <code>C:\xampp\htdocs\wordpress</code>, or <code>/opt/lampp/htdocs/wordpress</code> on Linux</li>
<li><strong>URL:</strong> <code>http://localhost/wordpress/</code></li>
<li><strong>Database login for the installer:</strong> user <code>root</code>, empty password, host <code>localhost</code>. Create the database first in <a href="/know_your_port/localhost_phpmyadmin/">localhost/phpmyadmin</a></li>
</ul>
</div>

<div class="kyp-card">
<h3>WampServer</h3>
<ul>
<li><strong>Folder:</strong> <code>C:\wamp64\www\wordpress</code></li>
<li><strong>URL:</strong> <code>http://localhost/wordpress/</code></li>
<li><strong>Database login:</strong> user <code>root</code>, empty password, host <code>localhost</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>Folder:</strong> <code>/Applications/MAMP/htdocs/wordpress</code></li>
<li><strong>URL:</strong> <code>http://localhost:8888/wordpress/</code>, since {{< link href="https://www.mamp.info/" >}}MAMP{{< /link >}} runs Apache on port 8888 on a Mac</li>
<li><strong>Database login:</strong> user <code>root</code>, password <code>root</code>, host <code>localhost</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>Linux (Apache)</h3>
<ul>
<li><strong>Folder:</strong> <code>/var/www/html/wordpress</code>, owned by <code>www-data</code> on Debian and Ubuntu</li>
<li><strong>URL:</strong> <code>http://localhost/wordpress/</code></li>
<li><strong>Database login:</strong> a MySQL user you create for the site, since <code>root</code> logs in through the system user and can't be used here</li>
</ul>
</div>

<div class="kyp-card">
<h3>wp-env and Docker</h3>
<ul>
<li><strong>{{< link href="https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/" >}}wp-env{{< /link >}}:</strong> <code>npx @wordpress/env start</code> (needs Docker) serves the site at <code>http://localhost:8888</code>, with a test site on 8889. Log in at <code>/wp-admin</code> with <code>admin</code> / <code>password</code></li>
<li><strong>{{< link href="https://hub.docker.com/_/wordpress" >}}Docker image{{< /link >}}:</strong> serves WordPress at the root of the port you map, so <code>-p 8080:80</code> means <code>http://localhost:8080/</code>, not <code>/wordpress</code></li>
</ul>
</div>

<div class="kyp-card">
<h3>LocalWP and Studio</h3>
<ul>
<li><strong>{{< link href="https://localwp.com/" >}}LocalWP{{< /link >}}:</strong> gives each site its own domain, such as <code>http://mysite.local</code>, so there is no <code>/wordpress</code> path. The admin is at <code>mysite.local/wp-admin</code></li>
<li><strong>{{< link href="https://developer.wordpress.com/studio/" >}}Studio{{< /link >}}:</strong> WordPress.com's local app picks a free localhost port for each site, or a custom domain. The app shows the address and has a button to open wp-admin</li>
</ul>
</div>

</div>

---

## Log In at localhost/wordpress/wp-admin

Opening `localhost/wordpress/wp-admin` without being signed in sends you to `localhost/wordpress/wp-login.php`. The login there is the **WordPress username and password you chose during the install**, not the database's `root` account. Once you're in, the dashboard lives under `wp-admin/`, and `localhost/wordpress/` shows the site the way visitors see it.

If WordPress isn't installed yet, `localhost/wordpress` starts the installer instead:

1. Create an empty database, for example `wordpress`, in phpMyAdmin.
2. Open `localhost/wordpress`. With no `wp-config.php` yet, it goes to `wp-admin/setup-config.php` and asks for the language, then the database name, user, password, host (`localhost`) and table prefix (`wp_`).
3. On the next screen, pick the site title, your admin username, password and email, and click **Install WordPress**.
4. Log in at `localhost/wordpress/wp-admin` with that username and password.

---

## How to Troubleshoot localhost/wordpress

<div class="kyp-step">
<h3>Step 1: Check that Apache and MySQL are Running</h3>
<p><strong>Action:</strong> WordPress needs both. In the XAMPP Control Panel, Apache and MySQL should both be green, and WampServer's tray icon should be green. On Linux, check <code>systemctl status apache2</code> and <code>systemctl status mysql</code> (or <code>mariadb</code>).</p>
</div>

<div class="kyp-step">
<h3>Step 2: Check the Folder</h3>
<p><strong>Action:</strong> The address must match the folder path under the document root. <code>wp-config.php</code> (or, before the install, <code>wp-config-sample.php</code>) should sit directly in <code>htdocs\wordpress</code>. If you unzipped into a folder that was already called <code>wordpress</code>, you may have <code>htdocs\wordpress\wordpress</code>, and the site is at <code>localhost/wordpress/wordpress</code>.</p>
</div>

<div class="kyp-step">
<h3>Step 3: Test the URL</h3>
<p><strong>Action:</strong> Run <code>curl -I http://localhost/wordpress/</code>. A <code>200</code> means the site works. A <code>302</code> to <code>setup-config.php</code> means WordPress isn't installed yet. A <code>301</code> shows, in its <code>Location</code> header, the address WordPress has saved for itself, which is the first thing to check when it keeps sending you somewhere else.</p>
</div>

---

## Common Problems and Solutions

Here are typical issues with `localhost/wordpress` and how to resolve them:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>"Error establishing a database connection"</h3>
<p><strong>Problem:</strong> WordPress can't log in to MySQL, either because MySQL isn't running or because the details in <code>wp-config.php</code> are wrong.</p>
<p><strong>Solution:</strong> Start MySQL, then check <code>DB_NAME</code>, <code>DB_USER</code>, <code>DB_PASSWORD</code> and <code>DB_HOST</code> in <code>wp-config.php</code>. On XAMPP and WampServer the password is empty, on MAMP it is <code>root</code>. Make sure the database itself exists in phpMyAdmin. If <code>localhost</code> fails as the host, try <code>127.0.0.1</code>, or <code>127.0.0.1:8889</code> on MAMP.</p>
</div>

<div class="kyp-problem">
<h3>"404 Not Found" or "Object not found!"</h3>
<p><strong>Problem:</strong> Apache runs, but nothing is at <code>/wordpress</code>.</p>
<p><strong>Solution:</strong> Check the folder name and nesting from Step 2. Folder names are case-sensitive on Linux, so <code>WordPress</code> and <code>wordpress</code> are different addresses. If the files are directly in <code>htdocs</code>, use <code>localhost/</code> and <code>localhost/wp-admin</code>.</p>
</div>

<div class="kyp-problem">
<h3>wp-admin Redirects to Another Address, or "Too Many Redirects"</h3>
<p><strong>Problem:</strong> You renamed the folder, moved Apache to another port, or changed <strong>WordPress Address</strong> or <strong>Site Address</strong> in Settings, General. WordPress keeps redirecting to the address it has saved.</p>
<p><strong>Solution:</strong> Fix <code>siteurl</code> and <code>home</code> in the <code>wp_options</code> table with phpMyAdmin, or override both in <code>wp-config.php</code> with <code>define('WP_HOME', 'http://localhost/wordpress');</code> and <code>define('WP_SITEURL', 'http://localhost/wordpress');</code>. Clear the browser's cookies for localhost afterwards. Our guide to the <a href="/blog/too_many_redirects/">Too Many Redirects error</a> covers the other causes.</p>
</div>

<div class="kyp-problem">
<h3>Forgot the wp-admin Password</h3>
<p><strong>Problem:</strong> The lost-password link sends an email, and a local server usually can't send mail.</p>
<p><strong>Solution:</strong> With {{< link href="https://wp-cli.org/" >}}WP-CLI{{< /link >}}, run <code>wp user update admin --user_pass=new-password</code> in the WordPress folder. Without it, open the <code>wp_users</code> table in phpMyAdmin, edit your user, choose <code>MD5</code> in the function column of <code>user_pass</code>, type a new password and save. WordPress accepts the MD5 hash once and replaces it with a stronger one when you log in.</p>
</div>

<div class="kyp-problem">
<h3>Home Page Works, but Every Post Shows 404</h3>
<p><strong>Problem:</strong> After switching permalinks to "Post name", URLs like <code>localhost/wordpress/hello-world/</code> return Apache's 404. This happens on Linux, where Apache ignores WordPress's <code>.htaccess</code> rules by default.</p>
<p><strong>Solution:</strong> Run <code>sudo a2enmod rewrite</code>, set <code>AllowOverride All</code> in the <code>&lt;Directory /var/www/&gt;</code> block of <code>/etc/apache2/apache2.conf</code>, and reload Apache. Then save the permalink settings again. XAMPP and WampServer already allow this.</p>
</div>

<div class="kyp-problem">
<h3>Plugin Install Asks for FTP Credentials</h3>
<p><strong>Problem:</strong> On Linux, installing a plugin or theme shows "To perform the requested action, WordPress needs to access your web server". WordPress can't write to its own folder, so it asks for FTP.</p>
<p><strong>Solution:</strong> Give the folder to the web server user: <code>sudo chown -R www-data:www-data /var/www/html/wordpress</code>. Then the install runs directly, with no FTP.</p>
</div>

</div>

---

## Summary

* **What it is**: `localhost/wordpress` is a WordPress site in a `wordpress` folder under your local web server's document root, served on port 80. MAMP uses port 8888, wp-env serves at `localhost:8888`, and LocalWP and Studio give each site its own address.
* **The dashboard**: `localhost/wordpress/wp-admin`, with the username and password from the install, not the database login.
* **First thing to try when it's broken**: check that Apache and MySQL run, then `curl -I http://localhost/wordpress/` to see whether WordPress answers, wants to be installed, or redirects to an address it has saved.

<div class="kyp-quick">
<h3>Quick Start Commands</h3>
<div class="kyp-quick__code">
<code>
# Check what WordPress answers (200, or a redirect and its Location)<br>
curl -I http://localhost/wordpress/<br><br>
# Start a local WordPress with wp-env on localhost:8888 (needs Docker)<br>
npx @wordpress/env start<br><br>
# Reset the admin password with WP-CLI<br>
wp user update admin --user_pass=new-password<br><br>
# Share it from anywhere (add the wp-config.php lines above first)<br>
ssh -p 443 -R0:localhost:80 free.pinggy.io
</code>
</div>
<p class="kyp-quick__note">
Use these commands to check, run and share WordPress on localhost
</p>
</div>
