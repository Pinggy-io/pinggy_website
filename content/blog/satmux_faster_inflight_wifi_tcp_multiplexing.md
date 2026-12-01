---
title: "Satmux: How TCP Multiplexing Makes Inflight Wi-Fi 3.6x Faster"
description: "Satmux is a 990-line Python TCP multiplexer for geostationary inflight Wi-Fi. It keeps 12 warm BBR connections to a ground VM and cuts first-byte time from 4 satellite round trips to 1. Here is how it works and where it falls short."
date: 2026-12-01T10:00:00+05:30
lastmod: 2026-12-01T10:00:00+05:30
draft: false
tags: ["satmux", "networking", "tcp", "open source", "Python"]
og_image: "images/satmux_faster_inflight_wifi_tcp_multiplexing/satmux_faster_inflight_wifi_tcp_multiplexing_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIlNhdG11eDogSG93IFRDUCBNdWx0aXBsZXhpbmcgTWFrZXMgSW5mbGlnaHQgV2ktRmkgMy42eCBGYXN0ZXIiLAogICJkZXNjcmlwdGlvbiI6ICJTYXRtdXggaXMgYSA5OTAtbGluZSBQeXRob24gVENQIG11bHRpcGxleGVyIGZvciBnZW9zdGF0aW9uYXJ5IGluZmxpZ2h0IFdpLUZpLiBJdCBrZWVwcyAxMiB3YXJtIEJCUiBjb25uZWN0aW9ucyB0byBhIGdyb3VuZCBWTSBhbmQgY3V0cyBmaXJzdC1ieXRlIHRpbWUgZnJvbSA0IHNhdGVsbGl0ZSByb3VuZCB0cmlwcyB0byAxLiBIZXJlIGlzIGhvdyBpdCB3b3JrcyBhbmQgd2hlcmUgaXQgZmFsbHMgc2hvcnQuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL3NhdG11eF9mYXN0ZXJfaW5mbGlnaHRfd2lmaV90Y3BfbXVsdGlwbGV4aW5nL3NhdG11eF9mYXN0ZXJfaW5mbGlnaHRfd2lmaV90Y3BfbXVsdGlwbGV4aW5nX2Jhbm5lci53ZWJwIiwKICAiYXV0aG9yIjogICAgeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiB9LAogICJwdWJsaXNoZXIiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTItMDFUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0wMVQxMDowMDowMCswNTozMCIsCiAgIm1haW5FbnRpdHlPZlBhZ2UiOiB7ICJAdHlwZSI6ICJXZWJQYWdlIiwgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL3NhdG11eF9mYXN0ZXJfaW5mbGlnaHRfd2lmaV90Y3BfbXVsdGlwbGV4aW5nLyIgfSwKICAiYXJ0aWNsZVNlY3Rpb24iOiAiTmV0d29ya2luZyIsCiAgInByb2ZpY2llbmN5TGV2ZWwiOiAiSW50ZXJtZWRpYXRlIiwKICAia2V5d29yZHMiOiAic2F0bXV4LCBpbmZsaWdodCBXaS1GaSwgVENQIG11bHRpcGxleGluZywgQkJSIGNvbmdlc3Rpb24gY29udHJvbCwgZ2Vvc3RhdGlvbmFyeSBzYXRlbGxpdGUgbGF0ZW5jeSwgcGVyZm9ybWFuY2UgZW5oYW5jaW5nIHByb3h5LCBTT0NLUzUgcHJveHkiLAogICJhYm91dCI6IFsKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAic2F0bXV4IiwgImRlc2NyaXB0aW9uIjogIkFuIG9wZW4gc291cmNlIFB5dGhvbiBUQ1AgbXVsdGlwbGV4ZXIgYW5kIEhUVFAvVExTIHJlbGF5IGZvciBnZW9zdGF0aW9uYXJ5IGluZmxpZ2h0IFdpLUZpLiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiVENQIG11bHRpcGxleGluZyIsICJkZXNjcmlwdGlvbiI6ICJDYXJyeWluZyBtYW55IGxvZ2ljYWwgc3RyZWFtcyBvdmVyIGEgc21hbGwgcG9vbCBvZiBwZXJzaXN0ZW50IFRDUCBjb25uZWN0aW9ucyB0byBhdm9pZCByZXBlYXRlZCBoYW5kc2hha2VzLiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiQkJSIGNvbmdlc3Rpb24gY29udHJvbCIsICJkZXNjcmlwdGlvbiI6ICJBIExpbnV4IFRDUCBjb25nZXN0aW9uIGNvbnRyb2wgYWxnb3JpdGhtIHRoYXQgcGFjZXMgc2VuZGluZyBmcm9tIG1lYXN1cmVkIGJhbmR3aWR0aCBhbmQgcm91bmQtdHJpcCB0aW1lIGluc3RlYWQgb2YgcmVhY3RpbmcgdG8gcGFja2V0IGxvc3MuIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJHZW9zdGF0aW9uYXJ5IHNhdGVsbGl0ZSBsYXRlbmN5IiwgImRlc2NyaXB0aW9uIjogIlRoZSByb3VnaGx5IDYwMCBtcyByb3VuZC10cmlwIGRlbGF5IG9mIGEgbGluayB0aHJvdWdoIGEgc2F0ZWxsaXRlIDM1LDc4NiBrbSBhYm92ZSB0aGUgZXF1YXRvci4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBlcmZvcm1hbmNlIGVuaGFuY2luZyBwcm94eSIsICJkZXNjcmlwdGlvbiI6ICJBIG1pZGRsZWJveCB0aGF0IHNwbGl0cyBUQ1AgY29ubmVjdGlvbnMgdG8gaGlkZSBhIHNsb3cgbGluaywgZGVzY3JpYmVkIGluIFJGQyAzMTM1LiIgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "satmux_faster_inflight_wifi_tcp_multiplexing/satmux_faster_inflight_wifi_tcp_multiplexing_banner.webp" "A laptop connected through a geostationary satellite to a ground VM by 12 parallel TCP connections on port 8444, with the VM forwarding to the origin server" >}}

