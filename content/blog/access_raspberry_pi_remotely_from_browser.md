---
title: "How to Access a Raspberry Pi Remotely From Any Browser"
description: "With Pinggy Devices, we can open a terminal on a Raspberry Pi and download or upload its files from any browser after running one install command on it, without port forwarding, an SSH server or a public IP. One more command keeps the Pi reachable after every reboot."
date: 2026-12-12T10:00:00+05:30
lastmod: 2026-12-15T10:00:00+05:30
draft: false
eyebrow: "Raspberry Pi"
tags: ["raspberry pi", "remote access", "terminal", "ssh", "iot"]
og_image: "images/access_raspberry_pi_remotely_from_browser/access_raspberry_pi_remotely_from_browser_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIEFjY2VzcyBhIFJhc3BiZXJyeSBQaSBSZW1vdGVseSBGcm9tIEFueSBCcm93c2VyIiwKICAiZGVzY3JpcHRpb24iOiAiV2l0aCBQaW5nZ3kgRGV2aWNlcywgd2UgY2FuIG9wZW4gYSB0ZXJtaW5hbCBvbiBhIFJhc3BiZXJyeSBQaSBhbmQgZG93bmxvYWQgb3IgdXBsb2FkIGl0cyBmaWxlcyBmcm9tIGFueSBicm93c2VyIGFmdGVyIHJ1bm5pbmcgb25lIGluc3RhbGwgY29tbWFuZCBvbiBpdCwgd2l0aG91dCBwb3J0IGZvcndhcmRpbmcsIGFuIFNTSCBzZXJ2ZXIgb3IgYSBwdWJsaWMgSVAuIE9uZSBtb3JlIGNvbW1hbmQga2VlcHMgdGhlIFBpIHJlYWNoYWJsZSBhZnRlciBldmVyeSByZWJvb3QuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2FjY2Vzc19yYXNwYmVycnlfcGlfcmVtb3RlbHlfZnJvbV9icm93c2VyL2FjY2Vzc19yYXNwYmVycnlfcGlfcmVtb3RlbHlfZnJvbV9icm93c2VyX2Jhbm5lci53ZWJwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMTVUMTA6MDA6MDArMDU6MzAiLAogICJzdXBwbHkiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N1cHBseSIsCiAgICAgICJuYW1lIjogIlJhc3BiZXJyeSBQaSAzLCA0LCA1LCA0MDAsIDUwMCBvciBaZXJvIDIgVyBydW5uaW5nIDY0LWJpdCBSYXNwYmVycnkgUGkgT1MiCiAgICB9CiAgXSwKICAidG9vbCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvVG9vbCIsCiAgICAgICJuYW1lIjogIlBpbmdneSBhY2NvdW50IgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvVG9vbCIsCiAgICAgICJuYW1lIjogIkFueSB3ZWIgYnJvd3NlciIKICAgIH0KICBdLAogICJzdGVwIjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ2hlY2sgZm9yIDY0LWJpdCBSYXNwYmVycnkgUGkgT1MiLAogICAgICAidGV4dCI6ICJPbiB0aGUgUGksIHJ1biBkcGtnIC0tcHJpbnQtYXJjaGl0ZWN0dXJlLiBJdCBtdXN0IHByaW50IGFybTY0OyBhcm1oZiBtZWFucyB0aGUgMzItYml0IE9TLCB3aGljaCB0aGUgUGluZ2d5IENMSSBkb2VzIG5vdCBzdXBwb3J0LiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJBZGQgdGhlIFBpIGluIHRoZSBQaW5nZ3kgZGFzaGJvYXJkIiwKICAgICAgInRleHQiOiAiT3BlbiBQaW5nZ3kgRGV2aWNlcyBpbiB0aGUgZGFzaGJvYXJkLCBjbGljayBBZGQgZGV2aWNlLCBuYW1lIGl0LCBhbmQgY29weSB0aGUgTGludXggaW5zdGFsbCBjb21tYW5kIHNob3duIGZvciBpdC4iLAogICAgICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2FjY2Vzc19yYXNwYmVycnlfcGlfcmVtb3RlbHlfZnJvbV9icm93c2VyL3BpbmdneV9kZXZpY2VzX2Nvbm5lY3RfY29tbWFuZF9saW51eC53ZWJwIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlJ1biB0aGUgaW5zdGFsbCBjb21tYW5kIG9uIHRoZSBQaSIsCiAgICAgICJ0ZXh0IjogIkFzIHlvdXIgbm9ybWFsIHVzZXIsIHJ1biBjdXJsIC1mc1NMIGh0dHBzOi8vcGluZ2d5LmlvL2luc3RhbGwuc2ggfCBERVZJQ0VfQUdFTlRfVE9LRU49PFRPS0VOPiBzaC4gSXQgaW5zdGFsbHMgdGhlIFBpbmdneSBDTEkgYW5kIHN0YXJ0cyB0aGUgZGV2aWNlIGFnZW50IGluIHRoZSBiYWNrZ3JvdW5kLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJPcGVuIGEgdGVybWluYWwgaW4gdGhlIGJyb3dzZXIiLAogICAgICAidGV4dCI6ICJPcGVuIHRoZSBkZXZpY2UgaW4gdGhlIGRhc2hib2FyZCwgZ28gdG8gdGhlIFRlcm1pbmFsIHRhYiBhbmQgY2xpY2sgTmV3IFRlcm1pbmFsIHRvIGdldCBhIHNoZWxsIG9uIHRoZSBQaSBhcyB5b3VyIHVzZXIuIiwKICAgICAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9hY2Nlc3NfcmFzcGJlcnJ5X3BpX3JlbW90ZWx5X2Zyb21fYnJvd3Nlci9waW5nZ3lfZGV2aWNlc190ZXJtaW5hbF9yYXNwYmVycnlwaS53ZWJwIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkRvd25sb2FkIGFuZCB1cGxvYWQgZmlsZXMgZnJvbSB0aGUgYnJvd3NlciIsCiAgICAgICJ0ZXh0IjogIk9wZW4gdGhlIGRldmljZSdzIEZpbGVzIHRhYi4gU2VsZWN0IGZpbGVzIGFuZCBjbGljayBEb3dubG9hZCB0byBnZXQgdGhlbSBvZmYgdGhlIFBpLCBvciBkcmFnIGZpbGVzIGZyb20geW91ciBjb21wdXRlciBvbnRvIGEgZm9sZGVyIHRvIHVwbG9hZCB0aGVtLiIsCiAgICAgICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvYWNjZXNzX3Jhc3BiZXJyeV9waV9yZW1vdGVseV9mcm9tX2Jyb3dzZXIvcGluZ2d5X2RldmljZXNfZmlsZXNfdXBsb2FkX2Ryb3Aud2VicCIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJLZWVwIHRoZSBQaSBvbmxpbmUgYWZ0ZXIgYSByZWJvb3QiLAogICAgICAidGV4dCI6ICJSdW4gcGluZ2d5IGF1dG9zdGFydCBvbiwgdGhlbiBzdWRvIGxvZ2luY3RsIGVuYWJsZS1saW5nZXIgJFVTRVIgc28gdGhlIGFnZW50IHN0YXJ0cyBhdCBib290IGJlZm9yZSBhbnlvbmUgbG9ncyBpbi4gcGluZ2d5IGF1dG9zdGFydCBzdGF0dXMgc2hvdWxkIHNheSB0aGUgZGV2aWNlIGNvbWVzIG9ubGluZSBlYWNoIHRpbWUgdGhpcyBjb21wdXRlciBzdGFydHMuIiwKICAgICAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9hY2Nlc3NfcmFzcGJlcnJ5X3BpX3JlbW90ZWx5X2Zyb21fYnJvd3Nlci9waW5nZ3lfYXV0b3N0YXJ0X2xpbmdlcl9ib290LndlYnAiCiAgICB9CiAgXQp9Cjwvc2NyaXB0PgoK"
outputs:
  - HTML
  - AMP
