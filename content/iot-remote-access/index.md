---
title: "IoT Remote Access from Anywhere - Pinggy"
description: "With Pinggy, you can reach every Raspberry Pi, gateway and kiosk in your fleet from your browser, even behind CGNAT, 4G or a firewall. One command connects each device, and then you can check its health, open a terminal, move files and open its web page, with no port forwarding or VPN."
layout: landing
date: 2026-12-19T12:00:00+05:30
lastmod: 2026-12-19T12:00:00+05:30
draft: false
---

<!-- Landing page for IoT and edge fleets on Pinggy Devices. The page's
     point is that devices on networks you don't control (CGNAT, 4G and 5G,
     a client's firewall) connect out to Pinggy, so one browser reaches all
     of them: their health, a terminal, files, and their own web pages
     through tunnels. Same ruled frame and parts as
     /remote-file-management/: a split hero (copy, the launch card, the
     iot-demo shortcode) over the product strip, then networks, use cases,
     setup, autostart, monitoring, web pages, terminal and files, a
     comparison table, security, FAQ and the closing CTA. Facts come from
     content/docs/devices/ and content/docs/cli.md ("Start on boot"), and
     the drawn panels (.iotfleet, .iotover, .aimock) follow the dashboard's
     device list, Overview, Tunnels and Activity tabs (pinggy_backend,
     frontend/src/component/page_components/pinggyDevices): keep them in
     sync. The screenshots in static/assets/iot/ are from a real Raspberry
     Pi. Keep every HTML block free of blank lines, or Goldmark ends the
     block and renders the rest as Markdown. -->

<main class="frame">

<!-- Hero (.hero--split): the copy column (headline, a two-line lead, three
     points with custom icons per DESIGN_GUIDELINES.md section 8, the launch
     card) beside the IoT demo, then the product strip. The launch card
     starts on Linux, whatever the visitor's own OS, since the command runs
     on the device. -->
