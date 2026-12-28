---
title: "What Is Port Forwarding and Is It Safe?"
description: "Port forwarding lets people on the internet reach one device in your home, such as a game server or a photo app. Learn how it works in simple words, when it is safe, what you should never forward, and how to share an app without opening a port."
date: 2026-12-26T10:00:00+05:30
lastmod: 2026-12-26T10:00:00+05:30
draft: false
tags: ["port forwarding", "networking", "security", "remote access", "NAT"]
og_image: "images/what_is_port_forwarding/what_is_port_forwarding_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIldoYXQgSXMgUG9ydCBGb3J3YXJkaW5nIGFuZCBJcyBJdCBTYWZlPyIsCiAgImRlc2NyaXB0aW9uIjogIlBvcnQgZm9yd2FyZGluZyBsZXRzIHBlb3BsZSBvbiB0aGUgaW50ZXJuZXQgcmVhY2ggb25lIGRldmljZSBpbiB5b3VyIGhvbWUsIHN1Y2ggYXMgYSBnYW1lIHNlcnZlciBvciBhIHBob3RvIGFwcC4gTGVhcm4gaG93IGl0IHdvcmtzIGluIHNpbXBsZSB3b3Jkcywgd2hlbiBpdCBpcyBzYWZlLCB3aGF0IHlvdSBzaG91bGQgbmV2ZXIgZm9yd2FyZCwgYW5kIGhvdyB0byBzaGFyZSBhbiBhcHAgd2l0aG91dCBvcGVuaW5nIGEgcG9ydC4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvd2hhdF9pc19wb3J0X2ZvcndhcmRpbmcvd2hhdF9pc19wb3J0X2ZvcndhcmRpbmdfYmFubmVyLndlYnAiLAogICJhdXRob3IiOiB7CiAgICAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwKICAgICJuYW1lIjogIlBpbmdneSIKICB9LAogICJwdWJsaXNoZXIiOiB7CiAgICAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwKICAgICJuYW1lIjogIlBpbmdneSIsCiAgICAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIgogIH0sCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0xMi0yNlQxMDowMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTI2VDEwOjAwOjAwKzA1OjMwIiwKICAibWFpbkVudGl0eU9mUGFnZSI6IHsKICAgICJAdHlwZSI6ICJXZWJQYWdlIiwKICAgICJAaWQiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vYmxvZy93aGF0X2lzX3BvcnRfZm9yd2FyZGluZy8iCiAgfSwKICAiYXJ0aWNsZVNlY3Rpb24iOiAiTmV0d29ya2luZyIsCiAgInByb2ZpY2llbmN5TGV2ZWwiOiAiQmVnaW5uZXIiLAogICJrZXl3b3JkcyI6ICJ3aGF0IGlzIHBvcnQgZm9yd2FyZGluZywgaXMgcG9ydCBmb3J3YXJkaW5nIHNhZmUsIGhvdyBkb2VzIHBvcnQgZm9yd2FyZGluZyB3b3JrLCB3aGF0IGRvZXMgcG9ydCBmb3J3YXJkaW5nIGRvLCBwb3J0IGZvcndhcmRpbmcgcmlza3MiLAogICJhYm91dCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIlRoaW5nIiwKICAgICAgIm5hbWUiOiAiUG9ydCBmb3J3YXJkaW5nIiwKICAgICAgImRlc2NyaXB0aW9uIjogIkEgcm91dGVyIHJ1bGUgdGhhdCBzZW5kcyBpbmNvbWluZyBjb25uZWN0aW9ucyBvbiBvbmUgcG9ydCB0byBvbmUgZGV2aWNlIGluIHRoZSBob21lIG5ldHdvcmsuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIlRoaW5nIiwKICAgICAgIm5hbWUiOiAiVVBuUCIsCiAgICAgICJkZXNjcmlwdGlvbiI6ICJBIHJvdXRlciBmZWF0dXJlIHRoYXQgbGV0cyBkZXZpY2VzIGluIHRoZSBob21lIG9wZW4gcG9ydHMgYnkgdGhlbXNlbHZlcy4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "what_is_port_forwarding/what_is_port_forwarding_banner.webp" "What Is Port Forwarding and Is It Safe? Next to the title, a real router form with a rule that sends port 2283 to the device at 192.168.1.50" >}}

Your home router blocks connections from the internet by default, which is why you can browse any site you like from your laptop while nobody outside can reach something running on it. Most of the time that's exactly what you want.

Sooner or later though, you want to let someone in. Suppose you keep your family photos in {{< link href="https://immich.app/" >}}Immich{{< /link >}}, a free photo app, on a PC at home, and your sister in another city wants to see them. **Port forwarding** is the old way to make that work: one rule in your router that sends outside visitors to one device in the house.

