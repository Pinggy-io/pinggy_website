---
title: "How does NAT traversal work?"
description: "NAT traversal lets two devices behind home or office routers talk to each other directly, without opening ports. This guide explains how STUN finds each device's public address, how hole punching gets packets through, when TURN has to relay the traffic, and how ICE picks the best path."
date: 2025-12-04T10:00:00+05:30
lastmod: 2026-12-09T10:00:00+05:30
draft: false
og_image: "images/how_nat_traversal_works/how_nat_traversal_works.webp"
tags: ["NAT", "networking", "peer-to-peer", "VPN", "guide"]
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmcvIiwKICAiQHR5cGUiOiAiSG93VG8iLAogICJuYW1lIjogIkhvdyBOQVQgVHJhdmVyc2FsIFdvcmtzIiwKICAiZGVzY3JpcHRpb24iOiAiTkFUIHRyYXZlcnNhbCBsZXRzIHR3byBkZXZpY2VzIGJlaGluZCBob21lIG9yIG9mZmljZSByb3V0ZXJzIHRhbGsgdG8gZWFjaCBvdGhlciBkaXJlY3RseSwgd2l0aG91dCBvcGVuaW5nIHBvcnRzLiBUaGlzIGd1aWRlIGV4cGxhaW5zIGhvdyBTVFVOIGZpbmRzIGVhY2ggZGV2aWNlJ3MgcHVibGljIGFkZHJlc3MsIGhvdyBob2xlIHB1bmNoaW5nIGdldHMgcGFja2V0cyB0aHJvdWdoLCB3aGVuIFRVUk4gaGFzIHRvIHJlbGF5IHRoZSB0cmFmZmljLCBhbmQgaG93IElDRSBwaWNrcyB0aGUgYmVzdCBwYXRoLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9ob3dfbmF0X3RyYXZlcnNhbF93b3Jrcy9ob3dfbmF0X3RyYXZlcnNhbF93b3Jrcy53ZWJwIiwKICAic3RlcCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIlVuZGVyc3RhbmQgTkFUIGJhc2ljczogYSBOQVQgc2hhcmVzIG9uZSBwdWJsaWMgSVAgYWRkcmVzcyBiZXR3ZWVuIG1hbnkgZGV2aWNlcyBieSBrZWVwaW5nIGEgdHJhbnNsYXRpb24gdGFibGUgdGhhdCBtYXBzIGVhY2ggaW50ZXJuYWwgSVA6cG9ydCB0byBhbiBleHRlcm5hbCBJUDpwb3J0LCBhbmQgaXQgZHJvcHMgdW5zb2xpY2l0ZWQgaW5ib3VuZCBwYWNrZXRzLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJEaXNjb3ZlciB5b3VyIHB1YmxpYyBhZGRyZXNzIHVzaW5nIFNUVU46IHNlbmQgYSBCaW5kaW5nIFJlcXVlc3QgdG8gYSBTVFVOIHNlcnZlciAocG9ydCAzNDc4KSBhbmQgcmVhZCB5b3VyIHB1YmxpYyBJUDpwb3J0IGZyb20gdGhlIFhPUi1NQVBQRUQtQUREUkVTUyBpbiB0aGUgcmVzcG9uc2UuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIkV4Y2hhbmdlIGFkZHJlc3NlcyB2aWEgc2lnbmFsaW5nOiBzaGFyZSB0aGUgZGlzY292ZXJlZCBwdWJsaWMgSVA6cG9ydCB3aXRoIHlvdXIgcGVlciB0aHJvdWdoIGFuIG91dC1vZi1iYW5kIHNpZ25hbGluZyBjaGFubmVsIHN1Y2ggYXMgV2ViU29ja2V0IG9yIFNJUC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiUGVyZm9ybSBVRFAgaG9sZSBwdW5jaGluZzogYm90aCBwZWVycyBzZW5kIFVEUCBwYWNrZXRzIHRvIGVhY2ggb3RoZXIncyBwdWJsaWMgYWRkcmVzc2VzIGF0IGFib3V0IHRoZSBzYW1lIHRpbWUsIHNvIGVhY2ggTkFUIGNyZWF0ZXMgc3RhdGUgdGhhdCBsZXRzIHRoZSBvdGhlciBwZWVyJ3MgcGFja2V0cyBpbi4iLAogICAgICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2hvd19uYXRfdHJhdmVyc2FsX3dvcmtzL25hdF90cmF2ZXJzYWxfYmFubmVyLndlYnAiCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiVXNlIGEgVFVSTiByZWxheSBhcyBmYWxsYmFjazogaWYgaG9sZSBwdW5jaGluZyBmYWlscywgZm9yIGV4YW1wbGUgd2hlbiBib3RoIE5BVHMgcGljayBhIG5ldyBwb3J0IHBlciBkZXN0aW5hdGlvbiwgcmVxdWVzdCBhIHJlbGF5IGFsbG9jYXRpb24gZnJvbSBhIFRVUk4gc2VydmVyIGFuZCBzZW5kIHRyYWZmaWMgdGhyb3VnaCBpdC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiVXNlIElDRSB0byBwaWNrIHRoZSBiZXN0IHBhdGg6IGdhdGhlciBob3N0LCBzZXJ2ZXIgcmVmbGV4aXZlIGFuZCByZWxheWVkIGNhbmRpZGF0ZXMsIHJ1biBjb25uZWN0aXZpdHkgY2hlY2tzIG9uIGV2ZXJ5IHBhaXIsIGFuZCB1c2UgdGhlIGhpZ2hlc3QtcHJpb3JpdHkgcGFpciB0aGF0IHdvcmtzLiIKICAgIH0KICBdCn0KPC9zY3JpcHQ+Cgo="
outputs:
  - HTML
  - AMP
