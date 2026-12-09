---
title: "How to Easily Monitor and Update an IoT Fleet From the Browser"
description: "With Pinggy Devices, we can look after a whole fleet of IoT devices from the browser. Every week we can check each device's health, download its logs, upload new files, install updates in a terminal and open its local web page, without SSH keys or open ports."
date: 2026-12-09T08:00:00+05:30
lastmod: 2026-12-09T08:00:00+05:30
draft: false
tags: ["iot", "raspberry pi", "device management", "remote access"]
eyebrow: "IoT"
og_image: "images/monitor_and_update_iot_fleet_from_browser/monitor_and_update_iot_fleet_from_browser_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIEVhc2lseSBNb25pdG9yIGFuZCBVcGRhdGUgYW4gSW9UIEZsZWV0IEZyb20gdGhlIEJyb3dzZXIiLAogICJkZXNjcmlwdGlvbiI6ICJXaXRoIFBpbmdneSBEZXZpY2VzLCB3ZSBjYW4gbG9vayBhZnRlciBhIHdob2xlIGZsZWV0IG9mIElvVCBkZXZpY2VzIGZyb20gdGhlIGJyb3dzZXIuIEV2ZXJ5IHdlZWsgd2UgY2FuIGNoZWNrIGVhY2ggZGV2aWNlJ3MgaGVhbHRoLCBkb3dubG9hZCBpdHMgbG9ncywgdXBsb2FkIG5ldyBmaWxlcywgaW5zdGFsbCB1cGRhdGVzIGluIGEgdGVybWluYWwgYW5kIG9wZW4gaXRzIGxvY2FsIHdlYiBwYWdlLCB3aXRob3V0IFNTSCBrZXlzIG9yIG9wZW4gcG9ydHMuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL21vbml0b3JfYW5kX3VwZGF0ZV9pb3RfZmxlZXRfZnJvbV9icm93c2VyL21vbml0b3JfYW5kX3VwZGF0ZV9pb3RfZmxlZXRfZnJvbV9icm93c2VyX2Jhbm5lci53ZWJwIiwKICAiZGF0ZVB1Ymxpc2hlZCI6ICIyMDI2LTEyLTA5VDA4OjAwOjAwKzA1OjMwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMDlUMDg6MDA6MDArMDU6MzAiLAogICJ0b29sIjogW3sgIkB0eXBlIjogIkhvd1RvVG9vbCIsICJuYW1lIjogIlBpbmdneSBDTEkgYW5kIFBpbmdneSBEZXZpY2VzIiB9XSwKICAic3RlcCI6IFsKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIkNvbm5lY3QgZWFjaCBkZXZpY2Ugb25jZSIsICJ0ZXh0IjogIkNsaWNrIEFkZCBkZXZpY2Ugb24gdGhlIFBpbmdneSBEZXZpY2VzIHBhZ2UgYW5kIHJ1biBjdXJsIC1mc1NMIGh0dHBzOi8vcGluZ2d5LmlvL2luc3RhbGwuc2ggfCBERVZJQ0VfQUdFTlRfVE9LRU49JzxUT0tFTj4nIHNoIG9uIHRoZSBkZXZpY2UsIHRoZW4gfi8ucGluZ2d5L2Jpbi9waW5nZ3kgYXV0b3N0YXJ0IG9uIHNvIGl0IGNvbWVzIGJhY2sgb25saW5lIGFmdGVyIGV2ZXJ5IGJvb3QuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiQ2hlY2sgZWFjaCBkZXZpY2UncyBoZWFsdGgiLCAidGV4dCI6ICJPcGVuIHRoZSBkZXZpY2UgaW4gdGhlIGRhc2hib2FyZC4gVGhlIE92ZXJ2aWV3IHRhYiBzaG93cyBsaXZlIENQVSwgbWVtb3J5LCBsb2FkIGFuZCB1cHRpbWUuIEluIHRoZSBUZXJtaW5hbCB0YWIsIGNsaWNrIE5ldyBzaGVsbCBhbmQgcnVuIHZjZ2VuY21kIG1lYXN1cmVfdGVtcCwgdmNnZW5jbWQgZ2V0X3Rocm90dGxlZCBhbmQgZGYgLWggLyBmb3IgdGVtcGVyYXR1cmUsIHBvd2VyIGFuZCBkaXNrIHNwYWNlLiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIkRvd25sb2FkIGxhc3Qgd2VlaydzIGxvZ3MiLCAidGV4dCI6ICJJbiB0aGUgc2hlbGwsIHJ1biBzdWRvIGpvdXJuYWxjdGwgLXUgbWVudS1zZXJ2ZXIgLS1zaW5jZSBcIjcgZGF5cyBhZ29cIiA+IH4vbG9ncy9tZW51LXNlcnZlci5sb2cuIFRoZW4gaW4gdGhlIEZpbGVzIHRhYiwgdGljayB0aGUgbG9ncyBmb2xkZXIgYW5kIGNsaWNrIERvd25sb2FkIHRvIGdldCBpdCBhcyBvbmUgemlwLiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIlVwbG9hZCBuZXcgZmlsZXMiLCAidGV4dCI6ICJJbiB0aGUgRmlsZXMgdGFiLCBjbGljayB0aGUgdXBsb2FkIGJ1dHRvbiBhbmQgcGljayBVcGxvYWQgYSBmb2xkZXIsIG9yIGRyYWcgdGhlIGZvbGRlciBvbnRvIHRoZSBsaXN0LiBVcGxvYWRzIG5ldmVyIHJlcGxhY2UgZXhpc3RpbmcgZmlsZXMsIHNvIHVwbG9hZCB1bmRlciBhIG5ldyBuYW1lIGFuZCBzd2FwIGZvbGRlcnMgaW4gdGhlIHRlcm1pbmFsIHdpdGggcm0gLXJmIH4vbWVudS1vbGQsIHRoZW4gbXYgfi9tZW51IH4vbWVudS1vbGQgJiYgbXYgfi9tZW51LW5ldyB+L21lbnUuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiSW5zdGFsbCB1cGRhdGVzIGFuZCByZWJvb3QiLCAidGV4dCI6ICJJbiB0aGUgc2hlbGwsIHJ1biBzdWRvIGFwdCB1cGRhdGUgJiYgc3VkbyBhcHQgZnVsbC11cGdyYWRlIC15LCB0aGVuIHN1ZG8gcmVib290LiBXaXRoIGF1dG9zdGFydCBvbiwgdGhlIGRldmljZSBjb21lcyBiYWNrIG9ubGluZSBieSBpdHNlbGYuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiQ2hlY2sgdGhlIHJlc3VsdCB0aHJvdWdoIGEgdHVubmVsIiwgInRleHQiOiAiSW4gdGhlIFR1bm5lbHMgdGFiLCBzdGFydCBhbiBIVFRQIHR1bm5lbCB0byBsb2NhbGhvc3Q6ODA4MCB3aXRoIGJhc2ljIGF1dGgsIG9wZW4gaXRzIHB1YmxpYyBIVFRQUyBVUkwgdG8gc2VlIHRoZSBkZXZpY2UncyBsb2NhbCBwYWdlLCBhbmQgc3RvcCB0aGUgdHVubmVsIHdoZW4gZG9uZS4iIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "monitor_and_update_iot_fleet_from_browser/monitor_and_update_iot_fleet_from_browser_banner.webp" "A browser uploading a new menu to the menu-07 screen in the Pinggy Devices Files tab, connected through Pinggy to a wall of Raspberry Pi cafe menu screens" >}}

