---
title: "How to Manage a Fleet of IoT Devices From the Browser"
description: "With Pinggy Devices, we can manage a whole fleet of IoT devices from one browser tab. We can check each device's CPU and memory, open a terminal, manage its files and open its web dashboard, without SSH keys or open ports."
date: 2026-12-04T10:00:00+05:30
lastmod: 2026-12-04T10:00:00+05:30
draft: false
tags: ["iot", "raspberry pi", "device management", "remote access"]
eyebrow: "IoT"
og_image: "images/manage_iot_device_fleet_from_browser/manage_iot_device_fleet_from_browser_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIE1hbmFnZSBhIEZsZWV0IG9mIElvVCBEZXZpY2VzIEZyb20gdGhlIEJyb3dzZXIiLAogICJkZXNjcmlwdGlvbiI6ICJXaXRoIFBpbmdneSBEZXZpY2VzLCB3ZSBjYW4gbWFuYWdlIGEgd2hvbGUgZmxlZXQgb2YgSW9UIGRldmljZXMgZnJvbSBvbmUgYnJvd3NlciB0YWIuIFdlIGNhbiBjaGVjayBlYWNoIGRldmljZSdzIENQVSBhbmQgbWVtb3J5LCBvcGVuIGEgdGVybWluYWwsIG1hbmFnZSBpdHMgZmlsZXMgYW5kIG9wZW4gaXRzIHdlYiBkYXNoYm9hcmQsIHdpdGhvdXQgU1NIIGtleXMgb3Igb3BlbiBwb3J0cy4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvbWFuYWdlX2lvdF9kZXZpY2VfZmxlZXRfZnJvbV9icm93c2VyL21hbmFnZV9pb3RfZGV2aWNlX2ZsZWV0X2Zyb21fYnJvd3Nlcl9iYW5uZXIud2VicCIsCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0xMi0wNFQxMDowMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTA0VDEwOjAwOjAwKzA1OjMwIiwKICAidG9vbCI6IFt7ICJAdHlwZSI6ICJIb3dUb1Rvb2wiLCAibmFtZSI6ICJQaW5nZ3kgQ0xJIGFuZCBQaW5nZ3kgRGV2aWNlcyIgfV0sCiAgInN0ZXAiOiBbCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJDb25uZWN0IGVhY2ggZGV2aWNlIHdpdGggb25lIGNvbW1hbmQiLCAidGV4dCI6ICJDbGljayBBZGQgZGV2aWNlIG9uIHRoZSBQaW5nZ3kgRGV2aWNlcyBwYWdlIGFuZCBydW4gY3VybCAtZnNTTCBodHRwczovL3BpbmdneS5pby9pbnN0YWxsLnNoIHwgREVWSUNFX0FHRU5UX1RPS0VOPSc8VE9LRU4+JyBzaCBvbiB0aGUgZGV2aWNlLCB0aGVuIH4vLnBpbmdneS9iaW4vcGluZ2d5IGRhZW1vbiBzZXJ2aWNlLWluc3RhbGwgc28gaXQgc3RhcnRzIGF0IGJvb3QgKHBpbmdneSBhdXRvc3RhcnQgb24gZnJvbSBDTEkgMC43LjApLiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIkNoZWNrIGEgZGV2aWNlJ3MgaGVhbHRoIiwgInRleHQiOiAiT3BlbiB0aGUgZGV2aWNlIGluIHRoZSBkYXNoYm9hcmQuIFRoZSBPdmVydmlldyB0YWIgc2hvd3MgaXRzIGhvc3RuYW1lLCBPUywga2VybmVsIGFuZCBhZ2VudCB2ZXJzaW9uLCBhbmQgbGl2ZSBDUFUsIG1lbW9yeSwgbG9hZCBhdmVyYWdlIGFuZCB1cHRpbWUuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiT3BlbiBhIHRlcm1pbmFsIG9uIHRoZSBkZXZpY2UiLCAidGV4dCI6ICJJbiB0aGUgVGVybWluYWwgdGFiLCBjbGljayBOZXcgc2hlbGwgdG8gb3BlbiBhIHNoZWxsIG9uIHRoZSBkZXZpY2UgaW4gdGhlIGJyb3dzZXIsIGFzIHRoZSB1c2VyIHdobyBpbnN0YWxsZWQgdGhlIGFnZW50LiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIkNsZWFuIHVwIGZpbGVzIGZyb20gdGhlIEZpbGVzIHRhYiIsICJ0ZXh0IjogIkluIHRoZSBGaWxlcyB0YWIsIGJyb3dzZSB0aGUgZGV2aWNlJ3MgZm9sZGVycywgc2VsZWN0IGZpbGVzIGFuZCBjb3B5LCBtb3ZlLCByZW5hbWUgb3IgZGVsZXRlIHRoZW0gb24gdGhlIGRldmljZSdzIG93biBkaXNrcy4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJPcGVuIHRoZSBkZXZpY2UncyB3ZWIgVUkgZnJvbSB0aGUgVHVubmVscyB0YWIiLCAidGV4dCI6ICJJbiB0aGUgVHVubmVscyB0YWIsIHN0YXJ0IGFuIEhUVFAgdHVubmVsIHRvIGEgbG9jYWwgcG9ydCBzdWNoIGFzIGxvY2FsaG9zdDozMDAwIGFuZCBvcGVuIGl0cyBwdWJsaWMgSFRUUFMgVVJMLiBQcm90ZWN0IGl0IHdpdGggYmFzaWMgYXV0aCBvciBhbiBJUCBhbGxvd2xpc3QgYW5kIHN0b3AgaXQgd2hlbiBkb25lLiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIlNlZSB3aG8gZGlkIHdoYXQgaW4gdGhlIEFjdGl2aXR5IHRhYiIsICJ0ZXh0IjogIlRoZSBBY3Rpdml0eSB0YWIgbGlzdHMgdGhlIGRldmljZSdzIGV2ZW50cyB3aXRoIHRoZWlyIHRpbWUgYW5kIHNvdXJjZSBJUCBhZGRyZXNzLiBUdXJuIG9uIDItZmFjdG9yIGF1dGhlbnRpY2F0aW9uIGZvciB0aGUgUGluZ2d5IGFjY291bnQuIiB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "manage_iot_device_fleet_from_browser/manage_iot_device_fleet_from_browser_banner.webp" "A Raspberry Pi fleet managed from one browser tab: a device page with live CPU and memory, a terminal, files and tunnels, connected through Pinggy to Raspberry Pi 5 boards" >}}

