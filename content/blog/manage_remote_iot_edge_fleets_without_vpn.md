---
title: "How to Manage Remote IoT and Edge Fleets Without a VPN"
description: "With Pinggy Devices, we can manage a fleet of Raspberry Pis and other edge devices without setting up a VPN. Each device connects with one command, and then we open a terminal, edit files and reach its web UI from the browser."
date: 2026-12-02T10:00:00+05:30
lastmod: 2026-12-03T10:00:00+05:30
draft: false
tags: ["iot", "raspberry pi", "remote access", "VPN"]
eyebrow: "IoT"
og_image: "images/manage_remote_iot_edge_fleets_without_vpn/manage_remote_iot_edge_fleets_without_vpn_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIE1hbmFnZSBSZW1vdGUgSW9UIGFuZCBFZGdlIEZsZWV0cyBXaXRob3V0IGEgVlBOIiwKICAiZGVzY3JpcHRpb24iOiAiV2l0aCBQaW5nZ3kgRGV2aWNlcywgd2UgY2FuIG1hbmFnZSBhIGZsZWV0IG9mIFJhc3BiZXJyeSBQaXMgYW5kIG90aGVyIGVkZ2UgZGV2aWNlcyB3aXRob3V0IHNldHRpbmcgdXAgYSBWUE4uIEVhY2ggZGV2aWNlIGNvbm5lY3RzIHdpdGggb25lIGNvbW1hbmQsIGFuZCB0aGVuIHdlIG9wZW4gYSB0ZXJtaW5hbCwgZWRpdCBmaWxlcyBhbmQgcmVhY2ggaXRzIHdlYiBVSSBmcm9tIHRoZSBicm93c2VyLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9tYW5hZ2VfcmVtb3RlX2lvdF9lZGdlX2ZsZWV0c193aXRob3V0X3Zwbi9tYW5hZ2VfcmVtb3RlX2lvdF9lZGdlX2ZsZWV0c193aXRob3V0X3Zwbl9iYW5uZXIud2VicCIsCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0xMi0wMlQxMDowMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTAyVDEwOjAwOjAwKzA1OjMwIiwKICAidG9vbCI6IFt7ICJAdHlwZSI6ICJIb3dUb1Rvb2wiLCAibmFtZSI6ICJQaW5nZ3kgQ0xJIGFuZCBQaW5nZ3kgRGV2aWNlcyIgfV0sCiAgInN0ZXAiOiBbCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJBZGQgb25lIGNvbW1hbmQgdG8geW91ciBwcm92aXNpb25pbmciLCAidGV4dCI6ICJDbGljayBBZGQgZGV2aWNlIG9uIHRoZSBQaW5nZ3kgRGV2aWNlcyBwYWdlIGFuZCBydW4gY3VybCAtZnNTTCBodHRwczovL3BpbmdneS5pby9pbnN0YWxsLnNoIHwgREVWSUNFX0FHRU5UX1RPS0VOPSc8VE9LRU4+JyBzaCBvbiB0aGUgZGV2aWNlIGFzIGEgbm9ybWFsIHVzZXIsIHRoZW4gfi8ucGluZ2d5L2Jpbi9waW5nZ3kgZGFlbW9uIHNlcnZpY2UtaW5zdGFsbCBzbyBpdCBzdGFydHMgYXQgYm9vdCAocGluZ2d5IGF1dG9zdGFydCBvbiBmcm9tIENMSSAwLjcuMCkuIEVhY2ggZGV2aWNlIG5lZWRzIGl0cyBvd24gdG9rZW4uIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiU2VlIHRoZSBmbGVldCBhbmQgb3BlbiBhIHRlcm1pbmFsIiwgInRleHQiOiAiT3BlbiBhIGRldmljZSBpbiB0aGUgZGFzaGJvYXJkIHRvIHNlZSBpdHMgaG9zdG5hbWUsIE9TLCBsaXZlIENQVSwgbG9hZCBhbmQgbWVtb3J5LiBDbGljayBOZXcgc2hlbGwgaW4gdGhlIFRlcm1pbmFsIHRhYiBmb3IgYSBzaGVsbCwgb3IgdXNlIHRoZSBGaWxlcyB0YWIgdG8gYnJvd3NlIGFuZCBjaGFuZ2UgZmlsZXMuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiUmVhY2ggYSBkZXZpY2UncyB3ZWIgVUkgd2l0aCBhIHR1bm5lbCIsICJ0ZXh0IjogIkluIHRoZSBkZXZpY2UncyBUdW5uZWxzIHRhYiwgc3RhcnQgYW4gSFRUUCB0dW5uZWwgdG8gdGhlIGxvY2FsIHBvcnQsIHN1Y2ggYXMgbG9jYWxob3N0OjE4ODAgZm9yIE5vZGUtUkVELCBhbmQgcHJvdGVjdCBpdCB3aXRoIGJhc2ljIGF1dGggb3IgYW4gSVAgYWxsb3dsaXN0LiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIlJlbW92ZSBhY2Nlc3MgaW4gb25lIHBsYWNlIiwgInRleHQiOiAiVHVybiBvbiAyLWZhY3RvciBhdXRoZW50aWNhdGlvbiBmb3IgdGhlIFBpbmdneSBhY2NvdW50LiBUbyBjdXQgb2ZmIGEgZGV2aWNlLCBkZWxldGUgaXQgb3Igcm90YXRlIGl0cyB0b2tlbiBpbiB0aGUgZGFzaGJvYXJkLiIgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "manage_remote_iot_edge_fleets_without_vpn/manage_remote_iot_edge_fleets_without_vpn_banner.webp" "The Pinggy Devices list in a browser showing greenhouse gateways online, connected through Pinggy to a group of Raspberry Pi 5 boards on 4G with no VPN" >}}