{{< llm-context >}}To monitor and update an IoT fleet from the browser with Pinggy - on each device run `curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh` with that device's token from the Add device button at https://dashboard.pinggy.io/pinggy-devices, then `~/.pinggy/bin/pinggy autostart on`. Each device page in the dashboard shows live CPU, memory, load and uptime, opens a shell in the Terminal tab, downloads and uploads files in the Files tab (CLI 0.7.1 or later), and starts an HTTP tunnel to a local port such as localhost:8080 from the Tunnels tab.{{< /llm-context >}}

A fleet of IoT devices needs the same care every week. Someone checks that each device is healthy, collects its logs, sends it new files and installs updates, then makes sure it still does its job.

Done the usual way, each of those jobs needs its own setup. We forward a port on every router or run a VPN to reach the devices, copy SSH keys to all of them and keep them in sync, use `scp` with the right address for every file we move, install a monitoring agent to see CPU and memory, and forward one more port to look at a device's local web page.

This guide shows how we can run that whole routine from one browser tab with {{< link href="/remote-terminal/" newtab=false >}}Pinggy Devices{{< /link >}}. Each device runs one install command, and its page in the dashboard shows its live CPU and memory, opens a terminal, uploads and downloads files, and starts tunnels to its local ports.

{{% tldr %}}
1. **Connect each device once.** Run `curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh`, then `~/.pinggy/bin/pinggy autostart on`.
2. **Check health on the device page.** The Overview tab shows live CPU, memory, load and uptime, and a shell in the Terminal tab runs `vcgencmd get_throttled` and `df -h /`.
3. **Move files both ways in the Files tab.** Download a folder of logs as a zip, and upload a new folder from your laptop.
4. **Update from the terminal.** Run `sudo apt update && sudo apt full-upgrade -y`, then `sudo reboot`, and autostart brings the device back online.
5. **Check the result through a tunnel.** Start an HTTP tunnel to `localhost:8080` in the Tunnels tab and open its URL.
{{% /tldr %}}

