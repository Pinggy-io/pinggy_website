---
title: "How IPv6 Solves the NAT Problem"
description: "IPv6 gives every device its own public address, so a home or office network no longer has to hide behind NAT. This guide explains why NAT exists, what it breaks, how IPv6 fixes it, and how to turn on and test IPv6 on your own network."
date: 2025-12-15T10:00:00+00:00
lastmod: 2026-12-10T10:00:00+00:00
draft: false
og_image: "images/how_ipv6_solves_the_nat_problem/how_ipv6_solves_the_nat_problem_banner.webp"
tags: ["IPv6", "NAT", "networking", "peer-to-peer", "iot"]
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IElQdjYgU29sdmVzIHRoZSBOQVQgUHJvYmxlbSIsCiAgImRlc2NyaXB0aW9uIjogIklQdjYgZ2l2ZXMgZXZlcnkgZGV2aWNlIGl0cyBvd24gcHVibGljIGFkZHJlc3MsIHNvIGEgaG9tZSBvciBvZmZpY2UgbmV0d29yayBubyBsb25nZXIgaGFzIHRvIGhpZGUgYmVoaW5kIE5BVC4gVGhpcyBndWlkZSBleHBsYWlucyB3aHkgTkFUIGV4aXN0cywgd2hhdCBpdCBicmVha3MsIGhvdyBJUHY2IGZpeGVzIGl0LCBhbmQgaG93IHRvIHR1cm4gb24gYW5kIHRlc3QgSVB2NiBvbiB5b3VyIG93biBuZXR3b3JrLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9ob3dfaXB2Nl9zb2x2ZXNfdGhlX25hdF9wcm9ibGVtL2hvd19pcHY2X3NvbHZlc190aGVfbmF0X3Byb2JsZW1fYmFubmVyLndlYnAiLAogICJzdGVwIjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiVW5kZXJzdGFuZCB0aGUgSVB2NCBsaW1pdDogSVB2NCB1c2VzIDMyLWJpdCBhZGRyZXNzZXMsIGFib3V0IDQuMyBiaWxsaW9uIGluIHRvdGFsLCB3aGljaCBpcyBub3QgZW5vdWdoIGZvciBldmVyeSBjb25uZWN0ZWQgZGV2aWNlIHRvZGF5LiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJMZWFybiB3aHkgTkFUIGV4aXN0czogTkFUIHN0YXJ0ZWQgYXMgYSBzaG9ydC10ZXJtIGZpeCBmb3IgdGhlIGFkZHJlc3Mgc2hvcnRhZ2UsIGFuZCBpdHMgcG9ydC1iYXNlZCBmb3JtIChOQVBUKSBsZXRzIGEgd2hvbGUgbmV0d29yayBzaGFyZSBvbmUgcHVibGljIElQdjQgYWRkcmVzcy4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiUmVjb2duaXplIHdoYXQgTkFUIGJyZWFrczogZGV2aWNlcyBiZWhpbmQgTkFUIGNhbid0IHJlY2VpdmUgdW5zb2xpY2l0ZWQgaW5ib3VuZCBjb25uZWN0aW9ucywgd2hpY2ggY29tcGxpY2F0ZXMgcGVlci10by1wZWVyIGFwcHMsIGdhbWluZywgVm9JUCwgSW9UIGRldmljZXMgYW5kIGhvbWUgc2VydmVycy4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiVW5kZXJzdGFuZCB0aGUgSVB2NiBmaXg6IElQdjYgdXNlcyAxMjgtYml0IGFkZHJlc3NlcywgYWJvdXQgMy40IMOXIDEwXjM4IG9mIHRoZW0sIHNvIGV2ZXJ5IGRldmljZSBjYW4gaGF2ZSBpdHMgb3duIGdsb2JhbGx5IHJvdXRhYmxlIGFkZHJlc3MgbWFkZSBvZiB0aGUgSVNQJ3MgcHJlZml4LCBhIHN1Ym5ldCBJRCBhbmQgYW4gaW50ZXJmYWNlIElELiIsCiAgICAgICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvaG93X2lwdjZfc29sdmVzX3RoZV9uYXRfcHJvYmxlbS9pcHY2X2FkZHJlc3Nfc3RydWN0dXJlLndlYnAiCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiRW5hYmxlIElQdjYgb24geW91ciBuZXR3b3JrOiBjaGVjayB0aGF0IHlvdXIgSVNQIG9mZmVycyBJUHY2LCB0dXJuIGl0IG9uIGluIHlvdXIgcm91dGVyLCBrZWVwIHRoZSByb3V0ZXIncyBJUHY2IGZpcmV3YWxsIG9uLCBhbmQgdGVzdCBpdCB3aXRoIGN1cmwgLTYgaHR0cHM6Ly9pcHY2Lmdvb2dsZS5jb20gb3IgdGVzdC1pcHY2LmNvbS4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0PgoK"
outputs:
  - HTML
  - AMP