<header class="cell hero hero--center hero--split">
  <canvas id="grid-canvas" class="hero__grid" aria-hidden="true" data-scope="parent" data-cell="48" data-base-rgb="21, 21, 21" data-base-alpha="0.07" data-glow-radius="260" data-glow-peak="0.5" data-pulse-max="4" data-head="square"></canvas>
  <div class="hero__copy">
  <h1 class="biggestheader">IoT Remote Access <span class="hero__title-sub">from anywhere.</span></h1>
  <p id="lead2">Connect every Raspberry Pi and gateway with one command, then manage the whole fleet from your browser.</p>
  <ul class="hero__points">
    <li class="hero__point--no-phone"><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.25" y="13" width="17.5" height="7.25" rx="1.75" /><path d="M8 13V9.25M16 13V9.25" /><path class="ac" d="M7.25 16.6h.01M10.25 16.6h.01" /><path class="ac" d="M9.4 6.1a4 4 0 0 1 5.2 0M7.2 3.75a7.25 7.25 0 0 1 9.6 0" /></svg></span>Works behind CGNAT, 4G and firewalls</li>
    <li class="hero__point--no-phone"><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19.25 12a7.25 7.25 0 1 1-2.1-5.1" /><path d="M19.25 4.25v3.5h-3.5" /><path class="ac" d="M12 8.75v3.75" /></svg></span>Back online by itself after a reboot</li>
    <li><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2.75" y="4.25" width="18.5" height="15.5" rx="2" /><path d="M2.75 8.75h18.5" /><path class="ac" d="M10.6 14.9l2.8-2.8M9.75 12.9l-.9.9a1.6 1.6 0 0 0 2.25 2.25l.9-.9M14.25 14.1l.9-.9a1.6 1.6 0 0 0-2.25-2.25l-.9.9" /></svg></span>Open each device's web page with a link</li>
  </ul>
  <div class="hero__launch" x-data="{ os: 'linux' }">
  <div class="launch">
    <div class="launch__head">
      <h2 class="launch__title" id="iotLaunchTitle">Connect a device</h2>
      <div class="segmented" role="group" aria-label="Operating system of the device">
        <button type="button" aria-pressed="true" :aria-pressed="(os === 'linux').toString()" @click="os = 'linux'"><svg class="icon-linux" viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M8 .6c1.95 0 3.15 1.5 3.15 3.6 0 .95.3 1.65.9 2.5 1.05 1.5 1.75 3 1.75 4.6 0 2.2-2.35 3.45-5.8 3.45s-5.8-1.25-5.8-3.45c0-1.6.7-3.1 1.75-4.6.6-.85.9-1.55.9-2.5C4.85 2.1 6.05.6 8 .6ZM8 6.95c1.5 0 2.85 2.05 2.85 4.35 0 1.6-1.25 2.5-2.85 2.5s-2.85-.9-2.85-2.5c0-2.3 1.35-4.35 2.85-4.35ZM6.8 2.95a.65.65 0 1 0 0 1.3.65.65 0 0 0 0-1.3Zm2.4 0a.65.65 0 1 0 0 1.3.65.65 0 0 0 0-1.3ZM6.75 5h2.5L8 6.25Z"/><path d="M.9 14.35c.45-.85 2.45-1.2 3.75-.55.8.4.85 1.2.15 1.5-1.15.5-3.05.55-3.7.1-.3-.25-.35-.65-.2-1.05Zm14.2 0c-.45-.85-2.45-1.2-3.75-.55-.8.4-.85 1.2-.15 1.5 1.15.5 3.05.55 3.7.1.3-.25.35-.65.2-1.05Z"/></svg>Linux</button>
        <button type="button" aria-pressed="false" :aria-pressed="(os === 'win').toString()" @click="os = 'win'"><i class="bi bi-windows" aria-hidden="true"></i>Windows</button>
        <button type="button" aria-pressed="false" :aria-pressed="(os === 'mac').toString()" @click="os = 'mac'"><i class="bi bi-apple" aria-hidden="true"></i>macOS</button>
      </div>
    </div>
    <div class="cmd">
      <span class="cmd__prompt" aria-hidden="true" x-text="os === 'win' ? 'PS>' : '$'">$</span>
      <input class="cmd__text" id="iotInstallCmd" type="text" readonly value="curl -fsSL https://pinggy.io/install.sh | sh" :value="os === 'win' ? 'irm https://pinggy.io/install.ps1 | iex' : 'curl -fsSL https://pinggy.io/install.sh | sh'" aria-labelledby="iotLaunchTitle" />
      <button class="cmd__copy" type="button" aria-label="Copy install command to clipboard" onclick="copytoclipboard(this,'#iotInstallCmd')"><i class="bi bi-clipboard"></i></button>
    </div>
  </div>
  <p class="launch__meta">
    <span x-text="{ linux: 'Paste it in a terminal on the device', win: 'Paste it in PowerShell on the device', mac: 'Paste it in Terminal on the Mac' }[os]">Paste it in a terminal on the device</span>
  </p>
  </div>
  </div>
  {{< iot-demo >}}
  {{< product-nav current="iot-remote-access" >}}
</header>

<!-- Any network: the premise. Devices on networks that take no incoming
     connection connect out, beside a drawing of the device list, whose
     descriptions say where each device is. -->
<section class="cell split" id="networks">
  <div class="split__text">
    <span class="eyebrow">Any network</span>
    <h2>Reach devices behind any router.</h2>
    <p class="prose">
      A sensor box on a farm's 4G router, a kiosk behind a client's
      firewall and a Pi on a home line behind CGNAT can't take an incoming
      connection. So the Pinggy agent on each device connects out to Pinggy
      and keeps that one connection open, and you reach the device through
      it.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>No port forwarding, public IP or VPN.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Nothing on the device listens for connections.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Works over Wi-Fi, Ethernet, 4G and 5G.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/docs/devices/">
        Pinggy Devices docs <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: device list</span>
      <span class="spec-card__meta">5 devices</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="aimock iotfleet">
        <div class="iotfleet__head"><span>Name</span><span>State</span><span>OS</span><span>Agent</span></div>
        <ul class="iotfleet__rows">
          <li><span class="iotfleet__name"><b>greenhouse-pi</b><small>Greenhouse, home internet behind CGNAT</small></span><span><span class="iotfleet__pill">Online</span></span><span>linux</span><span>0.7.1</span></li>
          <li><span class="iotfleet__name"><b>pump-station</b><small>Pump house, on a 4G router</small></span><span><span class="iotfleet__pill">Online</span></span><span>linux</span><span>0.7.1</span></li>
          <li><span class="iotfleet__name"><b>lobby-kiosk</b><small>Client office, behind their firewall</small></span><span><span class="iotfleet__pill">Online</span></span><span>linux</span><span>0.7.1</span></li>
          <li><span class="iotfleet__name"><b>cold-room-gw</b><small>Warehouse, on a 5G modem</small></span><span><span class="iotfleet__pill">Online</span></span><span>linux</span><span>0.7.1</span></li>
          <li class="is-off"><span class="iotfleet__name"><b>test-bench</b><small>Lab, switched off</small></span><span><span class="iotfleet__pill">Offline</span></span><span>linux</span><span>0.7.0</span></li>
        </ul>
      </div>
    </div>
  </figure>