Managing a fleet of IoT devices means doing the same jobs again and again: checking that each device is healthy, fixing it when it breaks, cleaning up its files and opening its web page.

With plain SSH, each job needs its own setup. To reach a device, we forward a port on its router or run a VPN. To log in, we copy SSH keys to every device. To move files, we use `scp` and remember each device's address. To check CPU and memory, we install a separate monitoring tool, and to open its web UI, we forward one more port.

This guide shows how we can do all of this from one browser tab with {{< link href="/remote-terminal/" newtab=false >}}Pinggy Devices{{< /link >}}. We run one command on each device, and its page in the dashboard shows live CPU and memory, with a terminal, a Files tab and a Tunnels tab.

{{< llm-context >}}To manage a fleet of IoT devices from the browser with Pinggy - on each device run `curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh` with that device's token from the Add device button at https://dashboard.pinggy.io/pinggy-devices, then `~/.pinggy/bin/pinggy daemon service-install` so it starts at boot (`pinggy autostart on` from CLI 0.7.0). Each device's page in the dashboard shows live CPU, load and memory and has Terminal, Files, Tunnels and Activity tabs; start an HTTP tunnel from the Tunnels tab to reach a local web UI such as localhost:3000.{{< /llm-context >}}

{{% tldr %}}
1. **Check every device's health from the dashboard.** Each device page shows whether it's online, its live CPU, memory and load, and its uptime.
2. **Open a terminal with one click.** **New shell** opens a shell on the device in the browser, and it keeps running if you close the tab.
3. **Manage files without `scp`.** The Files tab browses the device's folders and copies, moves, renames or deletes files on its own disks.
4. **Reach a device's web UI from the Tunnels tab.** Start a tunnel to a local port, such as Grafana on 3000, and open it at a public HTTPS URL.
{{% /tldr %}}

## One device page for every job

For example, say we look after 12 Raspberry Pi 5 air-quality monitors in school classrooms, named `aq-01` to `aq-12`. Each one runs a Python logger as a systemd service called `aq-logger`, saves its readings as CSV files in `~/aq/data`, and serves a Grafana dashboard on port 3000. The schools' networks aren't ours, so forwarding ports on their routers isn't an option.

