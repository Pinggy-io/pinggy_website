---
title: "localhost:8888 - Jupyter Notebook and MAMP Port Guide"
description: "Complete guide to localhost:8888 - the default port of Jupyter Notebook and JupyterLab, MAMP's Apache server, Netlify Dev and wp-env, with fixes for token prompts and port conflicts."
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
  <p class="kyp-hero__sub">Jupyter Notebook and MAMP Port</p>
  <a href="http://localhost:8888" target="_blank" class="kyp-hero__btn">
    Open localhost:8888
  </a>
  <p class="kyp-hero__note">
    Access Jupyter, MAMP or Netlify Dev running on port 8888
  </p>
</div>

**Localhost:8888** is the default port of **Jupyter**. Run `jupyter lab` or `jupyter notebook` and a server starts on 8888 and opens `http://localhost:8888/lab?token=...` (or `/tree?token=...` for Notebook). The long `token` in that URL is your login: open `localhost:8888` without it and Jupyter asks for a password or token.

The same port has a second big tenant on the Mac: **MAMP** runs its Apache web server on 8888 and MySQL on 8889, so a PHP project in MAMP's `htdocs` opens at `localhost:8888/myproject`. Netlify Dev and WordPress's wp-env also default to 8888, which makes collisions between these tools fairly common.

---

## Access localhost:8888 from Other Devices

Use {{< link href="https://pinggy.io/" >}}Pinggy tunnel{{< /link >}} to reach port 8888 from anywhere:

{{< ssh_command defaultcommand="ssh -p 443 -R0:localhost:8888 free.pinggy.io" >}}
"{\"cli\":{\"windows\":{\"ps\":\"./pinggy.exe -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"./pinggy.exe -p 443 -R0:localhost:8888 free.pinggy.io\"},\"linux\":{\"ps\":\"./pinggy -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"./pinggy -p 443 -R0:localhost:8888 free.pinggy.io\"}},\"ssh\":{\"windows\":{\"ps\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\"},\"linux\":{\"ps\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\",\"cmd\":\"ssh -p 443 -R0:localhost:8888 free.pinggy.io\"}}}"
{{</ ssh_command >}}

That works as it is for MAMP and Netlify Dev. Jupyter needs two headers rewritten: it answers `403` to requests whose `Host` isn't a local name, and it checks `Origin` before it opens a kernel connection. Use `ssh -p 443 -R0:localhost:8888 -t free.pinggy.io "u:Host:localhost:8888" "u:Origin:http://localhost:8888"`, then open the tunnel URL and paste your token when asked. Our guide to [sharing Jupyter notebooks](/blog/share_jupyter_notebook_from_localhost/) walks through it.

**Warning:** anyone with the URL and the token can run code on your machine through Jupyter, so share the token only with people you trust.

---

## Services and Software That Use Port 8888

<div class="kyp-grid">

<div class="kyp-card">
<h3>Jupyter</h3>
<ul>
<li><strong>{{< link href="https://jupyter.org/" >}}JupyterLab{{< /link >}}:</strong> <code>jupyter lab</code>, at <code>localhost:8888/lab</code></li>
<li><strong>Jupyter Notebook:</strong> <code>jupyter notebook</code>, at <code>localhost:8888/tree</code>. Both run on Jupyter Server</li>
<li><strong>{{< link href="https://github.com/jupyter/docker-stacks" >}}Jupyter Docker Stacks{{< /link >}}:</strong> <code>docker run -p 8888:8888 quay.io/jupyter/scipy-notebook</code>, with the token printed in the container's log</li>
</ul>
</div>

<div class="kyp-card">
<h3>MAMP</h3>
<ul>
<li><strong>{{< link href="https://www.mamp.info/" >}}MAMP{{< /link >}} on a Mac:</strong> Apache on 8888, Nginx on 7888 and MySQL on 8889 by default</li>
<li><strong>Files:</strong> <code>/Applications/MAMP/htdocs</code>, served at <code>localhost:8888/</code></li>
<li><strong>Tools:</strong> phpMyAdmin from the WebStart page (see <a href="/know_your_port/localhost_phpmyadmin/">localhost/phpmyadmin</a>), and WordPress at <code>localhost:8888/wordpress</code> (see <a href="/know_your_port/localhost_wordpress/">localhost/wordpress</a>)</li>
</ul>
</div>

<div class="kyp-card">
<h3>Web Dev Tools</h3>
<ul>
<li><strong>{{< link href="https://docs.netlify.com/cli/local-development/" >}}Netlify Dev{{< /link >}}:</strong> <code>netlify dev</code> serves your site, functions and redirects at <code>localhost:8888</code>, in front of your framework's own dev server</li>
<li><strong>{{< link href="https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/" >}}wp-env{{< /link >}}:</strong> <code>npx @wordpress/env start</code> runs WordPress at <code>localhost:8888</code>, with a test site on 8889</li>
</ul>
</div>

</div>

---

## How to Troubleshoot localhost:8888

