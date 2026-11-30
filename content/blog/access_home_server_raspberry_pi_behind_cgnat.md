---
title: "How to Access Your Home Server or Raspberry Pi When Your ISP Uses CGNAT"
description: "Behind CGNAT your router never gets a public IP, so port forwarding cannot work. How to confirm CGNAT from your WAN address, and how to reach a Raspberry Pi or home server anyway with an outbound SSH reverse tunnel."
date: 2026-09-17T11:00:00+05:30
lastmod: 2026-11-27T11:00:00+05:30
draft: false
tags: ["CGNAT", "raspberry pi", "remote access", "self-hosted", "networking"]
og_image: "images/access_home_server_raspberry_pi_behind_cgnat/access_home_server_raspberry_pi_behind_cgnat_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIkhvdyB0byBBY2Nlc3MgWW91ciBIb21lIFNlcnZlciBvciBSYXNwYmVycnkgUGkgV2hlbiBZb3VyIElTUCBVc2VzIENHTkFUIiwKICAiZGVzY3JpcHRpb24iOiAiQmVoaW5kIENHTkFUIHlvdXIgcm91dGVyIG5ldmVyIGdldHMgYSBwdWJsaWMgSVAsIHNvIHBvcnQgZm9yd2FyZGluZyBjYW5ub3Qgd29yay4gSG93IHRvIGNvbmZpcm0gQ0dOQVQgZnJvbSB5b3VyIFdBTiBhZGRyZXNzLCBhbmQgaG93IHRvIHJlYWNoIGEgUmFzcGJlcnJ5IFBpIG9yIGhvbWUgc2VydmVyIGFueXdheSB3aXRoIGFuIG91dGJvdW5kIFNTSCByZXZlcnNlIHR1bm5lbC4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvYWNjZXNzX2hvbWVfc2VydmVyX3Jhc3BiZXJyeV9waV9iZWhpbmRfY2duYXQvYWNjZXNzX2hvbWVfc2VydmVyX3Jhc3BiZXJyeV9waV9iZWhpbmRfY2duYXRfYmFubmVyLndlYnAiLAogICJhdXRob3IiOiAgICB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiIH0sCiAgInB1Ymxpc2hlciI6IHsgIkB0eXBlIjogIk9yZ2FuaXphdGlvbiIsICJuYW1lIjogIlBpbmdneSIsICJ1cmwiOiAiaHR0cHM6Ly9waW5nZ3kuaW8iIH0sCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0wOS0xN1QxMTowMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTExLTI3VDExOjAwOjAwKzA1OjMwIiwKICAibWFpbkVudGl0eU9mUGFnZSI6IHsgIkB0eXBlIjogIldlYlBhZ2UiLCAiQGlkIjogImh0dHBzOi8vcGluZ2d5LmlvL2Jsb2cvYWNjZXNzX2hvbWVfc2VydmVyX3Jhc3BiZXJyeV9waV9iZWhpbmRfY2duYXQvIiB9LAogICJhcnRpY2xlU2VjdGlvbiI6ICJOZXR3b3JraW5nIiwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJCZWdpbm5lciIsCiAgImtleXdvcmRzIjogIkNHTkFULCBjYXJyaWVyLWdyYWRlIE5BVCwgUmFzcGJlcnJ5IFBpIHJlbW90ZSBhY2Nlc3MsIGhvbWUgc2VydmVyIGJlaGluZCBDR05BVCwgcG9ydCBmb3J3YXJkaW5nIG5vdCB3b3JraW5nLCAxMDAuNjQuMC4wLzEwLCBTU0ggcmV2ZXJzZSB0dW5uZWwsIGFjY2VzcyBSYXNwYmVycnkgUGkgd2l0aG91dCBwdWJsaWMgSVAsIHNlbGYtaG9zdGluZyBiZWhpbmQgQ0dOQVQsIFBpbmdneSBUQ1AgdHVubmVsLCBQaW5nZ3kgRGV2aWNlcyBicm93c2VyIHRlcm1pbmFsIiwKICAiYWJvdXQiOiBbCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIkNhcnJpZXItR3JhZGUgTkFUIChDR05BVCkiLCAiZGVzY3JpcHRpb24iOiAiQSBzZWNvbmQgTkFUIGxheWVyIGluc2lkZSB0aGUgSVNQIG5ldHdvcmsgdGhhdCBsZXRzIG1hbnkgY3VzdG9tZXJzIHNoYXJlIG9uZSBwdWJsaWMgSVB2NCBhZGRyZXNzLCB3aGljaCBibG9ja3MgaW5ib3VuZCBjb25uZWN0aW9ucyB0byBob21lIGRldmljZXMiIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlNoYXJlZCBhZGRyZXNzIHNwYWNlIDEwMC42NC4wLjAvMTAiLCAiZGVzY3JpcHRpb24iOiAiVGhlIElQdjQgcmFuZ2UgcmVzZXJ2ZWQgZm9yIGNhcnJpZXIgTkFUOyBhIHJvdXRlciBXQU4gYWRkcmVzcyBpbnNpZGUgaXQgaXMgYSBzdHJvbmcgc2lnbiB0aGUgY29ubmVjdGlvbiBpcyBiZWhpbmQgQ0dOQVQiIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBvcnQgZm9yd2FyZGluZyIsICJkZXNjcmlwdGlvbiI6ICJPcGVuaW5nIGEgcm91dGVyIHBvcnQgYW5kIG1hcHBpbmcgaXQgdG8gYSBsb2NhbCBtYWNoaW5lLCB3aGljaCBvbmx5IHdvcmtzIHdoZW4gdGhlIHJvdXRlciBob2xkcyBhIHB1YmxpY2x5IHJlYWNoYWJsZSBJUCBhZGRyZXNzIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJTU0ggcmV2ZXJzZSB0dW5uZWwiLCAiZGVzY3JpcHRpb24iOiAiQW4gb3V0Ym91bmQgU1NIIGNvbm5lY3Rpb24gZnJvbSB0aGUgaG9tZSBkZXZpY2UgdG8gYSBwdWJsaWMgc2VydmVyIHRoYXQgcmVsYXlzIGluY29taW5nIHJlcXVlc3RzIGJhY2sgdGhyb3VnaCB0aGUgc2FtZSBjb25uZWN0aW9uLCBieXBhc3NpbmcgQ0dOQVQiIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlJhc3BiZXJyeSBQaSByZW1vdGUgYWNjZXNzIiwgImRlc2NyaXB0aW9uIjogIlJlYWNoaW5nIGEgUGkncyB3ZWIgc2VydmljZXMgb3ZlciBhbiBIVFRQIHR1bm5lbCBhbmQgaXRzIHNoZWxsIG92ZXIgYSBUQ1AgdHVubmVsIHRvIHBvcnQgMjIsIGtlcHQgYWxpdmUgd2l0aCBhIHN5c3RlbWQgc2VydmljZSIgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "access_home_server_raspberry_pi_behind_cgnat/access_home_server_raspberry_pi_behind_cgnat_banner.webp" "Diagram of a Raspberry Pi and home router behind an ISP's CGNAT: an inbound connection from a phone is blocked, while an outbound SSH tunnel on port 443 reaches a Pinggy public endpoint that the phone opens over HTTPS" >}}

