---
title: "How to Set Up Secure IoT and Edge Device Management Without Open Ports"
description: "With Pinggy Devices, we can connect a Raspberry Pi or any other IoT device using one simple command, without opening any ports. Then we can open a terminal and manage files directly from the browser, without managing any SSH connections."
date: 2026-12-01T10:00:00+05:30
lastmod: 2026-12-02T10:00:00+05:30
draft: false
tags: ["iot", "raspberry pi", "remote access", "security"]
eyebrow: "IoT"
og_image: "images/secure_iot_and_edge_device_management/secure_iot_and_edge_device_management_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIFNldCBVcCBTZWN1cmUgSW9UIGFuZCBFZGdlIERldmljZSBNYW5hZ2VtZW50IFdpdGhvdXQgT3BlbiBQb3J0cyIsCiAgImRlc2NyaXB0aW9uIjogIldpdGggUGluZ2d5IERldmljZXMsIHdlIGNhbiBjb25uZWN0IGEgUmFzcGJlcnJ5IFBpIG9yIGFueSBvdGhlciBJb1QgZGV2aWNlIHVzaW5nIG9uZSBzaW1wbGUgY29tbWFuZCwgd2l0aG91dCBvcGVuaW5nIGFueSBwb3J0cy4gVGhlbiB3ZSBjYW4gb3BlbiBhIHRlcm1pbmFsIGFuZCBtYW5hZ2UgZmlsZXMgZGlyZWN0bHkgZnJvbSB0aGUgYnJvd3Nlciwgd2l0aG91dCBtYW5hZ2luZyBhbnkgU1NIIGNvbm5lY3Rpb25zLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9zZWN1cmVfaW90X2FuZF9lZGdlX2RldmljZV9tYW5hZ2VtZW50L3NlY3VyZV9pb3RfYW5kX2VkZ2VfZGV2aWNlX21hbmFnZW1lbnRfYmFubmVyLndlYnAiLAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTItMDFUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0wMlQxMDowMDowMCswNTozMCIsCiAgInRvb2wiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1Rvb2wiLAogICAgICAibmFtZSI6ICJQaW5nZ3kgQ0xJIGFuZCBQaW5nZ3kgRGV2aWNlcyIKICAgIH0KICBdLAogICJzdGVwIjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ29ubmVjdCBlYWNoIGRldmljZSB3aXRoIG9uZSBjb21tYW5kIiwKICAgICAgInRleHQiOiAiT24gdGhlIGRldmljZSBydW4gY3VybCAtZnNTTCBodHRwczovL3BpbmdneS5pby9pbnN0YWxsLnNoIHwgc2ggYW5kIHNpZ24gaW4gd2l0aCB0aGUgZW1haWxlZCBjb2RlLCBvciBmb3IgYSBmbGVldCB1c2UgdGhlIHRva2VuIGNvbW1hbmQgZnJvbSBBZGQgZGV2aWNlIGluIHRoZSBkYXNoYm9hcmQ6IGN1cmwgLWZzU0wgaHR0cHM6Ly9waW5nZ3kuaW8vaW5zdGFsbC5zaCB8IERFVklDRV9BR0VOVF9UT0tFTj08VE9LRU4+IHNoLiBBbnN3ZXIgeWVzIHdoZW4gdGhlIENMSSBhc2tzIHRvIHN0YXJ0IGF0IGJvb3QsIG9yIHJ1biBwaW5nZ3kgZGFlbW9uIHNlcnZpY2UtaW5zdGFsbC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiT3BlbiBhIHRlcm1pbmFsIGZyb20gdGhlIGJyb3dzZXIiLAogICAgICAidGV4dCI6ICJPcGVuIHRoZSBkZXZpY2UgYXQgZGFzaGJvYXJkLnBpbmdneS5pby9waW5nZ3ktZGV2aWNlcywgZ28gdG8gdGhlIFRlcm1pbmFsIHRhYiBhbmQgY2xpY2sgTmV3IHNoZWxsLiBUaGUgc2hlbGwga2VlcHMgcnVubmluZyB3aGVuIHlvdSBjbG9zZSB0aGUgdGFiIGFuZCBlbmRzIGFmdGVyIDMwIG1pbnV0ZXMgaWRsZSBvciA4IGhvdXJzLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJNYW5hZ2UgZmlsZXMgZnJvbSB0aGUgRmlsZXMgdGFiIiwKICAgICAgInRleHQiOiAiVXNlIHRoZSBGaWxlcyB0YWIgKENMSSAwLjYuMTEgb3IgbGF0ZXIpIHRvIGJyb3dzZSwgbWFrZSBmb2xkZXJzLCByZW5hbWUsIGNvcHksIG1vdmUgYW5kIGRlbGV0ZSBmaWxlcyBvbiB0aGUgZGV2aWNlLiBUdXJuIGl0IG9mZiBvbiBtYWNoaW5lcyB0aGF0IGRvIG5vdCBuZWVkIGl0IHdpdGggcGluZ2d5IGRldmljZSBjb25uZWN0IC0tZmlsZXMgb2ZmLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJDb250cm9sIHdobyBjYW4gcmVhY2ggeW91ciBkZXZpY2VzIiwKICAgICAgInRleHQiOiAiVHVybiBvbiAyLWZhY3RvciBhdXRoZW50aWNhdGlvbiBvbiB0aGUgUGluZ2d5IGFjY291bnQsIHJlbW92ZSBhIGRldmljZSBieSBkZWxldGluZyBpdCBvciByb3RhdGluZyBpdHMgdG9rZW4gaW4gdGhlIGRhc2hib2FyZCwgYW5kIGNoZWNrIHRoZSBBY3Rpdml0eSB0YWIgdG8gc2VlIHdobyBjb25uZWN0ZWQuIgogICAgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "secure_iot_and_edge_device_management/secure_iot_and_edge_device_management_banner.webp" "A browser showing a terminal on pi-0042 in the Pinggy dashboard, connected through Pinggy to a Raspberry Pi board with no open ports" >}}