</section>

<!-- Use cases: who has devices they can't walk up to, two jobs each -->
<section class="cell cell--flush" id="use-cases">
  <div class="cell__head">
    <span class="eyebrow">Use cases</span>
    <h2>Look after devices you can't walk up to.</h2>
  </div>
  <div class="pillars">
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-cpu" aria-hidden="true"></i>01</span>
      <h3>Raspberry Pi projects</h3>
      <p class="pillar__sub">At home, behind CGNAT</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Open Home Assistant or Pi-hole from anywhere.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Install updates from any browser.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-reception-4" aria-hidden="true"></i>02</span>
      <h3>Sensors in the field</h3>
      <p class="pillar__sub">Farms, pumps and remote sites on 4G</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Pull sensor logs without a site visit.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Restart a service that hangs.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-building" aria-hidden="true"></i>03</span>
      <h3>Devices at client sites</h3>
      <p class="pillar__sub">Behind someone else's firewall</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Support a device without asking IT for a port.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Delete it from your list when the contract ends.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-display" aria-hidden="true"></i>04</span>
      <h3>Kiosks and signage</h3>
      <p class="pillar__sub">Screens in shops and lobbies</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Upload new content to each screen.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>See which screens are offline.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-camera-video" aria-hidden="true"></i>05</span>
      <h3>Cameras and edge AI</h3>
      <p class="pillar__sub">Vision boxes and video recorders</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Open a camera's stream page with a link.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Watch CPU and memory while a model runs.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-robot" aria-hidden="true"></i>06</span>
      <h3>Ask an AI app</h3>
      <p class="pillar__sub">Claude, ChatGPT or Gemini, <a href="/ai-computer-control/">through Pinggy</a></p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Ask which devices are offline.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Pull the latest code on every Pi.</span></li>
      </ul>
    </article>
  </div>
</section>

<!-- Setup: the token command from the dashboard, which needs no email or
     keyboard, beside two real screenshots: the command, then the Pi
     online in the list. -->
<section class="cell split split--flip" id="setup">
  <div class="split__text">
    <span class="eyebrow">Setup</span>
    <h2>Add headless devices from a script.</h2>
    <p class="prose">
      Click Add device in the dashboard and copy the command it shows. It
      installs the Pinggy CLI and connects the device with its own token,
      with no email, code or keyboard, so it runs in a first-boot script,
      a provisioning tool or <code>docker run</code>.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Each device gets its own command and token.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>The token never shows on a command line.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>On a device you can type on, sign in with your email instead.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/docs/devices/#add-a-device-from-the-dashboard">
        Ways to add a device <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: connect a device</span>
      <span class="spec-card__meta">dashboard.pinggy.io</span>
    </figcaption>
    <div class="spec-card__body iotsteps">
      <img class="iot-shot" src="/assets/iot/connect_command.webp" alt="Connect this device card in the Pinggy dashboard, with the Linux install command that carries the device's token: curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh" width="1600" height="444" loading="lazy" decoding="async" />
      <p class="tui-card__caption"><span>01</span>The install command with the device's token</p>
      <img class="iot-shot" src="/assets/iot/devices_list.webp" alt="Pinggy device list with a device named raspberrypi, Online, on linux with agent 0.7.1" width="1180" height="352" loading="lazy" decoding="async" />
      <p class="tui-card__caption"><span>02</span>A moment later, the device is online</p>
    </div>
  </figure>
