---
title: "What Is CGNAT and How to Tell If You're Behind It"
description: "CGNAT means your internet provider shares one public IP address between many homes. Learn what that means in simple words, how to check if you are behind CGNAT in a few minutes, and how to host a game server or reach your devices anyway."
date: 2026-12-17T10:00:00+05:30
lastmod: 2026-12-17T10:00:00+05:30
draft: false
tags: ["CGNAT", "networking", "port forwarding", "NAT", "remote access"]
og_image: "images/what_is_cgnat/what_is_cgnat_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIldoYXQgSXMgQ0dOQVQgYW5kIEhvdyB0byBUZWxsIElmIFlvdSdyZSBCZWhpbmQgSXQiLAogICJkZXNjcmlwdGlvbiI6ICJDR05BVCBtZWFucyB5b3VyIGludGVybmV0IHByb3ZpZGVyIHNoYXJlcyBvbmUgcHVibGljIElQIGFkZHJlc3MgYmV0d2VlbiBtYW55IGhvbWVzLiBMZWFybiB3aGF0IHRoYXQgbWVhbnMgaW4gc2ltcGxlIHdvcmRzLCBob3cgdG8gY2hlY2sgaWYgeW91IGFyZSBiZWhpbmQgQ0dOQVQgaW4gYSBmZXcgbWludXRlcywgYW5kIGhvdyB0byBob3N0IGEgZ2FtZSBzZXJ2ZXIgb3IgcmVhY2ggeW91ciBkZXZpY2VzIGFueXdheS4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvd2hhdF9pc19jZ25hdC93aGF0X2lzX2NnbmF0X2Jhbm5lci53ZWJwIiwKICAiYXV0aG9yIjogeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiB9LAogICJwdWJsaXNoZXIiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTItMTdUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0xN1QxMDowMDowMCswNTozMCIsCiAgIm1haW5FbnRpdHlPZlBhZ2UiOiB7ICJAdHlwZSI6ICJXZWJQYWdlIiwgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL3doYXRfaXNfY2duYXQvIiB9LAogICJhcnRpY2xlU2VjdGlvbiI6ICJOZXR3b3JraW5nIiwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJCZWdpbm5lciIsCiAgImtleXdvcmRzIjogImNnbmF0LCB3aGF0IGlzIGNnbmF0LCBjYXJyaWVyLWdyYWRlIG5hdCwgaG93IHRvIHRlbGwgaWYgeW91IGFyZSBiZWhpbmQgY2duYXQsIGNnbmF0IHBvcnQgZm9yd2FyZGluZywgMTAwLjY0LjAuMC8xMCIsCiAgImFib3V0IjogWwogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJDYXJyaWVyLWdyYWRlIE5BVCIsICJkZXNjcmlwdGlvbiI6ICJBIE5BVCBydW4gYnkgYW4gaW50ZXJuZXQgcHJvdmlkZXIgdGhhdCBzaGFyZXMgb25lIHB1YmxpYyBJUHY0IGFkZHJlc3MgYmV0d2VlbiBtYW55IGN1c3RvbWVycy4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBvcnQgZm9yd2FyZGluZyIsICJkZXNjcmlwdGlvbiI6ICJBIHJvdXRlciBydWxlIHRoYXQgc2VuZHMgaW5jb21pbmcgdHJhZmZpYyBvbiBhIHBvcnQgdG8gb25lIGRldmljZTsgaXQgZG9lcyBub3Qgd29yayBiZWhpbmQgQ0dOQVQuIiB9CiAgXQp9Cjwvc2NyaXB0PgoK"
outputs:
  - HTML
  - AMP
---

{{< image "what_is_cgnat/what_is_cgnat_banner.webp" "What Is CGNAT? An apartment building whose flats share one public IP address, 203.0.113.45, on the way to the internet, with one flat marked as your router at 100.72.14.9" >}}

Most people never think about their IP address. The internet just works: you open websites, watch videos and play online games. Problems start only when you want something at home to be reachable from outside, like a game server, a security camera or a small website.

For example, say you start a Minecraft server on your PC and send your public IP address to a friend. You set up port forwarding on your router for port 25565, but your friend still can't join. Very often the reason is **CGNAT**: your internet provider shares one public IP address between you and many other homes, so connections from outside never reach your router.