On a geostationary satellite link, one round trip takes about 620 ms. A fresh HTTPS request needs up to four of them before the first byte of the page arrives: DNS, the TCP handshake, the TLS handshake, then the request itself. That is roughly 2.5 seconds of waiting on a link that might have plenty of bandwidth. <a href="https://github.com/Th0rgal/satmux" target="_blank">satmux</a> is a single 990-line Python file that attacks exactly this. It keeps 12 TCP connections permanently open to a cheap VM on the ground, pushes every new request down one of them, and lets the VM do the handshakes on fiber. Its author measured a burst of six page loads over Inmarsat GX dropping from 19.13 s (with three of six failing) to 5.35 s with none failing.

I read the whole source to see where that number comes from. The short version: the idea is sound and old, the implementation is small enough to audit over a coffee, and the headline figure deserves a few asterisks.

{{% tldr %}}
1. **Latency, not bandwidth, is what makes geostationary inflight Wi-Fi feel broken.** Each round trip to a satellite 35,786 km up costs about 620 ms, and a new HTTPS connection spends up to four of them before any content arrives.
2. **satmux keeps 12 pre-opened TCP connections to a ground VM on port 8444** and multiplexes every stream over them, so new connections skip the DNS and TCP round trips. Its fetch gate on `127.0.0.1:8081` gets a page in 1 round trip by doing TLS on the ground.
3. **The VM sends with BBR instead of Cubic.** BBR doesn't shrink its window on every lost packet, which matters a lot when cabin Wi-Fi drops packets and each recovery step costs 620 ms.
4. **The 3.6x figure is from one run, on one flight, through the fetch gate.** That path terminates TLS on your VM and only handles requests without a body. The SOCKS5 path your browser uses keeps end-to-end TLS and saves about half as much.
5. **It needs a paid Wi-Fi session, a VM that costs $0.01 to $0.03 per hour, and macOS** for the bundled routing script. It does nothing for planes on Starlink, which don't have the problem.
{{% /tldr %}}

## Why geostationary inflight Wi-Fi is slow

Most long-haul inflight Wi-Fi that isn't Starlink (Inmarsat GX, Viasat, Panasonic) talks to a satellite in geostationary orbit, 35,786 km above the equator. A packet goes up from the plane, down to a ground station, and the reply does the same trip in reverse. That is at least 143,000 km per round trip, or 477 ms at the speed of light before any equipment adds its own delay. The satmux README reports about 620 ms measured on an Emirates flight over Inmarsat GX.