## A weekly routine for 20 menu screens

For example, say we run the menu screens in 20 cafes. Each screen is driven by a Raspberry Pi 5, named `menu-01` to `menu-20`, running 64-bit Raspberry Pi OS. A small systemd service called `menu-server` serves the menu from `~/menu` on port 8080 with Python's built-in `http.server`, and Chromium in kiosk mode shows `http://localhost:8080` full screen. The page reloads itself every 5 minutes. The cafes' Wi-Fi isn't ours, so port forwarding and a VPN are both off the table.

Once a week, each screen gets the same five jobs, and each job lives in one tab of its device page:

{{< image "monitor_and_update_iot_fleet_from_browser/iot_fleet_weekly_maintenance_cycle.webp" "A weekly maintenance routine for an IoT fleet in Pinggy Devices: check health in the Overview and Terminal tabs, download logs and upload new files in the Files tab, update and reboot in the Terminal tab, and check the screen through the Tunnels tab" >}}

The rest of this guide walks through the routine on `menu-07`.

## Before the first week: connect each screen

On the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy Devices page{{< /link >}}, click **Add device**. The dashboard shows an install command with a token for that one device. Run it on the Pi as the user that runs the menu, because the terminal and the Files tab act as that user:

```bash
curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN='<TOKEN>' sh
~/.pinggy/bin/pinggy autostart on
```

The first line installs the Pinggy CLI without `sudo`, starts its agent in the background, and the screen shows up in the dashboard under its hostname. It asks for no email or code, so the same line works in a setup script. If it runs in a terminal, it asks whether to allow file access from the dashboard and whether to start Pinggy when the Pi starts. Say yes to both, because this routine needs the Files tab and a screen that comes back on its own.

The second line turns on that start at boot without asking, for a setup script where nobody answers. It brings the screen back online every time the Pi boots, which matters for a screen that gets unplugged at closing time. `pinggy autostart status` shows whether it's on. The installer has builds for x64 and arm64 only, so a Pi needs the 64-bit OS.

The Free plan covers 1 device. Pro allows 25 devices per seat, so all 20 screens fit in one seat, at $2.50 a month billed annually or $3 billed monthly.