</section>

<!-- Autostart: the device comes back after a reboot. The screenshot is a
     real Raspberry Pi's Terminal tab. -->
<section class="cell split" id="autostart">
  <div class="split__text">
    <span class="eyebrow">Reboots</span>
    <h2>Devices reconnect after a power cut.</h2>
    <p class="prose">
      The install command offers to turn on autostart, or you can run
      <code>pinggy autostart on</code> later. On Linux the agent then starts
      at boot with nobody signed in, so a device that loses power
      reconnects by itself.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Starts at boot on Linux, as a systemd user service.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Tunnels saved with <code>--auto</code> start with it.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>On macOS and Windows it starts when you sign in.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/docs/cli/#start-on-boot">
        Start on boot docs <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Terminal tab</span>
      <span class="spec-card__meta">raspberrypi</span>
    </figcaption>
    <div class="spec-card__body">
      <img class="iot-shot" src="/assets/iot/terminal_autostart.webp" alt="Terminal tab of a Pinggy device named raspberrypi: pinggy autostart status says the device comes online each time the computer starts, and loginctl shows Linger=yes" width="1600" height="522" loading="lazy" decoding="async" />
    </div>
  </figure>
</section>

<!-- Monitor: a drawing of a Pi's Overview tab, with the dashboard's own
     facts and usage readings. -->
<section class="cell split split--flip" id="monitor">
  <div class="split__text">
    <span class="eyebrow">Monitor</span>
    <h2>See how each device is doing.</h2>
    <p class="prose">
      The device list shows which devices are online, with their OS and
      agent version. Open one to see its hardware and system, with CPU,
      memory, load and uptime updated live.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Live CPU, memory, load average and uptime.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>OS, kernel, architecture and agent version.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>A description on each device says where it is.</span></li>
    </ul>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Overview tab</span>
      <span class="spec-card__meta">greenhouse-pi</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="iotover">
        <div class="aimock iotover__card">
          <p class="iotover__title">System</p>
          <dl class="iotover__facts">
            <dt>Hostname</dt><dd>greenhouse-pi</dd>
            <dt>User</dt><dd>pi</dd>
            <dt>OS</dt><dd>linux</dd>
            <dt>OS version</dt><dd>6.12.25+rpt-rpi-2712</dd>
            <dt>Architecture</dt><dd>arm64</dd>
            <dt>CPU</dt><dd>Cortex-A76</dd>
            <dt>CPU cores</dt><dd>4</dd>
            <dt>Total memory</dt><dd>7.86 GB</dd>
            <dt>Agent version</dt><dd>0.7.1</dd>
          </dl>
        </div>
        <div class="aimock iotover__card">
          <p class="iotover__title">Usage</p>
          <div class="iotover__meter"><span>CPU</span><span>18.6%</span><span class="meter"><span style="--v: 18.6%"></span></span></div>
          <div class="iotover__meter"><span>Memory</span><span>1.42 GB of 7.86 GB</span><span class="meter"><span style="--v: 18%"></span></span></div>
          <dl class="iotover__facts">
            <dt>Load average (1,&nbsp;5,&nbsp;15&nbsp;min)</dt><dd>0.31 / 0.27 / 0.25</dd>
            <dt>Uptime</dt><dd>41d 6h</dd>
          </dl>
        </div>
      </div>
    </div>
  </figure>
</section>

<!-- Web pages: tunnels from the Tunnels tab, beside a drawing of it with
     two running tunnels and a stopped one. -->