A page load pays that cost several times over. With no connection open to the origin yet, the sequence is DNS lookup -> TCP SYN and SYN-ACK -> TLS 1.3 ClientHello and ServerHello -> HTTP request and response. Each arrow is a full round trip. Four round trips at 620 ms is 2.48 s to the first byte, and a modern page pulls from a dozen origins.

The satmux README names two more problems on top of raw latency.

The first is the cabin network's own proxy. Satellite operators have long used a performance enhancing proxy, or PEP: a middlebox that splits each TCP connection in two so it can acknowledge packets locally and hide the long hop from the endpoints. The technique is documented in <a href="https://www.rfc-editor.org/rfc/rfc3135" target="_blank">RFC 3135</a>, from 2001. According to the README, the cabin gateway on the measured flight intercepted DNS on port 53 and ran a transparent split-TCP proxy on port 443 whose connection table dropped entries under load. The symptom is `Connection reset by peer` or a TLS timeout on `github.com` while other sites still limp along. TCP on other ports passed through untouched, which is the gap satmux drives through.

The second is congestion control. Linux servers default to Cubic, which treats every lost packet as a sign of congestion and cuts its sending window by 30% (<a href="https://www.rfc-editor.org/rfc/rfc9438" target="_blank">RFC 9438</a>). Cabin Wi-Fi loses packets to radio interference, not congestion, so the sender keeps backing off for no reason, and at 620 ms per round trip it takes a long time to recover. The classic Mathis estimate for loss-based TCP puts the ceiling at about `1.22 * MSS / (RTT * sqrt(loss))`. Plug in a 1280-byte segment, 620 ms and 1% loss and you get roughly 200 kbit/s per connection, however fast teh link is.

## How satmux cuts 4 round trips to 1

{{< image "satmux_faster_inflight_wifi_tcp_multiplexing/satmux_round_trips_to_first_byte.webp" "Three rows of blocks comparing satellite round trips before the first byte: a direct connection takes 4 (DNS, TCP, TLS, HTTP) for 2.48 s, satmux SOCKS5 takes 2 for 1.24 s, and the satmux fetch gate takes 1 for 0.62 s" >}}

*Round-trip counts follow from the satmux source; the times are 620 ms multiplied out, not measurements.*

satmux has two halves, both in `satmux.py`. The server runs on a Linux VM near the satellite's ground station. The client runs on your laptop and opens 12 TCP connections to the VM, which the code calls carriers. Each carrier is authenticated with an HMAC-SHA256 challenge over a pre-shared key, then stays open for the whole flight with a ping every 12 seconds.

Everything after that rides inside those 12 connections as small frames: a 7-byte header (type, stream ID, length) followed by the payload. Opening a new stream is one `FT_OPEN` frame carrying the hostname and port. No new TCP handshake crosses the satellite, and DNS is resolved by the VM, which sits a few milliseconds from the origin.

The client exposes this through three local ports:

| Local port | Protocol | Round trips to first byte | Who terminates TLS |
|---|---|---|---|
| `127.0.0.1:1080` | SOCKS5 | 2 | Your laptop |
| `127.0.0.1:8080` | HTTP CONNECT | 2 | Your laptop |
| `127.0.0.1:8081` | Fetch gate | 1 | The ground VM |

The SOCKS5 and CONNECT ports use a trick the source calls an optimistic open. A normal SOCKS proxy waits until the far side has connected before telling the client "OK". satmux answers OK straight away, in well under a millisecond, so your browser immediately sends its TLS ClientHello. The `FT_OPEN` frame and the ClientHello leave in the same burst, and the server queues the ClientHello until its own connection to the origin is up. That removes one more round trip. TLS still runs between your browser and the origin, so the VM only ever sees ciphertext. What's left is one round trip for TLS and one for the request.

The fetch gate goes further. You ask it for `http://127.0.0.1:8081/https://example.com/` and the client sends an encrypted frame holding just the method, URL and headers. The VM resolves DNS, completes a verified TLS handshake, follows up to five redirects, and streams the response back compressed with zlib level 6. One round trip, total. The price is that TLS now ends on the VM, not on your laptop.

## What BBR and 12 carriers change