You set up a home server or a Raspberry Pi, opened a port on your router, and tested it from your phone's mobile data. Nothing loads. You double-check the router rule, the firewall and the service itself, and everything looks correct. The problem may not be on your side at all.

If your internet provider uses Carrier-Grade NAT (CGNAT), your router never receives a public IP address that the internet can reach. No router setting can fix that. This guide explains what CGNAT is, how to confirm you're behind it, and how to reach your home server or Raspberry Pi anyway.

{{< llm-context >}}To access a home server or Raspberry Pi behind CGNAT with Pinggy - on the Pi run `ssh -p 443 -R0:localhost:8080 free.pinggy.io` to get a public HTTPS URL for a web service on port 8080, or run `ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io` and connect from anywhere with `ssh -p <PORT> <user>@<HOSTNAME>` using the host and port it prints.{{< /llm-context >}}

{{% tldr %}}
If your router's WAN IP doesn't match the public IP that a "what is my IP" search shows, or it sits in `100.64.0.0/10`, your ISP uses CGNAT and no port forwarding rule will ever see traffic. The way around it is an outbound tunnel: run `ssh -p 443 -R0:localhost:8080 free.pinggy.io` on the Pi for a public HTTPS URL, or `ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io` to reach its SSH port. Run it as a systemd service so it survives reboots, and lock down SSH before you expose anything. If you only need a shell and file access, `curl -fsSL https://pinggy.io/install.sh | sh` on the Pi gives you both in a browser through Pinggy Devices, with no SSH server exposed.
{{% /tldr %}}

