---
title: "Reverse Proxy vs Forward Proxy: Where Localhost Tunnels Fit"
description: "Reverse proxy vs forward proxy compared by direction, TLS and headers: why a localhost tunnel is a reverse proxy, and how to test a tunnelled app from another country with a forward proxy."
date: 2026-11-25T11:20:00+05:30
lastmod: 2026-11-25T11:20:00+05:30
tags: ["reverse proxy", "networking", "tunneling", "http", "localhost"]
og_image: "images/reverse_proxy_vs_forward_proxy/reverse_proxy_vs_forward_proxy_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIlJldmVyc2UgUHJveHkgdnMgRm9yd2FyZCBQcm94eTogV2hlcmUgTG9jYWxob3N0IFR1bm5lbHMgRml0IiwKICAiZGVzY3JpcHRpb24iOiAiUmV2ZXJzZSBwcm94eSB2cyBmb3J3YXJkIHByb3h5IGNvbXBhcmVkIGJ5IGRpcmVjdGlvbiwgVExTIGFuZCBoZWFkZXJzOiB3aHkgYSBsb2NhbGhvc3QgdHVubmVsIGlzIGEgcmV2ZXJzZSBwcm94eSwgYW5kIGhvdyB0byB0ZXN0IGEgdHVubmVsbGVkIGFwcCBmcm9tIGFub3RoZXIgY291bnRyeSB3aXRoIGEgZm9yd2FyZCBwcm94eS4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvcmV2ZXJzZV9wcm94eV92c19mb3J3YXJkX3Byb3h5L3JldmVyc2VfcHJveHlfdnNfZm9yd2FyZF9wcm94eV9iYW5uZXIud2VicCIsCiAgImF1dGhvciI6ICAgIHsgIkB0eXBlIjogIk9yZ2FuaXphdGlvbiIsICJuYW1lIjogIlBpbmdneSIgfSwKICAicHVibGlzaGVyIjogeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiwgInVybCI6ICJodHRwczovL3BpbmdneS5pbyIgfSwKICAiZGF0ZVB1Ymxpc2hlZCI6ICIyMDI2LTExLTI1VDExOjIwOjAwKzA1OjMwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTEtMjVUMTE6MjA6MDArMDU6MzAiLAogICJtYWluRW50aXR5T2ZQYWdlIjogeyAiQHR5cGUiOiAiV2ViUGFnZSIsICJAaWQiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vYmxvZy9yZXZlcnNlX3Byb3h5X3ZzX2ZvcndhcmRfcHJveHkvIiB9LAogICJhcnRpY2xlU2VjdGlvbiI6ICJOZXR3b3JraW5nIiwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJJbnRlcm1lZGlhdGUiLAogICJrZXl3b3JkcyI6ICJyZXZlcnNlIHByb3h5IHZzIGZvcndhcmQgcHJveHksIGZvcndhcmQgcHJveHkgdnMgcmV2ZXJzZSBwcm94eSwgbG9jYWxob3N0IHR1bm5lbCwgcmV2ZXJzZSBwcm94eSwgZm9yd2FyZCBwcm94eSwgWC1Gb3J3YXJkZWQtRm9yLCBQUk9YWSBwcm90b2NvbCwgSFRUUCBDT05ORUNULCBzc2ggLVIsIGdlb2xvY2F0aW9uIHRlc3RpbmcsIGRhdGFjZW50ZXIgcHJveHkiLAogICJhYm91dCI6IFsKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiRm9yd2FyZCBwcm94eSIsICJkZXNjcmlwdGlvbiI6ICJBIHByb3h5IGNob3NlbiBhbmQgY29uZmlndXJlZCBieSB0aGUgY2xpZW50OyBvdmVyIEhUVFBTIGl0IHJlbGF5cyBhbiBlbmNyeXB0ZWQgQ09OTkVDVCB0dW5uZWwgYW5kIHRoZSBkZXN0aW5hdGlvbiBzZWVzIHRoZSBwcm94eSdzIGV4aXQgSVAuIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJSZXZlcnNlIHByb3h5IiwgImRlc2NyaXB0aW9uIjogIkEgcHJveHkgdGhhdCBhY3RzIGZvciB0aGUgc2VydmVyOiBETlMgcG9pbnRzIGF0IGl0LCBpdCB0ZXJtaW5hdGVzIFRMUyBhbmQgZm9yd2FyZHMgcmVxdWVzdHMgdG8gYSBiYWNrZW5kIG9uIGEgcHJpdmF0ZSBhZGRyZXNzLiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiTG9jYWxob3N0IHR1bm5lbCIsICJkZXNjcmlwdGlvbiI6ICJBIHJldmVyc2UgcHJveHkgd2hvc2UgYmFja2VuZCBkaWFscyBvdXQgdG8gdGhlIGVkZ2UsIHNvIGEgbWFjaGluZSB3aXRob3V0IGEgcHVibGljIGFkZHJlc3Mgb3Igb3BlbiBpbmJvdW5kIHBvcnQgY2FuIHNlcnZlIHB1YmxpYyB0cmFmZmljLiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiWC1Gb3J3YXJkZWQtRm9yIiwgImRlc2NyaXB0aW9uIjogIkhUVFAgaGVhZGVyIGEgcmV2ZXJzZSBwcm94eSBhZGRzIHRvIHRlbGwgdGhlIGJhY2tlbmQgdGhlIG9yaWdpbmFsIGNsaWVudCBhZGRyZXNzOyB0aGUgc3RhbmRhcmRpc2VkIGZvcm0gaXMgdGhlIEZvcndhcmRlZCBoZWFkZXIgZnJvbSBSRkMgNzIzOS4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBST1hZIHByb3RvY29sIiwgImRlc2NyaXB0aW9uIjogIkhBUHJveHkncyBwcm90b2NvbCBmb3IgcGFzc2luZyB0aGUgb3JpZ2luYWwgY2xpZW50IGFkZHJlc3Mgb3ZlciByYXcgVENQIGJ5IHByZXBlbmRpbmcgaXQgdG8gdGhlIGJ5dGUgc3RyZWFtLiIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiSFRUUCBDT05ORUNUIiwgImRlc2NyaXB0aW9uIjogIlRoZSBtZXRob2QgYSBjbGllbnQgdXNlcyB0byBhc2sgYSBmb3J3YXJkIHByb3h5IGZvciBhIFRDUCB0dW5uZWwgdG8gYSBob3N0LCBzbyBUTFMgcnVucyBlbmQgdG8gZW5kIGJldHdlZW4gY2xpZW50IGFuZCBkZXN0aW5hdGlvbi4iIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "reverse_proxy_vs_forward_proxy/reverse_proxy_vs_forward_proxy_banner.webp" "Reverse Proxy vs Forward Proxy: a tester's request goes through a forward proxy with a German exit IP to the Pinggy tunnel edge, which forwards it to localhost:3000 on a laptop behind NAT over an SSH connection the laptop opened" >}}