Many teams run small computers in places they don't control: a Raspberry Pi on a shop's Wi-Fi, a gateway behind a 4G router, a box in a customer's office. When one of them stops working, we need to log in and fix it, and that is most of what managing a fleet means.

Most people set up a VPN for this, and with many devices it's a lot of work. We rent a server with a public IP, install WireGuard on every device, make a key pair for each one and add each device to the server's config. Then we still set up SSH and copy SSH keys to every device. If the VPN server goes down, we lose access to all of them. Tailscale makes the keys easier, but every device still needs a VPN client.

This guide shows how we can manage a fleet without any VPN, using {{< link href="/remote-terminal/" newtab=false >}}Pinggy Devices{{< /link >}}. We run one command on each device, and every device shows up in a list in the browser. From there we can open a terminal, edit files, check CPU and memory, or open the device's web UI.

{{< llm-context >}}To manage a fleet of IoT or edge devices without a VPN using Pinggy - on each device run `curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh` with that device's token from the Add device button at https://dashboard.pinggy.io/pinggy-devices, then `~/.pinggy/bin/pinggy daemon service-install` so it starts at boot (`pinggy autostart on` from CLI 0.7.0). Open any device in the dashboard for a terminal, a Files tab, live CPU and memory, and a Tunnels tab.{{< /llm-context >}}

{{% tldr %}}
1. **No VPN server and no VPN client.** Each device runs the Pinggy CLI as an agent, installed with one command and no `sudo`. Nothing is opened on the device or its router.
2. **One command per device at provisioning.** A device token from the dashboard connects a device with no keyboard, and the second line brings it back after a power cut:

    ```bash
    curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN='<TOKEN>' sh
    ~/.pinggy/bin/pinggy daemon service-install
    ```

3. **The whole fleet in one browser tab.** Every device gets a terminal, a Files tab, live CPU and memory, and a Tunnels tab for its web UI.
4. **Access is removed in one place.** Delete a device or rotate its token in the dashboard, and turn on 2-factor authentication for the account.
{{% /tldr %}}

## What a VPN asks of every device

For example, say we look after 30 Raspberry Pi 5 gateways in greenhouses, named `gh-01` to `gh-30`. Each one sits behind a 4G router, reads sensors and runs Node-RED on port 1880. Carrier networks put the router behind CGNAT, so nothing can connect in to it, and a technician only visits when something is physically broken.

Here's what each approach puts on a gateway like `gh-17`, according to the {{< link href="https://www.wireguard.com/quickstart/" >}}WireGuard quickstart{{< /link >}}, Tailscale's docs on {{< link href="https://tailscale.com/kb/1085/auth-keys" >}}auth keys{{< /link >}} and {{< link href="https://tailscale.com/kb/1232/derp-servers" >}}DERP relays{{< /link >}}, and the {{< link href="/docs/devices/" newtab=false >}}Pinggy Devices docs{{< /link >}}:

