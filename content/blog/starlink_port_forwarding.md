---
title: "Starlink Port Forwarding: How to Open a Port"
description: "The Starlink router can't forward ports, and home plans share one IP address between many customers. Here's how to open a port anyway: with a tunnel on any plan, a public IP on a Business plan, or IPv6 through your own router."
date: 2027-01-01T10:00:00+05:30
lastmod: 2027-01-01T10:00:00+05:30
draft: false
tags: ["Starlink", "port forwarding", "CGNAT", "remote access", "networking"]
og_image: "images/starlink_port_forwarding/starlink_port_forwarding_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIFNldCBVcCBQb3J0IEZvcndhcmRpbmcgb24gU3RhcmxpbmsiLAogICJkZXNjcmlwdGlvbiI6ICJUaGUgU3Rhcmxpbmsgcm91dGVyIGNhbid0IGZvcndhcmQgcG9ydHMsIGFuZCBob21lIHBsYW5zIHNoYXJlIG9uZSBJUCBhZGRyZXNzIGJldHdlZW4gbWFueSBjdXN0b21lcnMuIEhlcmUncyBob3cgdG8gb3BlbiBhIHBvcnQgYW55d2F5OiB3aXRoIGEgdHVubmVsIG9uIGFueSBwbGFuLCBhIHB1YmxpYyBJUCBvbiBhIEJ1c2luZXNzIHBsYW4sIG9yIElQdjYgdGhyb3VnaCB5b3VyIG93biByb3V0ZXIuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL3N0YXJsaW5rX3BvcnRfZm9yd2FyZGluZy9zdGFybGlua19wb3J0X2ZvcndhcmRpbmdfYmFubmVyLndlYnAiLAogICJkYXRlUHVibGlzaGVkIjogIjIwMjctMDEtMDFUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNy0wMS0wMVQxMDowMDowMCswNTozMCIsCiAgInN0ZXAiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJTdGFydCB0aGUgc2VydmljZSBvbiB5b3VyIGNvbXB1dGVyIiwKICAgICAgInRleHQiOiAiU3RhcnQgdGhlIHNlcnZlciB5b3Ugd2FudCB0byBzaGFyZSBhbmQgbm90ZSBpdHMgcG9ydCwgc3VjaCBhcyAyNTU2NSBmb3IgYSBNaW5lY3JhZnQgSmF2YSBzZXJ2ZXIuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIk9wZW4gYSB0dW5uZWwgdG8gdGhlIHBvcnQiLAogICAgICAidGV4dCI6ICJPbiB0aGUgc2FtZSBjb21wdXRlciwgcnVuIHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDoyNTU2NSB0Y3BAZnJlZS5waW5nZ3kuaW8uIEZvciBhIHdlYiBwYWdlLCBydW4gc3NoIC1wIDQ0MyAtUjA6bG9jYWxob3N0OjgxMjMgZnJlZS5waW5nZ3kuaW8uIFRoaXMgd29ya3Mgb24gZXZlcnkgU3RhcmxpbmsgcGxhbi4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiU2hhcmUgdGhlIHB1YmxpYyBhZGRyZXNzIiwKICAgICAgInRleHQiOiAiQ29weSB0aGUgcHVibGljIGFkZHJlc3MgYW5kIHBvcnQgdGhhdCB0aGUgY29tbWFuZCBwcmludHMgYW5kIGdpdmUgdGhlbSB0byB0aGUgcGVvcGxlIHdobyBuZWVkIHRvIGNvbm5lY3QuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIk9yIGdldCBhIHB1YmxpYyBJUCBvbiBhIEJ1c2luZXNzIHBsYW4iLAogICAgICAidGV4dCI6ICJTaWduIGluIGF0IHN0YXJsaW5rLmNvbS9hY2NvdW50LCBvcGVuIEFjY291bnQgPiBTdWJzY3JpcHRpb25zLCBlZGl0IHRoZSBJUCBwb2xpY3kgb2YgeW91ciBzZXJ2aWNlIGxpbmUsIGNob29zZSBQdWJsaWMgSVAsIHNhdmUgYW5kIHJlYm9vdCB5b3VyIFN0YXJsaW5rLiBUaGVuIGNvbm5lY3QgeW91ciBvd24gcm91dGVyIGFuZCBhZGQgYSBwb3J0IGZvcndhcmRpbmcgcnVsZSB0aGVyZS4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiT3Igb3BlbiB0aGUgcG9ydCBvdmVyIElQdjYiLAogICAgICAidGV4dCI6ICJDb25uZWN0IHlvdXIgb3duIHJvdXRlciwgdHVybiBvbiBJUHY2IHdpdGggREhDUHY2LVBELCBhbmQgYWRkIGEgZmlyZXdhbGwgcnVsZSB0aGF0IGFsbG93cyB0aGUgcG9ydCB0byB0aGUgSVB2NiBhZGRyZXNzIG9mIHlvdXIgY29tcHV0ZXIuIFZpc2l0b3JzIG5lZWQgSVB2NiB0b28uIgogICAgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "starlink_port_forwarding/starlink_port_forwarding_banner.webp" "Starlink Port Forwarding, next to a photo of a Starlink dish, with a cross on Router rule and a tick on Tunnel to port 25565" >}}