<section class="cell split" id="web">
  <div class="split__text">
    <span class="eyebrow">Web pages</span>
    <h2>Open each device's web page from anywhere.</h2>
    <p class="prose">
      Node-RED, Grafana, Home Assistant and most cameras serve a page on a
      local port. Start a tunnel to that port from the device's Tunnels
      tab, and you get an HTTPS link that opens it from any browser.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Start, stop and restart tunnels from the dashboard.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Add a password or an IP allowlist to a link.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>TCP tunnels reach SSH, MQTT and other ports.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/docs/devices/#manage-tunnels-on-a-device">
        Tunnels tab docs <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Tunnels tab</span>
      <span class="spec-card__meta">greenhouse-pi</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="aimock">
        <ul class="aimock__tunnels">
          <li>
            <span class="aimock__tline"><span class="aimock__live"></span><b>dashboard</b><span class="aimock__state">running</span></span>
            <span class="aimock__url">https://greenhouse.a.pinggy.link</span>
            <span class="aimock__fwd">http &rarr; localhost:3000</span>
          </li>
          <li>
            <span class="aimock__tline"><span class="aimock__live"></span><b>ssh</b><span class="aimock__state">running</span></span>
            <span class="aimock__url">tcp://tljocjkijs.a.pinggy.link:40527</span>
            <span class="aimock__fwd">tcp &rarr; localhost:22</span>
          </li>
          <li class="is-off">
            <span class="aimock__tline"><span class="aimock__live"></span><b>node-red</b><span class="aimock__state">closed</span></span>
            <span class="aimock__fwd">http &rarr; localhost:1880</span>
          </li>
        </ul>
      </div>
    </div>
  </figure>
</section>

<!-- Terminal and files: the jobs an IoT device needs, beside a shell on
     the Pi. The other two product pages go deeper. -->
<section class="cell split split--flip" id="fix">
  <div class="split__text">
    <span class="eyebrow">Terminal and files</span>
    <h2>Fix and update devices without SSH.</h2>
    <p class="prose">
      Open a shell on any device from the Terminal tab to install updates,
      restart a service or read its logs. The Files tab takes logs off a
      device and puts new configs on it.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Shells keep running when you close the tab.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Download logs, and upload configs and builds.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Both run as the user who installed Pinggy.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/remote-terminal/">
        Remote terminals <i class="bi bi-arrow-right"></i>
      </a>
      <a class="link-rule" href="/remote-file-management/">
        Remote file management <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Terminal tab</span>
      <span class="spec-card__meta">greenhouse-pi</span>
    </figcaption>
    <div class="spec-card__body">
<pre class="cli-code cli-code--wrap"><span class="cli-code__dim">pi@greenhouse-pi:~$</span> sudo apt update &amp;&amp; sudo apt full-upgrade -y
<span class="cli-code__dim">...</span>
<span class="cli-code__dim">pi@greenhouse-pi:~$</span> sudo systemctl restart sensors
<span class="cli-code__dim">pi@greenhouse-pi:~$</span> systemctl is-active sensors
active
<span class="cli-code__dim">pi@greenhouse-pi:~$</span> journalctl -u sensors -n 2 -o cat
BME280 found on i2c-1
Posting readings to mqtt://localhost:1883</pre>
    </div>
  </figure>
</section>

<!-- Compare: what each way of reaching a device needs. Keep the claims
     about the other ways general and true; the Pinggy column follows the
     docs. -->
<section class="cell" id="compare">
  <div class="cell__head">
    <span class="eyebrow">Compare</span>
    <h2>Compared with port forwarding and a VPN.</h2>
  </div>
  <div class="spec-card compare-card">
    <div class="spec-card__body">
    <div class="spec-table-wrap">
      <table class="spec-table">
        <thead><tr><th scope="col"><span class="visually-hidden">What you need</span></th><th scope="col">Pinggy Devices</th><th scope="col">Port forwarding and SSH</th><th scope="col">A VPN</th></tr></thead>
        <tbody>
          <tr><td>On the device</td><td>The Pinggy CLI</td><td>An SSH server</td><td>The VPN client</td></tr>
          <tr><td>On its router</td><td>Nothing</td><td>A port forward for each device</td><td>Nothing</td></tr>
          <tr><td>Behind CGNAT or on 4G</td><td>Works</td><td>Needs a public IP</td><td>Works</td></tr>
          <tr><td>On your side</td><td>A browser</td><td>An SSH client, and each device's address and port</td><td>The VPN client, signed in</td></tr>
          <tr><td>A device's web page</td><td>An HTTPS link from the Tunnels tab</td><td>Another port forward</td><td>Its private address, from a device on the VPN</td></tr>
          <tr><td>Showing it to someone</td><td>Send them the link</td><td>Open another port</td><td>Add them to the VPN</td></tr>
          <tr><td>Health of each device</td><td>Live CPU, memory and uptime in the dashboard</td><td>Sign in to each device</td><td>Sign in to each device</td></tr>
        </tbody>
      </table>
    </div>
    </div>
  </div>
