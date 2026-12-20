---
title: "Computer Control for AI Apps - Pinggy"
description: "With Pinggy, Claude, ChatGPT or Gemini can work on all your devices from one chat. It can run your app on a Windows PC, check it from a Linux laptop and share it with a link, on only the devices you choose and with no SSH keys or open ports."
layout: landing
date: 2026-12-19T12:00:00+05:30
lastmod: 2026-12-19T12:00:00+05:30
draft: false
---

<!-- Landing page for AI apps on Pinggy Devices: one MCP URL per account
     (https://mcp.pinggy.io/mcp) lets Claude, ChatGPT, Gemini, Cursor and
     Claude Code use the device tools: list_devices, get_device, the
     terminal tools and the tunnel tools. The page's point is that one chat
     can work across all of a user's devices: run an app on one, check it
     from another, compare results. Same ruled frame and parts as
     /remote-file-management/: a split hero (copy, the launch card with the
     URL, the ai-demo shortcode) over the product strip, then one chat
     across devices, use cases, setup, the terminal and tunnel tools, a
     comparison table, security, FAQ and the closing CTA. Facts come from the dashboard's AI apps pages
     and MCP tools (pinggy_backend, docs/pinggy-devices/mcp.md and
     dashboard/ARCHITECTURE.md, "AI apps (MCP)"): keep the two in sync.
     Screen control (screenshots, clicks) is not built, so the page does
     not offer it. The drawn panels (.aimock) follow the dashboard's
     Activity tab, Tunnels tab and sign-in page. Keep every HTML block free
     of blank lines, or Goldmark ends the block and renders the rest as
     Markdown. -->

<main class="frame">

<!-- Hero (.hero--split): the copy column (headline, a two-line lead, three
     points with custom icons per DESIGN_GUIDELINES.md section 8, the launch
     card with the MCP URL and where each app takes it) beside the AI demo,
     then the product strip. The app marks in the switch come from the
     demo's sprite. -->
<header class="cell hero hero--center hero--split">
  <canvas id="grid-canvas" class="hero__grid" aria-hidden="true" data-scope="parent" data-cell="48" data-base-rgb="21, 21, 21" data-base-alpha="0.07" data-glow-radius="260" data-glow-peak="0.5" data-pulse-max="4" data-head="square"></canvas>
  <div class="hero__copy">
  <h1 class="biggestheader">Computer Control <span class="hero__title-sub">for AI apps.</span></h1>
  <p id="lead2">Ask Claude, ChatGPT or Gemini to run your app on one device and test it on another, all from one chat.</p>
  <ul class="hero__points">
    <li class="hero__point--no-phone"><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.75" y="3.75" width="6.5" height="5" rx="1" /><rect x="13.75" y="3.75" width="6.5" height="5" rx="1" /><rect x="8.75" y="15.25" width="6.5" height="5" rx="1" /><path class="ac" d="M7 8.75v2.5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-2.5M12 12.25v3" /></svg></span>Works on Windows, macOS and Linux devices</li>
    <li class="hero__point--no-phone"><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.75" y="4.75" width="16.5" height="14.5" rx="2" /><path d="M11.75 9.5h5M11.75 14.5h5" /><path class="ac" d="m6.75 9.5 1.25 1.25 2-2.25M6.75 14.5l1.25 1.25 2-2.25" /></svg></span>You choose the devices each app can reach</li>
    <li><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="2.75" y="4.25" width="18.5" height="13.5" rx="2" /><path d="M8.5 20.75h7" /><path class="ac" d="m7 8.75 2.5 2.25L7 13.25M12 13.25h4.5" /></svg></span>Watch every command from your browser</li>
  </ul>
  <div class="hero__launch" x-data="{ app: 'claude' }">
  <div class="launch">
    <div class="launch__head">
      <h2 class="launch__title" id="aiLaunchTitle">Add to your AI app</h2>
      <div class="segmented" role="group" aria-label="AI app">
        <button type="button" aria-pressed="true" :aria-pressed="(app === 'claude').toString()" @click="app = 'claude'"><svg class="launch__mark" aria-hidden="true"><use href="#ai-mark-claude" /></svg>Claude</button>
        <button type="button" aria-pressed="false" :aria-pressed="(app === 'chatgpt').toString()" @click="app = 'chatgpt'"><svg class="launch__mark" aria-hidden="true"><use href="#ai-mark-openai" /></svg>ChatGPT</button>
        <button type="button" aria-pressed="false" :aria-pressed="(app === 'gemini').toString()" @click="app = 'gemini'"><svg class="launch__mark" aria-hidden="true"><use href="#ai-mark-gemini" /></svg>Gemini</button>
      </div>
    </div>
    <div class="cmd">
      <span class="cmd__prompt" aria-hidden="true"><i class="bi bi-plug"></i></span>
      <input class="cmd__text" id="aiMcpUrl" type="text" readonly value="https://mcp.pinggy.io/mcp" aria-labelledby="aiLaunchTitle" />
      <button class="cmd__copy" type="button" aria-label="Copy the Pinggy MCP URL to clipboard" onclick="copytoclipboard(this,'#aiMcpUrl')"><i class="bi bi-clipboard"></i></button>
    </div>
  </div>
  <p class="launch__meta">
    <span x-text="{ claude: 'In Claude, add it under Customize > Connectors', chatgpt: 'In ChatGPT on the web, add it under Plugins', gemini: 'In Gemini, add it under Customize > Connectors' }[app]">In Claude, add it under Customize &gt; Connectors</span>
  </p>
  </div>
  </div>
  {{< ai-demo >}}
  {{< product-nav current="ai-computer-control" >}}
</header>

<!-- One chat across devices: the premise. A drawn Claude conversation in
     which one question runs the tests on three devices and the answer says
     where they differ. It reuses the demo's chat parts (.aichat__*). -->
<section class="cell split" id="across">
  <div class="split__text">
    <span class="eyebrow">Across devices</span>
    <h2>One chat can work on all your devices.</h2>
    <p class="prose">
      An app that works on your laptop can still break on a Windows PC or
      on the Raspberry Pi in the office. With Pinggy, the AI app reaches each
      of your devices by name, runs the same steps on all of them and tells
      you where the results differ.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Runs a command on several devices and compares the output.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Starts an app on one device and checks it from another.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Works the same on Windows, macOS and Linux.</span></li>
    </ul>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span class="aithread__app"><svg class="launch__mark" aria-hidden="true"><use href="#ai-mark-claude" /></svg>Claude</span>
      <span class="spec-card__meta">3 devices</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="aithread">
        <p class="aichat__msg aichat__msg--user">Run the tests on all my devices and tell me where they fail.</p>
        <div class="aichat__turn">
          <svg class="aichat__avatar" aria-hidden="true"><use href="#ai-mark-claude" /></svg>
          <div class="aichat__body">
            <span class="aichat__tool is-done"><span class="aichat__state"><i class="bi bi-check-lg"></i></span>Pinggy <b>list_devices</b></span>
            <span class="aichat__tool is-done"><span class="aichat__state"><i class="bi bi-check-lg"></i></span>Pinggy <b>terminal_run</b> windows-pc</span>
            <span class="aichat__tool is-done"><span class="aichat__state"><i class="bi bi-check-lg"></i></span>Pinggy <b>terminal_run</b> macbook</span>
            <span class="aichat__tool is-done"><span class="aichat__state"><i class="bi bi-check-lg"></i></span>Pinggy <b>terminal_run</b> raspberrypi</span>
            <p>All 42 tests pass on windows-pc and macbook. On raspberrypi, <code>test_upload</code> fails: the Pi still runs Node 18, and the upload code needs Node 20.</p>
            <p>Should I update Node on raspberrypi and run the tests again?</p>
          </div>
        </div>
      </div>
    </div>
  </figure>
</section>

<!-- Use cases: what to ask, two prompts per box, each job spanning
     devices -->
<section class="cell cell--flush" id="use-cases">
  <div class="cell__head">
    <span class="eyebrow">Use cases</span>
    <h2>Ask for work that spans your devices.</h2>
  </div>
  <div class="pillars ai-prompts">
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-ui-checks-grid" aria-hidden="true"></i>01</span>
      <h3>Test on every system</h3>
      <p class="pillar__sub">Windows, macOS and Linux at once</p>
      <ul class="featurelist">
        <li><i class="bi bi-chat-left-text me-2"></i><span>Run the tests on windows-pc and macbook.</span></li>
        <li><i class="bi bi-chat-left-text me-2"></i><span>Tell me which tests fail on which device.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-arrow-left-right" aria-hidden="true"></i>02</span>
      <h3>Check it from another device</h3>
      <p class="pillar__sub">Start it on one, open it on another</p>
      <ul class="featurelist">
        <li><i class="bi bi-chat-left-text me-2"></i><span>Start the web app on windows-pc and share it.</span></li>
        <li><i class="bi bi-chat-left-text me-2"></i><span>Check from linux-laptop that the page loads.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-bug" aria-hidden="true"></i>03</span>
      <h3>Find why one device fails</h3>
      <p class="pillar__sub">When it works everywhere else</p>
      <ul class="featurelist">
        <li><i class="bi bi-chat-left-text me-2"></i><span>It works on my Mac but not on the Pi. Find out why.</span></li>
        <li><i class="bi bi-chat-left-text me-2"></i><span>Compare the Node versions on all my devices.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-rocket" aria-hidden="true"></i>04</span>
      <h3>Update every device</h3>
      <p class="pillar__sub">The same change everywhere</p>
      <ul class="featurelist">
        <li><i class="bi bi-chat-left-text me-2"></i><span>Pull the latest code on each Pi and restart the app.</span></li>
        <li><i class="bi bi-chat-left-text me-2"></i><span>Tell me which devices failed to update.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-globe2" aria-hidden="true"></i>05</span>
      <h3>Share an app for review</h3>
      <p class="pillar__sub">A public link in one message</p>
      <ul class="featurelist">
        <li><i class="bi bi-chat-left-text me-2"></i><span>Share the dev server on windows-pc with a link.</span></li>
        <li><i class="bi bi-chat-left-text me-2"></i><span>Add a password to that tunnel.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-activity" aria-hidden="true"></i>06</span>
      <h3>Check on your devices</h3>
      <p class="pillar__sub">All of them in one question</p>
      <ul class="featurelist">
        <li><i class="bi bi-chat-left-text me-2"></i><span>Which of my devices are offline?</span></li>
        <li><i class="bi bi-chat-left-text me-2"></i><span>Which device is low on disk space?</span></li>
      </ul>
    </article>
  </div>
</section>

<!-- Setup: the three steps, beside a card with each app's own steps
     (from the dashboard's AI apps page). The Claude Code command and the
     Cursor snippet sit in read-only text areas, so they wrap and copy. -->
<section class="cell split split--flip" id="setup">
  <div class="split__text">
    <span class="eyebrow">Setup</span>
    <h2>Connect your devices and your AI app once.</h2>
    <p class="prose">
      Install Pinggy on each device the AI app should use. Then add your
      account's MCP URL to the app, and it reaches every device you allow.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Connect each device with the install command.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Add the Pinggy URL to your AI app.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Sign in to Pinggy and tick the devices it may use.</span></li>
    </ul>
    <div class="cmd ai-cmd">
      <span class="cmd__prompt" aria-hidden="true">$</span>
      <input class="cmd__text" id="aiInstallCmd" type="text" readonly value="curl -fsSL https://pinggy.io/install.sh | sh" aria-label="Command to add a Mac or Linux device to Pinggy" />
      <button class="cmd__copy" type="button" aria-label="Copy install command to clipboard" onclick="copytoclipboard(this,'#aiInstallCmd')"><i class="bi bi-clipboard"></i></button>
    </div>
    <div class="split__actions">
      <a class="link-rule" href="/docs/devices/#add-a-device">
        Windows and other ways to add a device <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <div class="spec-card split__media ai-setup" x-data="{ app: 'claude' }">
    <div class="spec-card__head ai-setup__head">
      <div class="segmented" role="group" aria-label="AI app">
        <button type="button" aria-pressed="true" :aria-pressed="(app === 'claude').toString()" @click="app = 'claude'">Claude</button>
        <button type="button" aria-pressed="false" :aria-pressed="(app === 'chatgpt').toString()" @click="app = 'chatgpt'">ChatGPT</button>
        <button type="button" aria-pressed="false" :aria-pressed="(app === 'gemini').toString()" @click="app = 'gemini'">Gemini</button>
        <button type="button" aria-pressed="false" :aria-pressed="(app === 'claude-code').toString()" @click="app = 'claude-code'">Claude Code</button>
        <button type="button" aria-pressed="false" :aria-pressed="(app === 'cursor').toString()" @click="app = 'cursor'">Cursor</button>
      </div>
    </div>
    <div class="spec-card__body">
      <div x-show="app === 'claude'">
        <ol class="ai-steps">
          <li>In Claude on the web or the desktop app, go to <a href="https://claude.ai/customize/connectors" target="_blank" rel="noopener">Customize &gt; Connectors</a>.</li>
          <li>Click <b>+ Add</b>, then <b>Add custom connector</b>. Name it <code>Pinggy</code>, paste the URL and click <b>Add</b>.</li>
          <li>Click <b>Connect</b>. Sign in to Pinggy, tick your devices and click <b>Allow</b>.</li>
          <li>In a chat, turn Pinggy on under <b>+ &gt; Connectors</b>, then ask: <i>List my Pinggy devices.</i></li>
        </ol>
        <p class="ai-setup__note">Works on every Claude plan. The Free plan allows 1 custom connector.</p>
      </div>
      <div x-show="app === 'chatgpt'" x-cloak>
        <ol class="ai-steps">
          <li>In ChatGPT on the web, go to <a href="https://chatgpt.com/plugins" target="_blank" rel="noopener">Plugins</a>. You don't need developer mode.</li>
          <li>Click <b>+</b>, then <b>Add custom MCP server</b>. Name it <code>Pinggy</code>, paste the URL as the <b>Server URL</b> and pick <b>OAuth</b>.</li>
          <li>Click <b>Create as a plugin</b>, then <b>Continue</b>. Sign in to Pinggy, tick your devices and click <b>Allow</b>.</li>
          <li>In a new chat, type <code>@</code>, pick Pinggy and ask: <i>List my Pinggy devices.</i></li>
        </ol>
        <p class="ai-setup__note">Add it on the web, not in the mobile app. On Business, only an admin or owner can add it.</p>
      </div>
      <div x-show="app === 'gemini'" x-cloak>
        <ol class="ai-steps">
          <li>On a computer, open Gemini and go to <a href="https://gemini.google.com/customize/connectors" target="_blank" rel="noopener">Customize &gt; Connectors</a>.</li>
          <li>Click <b>+ Custom</b> and paste the URL. If Gemini asks for a name, enter <code>Pinggy</code>.</li>
          <li>Agree to link your accounts. Sign in to Pinggy, tick your devices and click <b>Allow</b>.</li>
          <li>In a chat, type <code>@</code>, pick Pinggy and ask: <i>List my Pinggy devices.</i></li>
        </ol>
        <p class="ai-setup__note">For personal Google accounts in the US. Once connected, it also works in the Gemini mobile app.</p>
      </div>
      <div x-show="app === 'claude-code'" x-cloak>
        <div class="cmd cmd--block">
          <textarea class="cmd__text" id="aiClaudeCode" readonly rows="2" aria-label="Command to add Pinggy to Claude Code">claude mcp add --transport http pinggy https://mcp.pinggy.io/mcp</textarea>
          <button class="cmd__copy" type="button" aria-label="Copy command to clipboard" onclick="copytoclipboard(this,'#aiClaudeCode')"><i class="bi bi-clipboard"></i></button>
        </div>
        <ol class="ai-steps">
          <li>Run the command above in a terminal.</li>
          <li>In Claude Code, run <code>/mcp</code>, pick <b>pinggy</b> and choose <b>Authenticate</b>.</li>
          <li>Sign in to Pinggy in the browser, tick your devices and click <b>Allow</b>.</li>
        </ol>
      </div>
      <div x-show="app === 'cursor'" x-cloak>
        <div class="cmd cmd--block">
          <textarea class="cmd__text" id="aiCursorJson" readonly rows="8" aria-label="Pinggy server for Cursor's mcp.json">{
  "mcpServers": {
    "pinggy": {
      "url": "https://mcp.pinggy.io/mcp",
      "auth": { "CLIENT_ID": "pinggy-cursor" }
    }
  }
}</textarea>
          <button class="cmd__copy" type="button" aria-label="Copy snippet to clipboard" onclick="copytoclipboard(this,'#aiCursorJson')"><i class="bi bi-clipboard"></i></button>
        </div>
        <ol class="ai-steps">
          <li>Add the server to <code>~/.cursor/mcp.json</code>. Keep the client id as it is.</li>
          <li>Open the MCP settings in Cursor and start the sign-in beside <b>pinggy</b>.</li>
          <li>Sign in to Pinggy in the browser, tick your devices and click <b>Allow</b>.</li>
        </ol>
      </div>
    </div>
  </div>
</section>

<!-- Terminal tools: the app works in the user's shells, beside a drawing of
     the Activity tab, which logs each command an app runs. -->
<section class="cell split" id="terminal">
  <div class="split__text">
    <span class="eyebrow">Terminal</span>
    <h2>It runs commands in shells you can watch.</h2>
    <p class="prose">
      On each device, the app types commands at a shell prompt and reads
      what they print, the way you would. You can watch every step live in
      that device's Terminal tab.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Works in your open shells, or opens its own.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Every command it runs is listed in the Activity tab.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>It never types a password. It asks you to.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/remote-terminal/">
        Remote terminals <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Activity tab</span>
      <span class="spec-card__meta">windows-pc</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="aimock">
        <div class="aimock__head"><span>Time</span><span>Event</span><span>Details</span></div>
        <ul class="aimock__rows">
          <li><span class="aimock__time">11:43</span><span><span class="aimock__tag aimock__tag--tunnel">Tunnel start</span></span><span>Claude started a tunnel</span></li>
          <li><span class="aimock__time">11:42</span><span><span class="aimock__tag aimock__tag--ai">AI command</span></span><span>Claude ran: <code>start http://localhost:5173</code></span></li>
          <li><span class="aimock__time">11:42</span><span><span class="aimock__tag aimock__tag--ai">AI command</span></span><span>Claude ran: <code>npm run dev</code></span></li>
          <li><span class="aimock__time">11:41</span><span><span class="aimock__tag aimock__tag--ai">AI command</span></span><span>Claude ran: <code>git pull</code></span></li>
        </ul>
      </div>
    </div>
  </figure>
</section>

<!-- Tunnel tools: start, change and stop tunnels, beside a drawing of the
     Tunnels tab with a tunnel an app started. -->
<section class="cell split split--flip" id="tunnels">
  <div class="split__text">
    <span class="eyebrow">Tunnels</span>
    <h2>It shares an app with a public link.</h2>
    <p class="prose">
      To check an app from another device, the AI app starts a tunnel to
      its port and gets an HTTPS link. Your other devices, your phone or a
      teammate can open it.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Uses your saved configs and Pinggy tokens.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Tokens and passwords stay hidden from the app.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Tunnels it starts show the app's name.</span></li>
    </ul>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Tunnels tab</span>
      <span class="spec-card__meta">windows-pc</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="aimock">
        <ul class="aimock__tunnels">
          <li>
            <span class="aimock__tline"><span class="aimock__live"></span><b>webapp</b><span class="aimock__by">Started by Claude</span><span class="aimock__state">live</span></span>
            <span class="aimock__url">https://webapp-qa.a.pinggy.link</span>
            <span class="aimock__fwd">http &rarr; localhost:5173</span>
          </li>
          <li>
            <span class="aimock__tline"><span class="aimock__live"></span><b>api</b><span class="aimock__state">live</span></span>
            <span class="aimock__url">https://api-dev.a.pinggy.link</span>
            <span class="aimock__fwd">http &rarr; localhost:8080</span>
          </li>
          <li class="is-off">
            <span class="aimock__tline"><span class="aimock__live"></span><b>rdp</b><span class="aimock__state">closed</span></span>
            <span class="aimock__fwd">tcp &rarr; localhost:3389</span>
          </li>
        </ul>
      </div>
    </div>
  </figure>
</section>

<!-- Compare: other ways to let an AI work on a device. Keep the claims
     about other setups general and true; the Pinggy column follows the
     dashboard. -->
<section class="cell" id="compare">
  <div class="cell__head">
    <span class="eyebrow">Compare</span>
    <h2>How it compares with SSH for AI agents.</h2>
  </div>
  <div class="spec-card compare-card">
    <div class="spec-card__body">
    <div class="spec-table-wrap">
      <table class="spec-table">
        <thead><tr><th scope="col"><span class="visually-hidden">What you need</span></th><th scope="col">Pinggy MCP</th><th scope="col">SSH from a local agent</th><th scope="col">An agent on each device</th></tr></thead>
        <tbody>
          <tr><td>AI apps</td><td>Claude, ChatGPT, Gemini, Cursor and Claude Code</td><td>Coding agents on your computer</td><td>The agent you install</td></tr>
          <tr><td>On the device</td><td>The Pinggy CLI</td><td>An SSH server and your public key</td><td>The agent, its runtime and an API key</td></tr>
          <tr><td>Open port or VPN</td><td>None</td><td>Port 22 open, or a VPN</td><td>None</td></tr>
          <tr><td>Windows, macOS and Linux</td><td>The same tools on all three</td><td>An SSH server set up on each</td><td>Where the agent runs</td></tr>
          <tr><td>Several devices in one chat</td><td>Yes, each by name</td><td>Each host your key and network reach</td><td>No, each agent sees its own device</td></tr>
          <tr><td>Devices it can reach</td><td>Only the ones you tick for that app</td><td>Every host your key opens</td><td>Only that device</td></tr>
          <tr><td>Seeing what it runs</td><td>Live in the Terminal tab, and in the Activity tab</td><td>In your local terminal</td><td>On that device</td></tr>
          <tr><td>Taking access away</td><td>Untick the device, or disconnect the app</td><td>Remove the key from each device</td><td>Remove the agent from each device</td></tr>
        </tbody>
      </table>
    </div>
    </div>
  </div>
</section>

<!-- Security: the device picker on Pinggy's sign-in page, drawn after the
     dashboard's /approve-ai-app page. -->
<section class="cell split" id="security">
  <div class="split__text">
    <span class="eyebrow">Security</span>
    <h2>You pick the devices each app can reach.</h2>
    <p class="prose">
      When an app signs in, Pinggy lists your devices. The app sees only
      the ones you tick, and you can change that at any time.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Turn off Allow AI control to hide a device from every app.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Each new connection sends you an email.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>With 2-factor authentication on, adding a device asks for a code.</span></li>
    </ul>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy sign-in</span>
      <span class="spec-card__meta">dashboard.pinggy.io</span>
    </figcaption>
    <div class="spec-card__body">
      <div class="aimock aimock--consent">
        <p class="aimock__ask"><svg class="aimock__mark" aria-hidden="true"><use href="#ai-mark-claude" /></svg><span><b>Claude</b> wants to read and control your devices</span></p>
        <ul class="aimock__can">
          <li><i class="bi bi-card-list"></i>See device details</li>
          <li><i class="bi bi-terminal"></i>Read your terminals</li>
          <li><i class="bi bi-play-circle"></i>Run commands</li>
          <li><i class="bi bi-globe2"></i>Start and stop tunnels</li>
        </ul>
        <p class="aimock__label">Choose devices</p>
        <ul class="aimock__devices">
          <li class="is-on"><span class="aimock__box"><i class="bi bi-check-lg"></i></span><b>windows-pc</b><span>Windows</span></li>
          <li class="is-on"><span class="aimock__box"><i class="bi bi-check-lg"></i></span><b>linux-laptop</b><span>Linux</span></li>
          <li><span class="aimock__box"><i class="bi bi-check-lg"></i></span><b>raspberrypi</b><span>Linux</span></li>
        </ul>
        <p class="aimock__warn">Allow only if you started this in Claude yourself.</p>
        <p class="aimock__btns"><span class="aimock__btn">Cancel</span><span class="aimock__btn aimock__btn--primary">Allow on 2 devices</span></p>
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
    <div class="accordion" id="accordionAiFaq">
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH1"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq1" aria-expanded="false" aria-controls="aiFaq1">Which AI apps can connect?</button></h3>
        <div id="aiFaq1" class="accordion-collapse collapse" aria-labelledby="aiFaqH1" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>Claude, ChatGPT, Gemini, Cursor and Claude Code. Claude works on every plan, and its Free plan allows 1 custom connector. ChatGPT adds it on the web, and on Business only an admin or owner can add it. Gemini offers custom connectors to personal Google accounts in the US.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH10"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq10" aria-expanded="false" aria-controls="aiFaq10">Can one chat use several devices?</button></h3>
        <div id="aiFaq10" class="accordion-collapse collapse" aria-labelledby="aiFaqH10" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>Yes. The app lists the devices you allowed and picks one by name for each command. In one chat it can start your app on a Windows PC, check it from a Linux laptop and run the tests on a Mac. Each command shows up in that device's own Terminal and Activity tabs.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH11"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq11" aria-expanded="false" aria-controls="aiFaq11">Which operating systems work?</button></h3>
        <div id="aiFaq11" class="accordion-collapse collapse" aria-labelledby="aiFaqH11" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>Windows, macOS and Linux, including Raspberry Pi OS: any device that runs the Pinggy CLI. The app gets the same tools on each. It works in the device's own shell, which is PowerShell or <code>cmd.exe</code> on Windows.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH2"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq2" aria-expanded="false" aria-controls="aiFaq2">Do I need to install anything on my computer?</button></h3>
        <div id="aiFaq2" class="accordion-collapse collapse" aria-labelledby="aiFaqH2" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>No. Claude, ChatGPT and Gemini reach <code>https://mcp.pinggy.io/mcp</code> from their own servers, so you only add the URL. Only the devices run the Pinggy CLI.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH3"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq3" aria-expanded="false" aria-controls="aiFaq3">Does the device need an open port?</button></h3>
        <div id="aiFaq3" class="accordion-collapse collapse" aria-labelledby="aiFaqH3" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>No. The device keeps one outbound connection to Pinggy, so it works behind NAT, CGNAT and firewalls, with no SSH server.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH4"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq4" aria-expanded="false" aria-controls="aiFaq4">Can it type my passwords?</button></h3>
        <div id="aiFaq4" class="accordion-collapse collapse" aria-labelledby="aiFaqH4" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>No. When a command asks for a password, the app asks you to type it yourself in the device's Terminal tab.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH5"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq5" aria-expanded="false" aria-controls="aiFaq5">How do I see what it did?</button></h3>
        <div id="aiFaq5" class="accordion-collapse collapse" aria-labelledby="aiFaqH5" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>A shell the app opens shows "Opened by" and the app's name in the Terminal tab. Each command it runs and each tunnel it starts is listed in the device's Activity tab, for example "Claude ran: npm test".</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH6"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq6" aria-expanded="false" aria-controls="aiFaq6">How do I take access away?</button></h3>
        <div id="aiFaq6" class="accordion-collapse collapse" aria-labelledby="aiFaqH6" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>On the AI apps page in the dashboard, untick a device for that app or click Disconnect. To hide a device from every app at once, turn off Allow AI control on the device's page. Shells the apps opened there close at once, and your own shells keep running.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH7"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq7" aria-expanded="false" aria-controls="aiFaq7">Can the app see my Pinggy tokens?</button></h3>
        <div id="aiFaq7" class="accordion-collapse collapse" aria-labelledby="aiFaqH7" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>No. The app picks a token by its name, and asks you which one when you have several. Tokens, passwords and header values read as "set". Without a token, a new tunnel runs on the free tier.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="aiFaqH9"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#aiFaq9" aria-expanded="false" aria-controls="aiFaq9">Which plans include it?</button></h3>
        <div id="aiFaq9" class="accordion-collapse collapse" aria-labelledby="aiFaqH9" data-bs-parent="#accordionAiFaq">
          <div class="accordion-body"><p>Every plan, Free included. The Free plan has 1 device and 1 terminal, so to let an app work across several devices you need Pro or Enterprise, which have 25 devices per seat. Shells the app opens count toward your plan's terminal limit, and close on their own after 30 minutes without use. See <a href="/#prices">pricing</a>.</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Closing call to action -->
<section class="cell cta" id="get-started">
  <h2>Add Pinggy to your AI app.<span>Then ask it to work across your devices.</span></h2>
  <div class="cta__actions">
    <div class="cmd">
      <input class="cmd__text" id="aiCtaUrl" type="text" readonly value="https://mcp.pinggy.io/mcp" aria-label="Pinggy MCP URL" />
      <button class="cmd__copy" type="button" aria-label="Copy the Pinggy MCP URL to clipboard" onclick="copytoclipboard(this,'#aiCtaUrl')"><i class="bi bi-clipboard"></i></button>
    </div>
    <a class="btn btn-outline-pinggy btn-lg" href="https://dashboard.pinggy.io/mcp">
      Open AI apps <span aria-hidden="true">&rarr;</span>
    </a>
  </div>
</section>

</main>