In this guide we explain what CGNAT is in simple words, why internet providers use it, and how to check in a few minutes if you are behind it. Then we look at what you can do about it, including a way to run that Minecraft server for your friends without port forwarding.

{{% tldr %}}

1. **CGNAT means your internet provider shares one public IP address** between many customers. Your router gets a private address, not a public one.
2. **Normal internet use still works.** Websites, streaming and video calls are fine, because your devices start those connections.
3. **Connections from outside are blocked**, so port forwarding, game servers and remote access to home devices stop working.
4. **To check, compare two addresses**: the WAN IP on your router and the public IP that a site like WhatIsMyIP shows. If they are different, or the WAN IP is between `100.64.0.0` and `100.127.255.255`, you are behind CGNAT.
5. **You can still host things** by asking your provider for a public IP, by using IPv6, or by using a tunnel that connects outward, such as [Pinggy](https://pinggy.io/).

{{% /tldr %}}

## IP addresses and NAT in simple words

Every device on the internet needs an address, so data can find it. This is the **IP address**. The older and still most common kind, IPv4, looks like `203.0.113.45`. There are only about 4.3 billion IPv4 addresses, and that is not enough for every phone, laptop, TV and smart bulb in the world.

Your home router solves this with **NAT** (Network Address Translation). Your internet provider gives the router one public IP address. Every device in your home gets a private address, like `192.168.1.20`, that works only inside your home. When your laptop opens a website, the router replaces the private address with the public one and remembers which device asked. When the answer comes back, the router sends it to the right device.

So with normal NAT, your whole home shares one public IP address. The public address still belongs to you, though. That is what makes port forwarding possible: you can tell your router "send everything that arrives on port 25565 to my PC".

## What is CGNAT?

**CGNAT** (Carrier-Grade NAT, also called CGN or large-scale NAT) is the same trick, one level higher. It runs inside your internet provider's network instead of in your home.

With CGNAT, your provider does not give your router a public IP address. It gives it another private address, very often one between `100.64.0.0` and `100.127.255.255`. This range is reserved for exactly this job in {{< link href="https://www.rfc-editor.org/rfc/rfc6598.html" >}}RFC 6598{{< /link >}}, and it is called "shared address space". Some providers use other private ranges such as `10.x.x.x` instead. Then a big NAT machine in the provider's network shares one public IP address between many customers.

Now there are two NATs between your PC and the internet: your own router, and the provider's CGNAT.

Think of an apartment building. With normal NAT, your home is a house with its own street address. With CGNAT, your home is one flat in a large building, and the whole building has one street address. Letters you send out still arrive, and the answers come back to your flat. But a stranger who knows only the street address can't find your flat, so they can't send you anything first.

{{< image "what_is_cgnat/how_cgnat_works.webp" "Diagram titled How CGNAT shares one public IP between homes: your PC at 192.168.1.20 connects to your router with the private WAN address 100.72.14.9, which, together with two neighbour routers at 100.72.30.4 and 100.72.51.8, goes through the ISP CGNAT and reaches the internet with one shared public IP, 203.0.113.45" >}}

## Why internet providers use CGNAT

The simple reason is that IPv4 addresses have run out. The organisations that hand out internet addresses gave away their last free IPv4 blocks years ago. Today a provider that needs more IPv4 addresses has to buy them from someone else, and they are expensive. A provider with millions of customers can't give each home its own address, so it shares them.

CGNAT is most common on:

- **Mobile networks.** Almost every 4G and 5G connection, including your phone's hotspot, is behind CGNAT.
- **5G and fixed wireless home internet**, such as T-Mobile Home Internet.
- **Satellite internet.** Starlink's Residential plan uses CGNAT for IPv4. A public IPv4 address is only available on its Priority plans.
- **Some fibre and cable plans**, often from newer providers that started after the free addresses were gone.

The long-term fix is IPv6, which has enough addresses for every device in the world. We explain this in [How IPv6 Solves the NAT Problem](/blog/how_ipv6_solves_the_nat_problem/).

## What CGNAT breaks, and what still works

The rule is simple. **Connections that your devices start still work. Connections that start outside your home do not.**

When your PC opens a website, the connection goes out through your router and through the CGNAT. Both remember it, so the answer finds its way back. That is why browsing, streaming, video calls and most online games work fine behind CGNAT, and why many people never notice it.

Problems start when someone outside wants to connect to you first:

- **Port forwarding on your router does nothing.** We explain why in the next sections.
- **Hosting a game server fails.** Friends can't join your Minecraft server on port 25565, or your server for Valheim or Palworld.
- **Remote access to home devices fails.** You can't reach your security camera, NAS, Plex server, Home Assistant or Raspberry Pi from outside, unless the app has its own cloud relay.
- **Game consoles show a bad NAT type**, such as "Strict" on Xbox or "Type 3" on PlayStation. This can break voice chat and make it harder to join some games.
- **You share a reputation with your neighbours.** If someone else on your shared IP sends spam or attacks a website, sites may block the address or show you extra CAPTCHAs.

## How to tell if you're behind CGNAT

You can check this yourself in a few minutes. You need two addresses: the public IP that the internet sees, and the WAN IP that your router has. Then you compare them.

### Step 1: Find your public IP address

Open a site such as {{< link href="https://www.whatismyip.com/" >}}WhatIsMyIP.com{{< /link >}} or an {{< link href="https://devtoollab.com/tools/ip-address-lookup" >}}IP address lookup tool{{< /link >}} on any device in your home, or search "what is my IP". Write down the IPv4 address it shows.

{{< image "what_is_cgnat/what_is_my_ip.webp" "The WhatIsMyIP.com page showing the public IPv4 address, public IPv6 address, location and internet provider of the current connection" >}}

*Screenshot: WhatIsMyIP.com, with the addresses cut off.*

You can also do it in a terminal. The `-4` asks for the IPv4 address, because on a connection with IPv6 you may get the IPv6 address instead:

```bash
curl -4 ifconfig.me
```

### Step 2: Find your router's WAN IP address

Log in to your router's admin page. The address is usually `192.168.1.1` or `192.168.0.1`, and it is often printed on a sticker on the router. Look for a page called **Status**, **Internet** or **WAN**. It shows the IPv4 address that your provider gave to the router. If your provider gave you an app to manage the router, the same address is often in the app.

### Step 3: Compare the two addresses

| Router WAN IP | What it means |
|---|---|
| The same as your public IP | No CGNAT. Your router has a real public IP, so port forwarding can work. |
| Between `100.64.0.0` and `100.127.255.255` | You are behind CGNAT. |
| Starts with `10.`, `172.16.` to `172.31.`, or `192.168.` | There is another NAT before your router. It may be your provider's CGNAT, or a second router of your own (this is called double NAT). Do step 4 to find out. |

### Step 4: Run a traceroute

A traceroute shows every stop that your data makes on its way to a server. Each stop is called a hop. Look at the first hops: hop 1 is your router, and the next hop is the first device after it.

On Windows, open Command Prompt and run:

```bash
tracert -d -h 4 1.1.1.1
```

On macOS or Linux, run:

```bash
traceroute -n -m 4 1.1.1.1
```

Here is what it can look like behind CGNAT:

```
traceroute to 1.1.1.1 (1.1.1.1), 4 hops max, 40 byte packets
 1  192.168.1.1  3.784 ms  2.114 ms  2.003 ms
 2  100.72.0.1  7.807 ms  8.212 ms  7.950 ms
 3  10.118.4.9  10.385 ms  9.877 ms  10.012 ms
 4  203.0.113.1  9.929 ms  10.231 ms  9.804 ms
```

Hop 1 is the home router. Hop 2 is in the `100.64.0.0` to `100.127.255.255` range, so the next device after the router is the provider's CGNAT. If the hop after your router is a `10.x` or `172.16.x` address and you have only one router, it is very likely your provider's NAT too. If it is a public address, you are not behind CGNAT.

If you are still not sure, ask your provider's support: "Is my connection behind CGNAT, and can I get a public IPv4 address?" They are used to teh question.

## Can you use port forwarding behind CGNAT?

No, not on your own. Port forwarding is a rule in your router: "when something arrives on port 25565, send it to my PC". But your friend's connection never arrives at your router.

Your friend connects to your public IP, `203.0.113.45`. That address belongs to the provider's CGNAT, not to your router. The CGNAT has no rule for port 25565, and it doesn't know which of its many customers should recieve the connection, so it drops it. Your router's rule is never used.

Only your provider could open a port on that shared address, and almost no provider does this for home customers.

{{< image "what_is_cgnat/cgnat_port_forwarding_vs_tunnel.webp" "Diagram titled Why port forwarding fails behind CGNAT: on the left, a friend connecting to 203.0.113.45:25565 is dropped at the ISP CGNAT and the router rule is never used; on the right, the PC running the Minecraft server opens an outgoing connection through the router and CGNAT to Pinggy, and the friend connects to Pinggy instead" >}}

## What you can do about CGNAT

You can't turn CGNAT off yourself, but you have good options. Which one is best depends on your provider and on what you want to reach.

### Ask your provider for a public IP address

This is the simplest fix if your provider offers it. Some providers move you out of CGNAT for free if you ask support. Others sell a public or static IP address as a paid extra. Satellite and mobile providers often don't offer it on home plans at all. Once you have a public IP, normal port forwarding works again. Our guide [How to Set Up Port Forwarding, Even Behind CGNAT](/blog/how_to_set_up_port_forwarding_even_behind_cgnat/) shows how.

### Use IPv6

Many providers that use CGNAT for IPv4 also give you IPv6, and IPv6 has no NAT. Each device can get its own public IPv6 address. You still have to allow the port in your router's IPv6 firewall. The bigger problem is the other side: your friend's network and the networks of hotels, offices and some mobile operators may not have IPv6, and then they can't connect.

### Use a tunnel

A tunnel turns the problem around. CGNAT blocks connections from outside, but it allows connections that start from your home. So a small program on your PC opens a connection out to a tunnel service, which gives you a public address. When your friend connects to that address, the service sends the data back to your PC through the connection that is already open. Nothing needs to change on your router or at your provider.

With [Pinggy](https://pinggy.io/), this is one command. For the Minecraft server on port 25565, start a TCP tunnel:

```bash
ssh -p 443 -R0:localhost:25565 tcp@free.pinggy.io
```

Pinggy prints a public address like `tcp://abcde-203-0-113-7.run.pinggy-free.link:42195`. Your friends open Minecraft, go to **Multiplayer** -> **Add Server**, and enter the address without `tcp://`: `abcde-203-0-113-7.run.pinggy-free.link:42195`.

{{< image "what_is_cgnat/pinggy_tcp_tunnel_minecraft_address.webp" "Terminal output of a free Pinggy TCP tunnel showing the 60 minute expiry note and the public tcp:// address with port 46817" >}}

*The address that Pinggy prints for a TCP tunnel. Part of the address is blurred.*

A free tunnel runs for 60 minutes, and you get a new address each time you start it. [Pinggy Pro](https://pinggy.io/#prices) keeps the same address and has no time limit. The same idea works for other things at home. For a website or a web app, run an HTTP tunnel such as `ssh -p 443 -R0:localhost:8080 free.pinggy.io`. For a Raspberry Pi, see [How to Access Your Home Server or Raspberry Pi When Your ISP Uses CGNAT](/blog/access_home_server_raspberry_pi_behind_cgnat/), and for Home Assistant, see [Remote Access to Home Assistant Behind CGNAT](/blog/remote_access_smart_home_apps_behind_cgnat/). More about the Minecraft setup is in [Minecraft Port Forwarding](/blog/minecraft_port_forwarding/).

### Other options

- **A VPN with port forwarding.** Some paid VPN services can forward a port to you. All your traffic then goes through the VPN.
- **Your own server in the cloud.** You can rent a small VPS with a public IP and build your own tunnel to it. You get full control, but you also have to set it up, secure it and pay for it every month.

## Conclusion

CGNAT means your internet provider shares one public IP address between many homes, so connections from outside can't reach you, and port forwarding on your router does nothing. You can check it in a few minutes by comparing your router's WAN IP with your public IP. If you are behind it, ask your provider for a public IP, or use IPv6 or an outgoing tunnel to make your server reachable again.