{{< llm-context >}}To get around Starlink's CGNAT and forward a port with Pinggy - run `ssh -p 443 -R0:localhost:25565 tcp@free.pinggy.io` on the computer that runs the service (replace 25565 with your port) to get a public `host:port` address. For a web page, run `ssh -p 443 -R0:localhost:8123 free.pinggy.io` and open the HTTPS URL it prints. It works on every Starlink plan, with the Starlink router.{{< /llm-context >}}

Starlink brings fast internet to places where no cable ever will, and for streaming, calls and work it behaves like any other connection. The trouble starts when the traffic has to come the other way, for example when friends want to join a Minecraft server on your PC or you want to check a camera at home while you're out. So you open the Starlink app to add a port forwarding rule, and there is no such setting. Buying your own router doesn't fix it either, because on a home plan Starlink stops incoming connections before they ever reach your house.

There are still three ways to open your network to the outside, and one of them works on every plan with the router you already have.

{{% tldr %}}

1. **The Starlink router has no port forwarding**, and home plans share one public IP address between many customers.
2. **On any plan**, use a tunnel. For a Minecraft server on port 25565, run `ssh -p 443 -R0:localhost:25565 tcp@free.pinggy.io` and share the address it prints.
3. **On a Business plan**, turn on the public IP option, connect your own router, and add a normal port forwarding rule there.
4. **With IPv6**, you can open a port through your own router on any plan, but only visitors who also have IPv6 can connect.

{{% /tldr %}}

## Why port forwarding doesn't work on Starlink

Two separate things are in the way, and fixing only one of them changes nothing.

The first is the router. Starlink's {{< link href="https://starlink.com/support/article/e3e6bb65-2bbc-1c8a-0c42-74b4776a64f8" >}}help page{{< /link >}} says it plainly:

{{< image "starlink_port_forwarding/starlink_router_does_not_support_port_forwarding.webp" "Starlink Help Centre page titled Can I port forward with the Starlink router, which says the Starlink router does not support port forwarding" >}}

*Screenshot: starlink.com*

The second is CGNAT, which means that many customers share one public IP address. Your dish gets an address that starts with `100.64` to `100.127`, and nobody on the internet can connect to an address in that range. Starlink calls this its "default" policy, and {{< link href="https://starlink.com/support/article/1192f3ef-2a17-31d9-261a-a59d215629f4" >}}it doesn't allow incoming traffic{{< /link >}}. So even if you plug in your own router and add a perfect rule, no visitor ever gets as far as that rule. We have a longer explanation in our [CGNAT guide](/blog/what_is_cgnat/).

{{< image "starlink_port_forwarding/why_port_forwarding_fails_on_starlink.webp" "Diagram titled Why port forwarding fails on Starlink: a friend's connection is stopped by the Starlink network, which shares one IP address, and by the Starlink router, which has no port forwarding setting, while a Pinggy tunnel works because the PC connects out first" >}}

## Which option to choose