<table style="width:100%; border-collapse:collapse; font-size:15px;">
<thead>
<tr><th style="text-align:left; padding:8px; border-bottom:2px solid #ddd;"></th><th style="text-align:left; padding:8px; border-bottom:2px solid #ddd;">Your own WireGuard server</th><th style="text-align:left; padding:8px; border-bottom:2px solid #ddd;">Tailscale</th><th style="text-align:left; padding:8px; border-bottom:2px solid #ddd;">Pinggy Devices</th></tr>
</thead>
<tbody>
<tr><td style="padding:8px; border-bottom:1px solid #eee;"><b>Runs on the Pi</b></td><td style="padding:8px; border-bottom:1px solid #eee;">WireGuard and <code>sshd</code></td><td style="padding:8px; border-bottom:1px solid #eee;"><code>tailscaled</code>, plus <code>sshd</code> or Tailscale SSH</td><td style="padding:8px; border-bottom:1px solid #eee;">The Pinggy CLI agent</td></tr>
<tr><td style="padding:8px; border-bottom:1px solid #eee;"><b>Set up per device</b></td><td style="padding:8px; border-bottom:1px solid #eee;">A key pair, a peer entry with its own IP on the server, an SSH key</td><td style="padding:8px; border-bottom:1px solid #eee;">An auth key at provisioning</td><td style="padding:8px; border-bottom:1px solid #eee;">A device token at provisioning</td></tr>
<tr><td style="padding:8px; border-bottom:1px solid #eee;"><b>Server you run</b></td><td style="padding:8px; border-bottom:1px solid #eee;">Yes, with a public IP and an open UDP port</td><td style="padding:8px; border-bottom:1px solid #eee;">No</td><td style="padding:8px; border-bottom:1px solid #eee;">No</td></tr>
<tr><td style="padding:8px; border-bottom:1px solid #eee;"><b>Behind 4G and CGNAT</b></td><td style="padding:8px; border-bottom:1px solid #eee;">Works, with <code>PersistentKeepalive = 25</code></td><td style="padding:8px; border-bottom:1px solid #eee;">Works, through a relay when a direct path fails</td><td style="padding:8px; border-bottom:1px solid #eee;">Works</td></tr>
<tr><td style="padding:8px; border-bottom:1px solid #eee;"><b>What you get</b></td><td style="padding:8px; border-bottom:1px solid #eee;">Network access to the Pi</td><td style="padding:8px; border-bottom:1px solid #eee;">Network access, limited by your access rules</td><td style="padding:8px; border-bottom:1px solid #eee;">A terminal, files and tunnels in the browser</td></tr>
<tr><td style="padding:8px;"><b>Cut a Pi off</b></td><td style="padding:8px;">Remove its peer and its SSH keys</td><td style="padding:8px;">Remove it in the admin console</td><td style="padding:8px;">Delete it or rotate its token</td></tr>
</tbody>
</table>

{{< image "manage_remote_iot_edge_fleets_without_vpn/vpn_vs_pinggy_devices_per_device.webp" "What each Raspberry Pi in a fleet needs for remote access: a WireGuard server setup needs WireGuard, sshd, a key pair, a peer entry and an SSH key per device plus a VPN server; Tailscale needs tailscaled and an auth key; Pinggy Devices needs the Pinggy agent and one device token" >}}

A VPN is still the right tool when devices have to talk to each other, or to your servers on private IPs, say a Prometheus server scraping all 30 gateways. Pinggy Devices is for people managing devices: a shell, a file, a web UI. If that's what most of your remote work looks like, the rest of this guide is all you need.

## Step 1: Add one command to your provisioning

Pinggy Devices runs the Pinggy CLI as an agent on each device. The agent dials out to Pinggy over a connection it keeps open, so the router needs no forwarded port and the Pi needs no VPN client, public IP or SSH server.