## What is CGNAT and why does it break home hosting?

Your home router normally uses NAT (Network Address Translation) to let all your devices share one public IPv4 address. IPv4 addresses are scarce, so many ISPs, especially mobile, satellite and fixed-wireless providers, now add a second NAT layer inside their own network. That is CGNAT.

With CGNAT, dozens or hundreds of customers share a single public IP address. Your router gets a private address from the ISP, and the ISP translates it on the way out. This works for browsing and streaming because your devices always start the connection. It fails for hosting because inbound connections have no way to find your router. The public IP belongs to the ISP, and the ISP has no rule that says "send traffic for port 8080 to this customer."

In practice, CGNAT causes:

- Self-hosted websites, dashboards and home automation panels that can't be reached from outside
- SSH access to a Raspberry Pi that only works on your local network
- Game servers, media servers and security cameras that can't be accessed remotely
- Webhooks that can't reach a service running at home

## How to check whether you're behind CGNAT

You can confirm it in about two minutes.

1. **Find your router's WAN IP.** Log in to your router's admin page (often `192.168.1.1` or `192.168.0.1`) and look for the "WAN" or "Internet" IP address on the status page.
2. **Find your public IP.** Run `curl -4 https://ifconfig.me` on any machine on your network, or search "what is my IP". The `-4` matters: on a connection with IPv6, a plain request may return your IPv6 address instead.
3. **Compare the two.** If they match, you have a real public IP and ordinary port forwarding should work. If they differ, you're almost certainly behind CGNAT.

A WAN address in the `100.64.0.0` to `100.127.255.255` range (`100.64.0.0/10`, the shared address space reserved for carrier NAT) is a strong sign. Addresses starting with `10.`, `172.16.` through `172.31.`, or `192.168.` on the WAN side also point to an extra NAT layer, either the ISP's or a second router of your own in front of this one.

{{< image "access_home_server_raspberry_pi_behind_cgnat/how_to_check_isp_cgnat_wan_ip.webp" "Diagram titled How to tell if your ISP uses CGNAT: the router status page shows a WAN IPv4 of 100.72.14.9, curl -4 ifconfig.me returns 203.0.113.45, and because they differ the connection is behind CGNAT; a table below maps 100.64.0.0/10 to CGNAT, private 10, 172.16-31 and 192.168 ranges to an extra NAT layer, and a WAN address equal to the public IP to working port forwarding" >}}

## Why traditional port forwarding fails under CGNAT

The usual approach is to open a port on your router and point it at your server. A common variant is {{< link href="https://www.astrill.com/blog/ssh-port-forwarding/" >}}SSH port forwarding{{< /link >}}, where you route traffic through an SSH connection to reach a service on another machine. Both share one requirement: somewhere in the path there has to be a publicly reachable address that can accept incoming connections.

Under CGNAT, you don't control that address. Your router can't open a port on an IP it doesn't own, so the rule you created never sees any traffic.

### Your options for reaching a server behind CGNAT

There are several ways around the problem:

- **Ask your ISP for a public IP.** Some providers will assign one, often for a monthly fee. It's worth a support call, but it's not always available.
- **Use IPv6.** If your ISP and the connecting device both support it, IPv6 needs no NAT at all, and many mobile and fibre providers that use CGNAT do hand out IPv6. You still have to open the port in the router's IPv6 firewall, and the network you connect from (a hotel, an office) often has no IPv6.
- **Rent a VPS and build a reverse tunnel.** You keep full control, but you have to provision, secure and maintain the server yourself.
- **Use an overlay networking tool.** Tools like Tailscale work well for private access between your own devices, but every device you connect from needs the client installed, and they aren't designed for giving the public a URL.
- **Use a managed tunneling service such as Pinggy.** Your server connects outward to a public endpoint, and traffic flows back through that connection. There is nothing to rent or maintain.
- **Use a browser remote terminal.** If all you need is a shell and access to files, an agent on the Pi can make the same outbound connection and give you its terminal in a web dashboard, with no SSH server exposed at all.