</section>

<!-- Security: outbound only, revoke, the Activity tab. The drawing
     follows the Activity tab's event names. -->
<section class="cell split" id="security">
  <div class="split__text">
    <span class="eyebrow">Security</span>
    <h2>Devices only make outbound connections.</h2>
    <p class="prose">
      Nothing on a device listens for connections, so there is no SSH port
      to scan and no server to patch. You reach your devices only through
      your Pinggy account.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Cut a device off by deleting it or rotating its token.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>The Activity tab lists connects and tunnel changes, with source IPs.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Turn off file access on any device.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Turn on 2-factor authentication for your account.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/docs/devices/#security">
        Security details <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Activity tab</span>
      <span class="spec-card__meta">pump-station</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="aimock">
        <div class="aimock__head"><span>Time</span><span>Event</span><span>Source IP</span></div>
        <ul class="aimock__rows">
          <li><span class="aimock__time">11:42</span><span><span class="aimock__tag aimock__tag--tunnel">Tunnel start</span></span><span>203.0.113.24</span></li>
          <li><span class="aimock__time">11:40</span><span><span class="aimock__tag aimock__tag--tunnel">Connected</span></span><span>198.51.100.7</span></li>
          <li><span class="aimock__time">11:31</span><span><span class="aimock__tag aimock__tag--off">Disconnected</span></span><span>198.51.100.7</span></li>
          <li><span class="aimock__time">09:15</span><span><span class="aimock__tag aimock__tag--warn">Token rotated</span></span><span>203.0.113.24</span></li>
          <li><span class="aimock__time">08:58</span><span><span class="aimock__tag aimock__tag--new">Added</span></span><span>203.0.113.24</span></li>
        </ul>
      </div>
    </div>
  </figure>
</section>