{{< image "satmux_faster_inflight_wifi_tcp_multiplexing/satmux_carrier_pool_architecture.webp" "The satmux client on a laptop exposes SOCKS5 on port 1080, HTTP CONNECT on 8080 and a fetch gate on 8081, and sends everything over 12 TCP carriers on port 8444 to a satmux server on a ground VM, bypassing the cabin port 443 proxy" >}}

On Linux, every satmux socket gets two options set in `tune_socket`: `TCP_CONGESTION` to `bbr` and `TCP_MAXSEG` to 1280. <a href="https://github.com/google/bbr" target="_blank">BBR</a> is Google's congestion control algorithm, in the mainline kernel since 4.9. It builds a model of the path from measured bottleneck bandwidth and minimum round-trip time and paces packets to match, so a stray lost packet doesn't trigger a window cut the way it does in Cubic. Because the VM is the sender for downloads, switching its algorithm is enough. Your laptop doesn't need BBR to recieve faster, which is lucky, because macOS doesn't ship it.

The 1280-byte segment size is a conservative choice that keeps packets well under the usual 1500-byte MTU, leaving room for whatever encapsulation the satellite modem adds without fragmentation.

Why 12 carriers and not 1? Multiplexing many streams over one TCP connection has a well known flaw: a single lost packet stalls every stream on that connection until it's retransmitted, and here a retransmit costs at least 620 ms. Spreading streams across 12 connections limits the blast radius. The scheduler in `pick_carrier` tracks an exponentially decayed byte count per carrier (multiplied by 0.35 every second) and sends each new stream to the least busy one, so a carrier in the middle of a large download isn't handed your next API call. It also means 12 separate congestion windows ramping up in parallel, which is an old download-accelerator trick.

The cabin router still polices each seat. The README puts the cap at 4 to 5 Mbps typical, and nothing on your side changes that. Compression helps for text: HTML, JSON and source code shrink a lot under zlib, so effective throughput on those can beat the cap. Video and zip files won't.

## What the 3.6x benchmark actually measures

{{< image "satmux_faster_inflight_wifi_tcp_multiplexing/satmux_benchmark_inmarsat_gx.webp" "Bar chart of load times for six sites over Inmarsat GX: GitHub repo, GitHub API and Hacker News fail on raw cabin Wi-Fi and load in 2.28 to 4.66 s through satmux, while MDN Docs, Cloudflare and PyPI load 2.1 to 5.2 times faster" >}}

*Data: {{< link href="https://github.com/Th0rgal/satmux" >}}satmux README{{< /link >}}, one inflight run over Inmarsat GX.*

The numbers come from `bin/satmux-bench`, which is short enough to read in full. It fires six `curl` requests in parallel through satmux, then the same six directly, and prints both. Three things about it shape how I'd read the result.

It runs once. There's no repeat, no warm-up and no interleaving, and the satmux leg always goes first. Satellite links vary minute to minute, so a single pass tells you the direction of the effect more than its size.

The satmux leg uses the fetch gate on port 8081, not the SOCKS5 proxy. That is the 1-round-trip path where the VM terminates TLS. A browser pointed at the SOCKS5 port keeps end-to-end TLS and pays 2 round trips, so expect a smaller gain for normal browsing than the table suggests.

The 3.6x is a ratio of wall-clock times for the whole burst, 19.13 s against 5.35 s, and the raw side includes three requests that hit the 14-second timeout or were reset. For the three sites that loaded both ways, the speedups were 2.1x, 2.7x and 5.2x. I'd argue the more interesting result is the failures: GitHub and Hacker News didn't load at all on the raw connection and loaded in 2 to 5 seconds through port 8444. If your goal is `git push` over the Atlantic, "works" beats "3.6x".

## Tradeoffs I found in the source

None of these are hidden, but the README doesn't dwell on them.