Below we'll walk through how the rule works, what it actually exposes, and the cases where you shouldn't open a port at all.

{{% tldr %}}

1. **Port forwarding is a rule in your router.** It says "when a connection arrives on this port, send it to this device".
2. **It is as safe as the app behind the port.** The rule opens one port on one device, but the whole internet can reach it, not only the person you invited.
3. **A game server is usually fine** if you keep it updated and turn on the whitelist. A web app also needs HTTPS and a strong password.
4. **Never forward** Windows Remote Desktop, file sharing, security cameras, or the admin page of a router or NAS.
5. **You can share an app without opening a port**, with a VPN for your own devices or a tunnel such as [Pinggy](https://pinggy.io/) for other people.

{{% /tldr %}}

## What port forwarding actually does

Port forwarding is a single rule that tells your router where to send a connection coming from outside. Without it the router has no idea which device should get the connection, so it drops it. That's the whole feature.

Two terms do most of the work here:

- An **IP address** is a street address. Your internet provider hands your router one public address, such as `203.0.113.45`, and the whole house shares it. Inside the house each device gets its own private address, `192.168.1.50` for the PC in our example.
- A **port** is a number that picks out the app. Websites use 443, a Minecraft server uses 25565, and Immich uses 2283.

The usual comparison is a hotel with one phone number. A call comes in and the front desk answers; with no instructions, the call goes no further. Port forwarding is the note at the desk that says "calls for 2283 go to room 50".

## Following one visit through the router

Here's one visit from your sister's laptop to that PC, step by step:

1. She opens `http://203.0.113.45:2283` in her browser. The number after the colon is the port.
2. The connection lands on your router, because the router holds the public address.
3. The router checks its list of rules and finds the one for port 2283.
4. It passes the connection to `192.168.1.50`, the PC where Immich is listening.
5. Immich sends the photos back, and the router relays them to her laptop.

If she tries port 8080 instead, there's no matching rule, so the connection is dropped. Your TV, your phone and everything else in the house stay invisible.

{{< image "what_is_port_forwarding/how_port_forwarding_works.webp" "Diagram titled How port forwarding reaches one device at home: a visitor connects to 203.0.113.45 on port 2283, the router has a rule for that port and sends the connection to the PC running Immich at 192.168.1.50, while a connection on port 8080 is dropped and the TV and phone stay hidden" >}}

### What a rule looks like in your router

You add the rule from your router's admin page. On a TP-Link router the form looks like this when filled in for our example:

{{< image "what_is_port_forwarding/router_port_forwarding_form.webp" "The Add a Port Forwarding Entry form on a TP-Link BE3500 router, with service name Immich photos, device IP address 192.168.1.50, external port 2283, internal port 2283 and protocol TCP" >}}

*Screenshot: {{< link href="https://emulator.tp-link.com/BE3500/index.html" >}}TP-Link's online demo{{< /link >}} of the BE3500 router.*

- **Device IP address** is the private address of the PC running the app.
- **External port** is the port people outside connect to.
- **Internal port** is the port the app uses on your PC. It's usualy the same number.
- **Protocol** is TCP or UDP, and the app's documentation tells you which. Web apps use TCP; plenty of games use UDP.

Other routers call the same page **Virtual Server**, **Port Mapping** or plain **NAT**. Our guide [How to Set Up Port Forwarding](/blog/how_to_set_up_port_forwarding_even_behind_cgnat/) has the steps.

Watch out for one practical trap: both addresses can change, and when they do the rule stops working. If your PC moves from `192.168.1.50` to `192.168.1.51` after a reboot, the rule for 2283 now points at nothing. To keep the private address pinned, find **Address Reservation** in the router and reserve it for your PC. Your public address is harder to pin down, but a dynamic DNS service like Duck DNS or No-IP gives you a name that follows whatever address your provider hands out today.

## When you actually need it

Port forwarding earns its place whenever someone outside has to start the connection. The common cases are hosting a game server for friends, such as [Minecraft](/blog/minecraft_port_forwarding/); checking your photos, films or files while away from home; reaching a computer or a Raspberry Pi back at the house; and running a small website from your own PC.

You don't need it for browsing, streaming, video calls or joining someone else's game server, because your device starts those connections itself. And despite what a few people seem to believe, it does nothing for your internet speed.

Sometimes a rule is configured correctly and still does nothing. The usual culprit is your provider sharing one public address across many homes, so the connection never reaches your router in the first place. [What Is CGNAT and How to Tell If You're Behind It](/blog/what_is_cgnat/) explains how to check for that.

## Is port forwarding safe?

**Port forwarding is as safe as the app behind the port.** The rule opens one port to one device and leaves everything else closed, which sounds narrow. But that port is open to everyone on the internet, not only to your sister, so the real question is what a stranger can do once they reach the app.

### Bots will find the port on their own

You never have to share your address for this to happen. Bots march across every address on the internet, one after another. {{< link href="https://zmap.io/" >}}ZMap{{< /link >}}, a free scanning tool built for researchers, can check one port on every public IPv4 address in under 45 minutes on a fast connection.

Once bots find something to log in to, they don't give up. APNIC, the organisation that manages IP addresses across Asia and the Pacific, runs fake servers just to watch them work. In one week, 6,637 addresses made {{< link href="https://blog.apnic.net/2026/10/26/one-week-on-the-apnic-honeynet-99000-ip-addresses-and-173-million-events/" >}}25.6 million connection attempts{{< /link >}} to its fake Windows Remote Desktop.

### Where it goes wrong

Finding the port isn't the same as getting in. Bots get through when the app has one of these holes:

- **A weak password.** Palo Alto Networks exposed 320 test servers with easy passwords, and {{< link href="https://unit42.paloaltonetworks.com/exposed-services-public-clouds/" >}}80% of them were broken into within 24 hours{{< /link >}}.
- **Old software.** DeadBolt ransomware encrypted files on {{< link href="https://www.qnap.com/en-uk/security-news/2022/take-immediate-actions-to-stop-your-nas-from-exposing-to-the-internet-and-update-qts-to-the-latest-available-version-fight-against-ransomware-together" >}}QNAP storage devices{{< /link >}} exposed to the internet, and QNAP told owners to update straight away and turn off port forwarding.
- **No encryption.** If the address starts with `http://`, anyone on the same network as your visitor can read the password as it goes past.

That last hole is why our example still isn't safe. Immich's own docs say it plainly: {{< link href="https://docs.immich.app/guides/remote-access/" >}}"Never forward port 2283 directly to the internet without additional configuration."{{< /link >}} The app wants HTTPS in front of it first, and the docs walk through the reverse proxy setups they support.

And if someone does get into the app, they're now standing on a device inside your home, on the same private network as your other machines. That's why an admin panel behind a weak password is so much worse than a photo page.

{{< image "what_is_port_forwarding/open_port_risks.webp" "Diagram titled What happens after you open a port: bots scan every address, find the open port, then try easy passwords and known bugs. With a strong password and updates they move on, and with an easy password or old software they get into the app" >}}

### What is safe to forward and what isn't

| App or device | Is it safe to forward? |
|---|---|
| Game server, such as Minecraft on port 25565 | **Yes, with care.** Turn on the whitelist, so only your friends can join, and keep the server updated. |
| Web app with a login, such as Immich | **Only with HTTPS.** It also needs a strong password and regular updates. |
| SSH on port 22 | **Only with keys.** Turn off password login, because bots guess passwords all day. |
| NAS admin page | **No.** QNAP tells its users to {{< link href="https://www.qnap.com/en/how-to/faq/article/what-is-the-best-practice-for-enhancing-nas-security" >}}turn off port forwarding{{< /link >}} for it. |
| Security camera or video recorder | **No.** Many get few updates and still use the default password. |
| Windows Remote Desktop, port 3389 | **No.** It was the most attacked service on APNIC's fake remote access servers. |
| Windows file sharing, port 445 | **No.** Microsoft says to {{< link href="https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-secure-traffic" >}}block this port from the internet{{< /link >}}. |
| Router admin page | **No.** Anyone who gets in controls your whole network. |

For everything marked "No", reach for a VPN instead. That's covered below.

### Ports that open without asking you

Most home routers ship with a feature called **UPnP**, which lets apps and devices in your house open ports by themselves. It's handy for game consoles, but a badly made camera or a piece of malware on your PC can use the same door, and you might never notice.

The US cyber security agency CISA says to {{< link href="https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5" >}}turn UPnP off{{< /link >}}. If a new device needs it during setup, switch it off again afterwards. Your router probably has a page listing the ports opened this way:

{{< image "what_is_port_forwarding/router_upnp_page.webp" "The UPnP page on a TP-Link BE3500 router with the UPnP switch turned on and a UPnP Client List of two devices with their internal and external ports" >}}

*Screenshot: {{< link href="https://emulator.tp-link.com/BE3500/index.html" >}}TP-Link's online demo{{< /link >}} of the BE3500 router, with sample devices.*

## How to lower the risk

If you've decided to forward a port anyway, these steps take away most of the danger:

1. **Forward one port to one device.** Don't open a range, and stay away from the **DMZ** setting, which sends every port to one device.
2. **Update the app and the router.** Automatic updates if they exist.
3. **Use a long password you don't use anywhere else**, and turn on two-step login where the app offers it.
4. **Put HTTPS in front of a web app.** A reverse proxy such as {{< link href="https://caddyserver.com/" >}}Caddy{{< /link >}} sits between the internet and the app and fetches the certificate for you.
5. **Turn off UPnP**, so nothing opens a port behind your back.
6. **Delete the rule when you're done.** Skim the list a few times a year; old rules are easy to forget.

You may have read that you should move the external port, say from 2283 to 48213. That hides the app from the dumbest bots, but others scan every port. As an extra step it's harmless; as a replacement for a good password, it's useless.

## How to check whether a port is open

Test from outside your home, becuase many routers won't let you reach your own public address from inside. Quickest way: turn off Wi-Fi on your phone, open `http://203.0.113.45:2283` over mobile data with your own public address, and see whether Immich loads.

From a computer on a different network, for example a friend's house or a cheap VPS, run one of these against that same address and port 2283:

```bash
nc -vz -G 5 203.0.113.45 2283              # macOS
nc -vz -w 5 203.0.113.45 2283              # Linux
Test-NetConnection 203.0.113.45 -Port 2283 # Windows PowerShell
```

On macOS and Linux the last words of the reply tell you what's happening:

| Answer | What it means |
|---|---|
| succeeded | The port is open. |
| Connection refused | The connection arrived, but no app is listening. Check that the app is running. |
| Operation timed out | Nothing answered. The rule is missing, a firewall blocks the port, or you are behind CGNAT. |

If a port is open and you don't know why, check the port forwarding list and the UPnP list in your router.

## How to share an app without port forwarding

Plenty of the time you don't need an open port at all. Which approach fits depends on who has to connect.

### Use a VPN for your own devices

A VPN puts your phone or laptop onto your home network even when you're far away. Only devices you've added can connect, so strangers never even see the login page of your app. For Remote Desktop, cameras and a NAS, this is the right choice.

WireGuard is a solid free VPN. It needs one forwarded port, but that one is fine to open because WireGuard {{< link href="https://www.wireguard.com/protocol/" >}}doesn't answer anyone{{< /link >}} without the right key. Tailscale is easier to set up and usually needs no open port at all. For more options, see [Top 5 Best Self-Hosted VPNs](/blog/top_5_best_self_hosted_vpns/).

### Use a tunnel to share with other people

Your sister probably doesn't want to install a VPN just to look at photos. With a tunnel, she opens a link.

A small program on your PC connects out to the tunnel service, and the service hands you a public address. Visitors go to that address, and their traffic travels back down the connection your PC already opened. Nothing changes on your router.

With [Pinggy](https://pinggy.io/) that's one command. For Immich on port 2283, run this on your PC and pick your own password:

```bash
ssh -p 443 -R0:localhost:2283 -t free.pinggy.io b:family:choose-a-long-password
```

Pinggy prints a public address like `https://abcde-203-0-113-7.run.pinggy-free.link`. Send that to your sister along with the user name `family` and the password.

{{< image "what_is_port_forwarding/pinggy_http_tunnel_output.webp" "Terminal output of a free Pinggy tunnel with the 60 minute notice and two public https addresses, partly blurred" >}}

*The addresses that Pinggy prints for a web app. Part of each address is blurred.*

This fixes both problems from our example. The address uses HTTPS, so nobody on her network can read the password, and the `b:` part puts a [password prompt](https://pinggy.io/docs/http_tunnels/basic_auth/) in front of Immich before the app opens. We tried it with a small test page on port 2283, and it opened only with the right password.

A tunnel still makes the app public, so keep the app updated and use a strong password here too. A free tunnel runs for 60 minutes and gets a new address each time, and your sister sees a [notice page](https://pinggy.io/docs/http_tunnels/screening/) from Pinggy the first time she opens the link. [Pinggy Pro](https://pinggy.io/#prices) keeps the same address, with no time limit and no notice page.

## Conclusion

Before you touch the rule list, check what the app behind the port actually is: if it's an admin panel, Remote Desktop or a camera, stop and use a VPN. If it's a game server or a web app you're prepared to keep patched and behind HTTPS, forward the one port, test it from mobile data the way we did above, and delete the rule when you no longer need it. And if all you wanted was to show someone some photos, a tunnel gets there in a single command without opening anything on the router.
