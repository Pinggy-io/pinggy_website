---
title: "Remote File Management in Your Browser - Pinggy"
description: "Browse, upload and download files on any Mac, Linux or Windows device from your browser, even behind CGNAT. No SSH or FTP server and no open port."
og_image: "/assets/og/remote-file-management.jpg"
layout: landing
date: 2026-12-19T12:00:00+05:30
lastmod: 2026-12-20T12:00:00+05:30
draft: false
---

<!-- Landing page for the Files tab of Pinggy Devices. Same ruled frame and
     parts as /remote-terminal/: a split hero with the copy, the launch card
     and the demo (files-demo shortcode) side by side over the product
     strip, splits with real
     dashboard screenshots (crops of static/doc_img/pinggy_devices/ in
     static/assets/files/), a comparison table, pillars, security, FAQ and
     the closing CTA. Facts come from content/docs/devices/ ("Manage files
     on a device"): keep the two in sync. Keep every HTML block free of
     blank lines, or Goldmark ends the block and renders the rest as
     Markdown. -->

<main class="frame">

<!-- Hero (.hero--split): the copy column (headline, a two-line lead, three
     points with custom icons per DESIGN_GUIDELINES.md section 8, the launch
     card for the visitor's OS) beside the files demo, then the product
     strip. It stacks below 1200px. -->
<header class="cell hero hero--center hero--split">
  <canvas id="grid-canvas" class="hero__grid" aria-hidden="true" data-scope="parent" data-cell="48" data-base-rgb="21, 21, 21" data-base-alpha="0.07" data-glow-radius="260" data-glow-peak="0.5" data-pulse-max="4" data-head="square"></canvas>
  <div class="hero__copy">
  <h1 class="biggestheader">Remote File Management <span class="hero__title-sub">in your browser.</span></h1>
  <p id="lead2">Run one command on any device, then browse, upload and download its files from your browser.</p>
  <ul class="hero__points">
    <li class="hero__point--no-phone"><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 2.75H7a2 2 0 0 0-2 2v14.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.75z" /><path d="M14 2.75v5h5" /><path class="ac" d="M12 18v-6.5M9.25 14.25 12 11.5l2.75 2.75" /></svg></span>Drag and drop to upload</li>
    <li class="hero__point--no-phone"><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M2.75 6.75a2 2 0 0 1 2-2h4.6l2.1 2.5h7.8a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H4.75a2 2 0 0 1-2-2z" /><path class="ac" d="M12 10.25v6M9.25 13.75 12 16.5l2.75-2.75" /></svg></span>Download folders as one zip</li>
    <li><span class="hero__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4.75" y="10.25" width="14.5" height="10.5" rx="1.75" /><path d="M8 10.25V7.5a4 4 0 0 1 8 0v2.75" /><path class="ac" d="M12 14.25v3" /></svg></span>No SSH, FTP or open ports</li>
  </ul>
  <div class="hero__launch" x-data="{ os: (typeof getOS === 'function' && { windows: 'win', linux: 'linux' }[getOS()]) || 'mac' }">
  <div class="launch">
    <div class="launch__head">
      <h2 class="launch__title" id="fmLaunchTitle">Connect a device</h2>
      <div class="segmented" role="group" aria-label="Operating system of the device">
        <button type="button" aria-pressed="true" :aria-pressed="(os === 'mac').toString()" @click="os = 'mac'"><i class="bi bi-apple" aria-hidden="true"></i>macOS</button>
        <button type="button" aria-pressed="false" :aria-pressed="(os === 'linux').toString()" @click="os = 'linux'"><svg class="icon-linux" viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="M8 .6c1.95 0 3.15 1.5 3.15 3.6 0 .95.3 1.65.9 2.5 1.05 1.5 1.75 3 1.75 4.6 0 2.2-2.35 3.45-5.8 3.45s-5.8-1.25-5.8-3.45c0-1.6.7-3.1 1.75-4.6.6-.85.9-1.55.9-2.5C4.85 2.1 6.05.6 8 .6ZM8 6.95c1.5 0 2.85 2.05 2.85 4.35 0 1.6-1.25 2.5-2.85 2.5s-2.85-.9-2.85-2.5c0-2.3 1.35-4.35 2.85-4.35ZM6.8 2.95a.65.65 0 1 0 0 1.3.65.65 0 0 0 0-1.3Zm2.4 0a.65.65 0 1 0 0 1.3.65.65 0 0 0 0-1.3ZM6.75 5h2.5L8 6.25Z"/><path d="M.9 14.35c.45-.85 2.45-1.2 3.75-.55.8.4.85 1.2.15 1.5-1.15.5-3.05.55-3.7.1-.3-.25-.35-.65-.2-1.05Zm14.2 0c-.45-.85-2.45-1.2-3.75-.55-.8.4-.85 1.2-.15 1.5 1.15.5 3.05.55 3.7.1.3-.25.35-.65.2-1.05Z"/></svg>Linux</button>
        <button type="button" aria-pressed="false" :aria-pressed="(os === 'win').toString()" @click="os = 'win'"><i class="bi bi-windows" aria-hidden="true"></i>Windows</button>
      </div>
    </div>
    <div class="cmd">
      <span class="cmd__prompt" aria-hidden="true" x-text="os === 'win' ? 'PS>' : '$'">$</span>
      <input class="cmd__text" id="fmInstallCmd" type="text" readonly value="curl -fsSL https://pinggy.io/install.sh | sh" :value="os === 'win' ? 'irm https://pinggy.io/install.ps1 | iex' : 'curl -fsSL https://pinggy.io/install.sh | sh'" aria-labelledby="fmLaunchTitle" />
      <button class="cmd__copy" type="button" aria-label="Copy install command to clipboard" onclick="copytoclipboard(this,'#fmInstallCmd')"><i class="bi bi-clipboard"></i></button>
    </div>
  </div>
  <p class="launch__meta">
    <span x-text="{ mac: 'Paste it in Terminal on the Mac', linux: 'Paste it in a terminal on the device', win: 'Paste it in PowerShell on the device' }[os]">Paste it in Terminal on the Mac</span>
  </p>
  </div>
  </div>
  {{< files-demo >}}
  {{< product-nav current="remote-file-management" >}}
</header>

<!-- Browse: the Files tab, with the details panel -->
<section class="cell split" id="browse">
  <div class="split__text">
    <span class="eyebrow">Browse</span>
    <h2>Browse the device's folders from one browser tab.</h2>
    <p class="prose">
      The Files tab opens in the home folder of the user who runs the
      agent. From there you can open any folder that user can read.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Sort folders and show hidden files.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>See each item's size, permissions, owner and dates.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Copy an item's full path in one click.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Pick several items with Ctrl or Cmd click, or a range with Shift.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/docs/devices/#manage-files-on-a-device">
        Files tab docs <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>Pinggy Devices: Files tab</span>
      <span class="spec-card__meta">dashboard.pinggy.io</span>
    </figcaption>
    <div class="spec-card__body">
      <img class="fm-shot" src="/assets/files/files_tab.webp" alt="Files tab of a Pinggy device in the dashboard, with the home folder's list and the details of the selected Downloads folder" width="1400" height="681" loading="lazy" decoding="async" />
    </div>
  </figure>
</section>

<!-- Upload and download: two screenshots in the TUI carousel's card -->
<section class="cell split split--flip" id="transfer">
  <div class="split__text">
    <span class="eyebrow">Upload and download</span>
    <h2>Drop files on a folder to upload them.</h2>
    <p class="prose">
      Files go straight between your browser and the device, encrypted.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Drop on a folder row to upload into it.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Download any selection as one zip.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Uploads never replace an existing file.</span></li>
    </ul>
  </div>
  <div class="spec-card split__media tui-card">
    <div class="spec-card__head">
      <span>Uploads and downloads</span>
      <span class="tui-card__nav">
        <button class="tui-card__btn" type="button" data-bs-target="#carouselFmTransfer" data-bs-slide="prev" aria-label="Previous screenshot"><i class="bi bi-chevron-left"></i></button>
        <button class="tui-card__btn" type="button" data-bs-target="#carouselFmTransfer" data-bs-slide="next" aria-label="Next screenshot"><i class="bi bi-chevron-right"></i></button>
      </span>
    </div>
    <div class="spec-card__body">
      <div id="carouselFmTransfer" class="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="/assets/files/files_upload_drop.webp" alt="Three files dragged onto the Documents folder in the Pinggy Devices Files tab, with the row marked Drop to upload here" width="1400" height="681" loading="lazy" decoding="async" />
            <p class="tui-card__caption"><span>01</span>Three files dropped on the Documents folder</p>
          </div>
          <div class="carousel-item">
            <img src="/assets/files/files_transfer_tray.webp" alt="Downloads and uploads tray in the Pinggy Devices Files tab, with 3 files uploading to Documents, their progress and speed, and a Cancel button" width="1400" height="681" loading="lazy" decoding="async" />
            <p class="tui-card__caption"><span>02</span>The tray, with progress and speed for each transfer</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Organize: actions menu and the changes tray -->
<section class="cell split" id="organize">
  <div class="split__text">
    <span class="eyebrow">Organize</span>
    <h2>Rename, copy, move and delete without a shell.</h2>
    <p class="prose">
      Select items, then pick an action from the selection bar.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>Copy or move items to another folder or disk.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Skip, keep both or replace when a name is taken.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>System folders and mounted disks are protected.</span></li>
    </ul>
  </div>
  <div class="spec-card split__media tui-card">
    <div class="spec-card__head">
      <span>File actions</span>
      <span class="tui-card__nav">
        <button class="tui-card__btn" type="button" data-bs-target="#carouselFmOrganize" data-bs-slide="prev" aria-label="Previous screenshot"><i class="bi bi-chevron-left"></i></button>
        <button class="tui-card__btn" type="button" data-bs-target="#carouselFmOrganize" data-bs-slide="next" aria-label="Next screenshot"><i class="bi bi-chevron-right"></i></button>
      </span>
    </div>
    <div class="spec-card__body">
      <div id="carouselFmOrganize" class="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="/assets/files/files_actions_menu.webp" alt="Actions menu on a folder row in the Pinggy Devices Files tab, with Rename, Copy to, Move to, Download, Copy path and Delete" width="1400" height="681" loading="lazy" decoding="async" />
            <p class="tui-card__caption"><span>01</span>The actions menu on a folder row</p>
          </div>
          <div class="carousel-item">
            <img src="/assets/files/files_changes_tray.webp" alt="Changes tray in the Pinggy Devices Files tab, showing a folder moving to a backup drive" width="1400" height="681" loading="lazy" decoding="async" />
            <p class="tui-card__caption"><span>02</span>A folder moving to a backup drive</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Compare: what each way of moving files needs. Keep the claims about
     other tools general and true; the Pinggy column follows the docs. -->
<section class="cell" id="compare">
  <div class="cell__head">
    <span class="eyebrow">Compare</span>
    <h2>How it compares with scp, SFTP and cloud sync.</h2>
  </div>
  <div class="spec-card compare-card">
    <div class="spec-card__body">
    <div class="spec-table-wrap">
      <table class="spec-table">
        <thead><tr><th scope="col"><span class="visually-hidden">What you need</span></th><th scope="col">Pinggy Files</th><th scope="col">scp or SFTP</th><th scope="col">Cloud sync</th></tr></thead>
        <tbody>
          <tr><td>On the device</td><td>The Pinggy CLI, no admin rights</td><td>An SSH server</td><td>The sync app, signed in</td></tr>
          <tr><td>Open port or VPN</td><td>None</td><td>Port 22 open, or a VPN</td><td>None</td></tr>
          <tr><td>On your side</td><td>A browser</td><td>An SSH client, or an app such as FileZilla or WinSCP</td><td>The sync app or the provider's website</td></tr>
          <tr><td>Where files travel</td><td>Straight between your browser and the device</td><td>Straight to the device</td><td>Through the provider's cloud, using your storage</td></tr>
          <tr><td>Folders you can reach</td><td>Any the user can read</td><td>Any the user can read</td><td>Only the folders you sync</td></tr>
          <tr><td>Behind NAT or CGNAT</td><td>Works</td><td>Needs port forwarding or a VPN</td><td>Works</td></tr>
        </tbody>
      </table>
    </div>
    </div>
  </div>
</section>

<!-- Use cases -->
<section class="cell cell--flush" id="use-cases">
  <div class="cell__head">
    <span class="eyebrow">Use cases</span>
    <h2>Get a file off any device without scp.</h2>
  </div>
  <div class="pillars">
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-cpu" aria-hidden="true"></i>01</span>
      <h3>Raspberry Pi and IoT</h3>
      <p class="pillar__sub">Behind routers and CGNAT</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Pull sensor logs and camera footage.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Push a new config file.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-hdd-rack" aria-hidden="true"></i>02</span>
      <h3>Servers and cloud VMs</h3>
      <p class="pillar__sub">Every inbound port closed</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Grab a log or a database dump.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Upload a build.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-laptop" aria-hidden="true"></i>03</span>
      <h3>Your own computers</h3>
      <p class="pillar__sub">A home PC, a laptop, a Mac mini</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Get a file you left at home.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Send a folder to your other computer.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-life-preserver" aria-hidden="true"></i>04</span>
      <h3>Remote support</h3>
      <p class="pillar__sub">Someone on another network</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Collect their logs, or send a fix.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Remove their device when you're done.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-house" aria-hidden="true"></i>05</span>
      <h3>Home lab and NAS</h3>
      <p class="pillar__sub">Mini PCs and NAS boxes</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Move big folders to a backup drive.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>See all your devices in one list.</span></li>
      </ul>
    </article>
    <article class="pillar">
      <span class="pillar__n"><i class="bi bi-box-seam" aria-hidden="true"></i>06</span>
      <h3>CI runners and containers</h3>
      <p class="pillar__sub">No keyboard needed</p>
      <ul class="featurelist">
        <li><i class="bi bi-check2-circle me-2"></i><span>Download build artifacts and test reports.</span></li>
        <li><i class="bi bi-check2-circle me-2"></i><span>Pull core dumps from a failed run.</span></li>
      </ul>
    </article>
  </div>
</section>

<!-- Security: the device's owner decides. The prompt is quoted from the
     docs; the card wraps it instead of scrolling. -->
<section class="cell split split--flip" id="security">
  <div class="split__text">
    <span class="eyebrow">Security</span>
    <h2>The device's owner decides if files can be reached.</h2>
    <p class="prose">
      The CLI asks once whether the dashboard may reach the device's files.
      One command changes the answer later.
    </p>
    <ul class="featurelist">
      <li><i class="bi bi-check2-circle me-2"></i><span>One outbound connection and no open ports.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Changes run with the user's own permissions.</span></li>
      <li><i class="bi bi-check2-circle me-2"></i><span>Turn on 2-factor authentication for your account.</span></li>
    </ul>
    <div class="split__actions">
      <a class="link-rule" href="/docs/devices/#turn-file-access-on-or-off">
        File access docs <i class="bi bi-arrow-right"></i>
      </a>
    </div>
  </div>
  <figure class="spec-card split__media">
    <figcaption class="spec-card__head">
      <span>File access</span>
      <span class="spec-card__meta">on the device</span>
    </figcaption>
    <div class="spec-card__body">
<pre class="cli-code cli-code--wrap fm-code"><span class="cli-code__dim">$</span> pinggy device login
<span class="cli-code__dim">...</span>
Allow file access from the Pinggy dashboard? Your account can browse, download, upload, copy, move and delete this machine's files from the browser. [Y/n] y
<span></span>
<span class="cli-code__dim"># Turn it off, or back on, at any time</span>
<span class="cli-code__dim">$</span> pinggy device connect --files off
<span class="cli-code__dim">$</span> pinggy device connect --files on</pre>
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
    <div class="accordion" id="accordionFmFaq">
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH1"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq1" aria-expanded="false" aria-controls="fmFaq1">Do I need an SSH or FTP server on the device?</button></h3>
        <div id="fmFaq1" class="accordion-collapse collapse" aria-labelledby="fmFaqH1" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>No. The Pinggy CLI runs as an agent and handles the Files tab itself. Nothing on the device listens for incoming connections, so there is no <code>sshd</code> or FTP server to install and no port to open.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH2"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq2" aria-expanded="false" aria-controls="fmFaq2">Do my files pass through Pinggy's servers?</button></h3>
        <div id="fmFaq2" class="accordion-collapse collapse" aria-labelledby="fmFaqH2" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>Downloads and uploads don't pass through the dashboard. They go over an encrypted WebRTC connection between your browser and the device. For that, the device's network must allow outgoing UDP. If a firewall blocks it, the dashboard says it could not reach the device directly; try again from another network.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH3"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq3" aria-expanded="false" aria-controls="fmFaq3">Is there a limit on file size?</button></h3>
        <div id="fmFaq3" class="accordion-collapse collapse" aria-labelledby="fmFaqH3" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>Large downloads work best in Chrome or Edge, which save a download of any size to disk. Firefox and Safari limit a download to the storage they give the site. An upload needs free space on the device's disk while it unpacks.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH4"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq4" aria-expanded="false" aria-controls="fmFaq4">What happens if a file with the same name is already there?</button></h3>
        <div id="fmFaq4" class="accordion-collapse collapse" aria-labelledby="fmFaqH4" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>An upload never replaces anything: the new file goes in as <code>name (1).ext</code>, and the tray says so. When you copy or move items, the dashboard asks whether to skip the item, keep both, or replace the existing one.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH6"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq6" aria-expanded="false" aria-controls="fmFaq6">Which user do file changes run as?</button></h3>
        <div id="fmFaq6" class="accordion-collapse collapse" aria-labelledby="fmFaqH6" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>The user who ran <code>pinggy</code>, with that user's permissions, as in the Terminal tab. The Files tab opens in that user's home folder.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH7"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq7" aria-expanded="false" aria-controls="fmFaq7">Can file access be turned off on the device?</button></h3>
        <div id="fmFaq7" class="accordion-collapse collapse" aria-labelledby="fmFaqH7" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>Yes. On the device, <code>pinggy device connect --files off</code> turns it off and <code>--files on</code> turns it back on. File access covers the Files tab only: a shell in the Terminal tab can still reach the same files.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH8"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq8" aria-expanded="false" aria-controls="fmFaq8">Do I have to keep the page open?</button></h3>
        <div id="fmFaq8" class="accordion-collapse collapse" aria-labelledby="fmFaqH8" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>Yes, until transfers and changes finish. Leaving the device page stops running transfers, and any change items that haven't started yet. Use Retry in the tray to pick up a transfer that stopped with items left.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH9"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq9" aria-expanded="false" aria-controls="fmFaq9">Why are Download and Upload greyed out?</button></h3>
        <div id="fmFaq9" class="accordion-collapse collapse" aria-labelledby="fmFaqH9" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>The Pinggy CLI on that device is too old. The Files tab needs 0.6.11 or later, and downloads and uploads need 0.7.1 or later. Run the install command on the device again to update it.</p></div>
        </div>
      </div>
      <div class="accordion-item" x-show="$el.textContent.toLowerCase().includes(searchTerm.toLowerCase())">
        <h3 class="accordion-header" id="fmFaqH10"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#fmFaq10" aria-expanded="false" aria-controls="fmFaq10">Which plans include file management?</button></h3>
        <div id="fmFaq10" class="accordion-collapse collapse" aria-labelledby="fmFaqH10" data-bs-parent="#accordionFmFaq">
          <div class="accordion-body"><p>Every plan gets the Files tab on every device, downloads and uploads included. The Free plan has 1 device, and Pro and Enterprise have 25 devices per seat. See <a href="/#prices">pricing</a>.</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Closing call to action -->
<section class="cell cta" id="get-started">
  <h2>Add a device in one command.<span>Reach its files from anywhere.</span></h2>
  <div class="cta__actions">
    <div class="cmd">
      <input class="cmd__text" id="fmCtaCmd" type="text" readonly value="curl -fsSL https://pinggy.io/install.sh | sh" aria-label="Command to add this device to Pinggy" />
      <button class="cmd__copy" type="button" aria-label="Copy command to clipboard" onclick="copytoclipboard(this,'#fmCtaCmd')"><i class="bi bi-clipboard"></i></button>
    </div>
    <a class="btn btn-outline-pinggy btn-lg" href="/docs/devices/#manage-files-on-a-device">
      Read the docs <span aria-hidden="true">&rarr;</span>
    </a>
  </div>
</section>

</main>