---

{{< image "how_nat_traversal_works/how_nat_traversal_works.webp" "how nat traversal works" >}}

The internet looks like one big network, but most devices on it sit in small private networks behind a router. The "End-to-End Principle", the idea that hosts talk to each other directly, was largely set aside once Network Address Translation (NAT) became the norm. NAT kept IPv4 from running out of addresses, but it made the unsolicited, two-way connections that VoIP, online games and mesh VPNs need much harder.

This guide walks through NAT traversal, the techniques that get two devices behind NATs talking directly again, and what happens when they can't.

{{% tldr %}}

1. **What is NAT Traversal?**
   - NAT (Network Address Translation) allows multiple devices to share a single public IP address but breaks direct peer-to-peer connectivity.
   - NAT traversal is a collection of techniques to establish direct connections between devices behind NATs.

2. **Key Protocols:**
   - <a href="https://datatracker.ietf.org/doc/html/rfc8489" target="_blank">STUN (Session Traversal Utilities for NAT)</a>: Discovers your public IP:port.
   - <a href="https://datatracker.ietf.org/doc/html/rfc8656" target="_blank">TURN (Traversal Using Relays around NAT)</a>: Relays traffic when direct connection fails.
   - <a href="https://datatracker.ietf.org/doc/html/rfc8445" target="_blank">ICE (Interactive Connectivity Establishment)</a>: Framework that tries all paths and picks the best one.

3. **Core Techniques:**
   - **UDP Hole Punching**: Both peers send packets at about the same time to "punch holes" through their NATs.
   - **TCP Simultaneous Open**: Similar technique for TCP connections, binding with the `SO_REUSEADDR` socket option.
   - **Birthday Attack**: Probes many random ports at once so that, by the birthday paradox, a matching pair turns up quickly when one side has a hard NAT.

4. **NAT Types:**
   - **Endpoint-Independent Mapping (Easy NAT)**: Same external port for all destinations, so traversal works well.
   - **Endpoint-Dependent Mapping (Hard NAT)**: A different external port per destination, so it needs extra tricks or a relay.