<!-- FAQ: same markup and styles as the homepage FAQ shortcode -->
<section class="cell faq" id="faq" x-data="{ searchTerm: '' }">
  <div class="faq__head">
    <h2>Frequently Asked Questions</h2>
    <input type="text" id="faqSearch" class="form-control" placeholder="Search..." aria-label="Search the FAQ" x-model="searchTerm" />
  </div>
  <div class="faq__list">
    <div class="accordion" id="accordionIotFaq">
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH1"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq1" aria-expanded="false" aria-controls="iotFaq1">Which devices can I connect?</button></h3>
        <div id="iotFaq1" class="accordion-collapse collapse" aria-labelledby="iotFaqH1" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Any device that runs Linux, macOS or Windows. On Linux the install command works on 64-bit x64 and Arm boards with glibc, such as a Raspberry Pi on 64-bit Raspberry Pi OS, or Ubuntu, Debian and Fedora. On Alpine and other musl-based systems, install with <code>npm install -g pinggy</code> instead.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH2"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq2" aria-expanded="false" aria-controls="iotFaq2">Does it work behind CGNAT or on 4G and 5G?</button></h3>
        <div id="iotFaq2" class="accordion-collapse collapse" aria-labelledby="iotFaqH2" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Yes. The device only makes an outbound connection to Pinggy, so it needs no public IP and no port forward. Downloads and uploads in the Files tab go straight between your browser and the device, and for those the device's network must also allow outgoing UDP.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH3"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq3" aria-expanded="false" aria-controls="iotFaq3">What happens when a device reboots or loses power?</button></h3>
        <div id="iotFaq3" class="accordion-collapse collapse" aria-labelledby="iotFaqH3" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>With autostart on, it comes back online by itself. Run <code>pinggy autostart on</code> on the device, or say yes when the install command offers it. On Linux it starts at boot with nobody signed in; if turning that on needs a password, the CLI prints the <code>loginctl enable-linger</code> command to run. Tunnels saved with <code>--auto</code> start again too. Without autostart, run <code>pinggy device connect</code> after a reboot.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH4"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq4" aria-expanded="false" aria-controls="iotFaq4">How do I add many devices?</button></h3>
        <div id="iotFaq4" class="accordion-collapse collapse" aria-labelledby="iotFaqH4" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Click Add device once for each device. The dashboard shows a command with that device's token, which asks for no email, code or keyboard, so it runs from a script, a first-boot setup or <code>docker run</code> without <code>-t</code>. Each device then shows up in your list, where you can rename it and add a description.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH5"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq5" aria-expanded="false" aria-controls="iotFaq5">Can I open a device's web interface?</button></h3>
        <div id="iotFaq5" class="accordion-collapse collapse" aria-labelledby="iotFaqH5" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Yes. In the device's Tunnels tab, start an HTTP tunnel to the port its web interface listens on, such as 1880 for Node-RED or 8123 for Home Assistant. You get an HTTPS link that opens from any browser, and you can protect it with a password or an IP allowlist. Tunnels started from the dashboard keep running on the device after you close the page.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH6"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq6" aria-expanded="false" aria-controls="iotFaq6">Can I still use SSH?</button></h3>
        <div id="iotFaq6" class="accordion-collapse collapse" aria-labelledby="iotFaqH6" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Yes, if the device runs an SSH server. Start a TCP tunnel to port 22 from the Tunnels tab, then connect with <code>ssh -p &lt;port&gt; &lt;user&gt;@&lt;host&gt;</code>, using the host and port from the tunnel's URL. The Terminal and Files tabs don't need SSH at all.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH7"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq7" aria-expanded="false" aria-controls="iotFaq7">Do I have to keep a browser open?</button></h3>
        <div id="iotFaq7" class="accordion-collapse collapse" aria-labelledby="iotFaqH7" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>No. The agent runs in the background on the device and stays connected. A shell you open keeps running when you close the tab, until it sits idle for 30 minutes or has run for 8 hours. Tunnels keep running too. Only file transfers stop when you leave the device's page.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH8"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq8" aria-expanded="false" aria-controls="iotFaq8">How do I cut off a device?</button></h3>
        <div id="iotFaq8" class="accordion-collapse collapse" aria-labelledby="iotFaqH8" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Delete it, or rotate its token, in the dashboard. Running <code>pinggy device remove</code> on the device only deletes the token from that device, and the device stays in your list.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH9"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq9" aria-expanded="false" aria-controls="iotFaq9">Can an AI app manage my devices?</button></h3>
        <div id="iotFaq9" class="accordion-collapse collapse" aria-labelledby="iotFaqH9" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Yes. Add Pinggy to Claude, ChatGPT or Gemini, tick the devices it may use, and it can list them, run commands in their shells and start tunnels. See <a href="/ai-computer-control/">Computer Control for AI</a>.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="iotFaqH10"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#iotFaq10" aria-expanded="false" aria-controls="iotFaq10">Which plans include IoT remote access?</button></h3>
        <div id="iotFaq10" class="accordion-collapse collapse" aria-labelledby="iotFaqH10" data-bs-parent="#accordionIotFaq">
          <div class="accordion-body"><p>Every plan. The Free plan has 1 device with 1 open shell. Pro and Enterprise have 25 devices per seat, with up to 10 open shells on any one device. See <a href="/#prices">pricing</a>.</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Closing call to action -->
<section class="cell cta" id="get-started">
  <h2>Add a device in one command.<span>Reach your whole fleet from any browser.</span></h2>
  <div class="cta__actions">
    <div class="cmd">
      <input class="cmd__text" id="iotCtaCmd" type="text" readonly value="curl -fsSL https://pinggy.io/install.sh | sh" aria-label="Command to add this device to Pinggy" />
      <button class="cmd__copy" type="button" aria-label="Copy command to clipboard" onclick="copytoclipboard(this,'#iotCtaCmd')"><i class="bi bi-clipboard"></i></button>
    </div>
    <a class="btn btn-outline-pinggy btn-lg" href="/docs/devices/">
      Read the docs <span aria-hidden="true">&rarr;</span>
    </a>
  </div>
</section>

</main>
