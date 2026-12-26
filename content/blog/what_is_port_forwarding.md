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

Your home router keeps strangers out. You can open any website from your laptop, but nobody on the internet can open something on your laptop. Most of the time, that is exactly what you want.

Then one day you want to let someone in. For example, say you keep your family photos in {{< link href="https://immich.app/" >}}Immich{{< /link >}}, a free photo app, on a PC at home. Your sister lives in another city and wants to see them. **Port forwarding** is the classic way to do this. It is a rule in your router that sends visitors to one device in your home.

In this guide we explain how port forwarding works in simple words. Then we answer the bigger question, whether it is safe, and look at ways to share an app without it.

{{% tldr %}}

1. **Port forwarding is a rule in your router.** It says "when a connection arrives on this port, send it to this device".
2. **It is as safe as the app behind the port.** The rule opens one port to one device, but anyone on the internet can reach that port, not only the person you invited.
3. **A game server is usually fine** if you keep it updated and use a whitelist. A web app also needs HTTPS and a strong password.
4. **Never forward** Windows Remote Desktop, file sharing, security cameras, or the admin page of a router or NAS.
5. **You can share an app without opening a port**, with a VPN for your own devices or a tunnel such as [Pinggy](https://pinggy.io/) for other people.

{{% /tldr %}}

## What is port forwarding?

Port forwarding is a rule that tells your router where to send a connection that comes from outside. Without a rule, the router doesn't know which device should get the connection, so it drops it.

Two terms help here:

- An **IP address** is like a street address. Your internet provider gives your router one public address, such as `203.0.113.45`, and your whole home shares it. Inside your home, each device has its own private address, such as `192.168.1.50` for your PC.
- A **port** is a number that shows which app a connection is for. Websites use port 443, a Minecraft server uses port 25565, and Immich uses port 2283.

Think of a hotel with one phone number. When someone calls, the front desk answers. If the desk has no instructions, the call goes no further. Port forwarding is a note at the front desk that says "calls for 2283 go to room 50".

## How does port forwarding work?

Let's follow one visit from your sister's laptop to your PC.

1. Your sister opens `http://203.0.113.45:2283` in her browser. The number after the colon is the port.
2. The connection arrives at your router, because the router has that public address.
3. The router looks at its list of rules and finds one for port 2283.
4. It sends the connection to your PC at `192.168.1.50`, where Immich is running.
5. Immich answers, and the router sends the photos back to your sister.

If she tries port 8080 instead, the router finds no rule and drops the connection. Your TV, your phone and your other devices stay hidden.

{{< image "what_is_port_forwarding/how_port_forwarding_works.webp" "Diagram titled How port forwarding reaches one device at home: a visitor connects to 203.0.113.45 on port 2283, the router has a rule for that port and sends the connection to the PC running Immich at 192.168.1.50, while a connection on port 8080 is dropped and the TV and phone stay hidden" >}}

### What a port forwarding rule looks like

You create the rule on your router's admin page. Here is the form on a TP-Link router, filled in for our example:

{{< image "what_is_port_forwarding/router_port_forwarding_form.webp" "The Add a Port Forwarding Entry form on a TP-Link BE3500 router, with service name Immich photos, device IP address 192.168.1.50, external port 2283, internal port 2283 and protocol TCP" >}}

*Screenshot: {{< link href="https://emulator.tp-link.com/BE3500/index.html" >}}TP-Link's online demo{{< /link >}} of the BE3500 router.*

- **Device IP address** is the private address of the PC that runs the app.
- **External port** is the port that people outside connect to.
- **Internal port** is the port that the app uses on your PC. It is usualy the same number.
- **Protocol** is TCP or UDP. The app's documentation tells you which one. Web apps use TCP, and many games use UDP.

Other routers may call this page **Virtual Server**, **Port Mapping** or **NAT**. Our guide [How to Set Up Port Forwarding](/blog/how_to_set_up_port_forwarding_even_behind_cgnat/) shows the steps.

Both addresses can change, and then the rule stops working. To keep the private address, look for **Address Reservation** in your router and reserve it for your PC. For the public address, a dynamic DNS service gives you a name that always points to your current address.

## What is port forwarding used for?

You need port forwarding when someone outside has to start the connection. Common examples are:

- hosting a game server for your friends, such as [Minecraft](/blog/minecraft_port_forwarding/)
- opening your photos, films or files when you are away from home
- connecting to a computer or a Raspberry Pi at home
- running a small website from your own PC

You don't need it for browsing, streaming, video calls or joining someone else's game server, because your own device starts those connections. It also doesn't make your internet faster.

Sometimes a rule is correct and still does nothing. A common reason is that your provider shares one public address between many homes, so the connection never reaches your router. We explain how to check this in [What Is CGNAT and How to Tell If You're Behind It](/blog/what_is_cgnat/).

## Is port forwarding safe?

**Port forwarding is as safe as the app behind the port.** The rule opens one port to one device, and everything else stays closed. But the port is open to everyone on the internet, not only to your sister. So the real question is what a stranger can do when they reach that app.

### Strangers will find the open port

You don't have to share your address with anyone for this to happen. Bots try every address on the internet, one after another. {{< link href="https://zmap.io/" >}}ZMap{{< /link >}}, a free tool for researchers, can check one port on every public IPv4 address in under 45 minutes on a fast connection.

And when bots find something to log in to, they keep trying. APNIC, the organisation that manages IP addresses in Asia and the Pacific, runs fake servers to watch them. In one week, 6,637 addresses made {{< link href="https://blog.apnic.net/2026/10/26/one-week-on-the-apnic-honeynet-99000-ip-addresses-and-173-million-events/" >}}25.6 million connection attempts{{< /link >}} to its fake Windows Remote Desktop.

### What can go wrong

Finding the port is not the same as getting in. Bots get in when the app has one of these problems:

- **A weak password.** Palo Alto Networks put 320 test servers with some easy passwords on the internet, and {{< link href="https://unit42.paloaltonetworks.com/exposed-services-public-clouds/" >}}80% of them were broken into within 24 hours{{< /link >}}.
- **Old software.** Ransomware called DeadBolt locked the files on {{< link href="https://www.qnap.com/en-uk/security-news/2022/take-immediate-actions-to-stop-your-nas-from-exposing-to-the-internet-and-update-qts-to-the-latest-available-version-fight-against-ransomware-together" >}}QNAP storage devices{{< /link >}} that were open to the internet. QNAP asked every owner to update right away and turn off port forwarding.
- **No encryption.** If the address starts with `http://`, someone on the same network as your visitor can read the password.

The last problem is why our example isn't safe yet. Immich's own documentation says: {{< link href="https://docs.immich.app/guides/remote-access/" >}}"Never forward port 2283 directly to the internet without additional configuration."{{< /link >}} The app needs HTTPS in front of it first.

There is one more thing to know. If someone breaks into the app, they are now on a device inside your home, and from there they can try to reach your other devices.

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

For everything marked "No", use a VPN. We come to that below.

### Ports that open without asking you

Most home routers have a feature called **UPnP**. It lets apps and devices in your home open ports by themselves. This is handy for game consoles, but a badly made camera or a virus on your PC can use it too, and you may never notice.

The US cyber security agency CISA says to {{< link href="https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5" >}}turn UPnP off{{< /link >}}. If a new device needs it for the setup, turn it off again afterwards. Your router usually has a page that shows which ports are open this way:

{{< image "what_is_port_forwarding/router_upnp_page.webp" "The UPnP page on a TP-Link BE3500 router with the UPnP switch turned on and a UPnP Client List of two devices with their internal and external ports" >}}

*Screenshot: {{< link href="https://emulator.tp-link.com/BE3500/index.html" >}}TP-Link's online demo{{< /link >}} of the BE3500 router, with sample devices.*

## How to make port forwarding safer

If you decide to forward a port, these steps remove most of the risk:

1. **Forward one port to one device.** Don't open a range of ports, and don't use the **DMZ** setting. DMZ sends every port to one device.
2. **Update the app and the router.** Turn on automatic updates if you can.
3. **Use a long password that you don't use anywhere else.** Turn on two-step login if the app has it.
4. **Put HTTPS in front of a web app.** A reverse proxy such as {{< link href="https://caddyserver.com/" >}}Caddy{{< /link >}} sits between the internet and the app, and gets the certificate for you.
5. **Turn off UPnP**, so that nothing else opens a port.
6. **Delete the rule when you no longer need it.** Look at the list a few times a year, because old rules are easy to forget.

You may read that you should change the external port, for example from 2283 to 48213. This hides the app from the simplest bots, but others check every port. It is fine as an extra step, but it doesn't replace a good password.

## How to check if a port is open

Test from outside your home, becuase many routers don't let you open your own public address from inside. The easiest way is to turn off Wi-Fi on your phone and open `http://203.0.113.45:2283` over mobile data, with your own public address.

From a computer on another network, you can run one of these commands:

```bash
nc -vz -G 5 203.0.113.45 2283              # macOS
nc -vz -w 5 203.0.113.45 2283              # Linux
Test-NetConnection 203.0.113.45 -Port 2283 # Windows PowerShell
```

On macOS and Linux, the last words of the answer tell you what is happening:

| Answer | What it means |
|---|---|
| succeeded | The port is open. |
| Connection refused | The connection arrived, but no app is listening. Check that the app is running. |
| Operation timed out | Nothing answered. The rule is missing, a firewall blocks the port, or you are behind CGNAT. |

If a port is open and you don't know why, look at the port forwarding list and the UPnP list in your router.

## How to share an app without port forwarding

Often you don't need an open port at all. Which way is better depends on who needs to connect.

### Use a VPN for your own devices

A VPN puts your phone or laptop on your home network, even when you are far away. Only devices that you have added can connect, so strangers never see the login page of your app. This is the right choice for Remote Desktop, cameras and your NAS.

WireGuard is a good free VPN. It needs one forwarded port, but this one is fine to open, because WireGuard {{< link href="https://www.wireguard.com/protocol/" >}}doesn't answer anyone{{< /link >}} without the right key. Tailscale is easier to set up and usually needs no open port. For more VPNs that you can run yourself, see [Top 5 Best Self-Hosted VPNs](/blog/top_5_best_self_hosted_vpns/).

### Use a tunnel to share with other people

Your sister may not want to install a VPN only to look at photos. With a tunnel, she just opens a link.

A small program on your PC connects out to the tunnel service, and the service gives you a public address. Visitors go to that address, and their traffic comes back to your PC through the connection that is already open. You don't change anything on your router.

With [Pinggy](https://pinggy.io/) this is one command. For Immich on port 2283, run this on your PC and choose your own password:

```bash
ssh -p 443 -R0:localhost:2283 -t free.pinggy.io b:family:choose-a-long-password
```

Pinggy prints a public address like `https://abcde-203-0-113-7.run.pinggy-free.link`. Send it to your sister together with the user name `family` and the password.

{{< image "what_is_port_forwarding/pinggy_http_tunnel_output.webp" "Terminal output of a free Pinggy tunnel with the 60 minute notice and two public https addresses, partly blurred" >}}

*The addresses that Pinggy prints for a web app. Part of each address is blurred.*

This fixes two problems from our example. The address uses HTTPS, so nobody on her network can read the password. The `b:` part adds a [password prompt](https://pinggy.io/docs/http_tunnels/basic_auth/) before Immich opens. We tried this with a small test page on port 2283, and it opened only with the right password.

A tunnel still makes the app public, so keep the app updated and use a strong password here too. A free tunnel runs for 60 minutes and gets a new address each time, and your sister sees a [notice page](https://pinggy.io/docs/http_tunnels/screening/) from Pinggy the first time she opens the link. [Pinggy Pro](https://pinggy.io/#prices) keeps the same address, with no time limit and no notice page.

## Conclusion

Port forwarding sends visitors from the internet to one device in your home, and it is as safe as the app behind the port. Use it for a game server or a well-protected web app, and close the port when you are done. For everything else, use a VPN for your own devices or a tunnel to share with other people.