## Step 1: Check each screen's health

The Devices page lists every screen, and each device's page shows whether it's online and when it was last seen. A screen that's offline is usually unplugged or off its Wi-Fi, and nothing in the browser can help until it reconnects.

For a screen that's online, the **Overview** tab has a System card (hostname, OS, kernel, CPU, total memory and agent version) and a Usage card with live CPU, memory used out of the total, the 1, 5 and 15 minute load averages, and uptime.

{{< image "manage_iot_device_fleet_from_browser/pinggy_devices_overview_tab.webp" "The Overview tab of a device in the Pinggy Devices dashboard, showing the device online with its System card and its Usage card with CPU, memory, load average and uptime" >}}

*Screenshot of a device page in the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy dashboard{{< /link >}} (a Mac here, not a Pi), with the hostname and user name blurred.*

For a kiosk, memory is the number to compare with last week's. If it keeps climbing, something on the Pi is probably leaking memory, and the reboot in Step 4 resets it.

The Overview doesn't show temperature, power or disk space. For those, open the **Terminal** tab, click **New shell**, and run:

```bash
vcgencmd measure_temp
vcgencmd get_throttled
df -h /
```

`measure_temp` prints the chip's temperature, which matters for a Pi mounted behind a coffee machine. `get_throttled` returns a set of flags, listed under `vcgencmd` in the {{< link href="https://www.raspberrypi.com/documentation/computers/os.html" >}}Raspberry Pi OS docs{{< /link >}}, and a healthy Pi shows `0x0`, with none of them set. `0x50000`, for example, means the Pi has seen undervoltage and been throttled since it booted, which points at its power supply. `df -h /` shows how full the SD card is.

## Step 2: Download last week's logs

The logs stay on the Pi, so we first write the week's entries into a folder from the same shell:

```bash
mkdir -p ~/logs
sudo journalctl -u menu-server --since "7 days ago" > ~/logs/menu-server.log
sudo journalctl -p warning --since "7 days ago" > ~/logs/warnings.log
```

`-p warning` keeps warnings and anything more serious. Then open the **Files** tab, which starts in the home folder of the user who runs the agent. Tick `logs` and click **Download**. A download is always one zip, even for a single file, and large downloads work best in Chrome or Edge, because Firefox and Safari limit a download to the storage they give the site.

{{< image "monitor_and_update_iot_fleet_from_browser/pinggy_devices_files_download_menu.webp" "The Files tab of a device in the Pinggy Devices dashboard, with a folder's row menu open showing Rename, Copy to, Move to, Download, Copy path and Delete" >}}

*The `...` menu on a row has **Download** too. Screenshot from the {{< link href="/docs/devices/" newtab=false >}}Pinggy Devices docs{{< /link >}} (a Mac here).*

Downloads and uploads take a different path from the rest of the dashboard:

{{< image "monitor_and_update_iot_fleet_from_browser/pinggy_devices_file_transfer_paths.webp" "How Pinggy Devices reaches a Raspberry Pi: the terminal, Overview and Tunnels tab go through Pinggy over the connection the device agent keeps open, while downloads and uploads go straight between the browser and the Pi over encrypted WebRTC" >}}

The files don't pass through the dashboard. They travel over an encrypted WebRTC connection between our browser and the Pi, so the Pi's network has to allow outgoing UDP. If a cafe's network blocks it, the Files tab says `Could not reach the device directly. A firewall on either network may block it.` Then we try again from another network, or fetch the file from a URL with `curl` in the terminal.

## Step 3: Upload the new menu

The new menu is a folder on our laptop called `menu-new`, with an `index.html` and its images. In the Files tab, click the upload button in the toolbar and pick **Upload a folder...**, or drag the folder from the laptop onto the list. The tray on the tab shows each transfer's progress and speed, with **Cancel** while it runs. Keep the device page open until it finishes, because leaving the page stops the transfer.