In Pinggy Devices, every connected device shows up in one list. Opening `aq-07` gives a page with five tabs, and each one does one of the jobs:

{{< image "manage_iot_device_fleet_from_browser/pinggy_devices_page_tabs_and_jobs.webp" "What each tab on a Pinggy device page does for an IoT fleet: Overview shows live CPU, memory, load and uptime, Terminal opens a shell in the browser, Tunnels opens the device web UI on localhost:3000, Activity lists events with source IPs, and Files browses, copies, moves and deletes files" >}}

The rest of this guide follows one problem through those tabs: `aq-07` stops sending readings.

## Step 1: Connect each device with one command

On the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy Devices page{{< /link >}}, click **Add device**. The dashboard shows an install command with a token for that one device. Run it on the Pi as the user that owns `~/aq`, because the terminal and the Files tab act as that user:

```bash
curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN='<TOKEN>' sh
~/.pinggy/bin/pinggy daemon service-install
```

The first line installs the Pinggy CLI into `~/.pinggy/bin/pinggy` without `sudo` and starts it as an agent in the background. The agent opens one outbound connection to Pinggy and keeps it open, so nothing needs to be opened on the school's router. It asks for no email or code, so the same line works in a setup script.

The second line starts the agent again after a reboot. When the install runs in a terminal, it asks whether to start Pinggy when the computer starts, but a setup script has no terminal, so it skips that question. Without the service, a Pi that loses power drops off the list until someone runs `pinggy device connect` on it. If the second line prints a `loginctl enable-linger` command, run that with `sudo` too. From CLI 0.7.0 the same step is called `pinggy autostart on`. We covered rolling this out across a fleet, one token per device, in {{< link href="/blog/manage_remote_iot_edge_fleets_without_vpn/" newtab=false >}}how to manage remote IoT and edge fleets without a VPN{{< /link >}}.

The Free plan covers 1 device. Pro allows 25 devices per seat, so one seat covers all 12 monitors.

## Step 2: Check a device's health

The header of each device page shows whether the device is online and when it was last seen. The **Overview** tab has two cards:

- **System:** hostname, user, OS and OS version, kernel, architecture, CPU, CPU cores, total memory and the agent version.
- **Usage:** CPU percent, memory used out of the total, the 1, 5 and 15 minute load averages, and uptime.

{{< image "manage_iot_device_fleet_from_browser/pinggy_devices_overview_tab.webp" "The Overview tab of a device in the Pinggy Devices dashboard, showing the device online with its System card (hostname, user, OS, kernel, architecture, CPU, cores, total memory, agent version) and its Usage card (CPU, memory, load average and uptime)" >}}

*Screenshot of a device page in the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy dashboard{{< /link >}} (a Mac here, not a Pi), with the hostname and user name blurred.*

That's enough to answer the first questions about `aq-07`. It's online, so the Pi and the school's network are fine. Its load and memory look normal, and its uptime runs to weeks, so it hasn't been rebooting after power cuts. The problem is somewhere on the device.

Disk space isn't on the Overview, and neither is the state of our `aq-logger` service, so for those we need a shell.

## Step 3: Open a terminal on the device

In the **Terminal** tab, click **New shell**. A shell opens in the browser as the user who installed the agent, with no IP to look up and no key to load. We check the logger and the SD card:

```bash
systemctl status aq-logger
df -h /
```

Say `df -h /` shows the root filesystem at 100%. A year of CSV files has filled the SD card, and the logger can't write new readings.