---

{{< image "how_ipv6_solves_the_nat_problem/how_ipv6_solves_the_nat_problem_banner.webp" "How IPv6 Solves the NAT Problem" >}}

The internet was designed around a simple idea: any device should be able to talk directly to any other device. This "end-to-end principle" shaped the original architecture and let new applications appear without changes to the network in the middle. The growth of connected devices then used up the IPv4 address space, and Network Address Translation (NAT) became the stopgap. NAT kept the internet running, but it broke the end-to-end model and made life harder for many modern applications.

IPv6 was designed to remove that limit. With 128-bit addresses there is no shortage to work around, so every device can have its own public address again. That matters most for peer-to-peer apps, online gaming, VoIP, IoT devices, and anyone who wants to run a server at home.

{{% tldr %}}

1. **The IPv4 Problem**: IPv4 uses 32-bit addresses, which gives about 4.3 billion unique addresses, far fewer than today's connected devices need.

2. **Why NAT Exists**: <a href="https://datatracker.ietf.org/doc/html/rfc1631" target="_blank">NAT (RFC 1631)</a> started as a short-term fix for the address shortage. Its port-based form (NAPT, <a href="https://datatracker.ietf.org/doc/html/rfc3022" target="_blank">RFC 3022</a>) lets a whole network share a single public IP address.