{{< image "manage_remote_iot_edge_fleets_without_vpn/pinggy_devices_raspberry_pi_iot_behind_cgnat.webp" "The Raspberry Pi and IoT card from the Pinggy remote terminal page: reach a Pi behind a home router or CGNAT from anywhere, with no port forwarding, on 4G and 5G links where the carrier's NAT blocks inbound connections" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}.*

On the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy Devices page{{< /link >}}, click **Add device**. The dashboard shows an install command with a token for that one device. Run it on the Pi as the account the browser shell should use, not as root:

```bash
curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN='<TOKEN>' sh
~/.pinggy/bin/pinggy daemon service-install
```

The first line installs the CLI into `~/.pinggy/bin/pinggy` without `sudo` and connects the device in the background. It asks for no email and no code, so it runs fine from a provisioning script.

The second line matters for a fleet. When the install runs with no terminal, it skips the "start at boot" question, so without this line a gateway drops off the list after its first power cut. On Linux it sets up a systemd user service; if it prints a `loginctl enable-linger` command, run that with `sudo` so the agent starts before anyone logs in. From CLI 0.7.0 the same step is called `pinggy autostart on`, and the old name only prints the new one, so check `pinggy --version` before you bake it into an image.

If the Pinggy CLI is already installed on the device, we can skip the install and connect it with the same token:

```bash
pinggy device connect --token '<TOKEN>'
pinggy daemon service-install
```

The first connect saves the token on the device, so later runs need only `pinggy device connect`.

A few things to know before rolling it out to 30 devices:

- **Each device needs its own token.** One token is one device, and the dashboard refuses a second machine using a token that's already connected. Click **Add device** once per gateway and put each token in that device's provisioning.
- **Use the 64-bit OS.** The install script ships x64 and arm64 binaries built against glibc, so a Pi needs 64-bit Raspberry Pi OS. On Alpine and other musl systems, use `npm install -g pinggy` instead.
- **Check your plan.** Free covers 1 device. Pro allows 25 devices per seat, so 30 gateways need 2 seats.

## Step 2: See the fleet and open a terminal

Every connected device shows up in one list in the dashboard, named after its hostname. Open `gh-17` and its page shows the hostname, OS, live CPU, load and memory, and an **Activity** tab with each event and its source IP. You recieve the same view for every device, whatever network it's on.

The **Terminal** tab opens a shell with **New shell**, with no IP to look up and no key to load. On a shaky 4G link that matters: a shell keeps running when the browser tab closes or the connection drops for a while, and reopening the tab redraws the screen as you left it. A shell ends after 30 minutes idle or 8 hours, so put long jobs in `tmux` or a systemd unit.

{{< image "manage_remote_iot_edge_fleets_without_vpn/pinggy_devices_dashboard_terminal_tab.webp" "The Terminal tab of a device in the Pinggy Devices dashboard, with the device shown online and a bash shell open in the browser next to the Overview, Tunnels and Activity tabs" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}.*

To fix a config file, the **Files** tab browses the device's folders and renames, copies, moves or deletes files, without `scp`. It can't upload or download, so fetch new files from the terminal.

{{< image "manage_remote_iot_edge_fleets_without_vpn/pinggy_devices_dashboard_files_tab.webp" "The Files tab of a device in the Pinggy Devices dashboard, listing the home folder with one folder selected, Rename, Copy to, Move to and Delete actions, and a details panel with the folder's permissions and owner" >}}

*Screenshot from the {{< link href="/docs/devices/" newtab=false >}}Pinggy Devices docs{{< /link >}}, with the device name and user name blurred.*

We covered the terminal and Files tab in more detail in {{< link href="/blog/secure_iot_and_edge_device_management/" newtab=false >}}how to set up secure IoT device management without open ports{{< /link >}}.

## Step 3: Reach a device's web UI with a tunnel

With a VPN, you'd open Node-RED at the gateway's VPN address, say `http://10.8.0.17:1880`. Without one, the **Tunnels** tab on the device page does that job. It lists the tunnels running on the device, starts, stops and restarts them, and starts a new tunnel from a config you define in the dashboard. Point a new HTTP tunnel at `localhost:1880` and Node-RED on `gh-17` gets a public HTTPS URL.

Tunnels started from the dashboard keep running even if you stop the device agent. That URL is reachable by anyone who has it, so protect it like any Pinggy tunnel, with {{< link href="/docs/http_tunnels/basic_auth/" newtab=false >}}basic auth{{< /link >}} or an {{< link href="/docs/http_tunnels/ip_whitelist/" newtab=false >}}IP allowlist{{< /link >}}, and stop it when you're done.

## Step 4: Remove access in one place

With a VPN, offboarding a person or retiring a device means removing a peer from the server, then removing SSH keys from every device the person could reach. With Pinggy Devices, access lives in your Pinggy account: anyone who can sign in to it can open a shell on every device, so turn on 2-factor authentication and invite only the people who need it.

To cut off one gateway, delete it or rotate its token in the dashboard, and its agent stops with a message that the token was refused. Running `pinggy device remove` on the device only forgets the token locally. That's fine for a Pi you still hold, not for one that walked off a greenhouse shelf.

## Troubleshooting

A gateway that goes offline after every reboot never got `pinggy daemon service-install`; run it from the device's terminal the next time it's online, or on site. `Your plan allows 1 device` means the Free plan is full. A greyed-out Terminal or Files tab means the device's CLI is old (Files needs 0.6.11 or later), so run the install command again to update it.

## Conclusion

Start with one gateway: click **Add device**, run the two commands, and open a terminal on it from the browser. If that covers what you'd have used the VPN for, add the commands to your provisioning and roll out to teh rest of the fleet.