Run `ssh -p 443 -R0:localhost:3000 free.pinggy.io` on a laptop behind carrier-grade NAT, and a public HTTPS URL starts serving whatever listens on port 3000. You didn't change a router rule or open an inbound port. The command dialled out, the way a client behind a forward proxy does, but the endpoint it created accepts requests on behalf of a server. That's a reverse proxy's job.

That overlap is why the reverse proxy vs forward proxy question confuses people who work with tunnels. The two terms describe which side of the conversation the proxy represents. For example, when a client routes an outgoing request through a forward proxy, it can use {{< link href="https://www.flash.io/products/residential" >}}residential proxies{{< /link >}} to send the request through a residential IP address. The terms say nothing about who opened the TCP connection, and a localhost tunnel separates those two things on purpose.

{{% tldr %}}
- **A forward proxy acts for the client.** The client is configured to use it, and over HTTPS it only relays encrypted bytes through `CONNECT`, so it can't add headers.
- **A reverse proxy acts for the server.** DNS points at it, it terminates TLS, and it tells the backend who the visitor was through `X-Forwarded-For` or `Forwarded`.
- **A localhost tunnel is a reverse proxy** whose backend dials out to the edge, so no inbound port is needed. The app sees `127.0.0.1` unless it reads the forwarded headers.
- **To test a tunnelled app from another country**, send a request through a forward proxy with an exit IP there and compare `X-Forwarded-For` in the Pinggy web debugger.
{{% /tldr %}}

## Forward proxies are chosen by the client

A forward proxy acts for the client. RFC 9110 defines a proxy as "a message-forwarding agent that is chosen by the client", and *chosen* carries the meaning: the client is configured to use it through `curl -x`, the `HTTPS_PROXY` environment variable, a browser setting or a PAC file. The destination server sees the proxy's exit address as the source.