- **The fetch gate drops request bodies.** `handle_fast_1rtt` reads the request line and headers and never reads a body, so a POST through port 8081 arrives at the origin empty. It also rewrites your `User-Agent` to `curl/8.7.1` and forces `Accept-Encoding: identity`. Treat it as a fast GET, which is how the bundled tools use it.
- **Gate traffic has encryption but no integrity check.** Frames are XORed with a keystream made from keyed BLAKE2b blocks. That hides the content, but there's no MAC on each frame, so someone on the path could flip bits without detection. The HMAC-SHA256 the README mentions covers the carrier handshake and key derivation only.
- **SOCKS5 frames aren't encrypted by satmux at all.** For HTTPS that's fine, since the payload is already TLS. The destination hostname in `FT_OPEN` crosses in clear text, though the TLS SNI would have shown it anyway. Plain HTTP on port 80 is compressed, not encrypted.
- **BBR is set on a best-effort basis.** The `setsockopt` call sits inside a bare `try/except`, so if the VM's kernel can't load BBR, satmux silently runs on Cubic. Check before you fly.
- **The server will connect anywhere for anyone holding the key**, including addresses local to the VM. Keep the PSK private and tear the VM down afterwards.
- **The default port in the code is 8443, while the README uses 8444.** Pass `--port` explicitly on both sides.
- **It's very young.** As of December 1, 2026 the repo has 2 commits, both from November 7, no tests, no tagged release and about 1,300 stars. The routing helper is macOS only; on Linux you'd point your apps at the proxy ports by hand.

And the limit no software fixes: one round trip still takes 580 to 650 ms. Interactive SSH and video calls stay painful.

## Running satmux on your next flight

I haven't had this on a plane, so the commands below are the README's, checked against the source and not against a satellite. Two things need doing while you still have real internet: rent the VM and confirm BBR.

The VM should sit close to where the satellite hands off to fiber. For Inmarsat GX on Middle East and European routes, the README says that's the Netherlands, so Amsterdam or Frankfurt. Once you're on cabin Wi-Fi, `curl ipinfo.io` shows the country and ASN you're exiting from.

On the VM, check that BBR is available:

```bash
sysctl net.ipv4.tcp_available_congestion_control
# net.ipv4.tcp_available_congestion_control = reno bbr cubic
```

If `bbr` is missing from that list, `sudo modprobe tcp_bbr` loads it on most distro kernels. Then generate a key on the laptop and start both ends:

```bash
# laptop
git clone https://github.com/Th0rgal/satmux.git && cd satmux
openssl rand -hex 32 > mux.psk && chmod 600 mux.psk
scp satmux.py mux.psk root@<SERVER_IP>:/root/

# ground VM
SATMUX_PSK=$(cat /root/mux.psk) python3 /root/satmux.py server --port 8444

# laptop again
SATMUX_PSK=$(cat mux.psk) python3 satmux.py client --host <SERVER_IP> --port 8444 --carriers 12 &
./bin/satmux-macos on <SERVER_IP>
```

The server needs Python 3.9 or newer and inbound TCP 8444 open. It has no dependencies outside the standard library. `satmux-macos on` sets the system SOCKS and HTTPS proxies for the Wi-Fi service, adds `http.proxy` to `~/.gitconfig`, and points the GitHub CLI at a Unix socket (`/tmp/satmux-gh-tls.sock`) through its `http_unix_socket` setting, since `gh` ignores the macOS system proxy. Run `./bin/satmux-macos off` after landing to undo all of it, then delete the VM.

The README also says to pause Tailscale or WireGuard while flying. Their UDP packets get blocked and retried, and the retries compete with your real traffic for airtime.

If you'd rather not run two-commit code, `ssh -D 1080 -p <port> user@<SERVER_IP>` to an sshd listening on a non-443 port gets you part of the way: it bypasses the port 443 proxy and resolves DNS on the ground, and the VM can still send with BBR. You lose the optimistic open and you're back to one TCP connection carrying everything. Our [SSH port forwarding guide](/blog/ssh_port_forwarding/) covers how `-D` works.

## Conclusion

To see what satmux is fixing without boarding a plane, add the latency to a Linux machine with <a href="https://man7.org/linux/man-pages/man8/tc-netem.8.html" target="_blank">netem</a>: `sudo tc qdisc add dev eth0 root netem delay 620ms loss 1%`, then load a few sites with `curl -w '%{time_starttransfer}\n'` and watch the first-byte time sit near 2.5 s. I haven't benchmarked satmux itself that way, and it would make a fairer test than a single flight. Remove the rule with `sudo tc qdisc del dev eth0 root`.

The pattern is older than the tool. Keep connections warm, move handshakes to the fast side of a slow hop, and pick a congestion controller that fits the link. It applies to any long, lossy path, and 990 lines of readable Python is a nice way to see all three pieces working together.