The last two options work because CGNAT only blocks inbound connections. Outbound connections work fine, so a tunnel that starts from inside your network passes straight through.

## How reverse tunneling gets around CGNAT

A reverse tunnel flips the direction of the connection. Instead of the internet trying to reach your Pi, your Pi opens an outbound SSH connection to a server that has a public address. That server then relays incoming requests back through the same connection.

Because the connection starts from inside your network, CGNAT treats it like any other outbound traffic. Pinggy is built on this mechanism. It runs the public-facing side, so you don't have to run your own server. For a deeper look at how it works, read Pinggy's [guide to SSH reverse tunneling](https://pinggy.io/blog/ssh_reverse_tunnelling/).

## Step-by-step: access your Raspberry Pi with Pinggy

Every modern Linux, macOS and Windows system includes an OpenSSH client, so there is nothing to install for the tunnel itself. These steps use a Raspberry Pi, but they work for any Linux home server.

### Step 1: Enable SSH on your Pi

Current Raspberry Pi OS ships with SSH turned off. The easiest time to turn it on is in Raspberry Pi Imager's customisation settings, before you flash the card. On a Pi that's already running (with a keyboard and screen, or over your local network), enable it with:

```bash
sudo raspi-config nonint do_ssh 0
```

The interactive way is `sudo raspi-config`, then **Interface Options > SSH**.

Before exposing anything, disable password logins and use key-based authentication. Copy your public key to the Pi first (`ssh-copy-id` does it in one command), or you'll lock yourself out of teh machine. Then edit `/etc/ssh/sshd_config`, set `PasswordAuthentication no`, and restart the service:

```bash
sudo systemctl restart ssh
```

### Step 2: Tunnel a web service (HTTP)

If your Pi runs a web app, dashboard or API, run this on the Pi, replacing `8080` with the port your service uses:

```bash
ssh -p 443 -R0:localhost:8080 free.pinggy.io
```

Pinggy prints two public HTTPS URLs, one on `free.pinggy.net` and one on `run.pinggy-free.link`, and either one works. Open it from any network, including your phone on mobile data, and you'll see your service. No router changes are needed. The [Pinggy documentation](https://pinggy.io/docs/) walks through the same flow for different setups, and the [Raspberry Pi tunnel tutorial](https://pinggy.io/blog/raspberry_pi_tunnel/) covers more Pi-specific services.

### Step 3: Reach the Pi over SSH (TCP tunnel)

To log in to the Pi remotely, create a TCP tunnel to its SSH port (22):

```bash
ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io
```

Pinggy returns a hostname and a port. From your laptop, connect with:

```bash
ssh -p <PORT> <user>@<HOSTNAME>
```

Replace `<user>` with the username you set in Raspberry Pi Imager (current images have no default `pi` user) and use the hostname and port from Pinggy's output. This is the same approach described in the Pinggy guide to [accessing an IoT device over SSH from anywhere](https://pinggy.io/docs/guides/ssh_iot/), which also covers other single-board computers such as Orange Pi, Banana Pi and Jetson Nano.

### Step 4 (optional): Use the Pinggy CLI

If you prefer a purpose-built client to typing SSH flags, the [Pinggy CLI](https://pinggy.io/docs/cli/) lets you set the tunnel type (`http`, `tcp`, `tls` or `udp`), the local port and the web debugger port with descriptive options. The SSH tunnel from step 3, for example, becomes `pinggy --type tcp -l 22`. You need the CLI for UDP, such as a Minecraft Bedrock server, because the plain `ssh` client only forwards TCP.

### Step 5 (optional): Open the Pi's terminal in a browser

If you'd rather skip the SSH client and the changing address, [Pinggy Devices](/remote-terminal/) gives the Pi a terminal and a file manager in your Pinggy dashboard. Run this once on the Pi:

```bash
curl -fsSL https://pinggy.io/install.sh | sh
```

It installs the CLI without `sudo`, signs the Pi in with a code sent to your email, and starts an agent that makes one outbound connection, so CGNAT doesn't get in the way. Open the device at <a href="https://dashboard.pinggy.io/pinggy-devices" target="_blank">dashboard.pinggy.io</a> and use its **Terminal** and **Files** tabs from any browser. A shell keeps running when you close the tab, and ends after 30 minutes idle or 8 hours. The agent needs 64-bit Raspberry Pi OS, since the binaries are built for x64 and arm64 only, and after a reboot you start it again with `pinggy device connect`. The free plan covers 1 device; the [Devices docs](/docs/devices/) have the details.

## Keeping the tunnel alive

A tunnel started in a terminal dies when the session closes, and the free plan has a 60-minute time limit per tunnel. Free tunnels also get a new URL each time. For a home server you want to rely on, plan for two things:

- **Auto-restart.** Run the tunnel as a systemd service with `Restart=always`, so it reconnects after network drops or a reboot. Use `ServerAliveInterval=30` in your SSH options to keep the connection healthy.
- **A stable address.** A Pro token removes the 60-minute limit and gives you a persistent subdomain, and custom domains work on Pro too. [Pinggy Pro](https://pinggy.io/#prices) costs $3/month, or $2.50/month billed yearly.

A minimal service file looks like this, with your Pro token from <a href="https://dashboard.pinggy.io" target="_blank">dashboard.pinggy.io</a>. Run the command once by hand first, so you know it works before systemd recieves it:

```ini
[Unit]
Description=Pinggy tunnel to local SSH
After=network-online.target
Wants=network-online.target

[Service]
User=YOUR_USER
ExecStart=/usr/bin/ssh -p 443 -R0:localhost:22 -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 -o ExitOnForwardFailure=yes YOUR_TOKEN+tcp@pro.pinggy.io
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Save it as `/etc/systemd/system/pinggy-tunnel.service` and start it with `sudo systemctl enable --now pinggy-tunnel`. `StrictHostKeyChecking=accept-new` stops the first connection from hanging on a host-key prompt nobody can answer. The [run tunnel on startup guide](https://pinggy.io/docs/run_tunnel_on_startup/linux/) covers other ways to do the same.

## Security checklist for anything you expose

Making a device reachable from anywhere also makes it a target. Before you rely on a tunnel:

- **Use SSH keys, not passwords, and disable root login.**
- **Add authentication to web services.** Put basic auth or a login in front of dashboards and admin panels. Pinggy can add basic auth at the tunnel itself by appending `b:user:pass` to the command, and `w:` with your own IP lets only that address through, for TCP tunnels too.
- **Use TLS tunnels when privacy matters.** Pinggy notes that its web debugger reads HTTP traffic to work. TLS tunnels keep the traffic end-to-end encrypted so Pinggy can't read it.
- **Keep software updated.** Run `sudo apt update && sudo apt upgrade` regularly on the Pi.
- **Expose only what you need.** Tunnel one service at a time and close the tunnel when you're done.
- **Watch the traffic.** Pinggy's web debugger shows every request. The [traffic inspection guide](https://pinggy.io/blog/traffic_inspection/) explains how to use it to spot unexpected requests.

## Troubleshooting

- **"Connection refused" on the tunnel:** Make sure the local service is actually running and listening on the port you specified (`ss -tlnp` shows listening ports).
- **Tunnel won't start on Windows:** Use `127.0.0.1` instead of `localhost` in the command.
- **Connection drops repeatedly:** Add `-o ServerAliveInterval=30` and run the tunnel under systemd so it restarts on failure.
- **Blocked on port 22:** Pinggy connects over port 443, which most networks allow. Behind a strict proxy, the SSH reverse tunneling guide above shows how to route through an HTTP proxy.
- **Still unreachable:** Check the tunnel type. A web app needs an HTTP tunnel, while SSH, databases and most game servers need TCP (or UDP, for games like Minecraft Bedrock).

## Conclusion

CGNAT is a limitation of your ISP's network, not a mistake in your setup, so the fix is to stop waiting for the internet to reach you and connect outward instead. A reverse tunnel gives your Raspberry Pi or home server a public address without a static IP, a VPS or any router change, and Pinggy Devices does the same for a browser terminal.

To try it, start a free tunnel from the [Pinggy homepage](https://pinggy.io/) and expose one local service.