Squid on port 3128 is the classic self-hosted example. The quickest one is `ssh -D 1080 user@vps`, which turns any SSH server into a SOCKS5 forward proxy. Commercial proxy providers sell the same function as a service, with exit IPs in the countries you pick. Open-source nginx couldn't answer a `CONNECT` request without a third-party patch untill version 1.31 added `ngx_http_tunnel_module`.

### Forward proxies read HTTP but only relay HTTPS

For a plain `http://` URL, the client sends the whole request to the proxy, absolute URL included. The proxy can read it, cache it and add headers such as `Via` or `X-Forwarded-For`.

HTTPS works differently. The client sends `CONNECT host:443`, the proxy opens a TCP connection to that host and relays bytes in both directions. The TLS handshake happens between the client and the destination, so the proxy sees a hostname, a port and ciphertext. It can't add a header to a request it can't read. Over HTTPS, then, a forward proxy has no way to write your real address into `X-Forwarded-For`.

Authentication failures come back as `407 Proxy Authentication Required`. A 407 always comes from the proxy; the request never reached the destination.

## Reverse proxies are run by the server operator

A reverse proxy acts for the server. DNS for the public hostname points at the proxy, which accepts the connection on port 443, terminates TLS with the site's certificate and passes the request to a backend on a private address. nginx with `proxy_pass`, HAProxy, Caddy with `reverse_proxy`, Traefik and Envoy are the common choices, and a CDN such as Cloudflare is the same thing run as a global service. RFC 9110 calls this role a gateway.

### The backend sees the proxy, not the visitor

The backend's TCP peer is the proxy. Without extra information, the backend recieves every request from one internal address such as `10.0.0.5` or `127.0.0.1`.

HTTP reverse proxies solve this with `X-Forwarded-For`, `X-Forwarded-Proto`, `X-Forwarded-Host` and the standardised `Forwarded` header from RFC 7239. Raw TCP has no header to write into, so HAProxy introduced the PROXY protocol in 2010, which prepends the original address to the byte stream. When the backend is down, the reverse proxy answers with `502 Bad Gateway` or `504 Gateway Timeout`.

## Reverse proxy vs forward proxy vs localhost tunnel

A forward proxy represents clients and a reverse proxy represents servers. Most forward proxy vs reverse proxy comparisons stop at those two columns. This one adds localhost tunnels as a third, because a tunnel shares rows with both.

| | Forward proxy | Reverse proxy | Localhost tunnel |
|---|---|---|---|
| Acts on behalf of | The client | The server | The server, here your own machine |
| Who configures it | The client: `curl -x`, `HTTPS_PROXY`, browser settings | The server operator; DNS points at the proxy | The developer, with one command |
| Connection direction | Client to proxy, proxy to origin | Client to proxy, proxy to backend | Visitor to edge; origin to edge, opened from the origin |
| Inbound port needed | None | 80 and 443 on a public address | None |
| Source address the app sees | The proxy's exit IP | The proxy's internal address, unless it reads forwarded headers | `127.0.0.1`, unless it reads forwarded headers |
| TLS | Passed through with `CONNECT`, not decrypted | Terminated at the proxy, which holds the certificate | Terminated at the edge (HTTP tunnels) or passed through (TLS tunnels) |
| Characteristic errors | 407; 403 on a refused `CONNECT` | 502 or 504 when the backend is down or slow | 502 when nothing listens on the local port |
| Examples | Squid, `ssh -D`, commercial proxy providers | nginx, HAProxy, Caddy, Traefik, Cloudflare | Pinggy, ngrok, cloudflared, `ssh -R` |

{{< image "reverse_proxy_vs_forward_proxy/forward_vs_reverse_proxy_diagram.webp" "Diagram in two rows: a client sends CONNECT to a forward proxy with exit IP 203.0.113.25, grouped as configured by the client, and the origin server sees that IP; below, a client reaches a reverse proxy over the internet, grouped with the backend at 10.0.0.5:3000 as run by the server operator" >}}

*Figure 1. Reverse proxy vs forward proxy: the first is the server operator's tool, the second is the client's.*

Two rows settle most reverse proxy vs forward proxy confusion. "Inbound port needed" explains why tunnels exist: a classic reverse proxy needs a public address with port 443 open, and a laptop on hotel Wi-Fi or 4G has neither. "Source address the app sees" explains most bugs that appear the first time an app runs behind any proxy.

## A localhost tunnel is a reverse proxy

### A reverse proxy with the upstream connection turned around

In reverse proxy vs forward proxy terms, a localhost tunnel is a reverse proxy. The edge server owns the public hostname, terminates TLS and forwards requests to an origin. The unusual part is the leg between edge and origin: the proxy doesn't dial the backend. The backend dials the proxy and keeps that connection open.