3. **Problems NAT Creates**:
   - Breaks end-to-end connectivity (devices behind NAT can't receive unsolicited inbound connections)
   - Complicates peer-to-peer applications (gaming, VoIP, video conferencing, file sharing)
   - Requires workarounds like <a href="https://datatracker.ietf.org/doc/html/rfc8489" target="_blank">STUN</a>, <a href="https://datatracker.ietf.org/doc/html/rfc8656" target="_blank">TURN</a>, and hole punching
   - Creates headaches for IoT devices and home servers

4. **How IPv6 Solves It**: <a href="https://datatracker.ietf.org/doc/html/rfc8200" target="_blank">IPv6</a> uses 128-bit addresses, about 3.4 × 10^38 of them, enough for every device to have its own globally routable address.

5. **Benefits of IPv6**:
   - End-to-end connectivity restored
   - No NAT mappings to traverse (firewalls still apply)
   - Simpler network configuration
   - Fewer relayed connections for real-time applications
   - Every phone and IoT device can get its own address

6. **Current Adoption**: About half of the users reaching Google do so over IPv6, according to <a href="https://www.google.com/intl/en/ipv6/statistics.html" target="_blank">Google's IPv6 statistics</a>, and the share rises by about two points a year.

{{% /tldr %}}

## The IPv4 Address Exhaustion Crisis

When IPv4 was designed in the early 1980s, its 32-bit address space seemed more than adequate. With approximately 4.3 billion (2^32) unique addresses available, the designers couldn't have anticipated that billions of devices would one day need internet connectivity. Personal computers were rare, smartphones didn't exist, and the concept of IoT was decades away.

Fast forward to today, and a single household might have dozens of internet-connected devices: smartphones, tablets, laptops, smart TVs, gaming consoles, security cameras, smart thermostats, voice assistants, and countless other IoT gadgets. Multiply this by billions of households and businesses worldwide, and the math simply doesn't work.

The Internet Assigned Numbers Authority (IANA) handed out its last free IPv4 blocks to the Regional Internet Registries (RIRs) in 2011. Four of the five RIRs hit their own {{< link href="https://ipv4.potaroo.net/" >}}exhaustion points{{< /link >}} within four years, and AFRINIC is rationing its last small pool. Anyone who needs more addresses now buys them on a transfer market, where a small /24 block sells for roughly $25 per address.

## What Is NAT and Why Was It Introduced?

{{< image "how_ipv6_solves_the_nat_problem/nat_vs_ipv4_ipv6.webp" "NAT vs IPv4 and IPv6" >}}


Network Address Translation (NAT), first described in {{< link href="https://datatracker.ietf.org/doc/html/rfc1631" >}}RFC 1631{{< /link >}}, emerged as a pragmatic answer to IPv4 address exhaustion. RFC 1631 mapped private addresses onto a smaller pool of public ones. What almost every home router runs today is NAPT (Network Address Port Translation, {{< link href="https://datatracker.ietf.org/doc/html/rfc3022" >}}RFC 3022{{< /link >}}), which also rewrites port numbers so that an entire network of devices can share a single public IP address.

NAT works by maintaining a translation table that maps internal (private) IP addresses to external (public) IP addresses. When a device on your home network sends a request to a web server, the NAT router rewrites the source IP address from the device's private address (like `192.168.1.100`) to the router's public IP address. It also rewrites the source port number to track which internal device initiated the connection. When the response comes back, NAT reverses the translation and forwards the packet to the correct internal device.

Private address ranges defined in {{< link href="https://datatracker.ietf.org/doc/html/rfc1918" >}}RFC 1918{{< /link >}} were reserved specifically for use behind NAT: `10.0.0.0/8`, `172.16.0.0/12`, and `192.168.0.0/16`. These addresses are not globally routable; they can only be used within private networks.

NAT was meant as a stopgap until IPv6 deployment became widespread. Three decades later, NAT is still the default for home and many enterprise networks, and IPv6 adoption is still far from universal.

## How NAT Breaks the Internet

While NAT extended the lifespan of IPv4, it came at a significant cost: it broke the end-to-end connectivity model the internet was built on.

### The End-to-End Principle Violated

The original internet design assumed that any host could communicate directly with any other host. This end-to-end principle meant that innovation could happen at the edges of the network: new applications and protocols could be deployed without requiring changes to the core network infrastructure.

NAT violates this principle by creating an asymmetry between "inside" and "outside" the network. Devices behind NAT can initiate outbound connections, but they cannot receive unsolicited inbound connections. From the perspective of the public internet, devices behind NAT are invisible, because they don't have globally routable addresses.

### Problems for Peer-to-Peer Applications

This asymmetry creates significant challenges for peer-to-peer applications where both parties need to act as both clients and servers:

**Online Gaming**: Multiplayer games often use peer-to-peer connections for low-latency gameplay. NAT forces games to use relay servers or complex NAT traversal techniques, adding latency and infrastructure costs. Gamers frequently encounter "NAT type" issues that prevent them from playing with certain friends.

**Voice and Video Calling**: <a href="https://krispcall.com/voip/what-is-voip/" target="_blank">VoIP</a> applications like Zoom, Google Meet, and other WebRTC-based video calls must implement {{< link href="/blog/how_nat_traversal_works/" >}}NAT traversal{{< /link >}}. When direct connections fail, calls must be routed through relay servers, increasing latency and bandwidth costs.

**File Sharing**: Peer-to-peer file sharing protocols like BitTorrent work best when peers can connect directly. NAT reduces connectivity options and can significantly impact download speeds.

**Home Servers and Remote Access**: Running a server at home, whether for gaming, media streaming, or development, requires port forwarding configuration. This process is manual, error-prone, and often not possible when ISPs deploy Carrier-Grade NAT (CGNAT).

### The CGNAT Nightmare

Carrier-Grade NAT (CGNAT), also known as Large-Scale NAT, adds another layer of address translation at the ISP level. With CGNAT, your home router's "public" IP address is actually a private address within the ISP's network, usually from the `100.64.0.0/10` range {{< link href="https://datatracker.ietf.org/doc/html/rfc6598" >}}RFC 6598{{< /link >}} set aside for this, which the ISP translates again to a public address shared among many customers.

This "double NAT" makes port forwarding on your own router useless, because the ISP's NAT drops inbound traffic first. Users behind CGNAT often cannot host game servers, run home automation systems accessible from outside, or use certain VPN configurations.

### NAT Traversal: Complex Workarounds

To work around NAT limitations, the industry developed various NAT traversal techniques:

**STUN (Session Traversal Utilities for NAT)**: Lets a device discover its public IP address and port by asking an external STUN server. Two devices behind NAT can then use those addresses for "hole punching" to set up a direct connection.

**TURN (Traversal Using Relays around NAT)**: When direct connections fail, TURN provides relay servers that forward traffic between peers. This works universally but adds latency and requires infrastructure.

**ICE (Interactive Connectivity Establishment)**: A framework that combines STUN and TURN to find the best possible connection path between peers.

These techniques add complexity, need extra servers, and don't always work, especially with symmetric NAT (a new public port for every destination) or CGNAT.

## How IPv6 Eliminates the Need for NAT

IPv6 was designed with the lessons of IPv4 exhaustion in mind. Its 128-bit address space provides about 3.4 × 10^38 unique addresses, roughly 340 undecillion. That's 2^96 times the whole IPv4 space: for every single IPv4 address, IPv6 has about 79 billion billion billion.

### Abundant Addresses for Everyone

With IPv6, address scarcity is no longer a concern. Every device can have its own globally routable IP address, and usually has several. A single network segment is a /64, which on its own holds 2^64 (about 18 quintillion) addresses. ISPs should give a home more than one: RIPE's best-practice document {{< link href="https://www.ripe.net/publications/docs/ripe-690/" >}}RIPE-690{{< /link >}} recommends a /56 for residential customers (256 subnets of /64) or a /48 (65,536 subnets), and strongly discourages anything smaller than a /56.

This abundance means NAT is simply unnecessary. Every device can have an address that's reachable from anywhere on the internet, if the firewall allows it, which restores the end-to-end model the original internet was built on.

### Restored End-to-End Connectivity

With IPv6, the asymmetry introduced by NAT disappears. Any device can initiate connections to any other device (subject to firewall policies). That changes a few things:

**Peer-to-Peer Applications Work Natively**: Gaming, VoIP, video conferencing, and file sharing can connect directly, since each side already knows the other's real address and port.

**IoT Devices Become First-Class Citizens**: Smart home devices, sensors, and industrial IoT equipment can be directly addressed and managed from anywhere, with fewer cloud relays needed just to talk to your own devices.

**Home Servers Get Simpler**: Want to run a {{< link href="/blog/exposing_localhost_minecraft_server/" >}}Minecraft server{{< /link >}}, host a personal website, or access your home network remotely? With IPv6, your server has its own public address, so there's no port forwarding. You still open the port in the router's IPv6 firewall, and visitors on IPv4-only networks can't reach it at all. For them, a tunnel such as [Pinggy](https://pinggy.io) works: `ssh -p 443 -R0:localhost:8000 free.pinggy.io` gives a local port a public HTTPS URL that works over both IPv4 and IPv6.

**Simplified Application Development**: Over IPv6, apps need far less NAT traversal logic, though they keep ICE and TURN as a fallback while some users are still on IPv4.

### IPv6 Address Structure

An IPv6 address consists of 128 bits, typically written as eight groups of four hexadecimal digits separated by colons, such as `2001:0db8:85a3:0000:0000:8a2e:0370:7334`.

Leading zeros within each group can be omitted, and one run of consecutive zero groups can be replaced with `::` (but only once per address), which shortens that example to `2001:db8:85a3::8a2e:370:7334`.

The address is typically divided into two parts:
- **Network Prefix (first 64 bits)**: Identifies the network: the prefix your ISP delegates plus a subnet ID you choose
- **Interface Identifier (last 64 bits)**: Identifies the specific device on that network

{{< image "how_ipv6_solves_the_nat_problem/ipv6_address_structure.webp" "How an IPv6 address is divided into the ISP's routing prefix, your subnet ID and the device's interface ID" >}}

### Stateless Address Autoconfiguration (SLAAC)

IPv6 includes Stateless Address Autoconfiguration (SLAAC), defined in {{< link href="https://datatracker.ietf.org/doc/html/rfc4862" >}}RFC 4862{{< /link >}}. Devices can automatically configure their own IPv6 addresses without a DHCP server by combining the network prefix (advertised by routers) with a self-generated interface identifier.

This simplifies network administration: a device joins the network and has a globally routable address right away.

## Security Considerations: Firewalls Still Matter

A common misconception is that NAT provides security. While NAT does hide internal network structure and prevents unsolicited inbound connections by default, this is a side effect rather than a security feature. NAT is not a firewall.

With IPv6, devices have globally routable addresses, which means they're potentially reachable from anywhere on the internet. This makes proper firewall configuration essential. That isn't a step backward; it's how networks should be secured.

{{< link href="https://datatracker.ietf.org/doc/html/rfc6092" >}}RFC 6092{{< /link >}} describes this "simple security" for home routers: a stateful IPv6 firewall that:
- Allows outbound connections and their return traffic
- Blocks unsolicited inbound connections by default
- Permits specific inbound connections based on explicit rules

This provides the same practical protection as NAT while allowing legitimate inbound connections when desired. The key difference is that with IPv6, you have the *choice* to allow inbound connections; with NAT, you often don't.

### Privacy Extensions

IPv6 addresses can be used to track a device across networks when the interface identifier stays the same, as it did when it was built from the MAC address. {{< link href="https://datatracker.ietf.org/doc/html/rfc8981" >}}RFC 8981{{< /link >}} defines temporary addresses for SLAAC: random addresses that change regularly and are used for outbound connections. Windows, macOS, iOS, and Android use them by default; on Linux it depends on the distribution.

## Real-World Benefits of IPv6

### Gaming Without NAT Issues

Gamers are among those who benefit most from IPv6. The frustrating "NAT type" issues that plague online gaming, such as being unable to join certain lobbies or host games, go away when both players and the game use IPv6. A player on an IPv4-only connection still hits the old limits.

### VoIP and Video Conferencing

Voice and video applications can connect participants directly over IPv6, since each device's address is already public. Both peers still send first to open their home firewalls, and TURN relays are still needed when one side only has IPv4.

### IoT and Smart Home

The growing number of IoT devices makes IPv6 increasingly important. With IPv6, every sensor, camera, thermostat, and smart appliance can have its own address. This enables more efficient architectures where devices communicate directly rather than through cloud intermediaries.

### Mobile Networks

Mobile networks have been early IPv6 adopters out of necessity, with far too many phones to give each a public IPv4 address. T-Mobile US, for example, moved its phones to IPv6-only with 464XLAT ({{< link href="https://datatracker.ietf.org/doc/html/rfc6877" >}}RFC 6877{{< /link >}}): the phone translates traffic from IPv4-only apps into IPv6, and the carrier's NAT64 gateway translates it back to reach IPv4-only servers.

## Current IPv6 Adoption Status

IPv6 adoption keeps growing, slowly. According to Google's IPv6 statistics, about half of the users reaching Google do so over IPv6. Adoption varies a lot by country and network:

- **Countries**: France leads at close to 90%, followed by Germany, Belgium, India, and Saudi Arabia above 70%. The United States and the United Kingdom are around 55%, Spain and China near 10%
- **ISPs**: Many large ISPs turn IPv6 on by default, but not all, and your ISP decides whether you get it
- **Mobile Networks**: Some carriers run IPv6-only networks with translation for IPv4 sites
- **Enterprise**: Google's figure is about 3 points higher at weekends, usually put down to office networks lagging behind

The transition is happening, but it's gradual. Dual-stack deployments (supporting both IPv4 and IPv6) remain common, and IPv4 will likely persist for years to come in legacy systems.

## Enabling IPv6 on Your Network

If you want to take advantage of IPv6's benefits, here's how to get started:

### Check Your ISP Support

First, verify that your ISP provides IPv6 connectivity. Many ISPs now offer IPv6 by default, while others require you to enable it or request it. Contact your ISP, check their documentation, or simply run the tests below.

### Configure Your Router

Most modern routers support IPv6. Access your router's administration interface and look for IPv6 settings. Common options include:

- **DHCPv6-PD**: Router obtains an IPv6 prefix from the ISP via DHCPv6 Prefix Delegation
- **SLAAC**: Router advertises prefix for client autoconfiguration
- **6to4, Teredo, or a tunnel broker**: IPv6 over IPv4 when the ISP has none. {{< link href="https://datatracker.ietf.org/doc/html/rfc7526" >}}RFC 7526{{< /link >}} retires anycast 6to4, but brokers such as {{< link href="https://tunnelbroker.net/" >}}tunnelbroker.net{{< /link >}} still run

### Verify Connectivity

Test your IPv6 connectivity:

```bash
# Show global IPv6 addresses (Linux)
ip -6 addr show scope global

# macOS
ifconfig | grep inet6

# Ping over IPv6 (on macOS, use ping6)
ping -6 google.com

# Fetch an IPv6-only hostname
curl -6 https://ipv6.google.com
```

You can also visit test sites like {{< link href="https://test-ipv6.com/" >}}test-ipv6.com{{< /link >}} to verify your configuration.

### Configure Firewalls

Ensure your firewall is properly configured for IPv6. Most consumer routers include IPv6 firewall functionality that blocks unsolicited inbound connections by default while allowing outbound traffic.

## Conclusion

IPv6 gives every device its own public address again, so most of teh NAT workarounds built over the last three decades stop being necessary. Firewalls still decide what gets in, and IPv4-only networks will be around for years, so dual-stack is the setup to plan for. If your ISP offers IPv6, turn it on, test it, and only open the ports you actually want to recieve traffic on.