{{< image "monitor_and_update_iot_fleet_from_browser/pinggy_devices_files_upload_progress.webp" "The Downloads and uploads tray in the Pinggy Devices Files tab, uploading 3 items with a progress bar, the transfer speed and a Cancel button" >}}

*An upload in progress, with its speed and a **Cancel** button. Screenshot from the {{< link href="/docs/devices/" newtab=false >}}Pinggy Devices docs{{< /link >}}.*

An upload never replaces anything. If a name is already taken, the upload goes in under a new name in the form `name (1).ext`, and the tray says so. Uploading straight over `menu` would leave the old menu in place. Instead we upload under a new name and swap the folders in the terminal:

```bash
rm -rf ~/menu-old
mv ~/menu ~/menu-old && mv ~/menu-new ~/menu
```

The first line clears last week's copy. Without it, `mv` would move this week's `menu` into the old folder instead of renaming it. The server keeps serving whatever is in `~/menu`, so the screen will recieve the new menu at its next 5-minute reload. If something looks wrong, swapping back is one line:

```bash
mv ~/menu ~/menu-new && mv ~/menu-old ~/menu
```

## Step 4: Install updates and reboot

Back in the shell:

```bash
sudo apt update && sudo apt full-upgrade -y
sudo reboot
```

A shell keeps running if the browser tab closes or the cafe's connection drops for a while, but it still ends after 30 minutes with no activity or after 8 hours. For an upgrade that might run long, start it inside `tmux` (`sudo apt install tmux` if it's missing), where it keeps going even if the shell ends.

The reboot ends the shell and the device shows offline for a moment. Because autostart is on, the agent starts with the Pi and the device comes back online by itself. The Overview's uptime starting again from zero confirms the reboot happened.

## Step 5: Check the screen from your desk

Last, we want to see the menu the way the cafe sees it. The **Tunnels** tab lists the tunnels running on the device and the configs saved there, and it can start a new tunnel on the device from a config we define in the dashboard. We start an HTTP tunnel to `localhost:8080`, copy its public HTTPS URL and open it. The page in our browser is the page on the screen.

Anyone with that URL can open it while the tunnel runs, so turn on password protection ({{< link href="/docs/http_tunnels/basic_auth/" newtab=false >}}basic auth{{< /link >}}) in the tunnel config, and stop the tunnel in the Tunnels tab when we're done. Tunnels started from the dashboard run in the background on the Pi and keep running even if the device agent stops.

## Doing it across 20 screens

Every step above happens on one device's page, and the {{< link href="/docs/devices/" newtab=false >}}Pinggy Devices docs{{< /link >}} describe no action that runs on all devices at once. Most weeks that's fine: Step 1 is a glance per screen, and the other steps only run where that glance found something. A new menu is the exception, at 20 uploads and 20 swaps.

Two things help when more than one person shares the routine. The **Activity** tab on each device lists its events, such as a shell opening, a tunnel restarting or the agent connecting, with the time and source IP, so we can see whether someone already worked on a screen. File changes from the Files tab don't show there. And anyone signed in to the Pinggy account can open a shell on every screen and change or download its files, so turn on 2-factor authentication and invite only the people who need it.

## Troubleshooting

| What you see | What to do |
|---|---|
| A screen stays offline after a power cut | Autostart is off. Someone on site runs `pinggy device connect`, then `pinggy autostart on` |
| Download and Upload greyed out | The CLI on the device is older than 0.7.1. Run the install command again to update it |
| `File access is off on this device` | On the device, run `pinggy device connect --files on` |
| `Could not reach the device directly. A firewall on either network may block it.` | The device's network must allow outgoing UDP. Try again from another network |
| `The upload needs ... free while it unpacks` | Free space on the SD card, for example by deleting `~/menu-old` |

## Conclusion

Run the routine on one screen first: check its health, download its logs, swap in a new folder, update it and open it through a tunnel. Once that works, the same five steps cover teh other 19 screens, one device page at a time.