With Pinggy that leg is SSH remote forwarding. The `-R0:localhost:3000` flag asks the server to allocate a public endpoint and send its traffic down the SSH session to port 3000 on the client. The SSH connection itself uses port 443, so it gets through firewalls that only allow outbound HTTPS. ngrok and cloudflared do the same job with their own agents and protocols.

[Pinggy's documentation](https://pinggy.io/docs/advanced/advanced_options/) says so directly: HTTP(S) tunnels run in reverse proxy mode by default and add `X-Forwarded-For`, `X-Forwarded-Proto`, `X-Forwarded-Host` and `Forwarded` to each request. The `x:noreverseproxy` argument switches that off, and `x:haproxy` enables the PROXY protocol on TCP tunnels.

You can build the same thing with any VPS: `ssh -R 8080:localhost:3000 user@vps`, plus nginx or Caddy in front for TLS. Two details catch people out. OpenSSH's `GatewayPorts` option defaults to `no`, so the forwarded port binds to loopback only. And the session dies quietly on a flaky link unless `ServerAliveInterval` or autossh is set.

The forward proxy resemblance comes down to the direction of the first packet. The tunnel client dials out, as a browser behind a forward proxy would, and the likeness ends there. A tunnel doesn't relay your outgoing requests anywhere.

### Free tiers cap time, data or concurrency

The limits differ in kind. Pinggy's free plan closes a tunnel after 60 minutes and issues a new random URL on restart, with no cap on data transfer. ngrok's free plan has no session timeout but meters usage at 1 GB of outbound data and 20,000 HTTP requests a month, and it shows an interstitial page to browser GET requests. Cloudflare's Quick Tunnels allow 200 in-flight requests, return 429 beyond that and don't support Server-Sent Events.

A load test reaches the 1 GB and 200-request ceilings quickly, and a long demo runs into the 60-minute timer, which Pinggy's paid plans (from $2.50 a month) replace with a persistent URL.

## Test a tunnelled app through a forward proxy

A tunnel tells you the outside world can reach your app. It doesn't tell you what the app does for a visitor in Frankfurt. Geo-based pricing, consent banners, language redirects and IP-keyed rate limits all depend on the visitor's address, and from your desk every request carries the same one.

Here both proxy types meet in a single request. The forward proxy supplies a client address in another country. The tunnel, acting as the reverse proxy, delivers that request to localhost and records the address in a header.

{{< image "reverse_proxy_vs_forward_proxy/forward_proxy_through_tunnel_to_localhost.webp" "Diagram of a curl request passing through a forward proxy with the German exit IP 203.0.113.25 and the Pinggy tunnel edge to localhost:3000 on a laptop, where the app sees socket peer 127.0.0.1 and X-Forwarded-For 203.0.113.25" >}}

*Figure 2. The forward proxy changes who the visitor appears to be. The tunnel edge decides what the app is told about it.*

1. Start the app, then start the tunnel with the web debugger port forwarded, and copy the HTTPS URL it prints:

   ```bash
   ssh -p 443 -R0:localhost:3000 -L4300:localhost:4300 free.pinggy.io
   ```

2. Send one request directly and one through the proxy. For SOCKS5, use the `socks5h://` scheme so that DNS is resolved at the proxy.

   ```bash
   curl https://TUNNEL_HOST/
   curl -x http://USER:PASS@PROXY_IP:PORT https://TUNNEL_HOST/
   ```

3. Open `http://localhost:4300` and compare the two requests. `X-Forwarded-For` should hold your own address on the first and the proxy's exit IP on the second.
4. Repeat the proxied request against the plain `http://` URL. Here the proxy can read the request, so look for a `Via` header or your real address in `X-Forwarded-For`.
5. Confirm that the app acted on the header: the response should carry the German price, banner or redirect.

### Frameworks have to trust the tunnel hop

When step 3 fails, the cause is nearly always in the app. Behind a tunnel the socket peer is `127.0.0.1`, because the SSH client on your machine makes the final connection. A framework that ignores forwarded headers by default therefore treats every visitor as local.

In Express, `app.set('trust proxy', 'loopback')` corrects `req.ip`. Without it, express-rate-limit logs `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR` as soon as the header shows up. Django needs the tunnel hostname in `ALLOWED_HOSTS`, and `SECURE_PROXY_SSL_HEADER` set before `request.is_secure()` returns true. Vite's dev server has rejected unknown `Host` headers since versions 5.4.12 and 6.0.9, so the tunnel hostname goes into `server.allowedHosts`.

The opposite mistake is worse. Trusting `X-Forwarded-For` from any source lets a client write its own address into your logs and rate limiter, so trust only the hop you know (loopback, in a tunnel setup) and read the value it appended. [Pinggy's guide to X-Forwarded-For and Forwarded headers](https://pinggy.io/blog/x_forwarded_for_and_forwarded_headers/) covers the parsing rules and the spoofing cases in more depth.

A static proxy address has one more use. The `w:` option restricts a Pinggy tunnel to listed IPs or CIDR ranges and drops everything else without a response. Allowlisting one dedicated proxy IP keeps a staging build reachable for a remote tester and closed to scanners.

## Forward proxy providers for tunnel testing

The requirements are modest: a handful of requests per test, a known country and, ideally, an address that stays the same so it can be allowlisted. That points to dedicated datacenter IPv4 proxies sold per IP, not to rotating pools sold per gigabyte.

| Provider | Dedicated datacenter IPv4, entry price | Smallest plan shown | Protocols | Relevant for tunnel tests |
|---|---|---|---|---|
| Proxys.io | $2.30 per IP for 1 to 4 IPs, $1.60 for 5 to 49 | 1 IP | HTTP(S) and SOCKS5 on each IP | 70+ countries; password or IP authorisation; 7 Mbps per proxy; 24-hour refund |
| IPRoyal | From $1.57 per IP; $1.48 on 60 days, $1.39 on 90 | Not stated on the pricing page | HTTP(S), SOCKS5 | 50+ countries |
| Webshare | About $1.33 per IP on a 20-IP dedicated plan ($26.60) | Free plan: 10 shared proxies, 1 GB a month | HTTP, SOCKS5 | Free tier covers a one-off header check; shared IPs suit allowlisting poorly |
| Decodo | $3.33 per IP on 3 IPs ($9.99 + VAT), $2.90 on 10 | 3 IPs | HTTP(S), SOCKS5 | 14-day money-back option |
| Bright Data | $2.20 per IP on 10 dedicated IPs; shared from $1.40; $0.60 per GB pay as you go | 10 IPs on per-IP plans | HTTP(S), SOCKS5 | Per-GB billing suits a few test requests |

*Prices as listed when this post was published, for 30-day terms, before tax. Webshare figures come from published plan breakdowns and should be confirmed at checkout.*

Proxys.io sells single dedicated IPv4 addresses in more than 70 countries, and each address answers on an HTTP(S) port and a SOCKS5 port, with login and password or IP-based authorisation. One IP costs $2.30 for 30 days, and the rate drops to $1.60 from five.

IPRoyal's entry rate is $0.73 lower per IP. Webshare's free plan costs nothing for a one-off header check. The Proxys.io channel is 7 Mbps per proxy (10 on request), which is enough for functional tests and too little for load tests.

City-level checks need residential addresses. Proxys.io prices those at $4 per GB with city targeting across 195 countries, but the exit IP rotates every 2 to 60 minutes, so it can't be allowlisted.

Switching provider is worth it when the country you need is missing, when shared IPs make allowlisting pointless, or when a minimum order of 3 or 10 IPs means paying for idle addresses.

## Pick by where the service runs

The reverse proxy vs forward proxy choice follows from where the service runs and which side needs representing.

- Your code makes outbound requests and the destination should see another address or country: forward proxy.
- Several services share a server with a public IP and need one TLS endpoint, routing and caching: reverse proxy.
- The service runs on a laptop, a Raspberry Pi or a container with no public address, and someone outside has to reach it: localhost tunnel.
- You need to see how that tunnelled service treats visitors from another region: tunnel plus forward proxy, as in the test above.

## FAQ

### Is a localhost tunnel a reverse proxy or a forward proxy?

A reverse proxy. It accepts requests for your server and adds forwarding headers. Only the connection from origin to edge is outbound.

### Can a forward proxy act as a reverse proxy?

The same software often can: Squid has an accelerator mode, and nginx and Apache handle both roles. A given deployment is still one or the other, and a commercial forward proxy can't publish your localhost, since it has no route to it.

### Do I need both forward and reverse proxies in production?

Most teams already run both: a reverse proxy in front of the app, and forward proxies wherever outbound traffic has to leave from a controlled address. In development the tunnel stands in for the first. Add the second on the day a bug report says the problem only happens for users in another country, and reproduce it with one proxied curl before changing any code.