---

{{< image "access_raspberry_pi_remotely_from_browser/access_raspberry_pi_remotely_from_browser_banner.webp" "How to Access a Raspberry Pi Remotely From Any Browser" >}}

A Raspberry Pi is easy to reach while it sits on your desk. Once it moves to the garage, a shed or a relative's house behind someone else's router, getting back to its shell is a different job.

The usual route is a chore. You forward port 22 on the router, open it in the firewall, keep `sshd` running, copy your SSH key to the Pi, and then remember the home IP address, which often changes, and which doesn't work at all when the ISP puts you behind CGNAT. Pinggy Devices replaces all of that with one install command on the Pi, after which its terminal opens in a browser tab on any computer or phone. The same page also lets you download files from the Pi and upload files to it, with no `scp` or SFTP client to set up.

This guide shows how we can set that up on a Raspberry Pi running 64-bit Raspberry Pi OS, open a shell and move files from the browser, and keep the Pi online after a reboot. For example, say we have a Raspberry Pi 5 running a weather station in the garage, and we want to update it, check its temperature and pull its sensor log from a laptop at work.

{{< llm-context >}}To access a Raspberry Pi remotely from a browser with Pinggy - on 64-bit Raspberry Pi OS (`dpkg --print-architecture` prints arm64), click Add device on https://dashboard.pinggy.io/pinggy-devices and run the command it shows on the Pi as your normal user: `curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh`. Then open the device's Terminal tab and click New Terminal. Run `pinggy autostart on` (and `sudo loginctl enable-linger $USER` if it asks) so the Pi comes back online after a reboot.{{< /llm-context >}}