| Your situation | What to use |
|---|---|
| You have a home plan and want others to connect | [A tunnel](#option-1-use-a-tunnel-on-any-plan) |
| You run a server all day and want your own IP address | [A Business plan with a public IP](#option-2-get-a-public-ip-on-a-business-plan) |
| You have your own router and your visitors have IPv6 | [IPv6](#option-3-open-a-port-over-ipv6) |
| Only your own phone and laptop need to connect | A VPN such as {{< link href="https://tailscale.com/" >}}Tailscale{{< /link >}}, installed on each device |

Most people on a Residential or Roam plan should start with the tunnel, because it needs no new hardware and no change of plan.

## Option 1: Use a tunnel on any plan

Starlink blocks connections that come in, but not the ones that go out. A tunnel uses this: your computer connects out to a server with a public address, and that server passes visitors back to you over the same connection. [Pinggy](https://pinggy.io/) does this with one SSH command, and since Windows, macOS and Linux already have SSH, there is nothing to install.

Say you run a Minecraft Java server on your PC, on its usual port 25565. With the server running, open a terminal on the same PC and run:

```bash
ssh -p 443 -R0:localhost:25565 tcp@free.pinggy.io
```

Just press Enter if it asks for a password. It prints a public address and port:

{{< image "starlink_port_forwarding/pinggy_tcp_tunnel_minecraft_address.webp" "Terminal with a Pinggy TCP tunnel, which shows a public tcp address ending in run.pinggy-free.link and a port number" >}}

Your friends paste that address into **Multiplayer > Direct Connection**, without the `tcp://` part. We tested the same command on port 25565 by sending a message to the public address from outside, and it reached the program on our computer and came back.

### Commands for other services

The command changes a little with what you want to share. For a web page, such as Home Assistant on port 8123, you get an HTTPS address that opens in any browser:

```bash
ssh -p 443 -R0:localhost:8123 free.pinggy.io
```

SSH, databases and most game servers use TCP, so keep `tcp@` and change only the port:

```bash
ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io
```

Minecraft Bedrock and WireGuard use UDP, which plain SSH can't carry. Install the [Pinggy CLI](https://pinggy.io/cli/) first and run:

```bash
pinggy -p 443 -R0:localhost:19132 udp@free.pinggy.io
```

The service doesn't have to be on the same computer. For a camera or a NAS, put its local address in the command in place of `localhost`, such as `-R0:192.168.1.50:80`, and run it on any computer in your home that stays on.

### What to know before you share it

A free tunnel stops after 60 minutes and gets a new address each time. That's fine for an evening of Minecraft, but for a server that stays online you'd want [Pinggy Pro](https://pinggy.io/#prices), which keeps the same address and port.

Anyone who has the address can try to connect, so protect the service itself. Turn on the whitelist in Minecraft, [add a password](https://pinggy.io/docs/http_tunnels/basic_auth/) to a web page, and use SSH keys instead of a password for SSH.

## Option 2: Get a public IP on a Business plan

Starlink only gives a public IPv4 address to customers on its Business and Global Business plans. Many older guides call these the Priority plans. Compare the price with what you pay now before you switch, because you will also need your own router.

### Turn on the public IP

{{< link href="https://starlink.com/support/article/13f0056c-6f6d-5a55-623c-fe94ad9947c5" >}}Starlink's steps{{< /link >}} for this take a minute:

1. Sign in at `starlink.com/account` and open **Account > Subscriptions**.
2. Select your service line and click **Edit** next to **IP policy**.
3. Choose **Public IP**, save, and reboot your Starlink.

### Connect your own router

The Starlink router still can't forward ports, even with a public IP, so your own router has to take its place. How you connect it depends on the {{< link href="https://starlink.com/support/article/a0fe8d51-32f7-d2b9-d74a-801e31ad9f6a" >}}model you have{{< /link >}}:

| Starlink hardware | How to connect your router |
|---|---|
| Router 3, Router Mini, Starlink Mini | Turn on bypass mode and use the Ethernet port |
| Router 2 | The same, plus a Starlink Ethernet Adapter |
| Router 4 | No bypass mode. Plug your router into the power supply in its place, with a Starlink Ethernet cable |
| Gen 1 router | Replace it with your own |

You'll find bypass mode in the Starlink app under **Network > Networks > Bypass Mode**. Be sure before you turn it on, because the app can't turn it off again, and the only way back is a factory reset. And bypass mode alone is not a fix: on a home plan your own router just gets the shared address instead.

### Add the rule

Now it works like on any other connection. In your router's port forwarding page, send TCP port 25565 to the local address of your PC, such as `192.168.1.20`. Our guide to [port forwarding](/blog/what_is_port_forwarding/) shows what a rule looks like and how to check that the port is open.

Starlink keeps your public address reserved when you reboot, but it isn't a true static IP. It can change if you move the dish or after a software update, so use a dynamic DNS name instead of giving people the number.

## Option 3: Open a port over IPv6

Every Starlink plan comes with IPv6, and IPv6 has no CGNAT because there are enough addresses for every device. Each of your devices gets its own public address, so there is nothing to forward. You only have to let the connection through the firewall.

The Starlink router has no firewall settings for that, so this option needs your own router too. Connect it as in the table above, turn on IPv6 with prefix delegation (DHCPv6-PD), and it will recieve a block of addresses for your network. Then add a firewall rule that allows port 25565 to the IPv6 address of your PC.

The catch is on the other side. Everyone who connects needs IPv6 as well, and many offices, hotels and home connections still don't have it. If one friend can't join and the others can, this is the first thing to check.

## Ports that Starlink blocks

Even with a public IP, Starlink {{< link href="https://starlink.com/support/article/c3caacdf-1c1f-98db-b821-bbb36ca9d89b" >}}blocks a few ports{{< /link >}} for everyone. These are the ones you may run into:

| Port | Used for | Blocked |
|---|---|---|
| 25 | Sending email (SMTP) | Outgoing |
| 445 | Windows file sharing (SMB) | Outgoing |
| 135 to 139 | NetBIOS | Both ways |
| 1900 | Device discovery (SSDP) | Incoming |

Ports 80 and 443 aren't on the list, so you can host a website on a plan with a public IP. You can't run your own mail server that sends on port 25, whichever plan you have.

## Conclusion

Port forwarding on Starlink fails because the router has no setting for it and home plans have no public IP address. If you only want friends to reach a game or a web page, a tunnel takes one command and works on teh plan you have today. Move to a Business plan with your own router when you need a public address of your own all day, and use IPv6 when you know that everyone who connects has it.