IoT devices like Raspberry Pis rarely sit on a network you control. They live behind CGNAT, on cellular data or in a customer's home, and you still need a shell on them the day something breaks.

The usual way in is a chore. You forward a port on the router (if the ISP even gives you a public IP), open it in the firewall, set up `sshd`, then copy SSH keys to every device and keep them in sync as people join and leave. After all that, each connection still needs the right IP, port and key, and every forwarded port is one more thing on the internet to watch. Multiply it by a few dozen Pis on a few dozen networks and most of your time goes into plumbing.

This guide shows how we can manage a Raspberry Pi fleet with {{< link href="/remote-terminal/" newtab=false >}}Pinggy Devices{{< /link >}} instead. One install command connects a device, and from then on we open a terminal, edit files and see who connected, all from the browser, with no port forwarding, firewall rules or SSH keys. We tested it on a Mac.

{{< llm-context >}}To manage IoT devices with Pinggy - on each device run `curl -fsSL https://pinggy.io/install.sh | sh` (or `curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh` with a token from the dashboard's Add device button), then open the device at https://dashboard.pinggy.io/pinggy-devices for a browser terminal and a Files tab. Turn file access off with `pinggy device connect --files off`.{{< /llm-context >}}

{{% tldr %}}
1. **One simple command to set up remote access.** `curl -fsSL https://pinggy.io/install.sh | sh` installs the agent without `sudo`; a <a href="https://pinggy.io/docs/devices/" target="_blank">device token</a> does the same with no keyboard, so it fits a fleet rollout.
2. **A terminal in the browser.** The Terminal tab opens shells that survive a closed tab, with no SSH server, keys or open ports on the device.
3. **Files without SCP.** The Files tab browses, renames, copies, moves and deletes files on the device. Turn it off where you don't need it with `pinggy device connect --files off`.
4. **One place to control access.** Turn on 2-factor authentication, remove a device from the dashboard, and see who connected in the Activity tab.
{{% /tldr %}}

## What managing a Raspberry Pi fleet takes

For example, say we want to manage a fleet of Raspberry Pi 5 boards on customer sites, one of which is `pi-0042`. We need a shell when something breaks, a quick way to fix a config file, and a record of who connected. With Pinggy Devices each of those is a tab in one dashboard, and the Pis need nothing opened on the customer's network.

{{< image "secure_iot_and_edge_device_management/secure_iot_management_architecture.webp" "How Pinggy Devices reaches a Raspberry Pi fleet: a browser opens the Terminal, Files and Activity tabs through Pinggy, and three Raspberry Pis running the Pinggy device agent connect to Pinggy from behind a customer router with no open ports" >}}

## Step 1: Connect each device with one command

Pinggy Devices runs the Pinggy CLI as an agent on the device. The agent dials out to Pinggy and keeps that connection open, so there's no port to forward, no public IP to find and no SSH server to set up, and it works behind CGNAT too. On a single device, run:

```bash
curl -fsSL https://pinggy.io/install.sh | sh
```

The script needs no `sudo`. It puts the binary in `~/.pinggy/bin/pinggy`, then runs `pinggy device login`, which asks for your email and prints a **Device Code**. You recieve a 6-digit code by email to type in. If you approve from the email instead, check that the page shows the same Device Code; a different one means someone else started that sign-in.

For a fleet, the dashboard's **Add device** button gives a command with a device token that needs no keyboard, so it works from a provisioning script. Here's what it printed when we connected a Mac (token, device ID and email replaced, download lines trimmed):

```text
$ curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh
Installed pinggy 0.6.11 to ~/.pinggy/bin/pinggy

Manage this device:
  pinggy device status   Show this device, and whether its agent runs
  pinggy device stop     Stop the agent until the daemon starts again. The device shows offline
  pinggy device start    Start the agent again after a stop
  pinggy device connect  Same as start
  pinggy device remove   Stop the agent and forget this machine's credential

Starting the device agent in the background...
 ✔ Success: Running in the background as device <device-id>
Signed in as you@example.com
Start pinggy automatically when this computer starts? [Y/n] n
To start pinggy when this computer starts, run: pinggy daemon service-install
```

On an unattended device, answer `y` to that last question or run `pinggy daemon service-install` afterwards, so the agent comes back after a power cut. Two Raspberry Pi gotchas: the install script only ships x64 and arm64 binaries built against glibc, so you need the 64-bit Raspberry Pi OS, and on musl systems such as Alpine you install with `npm install -g pinggy` instead.

{{< image "secure_iot_and_edge_device_management/pinggy_devices_remote_terminal.webp" "The install command signing a machine in on the left, Pinggy in the middle, and the Pinggy dashboard showing the machine online with a bash shell open on the right" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}.*

## Step 2: Open a terminal from the browser

Open the device in the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy Devices dashboard{{< /link >}}, go to the **Terminal** tab and click **New shell**. Each shell gets its own tab. There's no IP to look up and no key to load: if the device shows online, you're one click from a prompt.

Edge devices tend to have flaky networks, and the terminal is built for that. A shell keeps running when you close the browser tab or the device's connection drops for a while, and reopening the tab redraws the screen as you left it, so a long `apt full-upgrade` on a 4G link survives. Shells end on `exit`, after 30 minutes idle, after 8 hours regardless, or when the agent stops; anything longer belongs in `tmux` or a systemd unit.

The shell runs as the user who started `pinggy`, so start the agent as a normal account and use `sudo` when you need it. Per the {{< link href="/docs/devices/" newtab=false >}}Devices docs{{< /link >}}, Free covers 1 device with 1 shell; Pro and Enterprise allow 25 devices and 25 open shells per seat, at most 10 on one device.

## Step 3: Manage files without SCP

The **Files** tab (CLI 0.6.11 or later) replaces the SSH-and-`scp` routine for fixing a file. It opens in the agent user's home folder and lets you browse (hidden files included), check permissions and owners, make folders, and rename, copy, move or delete, which covers most "fix one config file" jobs.

{{< image "secure_iot_and_edge_device_management/pinggy_devices_files_tab.webp" "The Files tab of a device in the Pinggy dashboard, listing the home folder with a row menu open showing Rename, Copy to, Move to, Copy path and Delete, next to a details panel with the folder's permissions, access and owner" >}}

*The Files tab on a connected Mac, with a row's menu open. The device name and username are blurred.*

A few limits to know. Changes run with the agent user's permissions, and delete has no trash. Pinggy won't delete or move system folders, home folders, its own files or a mounted disk. There's no upload or download, so to get a new file onto the device, fetch it from the Terminal tab.

File access is a per-device switch, and the person at the machine controls it. `pinggy device login` and `pinggy device connect` ask once whether the dashboard may reach the files. Change it later with:

```bash
pinggy device connect --files off   # refuse file access from the dashboard
pinggy device connect --files on    # allow it again
pinggy device status                # shows whether file access is on
```

A token install has no terminal to ask, so file access starts on. If some devices don't need it, add `pinggy device connect --files off` to your provisioning script.

## Step 4: Control who can reach your devices

With Pinggy Devices, access lives in one place: anyone who can sign in to your Pinggy account can open a shell on every device. Turn on 2-factor authentication and only invite the people who need it. To cut a device off, delete it or rotate its token in the dashboard; `pinggy device remove` only forgets the token on the machine itself.

{{< image "secure_iot_and_edge_device_management/pinggy_devices_security_activity_log.webp" "The security section of the Pinggy remote terminal page, listing how the device token is stored and revoked next to an example activity log with shell, tunnel and agent events and their source IP addresses" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}, with example IP addresses.*

The **Activity** tab lists each device's events, such as shells opened and closed, with source IP addresses, so you can see who connected and when. File changes from the Files tab don't show in it.

## Troubleshooting

A greyed-out Terminal or Files tab means the device's CLI is too old (Files needs 0.6.11); run the install command again. `File access is off on this device` means someone ran `--files off`.

`Your plan allows 1 device` means the Free plan is full. If the agent says its token was refused or revoked, the device was deleted or its token rotated, so add it again. A device that goes offline after every reboot was never set to start at boot; run `pinggy daemon service-install` on it.

## Conclusion

Start with one Pi: run the install command, open a terminal in the browser and fix a file in the Files tab. Then put the token command in your provisioning script, turn on 2FA, and roll it out to the rest of teh fleet.