<div class="kyp-step">
<h3>Step 1: Check What Should Be Running</h3>
<p><strong>Action:</strong> For Jupyter, <code>jupyter server list</code> prints every running server with its port and token. MAMP shows a green light next to Apache when it's up, and Netlify Dev prints <code>Server now ready on http://localhost:8888</code>.</p>
</div>

<div class="kyp-step">
<h3>Step 2: See What Owns the Port</h3>
<p><strong>Action:</strong> Run <code>lsof -iTCP:8888 -sTCP:LISTEN</code> on macOS and Linux, or <code>netstat -ano | findstr :8888</code> on Windows. The process name tells you whether Jupyter (<code>python</code>), MAMP (<code>httpd</code>) or Netlify (<code>node</code>) has it.</p>
</div>

<div class="kyp-step">
<h3>Step 3: Test the Connection</h3>
<p><strong>Action:</strong> Run <code>curl -I http://localhost:8888</code>. Jupyter answers with a redirect to <code>/lab</code> or <code>/tree</code>, MAMP and Netlify Dev with your site's page. "Connection refused" means nothing is listening.</p>
</div>

---

## Common Problems and Solutions

Here are typical issues with `localhost:8888` and how to resolve them:

<div class="kyp-problems">

<div class="kyp-problem">
<h3>Jupyter Asks for "Password or token"</h3>
<p><strong>Problem:</strong> You opened <code>localhost:8888</code> without the token from the startup URL.</p>
<p><strong>Solution:</strong> Copy the token from the terminal where Jupyter started, or run <code>jupyter server list</code> to print the full URL again. To log in with a password instead, set one with <code>jupyter server password</code> and restart Jupyter.</p>
</div>

<div class="kyp-problem">
<h3>Jupyter Opened on 8889 Instead</h3>
<p><strong>Problem:</strong> 8888 was taken, so Jupyter logged "The port 8888 is already in use, trying another port" and moved up. It tries up to 50 more ports. Usually an older Jupyter is still running in a forgotten terminal.</p>
<p><strong>Solution:</strong> Find it with <code>jupyter server list</code> and stop it with <code>jupyter server stop 8888</code>. To fail instead of drifting to another port, start with <code>jupyter lab --port 8888 --ServerApp.port_retries=0</code>.</p>
</div>

<div class="kyp-problem">
<h3>MAMP Won't Start Apache</h3>
<p><strong>Problem:</strong> Something else, often Jupyter or Netlify Dev, already holds 8888 when MAMP starts.</p>
<p><strong>Solution:</strong> Stop the other tool, or give MAMP another port in Settings, Ports. The <strong>80 &amp; 3306</strong> button moves MAMP to the standard ports, so your sites open at <code>localhost/</code> without a port number.</p>
</div>

<div class="kyp-problem">
<h3>"403 Forbidden" When Opening Jupyter Remotely</h3>
<p><strong>Problem:</strong> Through a tunnel or reverse proxy, Jupyter logs "Blocking request with non-local 'Host'" or blocks the kernel's WebSocket because of its <code>Origin</code>.</p>
<p><strong>Solution:</strong> Rewrite <code>Host</code> and <code>Origin</code> to <code>localhost:8888</code>, as in the tunnel command above. On a trusted LAN, start Jupyter with <code>--ip 0.0.0.0</code> and keep the token.</p>
</div>

<div class="kyp-problem">
<h3>Jupyter in Docker Refuses the Connection</h3>
<p><strong>Problem:</strong> The container runs, but <code>localhost:8888</code> doesn't answer.</p>
<p><strong>Solution:</strong> Publish the port with <code>-p 8888:8888</code>, then read the token with <code>docker logs &lt;container&gt;</code>.</p>
</div>

</div>

---

## Summary

* **What it is**: `localhost:8888` is Jupyter's default port (JupyterLab at `/lab`, Notebook at `/tree`), MAMP's Apache port on a Mac, and the default for Netlify Dev and wp-env.
* **Logging in to Jupyter**: the token from the startup URL, or `jupyter server list` to see it again.
* **First thing to try when it's broken**: `lsof -iTCP:8888 -sTCP:LISTEN` to see which of these tools has the port.

<div class="kyp-quick">
<h3>Quick Start Commands</h3>
<div class="kyp-quick__code">
<code>
# Start JupyterLab on 8888 without opening a browser<br>
jupyter lab --no-browser --port 8888<br><br>
# List running Jupyter servers with their tokens<br>
jupyter server list<br><br>
# Stop the Jupyter server on 8888<br>
jupyter server stop 8888<br><br>
# See what owns port 8888<br>
lsof -iTCP:8888 -sTCP:LISTEN<br><br>
# Share Jupyter from anywhere<br>
ssh -p 443 -R0:localhost:8888 -t free.pinggy.io "u:Host:localhost:8888" "u:Origin:http://localhost:8888"
</code>
</div>
<p class="kyp-quick__note">
Use these commands to run, find and share what's on localhost:8888
</p>
</div>