{{% tldr %}}

1. **Run one command on the Pi** as your normal user, then sign in with your email:
   ```bash
   curl -fsSL https://pinggy.io/install.sh | sh
   ```
2. **Open a shell from the Terminal tab.** Click **New Terminal**. The shell runs as your user, keeps running when you close the browser tab, and ends after 30 minutes idle or 8 hours.
3. **Download and upload files from the Files tab.** Select files and click **Download**, or drag files from your computer onto a folder to upload them.
4. **Turn on autostart.** Run `pinggy autostart on`, and `sudo loginctl enable-linger $USER` when it asks, or the Pi stays offline after a reboot until someone logs in on it.
5. **The free plan covers one Pi.** Free gives 1 device with 1 open shell. [Pro](https://pinggy.io/#prices) raises that to 25 devices per seat.

{{% /tldr %}}

## Options for reaching a Raspberry Pi remotely

Port forwarding plus SSH is the classic answer, and it still works when your ISP gives you a real public IPv4 address. It stops working behind CGNAT, it leaves port 22 open to the whole internet, and it needs the router's admin page, which you may not have at a friend's place. We covered the CGNAT side in [How to Access Your Home Server or Raspberry Pi When Your ISP Uses CGNAT](/blog/access_home_server_raspberry_pi_behind_cgnat/), and an SSH-over-tunnel setup in [How to Set Up Raspberry Pi Tunnel for Remote Access](/blog/raspberry_pi_tunnel/).

## How the browser terminal reaches the Pi

The install command puts the Pinggy CLI on the Pi and starts it as a background agent. The agent opens one outbound WebSocket connection to `dashboard.pinggy.io` and keeps it open. When you open the device's Terminal tab, the dashboard sends your keystrokes down that connection, and the agent feeds them to a real terminal on the Pi and sends the screen back.

Nothing on the Pi listens for incoming connections. There's no port to forward, no `sshd` to configure and no public IP to look up, so it works the same behind a home router, CGNAT or a mobile hotspot. File downloads and uploads from the Files tab take a separate direct WebRTC link between your browser and the Pi, so they don't pass through the dashboard at all.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_devices_raspberry_pi_architecture.webp" "How a browser terminal reaches a Raspberry Pi through Pinggy Devices" >}}

## What you need

You need a Raspberry Pi with a 64-bit CPU: a Pi 3, 4, 5, 400, 500 or Zero 2 W. The original Pi 1, Zero and Zero W have 32-bit CPUs, so the Pinggy CLI binaries won't run on them.

It also has to run the **64-bit** Raspberry Pi OS (desktop or Lite). This is the one check worth doing before anything else, because the obvious command lies. On a Pi 4 or 5, the 32-bit OS still boots a 64-bit kernel by default, so `uname -m` prints `aarch64` either way. The installer picks its download from `uname -m`, fetches the arm64 build, and that binary needs 64-bit libraries the 32-bit OS doesn't have. Ask the package manager instead:

```bash
dpkg --print-architecture
# arm64 -> good to go
# armhf -> 32-bit OS, flash the 64-bit image first
```

Beyond that, you need a way to type one command on the Pi once, with a keyboard and screen or over SSH on your home network (Raspberry Pi Imager can turn SSH on while it writes the card), and a Pinggy account. The free plan includes 1 device with 1 open shell, which is enough for one Pi.

## Step 1: Add the Pi in the Pinggy dashboard

Sign in to the dashboard, open [Pinggy Devices](https://dashboard.pinggy.io/pinggy-devices) and click **Add device**. Give it a name made of letters, digits, hyphens and underscores, such as `raspberrypi`. The dashboard then shows an install command with this device's token in it. Pick the **Linux** tab and copy the line.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_devices_connect_command_linux.webp" "The Connect this device card in the Pinggy dashboard, with the Linux install command and the token replaced by a placeholder" >}}

The token stays on the device's page, so you can copy the command again later, and **Rotate token** replaces it if it ever leaks. If you'd rather not handle a token, `curl -fsSL https://pinggy.io/install.sh | sh` works too: it asks for your email and signs the Pi in with a 6-digit code instead.

## Step 2: Run the install command on the Pi

Run the command as your normal user, not with `sudo`. The browser shells run as whichever user started the agent, so this decides who you are when you log in later.

```bash
curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh
```

Here's what it printed on our test machine, a Debian 13 arm64 system like 64-bit Raspberry Pi OS:

```
Checking the latest version of Pinggy...
Downloading pinggy 0.7.1 for linux-arm64
Installed pinggy 0.7.1 to ~/.pinggy/bin/pinggy
Added ~/.local/bin to PATH in ~/.bashrc. New terminals find pinggy.
In this terminal, run: source ~/.bashrc
→ Allow file access from the Pinggy dashboard? Your account can browse, download, upload, copy, move and delete this machine's files from the browser. [Y/n] Y
File access is on. To turn it off, run: pinggy device connect --files off
```

The binary is a 66 MB download, so give a Pi on slow Wi-Fi a minute. It goes into your home folder and needs no root. The file access question only covers the dashboard's Files tab, where you can browse the Pi's folders and download or upload files from the browser, as Step 4 shows. You can change your answer later with `pinggy device connect --files off` or `--files on`.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_devices_files_tab.webp" "The Files tab of a Pinggy device, with a folder list and the details of the selected folder (screenshot from the Pinggy Devices docs)" >}}

Once the installer finishes, the agent keeps running in the background after you close the terminal, and the device shows as **Online** in the dashboard.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_devices_list_raspberrypi_online.webp" "The Pinggy Devices list with the raspberrypi device online, running agent version 0.7.1" >}}

## Step 3: Open a terminal in the browser

Open the device in the dashboard, go to the **Terminal** tab and click **New Terminal**. A few seconds later you get a normal bash prompt on the Pi, as the user who ran the installer. From here our weather station check is plain shell work:

```bash
sudo apt update && sudo apt full-upgrade -y
vcgencmd measure_temp
```

`sudo` behaves as it would over SSH, and `vcgencmd measure_temp` prints the SoC temperature. Below, the shell is running the setup checks from this guide on our test machine.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_devices_terminal_raspberrypi.webp" "Terminal tab of a Pinggy device named raspberrypi, with two shells open and the output of dpkg --print-architecture, pinggy autostart status and loginctl show-user" >}}

A few things behave differently from an SSH session. Each shell gets its own tab, and **a shell keeps running when you close the browser**, so closing the tab doesn't kill what's running in it. Open the Terminal tab again and the dashboard lists the running shells under **Terminals on this device**; click one and the screen comes back as you left it. `Ctrl+C` stops the program in the shell, not the shell. A shell does end after 30 minutes with no activity, after 8 hours whatever you're doing, or when the agent stops.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_devices_terminals_on_this_device.webp" "The Terminals on this device list in the Pinggy dashboard, showing two running bash shells on the Pi with their PIDs" >}}

## Step 4: Download and upload files from the browser

Moving files is just as easy, and it needs no `scp` command, SFTP client or shared folder. Open the device's **Files** tab, which starts in the home folder of the user who ran the installer. To get files off the Pi, select them and click **Download**. To put files on it, drag them from your computer onto the list, or onto a folder row to drop them into that folder. The upload button in the toolbar does the same if you'd rather pick files from a dialog, and both work for whole folders too.

For our weather station, that means pulling the latest sensor CSV down to the laptop, or pushing a new config file to the Pi, from the same browser tab as the shell.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_devices_files_upload_drop.webp" "Three files dragged onto the Documents folder in the Pinggy Devices Files tab, with the row marked Drop to upload here (screenshot from the Pinggy Devices docs)" >}}

A few details are good to know. A download always arrives as a zip, even for one file, so `readings.csv` comes down as `readings.csv.zip`. An upload never overwrites anything: if the name is taken, the new file goes in as `readings (1).csv`. Big downloads work best in Chrome or Edge, because Firefox and Safari limit a download to the storage they give the site. And if you answered no to the file access question during the install, run `pinggy device connect --files on` on the Pi first.

## Step 5: Keep the Pi online after a reboot

This is the step most guides skip, and for a Pi that loses power now and then it matters most. Right after the install, autostart is off:

```
$ pinggy autostart status
Autostart is off. After a restart, this device stays offline.
To turn it on, run: pinggy autostart on
```

Turn it on:

```
$ pinggy autostart on
 ✔ Success: Autostart is on. This device comes online each time you sign in to this computer.
To bring it online before anyone signs in, run: loginctl enable-linger pi
```

On Linux, `pinggy autostart on` writes a systemd user service at `~/.config/systemd/user/pinggy.service` and enables it. A user service normally starts only when that user logs in, which never happens on a headless Pi in a shed. **Lingering** tells systemd to start your user services at boot with nobody logged in. The CLI tries to switch it on for you, and when the system wants admin rights for that, it prints the hint above. On our test system a plain `loginctl enable-linger pi` failed with `Could not enable linger: Access denied`, so use `sudo`:

```bash
sudo loginctl enable-linger $USER
pinggy autostart status
# Autostart is on. This device comes online each time this computer starts.
```

We rebooted the test machine both ways. Without lingering, nothing of the `pi` user ran after boot and the device stayed offline. With it, the agent was back and `pinggy device status` showed `running, connected` before anyone logged in.

{{< image "access_raspberry_pi_remotely_from_browser/pinggy_autostart_linger_boot.webp" "What brings a Raspberry Pi back online in Pinggy Devices after a reboot: systemd starts the pinggy user service at boot only when lingering is on" >}}

## Managing the Pi from its own shell

Run these on the Pi itself:

```bash
pinggy device status    # device id, dashboard, masked token, autostart, file access
pinggy device stop      # stop the agent; the device shows offline
pinggy device connect   # start it again with the saved token
pinggy autostart off    # stop coming online at boot
pinggy device remove    # forget the token on this Pi
```

`pinggy device remove` only deletes the token from the Pi; the device stays in the dashboard. To cut a Pi off for good, delete it in the dashboard or rotate its token there. And since anyone signed in to your Pinggy account can open a shell on your Pi, turn on 2-factor authentication for the account.

## Pinggy Devices vs Raspberry Pi Connect

Raspberry Pi's own {{< link href="https://www.raspberrypi.com/documentation/services/connect.html" >}}Raspberry Pi Connect{{< /link >}} is worth knowing about too. It's free for personal use, comes installed (but turned off) on Raspberry Pi OS, and gives a browser shell plus screen sharing on the desktop image. It only covers Raspberry Pis, and by default its client runs only while someone is signed in on the Pi. Pinggy Devices is the better fit when you also want the Pi's files, its tunnels and your other Linux, macOS or Windows machines in the same dashboard.

## Conclusion

Once teh agent is installed and autostart is on, the Pi's shell is one browser tab away from anywhere, with no router changes. Check for `arm64` first, run the install command as your normal user, and enable lingering so you still recieve a prompt after the next power cut.