5. **Tools and Solutions:**
   - [Pinggy](https://pinggy.io): Skips traversal and serves a local port on a public address through an outbound tunnel.
   - <a href="https://tailscale.com" target="_blank">Tailscale</a>: WireGuard mesh VPN with its own NAT traversal and DERP relays.
   - <a href="https://webrtc.org" target="_blank">WebRTC</a>: Built-in NAT traversal for browser-based peer-to-peer.

{{% /tldr %}}

{{< image "how_nat_traversal_works/nat_traversal_banner.webp" "How UDP hole punching connects two peers behind NAT: each peer learns its public address from a STUN server, the signaling server swaps the addresses, Peer A's first packet is dropped at NAT B but opens NAT A, and Peer B's packet then gets through, giving a direct UDP path" >}}

### Why Does NAT Exist?

In the early internet, every connected device had a globally unique IP address. The 32-bit address space of IPv4 provides roughly 4.3 billion unique addresses which seemed sufficient in the 1980s but quickly became inadequate as the internet exploded in popularity.

RFC 1631 proposed NAT as a short-term fix: put a NAT box at the edge of a network, reuse private addresses inside it, and translate them to a smaller set of globally unique addresses on the way out. The private address ranges (`10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16`) were later reserved in RFC 1918. The version almost every home router runs today also rewrites port numbers, so a whole network can share one public IP address. RFC 3022 calls this Network Address Port Translation (NAPT). Meant as a stopgap until IPv6, it became the permanent shape of the IPv4 internet.

### The Problem: Broken End-to-End Connectivity

NAT created a fundamental dichotomy in the network:

**The Public Realm** consists of devices with globally routable IP addresses like servers and gateways. **The Private Realm** contains devices with non-routable addresses that exist behind NAT devices.

Traffic flows easily from private to public (the classic client-server model). The NAT tracks outbound requests and routes replies back correctly. However, traffic cannot flow from public to private without a pre-existing state entry. An unsolicited packet arriving at a NAT's public interface is dropped because the NAT doesn't know which internal host should receive it.

This effectively renders private hosts invisible to the public internet, breaking the fundamental assumption of peer-to-peer connectivity where every participant acts as both client and server.

### Understanding How NAT Devices Work

To traverse a NAT, you must first understand its internal logic. A NAT device is not merely a router: it's a packet rewriter and a stateful firewall.

#### The Translation Table and 5-Tuple

The core of any NAT device is the Translation Table. When a packet traverses from LAN to WAN, the NAT modifies the IP and TCP/UDP headers, tracking these modifications using a "5-tuple" identifier:

1. Source IP
2. Source Port  
3. Destination IP
4. Destination Port
5. Transport Protocol (TCP/UDP)

For example, when a host at `192.168.1.5:5000` sends a packet to a web server at `203.0.113.80:80`, the NAT allocates an external port (e.g., `198.51.100.1:25000`) and creates a mapping:

```
{192.168.1.5:5000 <-> 198.51.100.1:25000}
```

All return traffic matching this mapping gets translated back and forwarded to the internal host.

#### Stateful Firewalling and Solicitation

Most NATs integrate stateful packet inspection (SPI), operating on the principle of solicitation:

**Solicited Traffic** is inbound traffic matching an active flow initiated from inside the network like a web server response to your browser's request. The firewall permits this because it sees a corresponding entry in its state table.

**Unsolicited Traffic** is inbound traffic with no matching state table entry. The default security policy for almost all consumer and enterprise NATs is to DROP unsolicited inbound traffic.

NAT traversal via "hole punching" is the art of converting what appears to be unsolicited traffic into solicited traffic. By inducing the internal client to send a packet to a peer, the client forces the NAT to create a state entry. When the peer replies, the firewall treats the incoming packet as a response and permits it.

### Classifying NAT Behavior: Easy vs Hard NATs

The success of traversal depends almost entirely on how the NAT behaves. Modern engineering uses the terms defined in {{< link href="https://datatracker.ietf.org/doc/html/rfc4787" >}}RFC 4787{{< /link >}}, which replaced the older "cone" and "symmetric" labels.

#### Mapping Behavior

**Endpoint-Independent Mapping (EIM)**: The NAT uses the same external port for all packets from a specific internal IP:port, regardless of destination. This is the "easy" NAT, because the address a peer learns from a STUN server is the same one the other peer can reach. RFC 4787 says a NAT MUST behave this way.

**Address-Dependent and Address and Port-Dependent Mapping**: The NAT picks a new external port when the destination IP (or IP and port) changes. Tailscale's write-up calls both "Endpoint-Dependent Mapping", and the old name for the strictest kind is Symmetric NAT. This is the "hard" NAT that breaks standard hole punching: STUN server S sees Peer A on port 10000, but when A sends to Peer B the NAT opens a different port, say 10500. Peer B only knows about port 10000, so its packets hit a port opened for S and get dropped.

#### Filtering Behavior

**Endpoint-Independent Filtering**: Allows packets from any source once a mapping exists (the old "Full Cone NAT").

**Address-Dependent Filtering**: Only allows packets if the source IP matches a previous destination ("Restricted Cone NAT").

**Address and Port-Dependent Filtering**: Only allows packets if both source IP and port match a previous destination ("Port Restricted Cone NAT").

Hole punching works reliably when both NATs use Endpoint-Independent Mapping, whatever their filtering, because each peer's own outbound packet opens its filter. One hard NAT in the path can still be handled with birthday-paradox probing. Hard NATs on both sides usually need a relay.

### The Mechanics of Hole Punching

Hole punching is the primary mechanism for bypassing restricted NATs. It exploits the gap between mapping logic and firewall logic.

#### UDP Hole Punching: The Sequence

The goal is to establish bidirectional flow state in two firewalls that default to blocking inbound traffic.

**The Setup:**
- Peer A (Internal: `10.0.0.1:5000`) is behind NAT A
- Peer B (Internal: `192.168.1.5:6000`) is behind NAT B
- STUN Server S (Public: `203.0.113.50:3478`)

**Phase 1: Discovery**

1. Peer A sends a UDP packet to Server S
   - NAT A allocates Public Port `10000`
   - Server S sees the request from `203.0.113.1:10000`

2. Peer B sends a UDP packet to Server S
   - NAT B allocates Public Port `20000`
   - Server S sees the request from `198.51.100.2:20000`

**Phase 2: Signaling**

Peers exchange their public coordinates via an out-of-band signaling channel (WebSocket, SIP server, or coordination server). Peer A now knows to target `198.51.100.2:20000`. Peer B knows to target `203.0.113.1:10000`.

**Phase 3: The Punch (Simultaneous Send)**

1. Peer A sends UDP to `198.51.100.2:20000`
   - NAT A creates state: "Allow inbound from `198.51.100.2:20000`"
   - NAT B drops the packet (no matching state yet)

2. Simultaneously, Peer B sends UDP to `203.0.113.1:10000`
   - NAT B creates state: "Allow inbound from `203.0.113.1:10000`"
   - NAT A accepts the packet (matches the state from step 1)

3. Connection established! Both NATs now have bidirectional state entries.

The key insight is that packets don't need to be related - they just need to create the right firewall state entries.

#### TCP Hole Punching: Simultaneous Open

TCP hole punching is trickier because TCP is connection-oriented. Standard TCP uses a three-way handshake (SYN → SYN-ACK → ACK), but both P2P peers act as clients sending SYN packets.

TCP hole punching relies on a specialized state transition called **Simultaneous Open**:

- Standard: CLOSED → SYN-SENT → ESTABLISHED
- Simultaneous Open: CLOSED → SYN-SENT → SYN-RECEIVED → ESTABLISHED

Peers must set the `SO_REUSEADDR` flag on their sockets (plus `SO_REUSEPORT` on some BSD-based systems) to listen and connect from the same local port. When both send SYN packets simultaneously, each NAT creates state for the outgoing SYN. When the crossing SYN arrives, it matches the existing state.

In the measurement study by {{< link href="https://bford.info/pub/net/p2pnat/" >}}Ford, Srisuresh and Kegel{{< /link >}}, about 82% of the NATs tested supported UDP hole punching but only about 64% supported TCP hole punching, because some firewalls reject an incoming SYN on a connection that is itself in SYN-SENT state.

### The Hairpinning Problem

A distinct failure mode occurs when two peers are behind the **same** NAT but try to connect via their public IPs. The packet travels to the router's WAN interface, and the router must recognize that the destination is its own WAN IP, translate it back to the internal peer, and route it out the LAN interface.

This "U-turn" is called **hairpinning** or **NAT loopback**. RFC 4787 says a NAT MUST support it, but many older or carrier-supplied routers don't: they treat such packets as invalid and drop them.

This is why {{< link href="https://datatracker.ietf.org/doc/html/rfc8445" >}}ICE{{< /link >}} ensures that local "Host" candidates are tried first, bypassing the NAT entirely for local peers.

### Protocol Deep Dive: STUN (RFC 5389)

Session Traversal Utilities for NAT (STUN) is the protocol that facilitates the discovery phase of hole punching. RFC 5389 has since been replaced by {{< link href="https://datatracker.ietf.org/doc/html/rfc8489" >}}RFC 8489{{< /link >}}. It tells a client its public IP and port; checking how the NAT behaves is a separate, experimental usage in RFC 5780.

STUN is a lightweight binary client-server protocol. Its default port is 3478 for both UDP and TCP, and 5349 for STUN over TLS. The client sends a "Binding Request" and receives a "Binding Response" containing its public IP:port as seen by the server.

**Key Attributes:**

- **MAPPED-ADDRESS**: Returns the client's public IP:port
- **XOR-MAPPED-ADDRESS**: The same address XORed with a fixed "magic cookie" (and, for IPv6, the transaction ID too), so that broken Application Layer Gateways (ALGs) don't rewrite the address inside the payload

Beyond discovery, STUN is vital for **keeping holes open**. NAT state tables expire idle entries. RFC 4787 says a UDP mapping should last at least two minutes, but Tailscale's write-up notes that 30 seconds is a common value in practice. ICE sends STUN "Binding Indications" as keepalive packets to reset these timers.

**Limitation**: STUN only provides information it doesn't relay data. If the NAT uses Endpoint-Dependent Mapping, the IP:port learned via STUN will differ from the one assigned for the P2P connection, making STUN data useless for direct connectivity.

### Protocol Deep Dive: TURN (RFC 5766)

Traversal Using Relays around NAT (TURN) is the fallback when direct hole punching fails. RFC 5766 has since been replaced by {{< link href="https://datatracker.ietf.org/doc/html/rfc8656" >}}RFC 8656{{< /link >}}. Unlike STUN, TURN actually relays data.

**How it works:**

1. Client requests an **Allocation** from the TURN server
2. Server grants a public relay address (e.g., `203.0.113.5:45000`)
3. Client shares this relay address with its peer
4. All traffic flows through the TURN server

**The Permission System**: To prevent abuse as an open proxy, TURN implements strict permissions. The client must explicitly authorize each peer IP address that can send data to its relay allocation, and a permission expires after 5 minutes unless it's refreshed.

**Data Modes:**

- **Send/Data Indications**: Wraps payload in TURN headers (36 bytes overhead per packet)
- **Channels**: After a ChannelBind, data goes in ChannelData messages with a 4-byte header that carries a channel number standing in for the peer's address, which cuts the overhead for high-volume streams

TURN adds latency (triangulation delay) and bandwidth costs, so it's the last resort: for two hard NATs, or a network that blocks UDP and forces TCP or TLS to the TURN server. Tailscale notes that home routers tend to be easy NATs, while office routers and cloud NAT gateways tend to be hard.

### ICE: The Brain of NAT Traversal (RFC 8445)

If STUN and TURN are tools, **Interactive Connectivity Establishment (ICE)** is the foreman. It's a framework that unifies these protocols to find the best possible path between peers.

The idea is simple: **try everything at once, and pick the best thing that works**.

#### Candidate Gathering

The ICE agent gathers "candidates" - potential addresses where it can receive traffic:

1. **Host Candidate**: Physical interface IP (e.g., 192.168.1.5). Lowest latency, free. Used for local peers.

2. **Server Reflexive Candidate (srflx)**: Public IP derived from STUN. Used for P2P over the internet.

3. **Relayed Candidate (relay)**: Address allocated by TURN. High latency, high cost. Fallback only.

4. **Peer Reflexive Candidate (prflx)**: An address learned from a connectivity check itself, when the NAT maps a packet sent to the peer to an address no one had gathered beforehand. This is common behind NATs that map per destination.

#### The Prioritization Formula

ICE sorts candidates using this formula from RFC 8445:

```
Priority = (2^24 × TypePreference) + (2^8 × LocalPreference) + (256 - ComponentID)
```

The recommended TypePreference values ensure the ordering: Host (126) > Peer Reflexive (110) > Server Reflexive (100) > Relay (0).

This guarantees that if a direct Host-to-Host path exists (peers on same LAN), it's tried first. If that fails, srflx-to-srflx (hole punching) is tried. Finally, relay-to-relay is the last resort.

#### Connectivity Checks

ICE pairs local candidates with remote candidates and sends STUN Binding Requests as probes. These packets serve dual purposes: opening firewall holes AND verifying path connectivity. The controlling agent then nominates a working pair, normally the highest-priority one, and media flows over it.

### Explicit Port Mapping Protocols

While STUN and TURN work around NATs, explicit control protocols let applications formally request port mappings.

**UPnP IGD (Universal Plug and Play Internet Gateway Device)**: Uses XML/SOAP over HTTP to request mappings like "map external port 8080 to my internal port 80." Security concern: typically lacks authentication, allowing malware to open firewall holes.

**NAT-PMP and PCP (Port Control Protocol)**: Apple's NAT-PMP (RFC 6886) was superseded by the IETF's PCP (RFC 6887), which builds on it and is also meant to work with an ISP's carrier-grade NAT. Router support varies, and many routers switch UPnP, NAT-PMP and PCP on and off together with a single setting.

### The CGNAT Challenge

The exhaustion of IPv4 forced ISPs to adopt Carrier-Grade NAT (CGNAT), inserting a NAT device within the ISP's own network. This creates "Double NAT" scenarios:

```
User Device → Home Router NAT → ISP Network (100.64.x.x) → CGNAT → Public Internet
```

RFC 6598 reserved the `100.64.0.0/10` "Shared Address Space" for the links between CGNATs and customer routers, so it doesn't clash with the private ranges people use at home.

**Implications**: Port forwarding and UPnP on the home router only open a port toward the ISP's network, not the internet. Hole punching still works through a well-behaved CGNAT, and RFC 6888 requires CGNATs to follow RFC 4787, including Endpoint-Independent Mapping and hairpinning. The hard case is two peers behind the same CGNAT, which only connect if it hairpins correctly.

### IPv6: The Ultimate Solution (Eventually)

IPv6 provides a virtually infinite address space, theoretically eliminating the need for NAT. Every device can have a globally routable address.

However, stateful firewalls still exist in IPv6 networks. You still need firewall traversal techniques, but can eliminate STUN, birthday attacks, port mapping protocols, and hairpinning complexity.

The challenge: only about half of Google's users reach it over IPv6, according to {{< link href="https://www.google.com/intl/en/ipv6/statistics.html" >}}Google's own measurements{{< /link >}}, and adoption is uneven between countries and networks. NAT64 devices bridge IPv6-only networks to the IPv4 internet, introducing yet another traversal scenario.

### Practical Implementation Checklist

If you're implementing NAT traversal, here's what you need. This list follows the one in {{< link href="https://tailscale.com/blog/how-nat-traversal-works" >}}Tailscale's NAT traversal write-up{{< /link >}}:

**Prerequisites:**
- A UDP-based protocol (TCP traversal is much harder)
- Direct socket access in your program
- A communication side channel with peers
- STUN servers for address discovery
- Fallback relay network (highly recommended)

**Implementation Steps:**

1. Enumerate all ip:ports on directly connected interfaces
2. Query STUN servers to discover WAN ip:ports and NAT behavior
3. Try port mapping protocols (UPnP, NAT-PMP, PCP) for additional WAN ip:ports
4. Check for NAT64 and discover WAN ip:port through that if applicable
5. Exchange all ip:ports with peers via your signaling channel, along with cryptographic keys
6. Optionally, begin communicating through fallback relays immediately for quick connection establishment
7. Probe all peer ip:ports for connectivity; use birthday attack techniques for hard NATs if needed
8. Upgrade transparently to better paths as they're discovered
9. Downgrade to maintained paths if active path fails
10. Ensure end-to-end encryption and authentication

### Tools and Solutions for NAT Traversal

Several production-ready solutions handle NAT traversal complexity:

**[Pinggy](https://pinggy.io)**: Takes a different approach from the tools below. Instead of traversing NAT, the machine running a service keeps an outbound SSH connection to Pinggy, which serves that local port on a public address: `ssh -p 443 -R0:localhost:8000 free.pinggy.io` prints a public HTTPS URL. Nothing reaches your network unsolicited, so it works behind CGNAT and hard NATs. Like TURN, the traffic goes through a relay.

{{< image "how_nat_traversal_works/pinggy.webp" "pinggy" >}}

**{{< link href="https://tailscale.com" >}}Tailscale{{< /link >}}**: Uses WireGuard with its own NAT traversal (STUN, hole punching, port mapping, birthday-paradox probing) and its DERP relay network as the fallback.

{{< image "how_nat_traversal_works/tailscale.webp" "tailscale" >}}

**{{< link href="https://webrtc.org" >}}WebRTC{{< /link >}}**: Built into browsers with full ICE implementation. Great for audio, video, and data channels in web applications.

{{< image "how_nat_traversal_works/webrtc.webp" "webrtc" >}}

**{{< link href="https://zerotier.com" >}}ZeroTier{{< /link >}}**: Software-defined networking with built-in NAT traversal for creating virtual LANs across the internet.

{{< image "how_nat_traversal_works/zerotier.webp" "zerotier" >}}

### Conclusion

NAT traversal is a pile of clever workarounds for a problem IPv4 created: STUN to learn your address, hole punching to get through, TURN when nothing else works, and ICE to try them all and keep teh best. Until IPv6 is everywhere, every peer-to-peer app will recieve its connections through some version of this machinery, or through a relay when the NATs win.