{{< image "manage_remote_iot_edge_fleets_without_vpn/pinggy_devices_dashboard_terminal_tab.webp" "The Terminal tab of a device in the Pinggy Devices dashboard, with the device shown online and a bash shell open in the browser next to the Overview, Tunnels and Activity tabs" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}.*

A few things about these shells matter on school Wi-Fi. A shell keeps running when the browser tab closes or the connection drops for a while, and reopening the Terminal tab redraws the screen as we left it. `Ctrl+C` stops the program in the shell, not the shell. A shell ends after 30 minutes with no activity or after 8 hours, so long jobs belong in `tmux` or a systemd service. Pro allows 10 open shells on one device and 25 per seat across all devices.

## Step 4: Clean up files from the Files tab

The **Files** tab opens in the home folder of the user who runs the agent. In `~/aq/data`, we sort the list, tick last year's CSV files (Shift-click picks a range), and choose **Move to** to put them on a USB stick plugged into the Pi. A tray on the tab shows the progress, and any item that failed and why.

{{< image "manage_iot_device_fleet_from_browser/pinggy_devices_files_changes_tray.webp" "The Files tab of a device in the Pinggy Devices dashboard, with a Changes on the device tray showing one item moving to a backup drive and how much has moved so far" >}}

*Screenshot from the {{< link href="/docs/devices/" newtab=false >}}Pinggy Devices docs{{< /link >}}, with the device name blurred.*

A few rules are worth knowing before deleting anything this way:

- **Delete has no trash.** Deleting a folder asks us to type its name first.
- **Keep the device page open until a change finishes.** Leaving the page stops the items that haven't started yet.
- **When a name is already taken** at the destination, the dashboard asks whether to skip the item, keep both or replace the existing one.
- **Pinggy won't delete or move** system folders, home folders, the Pinggy CLI's own files or a mounted disk.
- **There's no upload or download.** The Files tab works on the device's own disks, so fetch a new file with `curl` in the terminal.

When the install runs in a terminal, it asks once whether to allow file access from the dashboard. With no terminal, it asks nothing and file access is on. The person on the device can turn it off later with `pinggy device connect --files off`. The terminal still reaches the same files, so this only removes the file browser.

With space free, one more command in the terminal brings the logger back:

```bash
sudo systemctl restart aq-logger
```

## Step 5: Open the device's web UI from the Tunnels tab

Now we want to see that readings are coming in again, and Grafana on `aq-07` shows that best. The **Tunnels** tab lists the tunnels running on the device and the tunnel configs saved there, and it can start, stop, restart or edit them. It can also start a new tunnel on the device from a config we define in the dashboard. We point a new HTTP tunnel at `localhost:3000`, and the tab lists the tunnel's public URLs with a button to copy them.

{{< image "manage_iot_device_fleet_from_browser/pinggy_devices_tunnels_tab_sequence.webp" "How the Pinggy Tunnels tab opens Grafana on a Raspberry Pi: the browser starts an HTTP tunnel to localhost:3000, Pinggy passes it to the Pinggy CLI on aq-07 over its open connection, the tunnel connects, and the public HTTPS URL forwards to Grafana" >}}

The URL is reachable by anyone who has it. Grafana has its own login, and the tunnel config can add {{< link href="/docs/http_tunnels/basic_auth/" newtab=false >}}basic auth{{< /link >}} or an {{< link href="/docs/http_tunnels/ip_whitelist/" newtab=false >}}IP allowlist{{< /link >}} in front of it. Tunnels started from the dashboard keep running even if the device agent stops, so stop this one in the Tunnels tab when we're done.

## Step 6: See who did what in the Activity tab

The **Activity** tab lists the device's events with their time and source IP address, such as a shell opening or closing, a tunnel restarting or the agent connecting. If someone else on the team already looked at `aq-07` today, this is where we'd recieve that news. File changes made from the Files tab don't show in it.

{{< image "manage_iot_device_fleet_from_browser/pinggy_devices_activity_log.webp" "An example activity log for a Raspberry Pi in Pinggy Devices, listing shells opened and closed, a tunnel restart and the agent connecting, each with its time and source IP address" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}.*

Anyone signed in to the Pinggy account can open a shell on every device and change its files, so turn on 2-factor authentication and invite only the people who need it. To retire a monitor, delete it or rotate its token in the dashboard.

## Troubleshooting

| What you see | What to do |
|---|---|
| A device goes offline after every reboot | Run `~/.pinggy/bin/pinggy daemon service-install` on it, or `pinggy autostart on` on CLI 0.7.0 |
| Terminal tab greyed out | The CLI on the device is too old (the Overview shows its agent version). Run the install command again to update it |
| Files tab greyed out | The CLI is older than 0.6.11. Run the install command again |
| `File access is off on this device` | On the device, run `pinggy device connect --files on` |
| `Your plan allows 1 device. Delete one in the dashboard, or upgrade, to add another.` | The Free plan is full. Delete a device or upgrade |

## Conclusion

Connect one device, open its page, and try each tab on it: read its load, open a shell, move a file and start a tunnel to its web UI. Once that works, run teh same two commands on the rest of the fleet.
