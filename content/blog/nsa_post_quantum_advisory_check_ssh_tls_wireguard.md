---
title: "NSA Says Move to Post-Quantum Now: Check Your SSH, TLS and WireGuard"
description: "The NSA's December 2026 advisory asks for an immediate move to post-quantum cryptography. Here is what it flags, and the exact commands to check which key exchange your SSH, TLS and WireGuard connections use."
date: 2026-12-03T18:30:00+05:30
lastmod: 2026-12-03T18:30:00+05:30
draft: false
tags: ["post-quantum cryptography", "security", "ssh", "TLS", "WireGuard"]
og_image: "images/nsa_post_quantum_advisory_check_ssh_tls_wireguard/nsa_post_quantum_advisory_check_ssh_tls_wireguard_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIGNoZWNrIGlmIHlvdXIgU1NILCBUTFMgYW5kIFdpcmVHdWFyZCBjb25uZWN0aW9ucyB1c2UgcG9zdC1xdWFudHVtIGtleSBleGNoYW5nZSIsCiAgImRlc2NyaXB0aW9uIjogIlRoZSBOU0EncyBEZWNlbWJlciAyMDI2IGFkdmlzb3J5IGFza3MgZm9yIGFuIGltbWVkaWF0ZSBtb3ZlIHRvIHBvc3QtcXVhbnR1bSBjcnlwdG9ncmFwaHkuIEhlcmUgaXMgd2hhdCBpdCBmbGFncywgYW5kIHRoZSBleGFjdCBjb21tYW5kcyB0byBjaGVjayB3aGljaCBrZXkgZXhjaGFuZ2UgeW91ciBTU0gsIFRMUyBhbmQgV2lyZUd1YXJkIGNvbm5lY3Rpb25zIHVzZS4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvbnNhX3Bvc3RfcXVhbnR1bV9hZHZpc29yeV9jaGVja19zc2hfdGxzX3dpcmVndWFyZC9uc2FfcG9zdF9xdWFudHVtX2Fkdmlzb3J5X2NoZWNrX3NzaF90bHNfd2lyZWd1YXJkX2Jhbm5lci53ZWJwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMDNUMTg6MzA6MDArMDU6MzAiLAogICJzdGVwIjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ2hlY2sgdGhlIFNTSCBrZXkgZXhjaGFuZ2UiLAogICAgICAidGV4dCI6ICJSdW4gc3NoIC12IHVzZXJAeW91ci1zZXJ2ZXIgMj4mMSB8IGdyZXAgJ2tleDogYWxnb3JpdGhtJy4gQSBwb3N0LXF1YW50dW0gc2Vzc2lvbiBzaG93cyBtbGtlbTc2OHgyNTUxOS1zaGEyNTYgb3Igc250cnVwNzYxeDI1NTE5LXNoYTUxMi4gY3VydmUyNTUxOS1zaGEyNTYgb3IgZWNkaC1zaGEyLW5pc3RwMjU2IG1lYW5zIHRoZSBzZXJ2ZXIgbmVlZHMgT3BlblNTSCA5LjAgb3IgbGF0ZXIsIG9yIGEgS2V4QWxnb3JpdGhtcyBsaW5lIHRoYXQgYWxsb3dzIHRoZSBoeWJyaWRzLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJDaGVjayB3aGljaCBPcGVuU1NMIHlvdXIgVExTIHNvZnR3YXJlIHVzZXMiLAogICAgICAidGV4dCI6ICJSdW4gb3BlbnNzbCB2ZXJzaW9uLiBIeWJyaWQgTUwtS0VNIGtleSBleGNoYW5nZSAoWDI1NTE5TUxLRU03NjgpIG5lZWRzIE9wZW5TU0wgMy41LjAgb3IgbGF0ZXIuIFVidW50dSAyNC4wNCBzaGlwcyAzLjAuMTMsIHNvIGN1cmwgYW5kIG5naW54IHRoZXJlIG5lZ290aWF0ZSBwbGFpbiBYMjU1MTkuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkNoZWNrIHRoZSBUTFMga2V5IGV4Y2hhbmdlIG9mIGEgc2VydmVyIiwKICAgICAgInRleHQiOiAiV2l0aCBOb2RlIG9uIE9wZW5TU0wgMy41IG9yIGxhdGVyLCBydW4gbm9kZSAtZSBcInJlcXVpcmUoJ3RscycpLmNvbm5lY3Qoe2hvc3Q6J2V4YW1wbGUuY29tJyxwb3J0OjQ0MyxzZXJ2ZXJuYW1lOidleGFtcGxlLmNvbScsZW5hYmxlVHJhY2U6dHJ1ZX0sZnVuY3Rpb24oKXt0aGlzLmVuZCgpfSlcIiAyPiYxIHwgZ3JlcCBOYW1lZEdyb3VwIHwgdGFpbCAtMS4gQSBwb3N0LXF1YW50dW0gaGFuZHNoYWtlIHByaW50cyBOYW1lZEdyb3VwOiBYMjU1MTlNTEtFTTc2OCAoNDU4OCkuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkFkZCBhIHByZS1zaGFyZWQga2V5IHRvIFdpcmVHdWFyZCBwZWVycyIsCiAgICAgICJ0ZXh0IjogIlJ1biB3ZyBnZW5wc2sgPiBwZWVyMS5wc2ssIGFkZCBQcmVzaGFyZWRLZXkgPSA8a2V5PiB0byB0aGUgW1BlZXJdIHNlY3Rpb24gb24gYm90aCBlbmRzLCByZXN0YXJ0IHRoZSBpbnRlcmZhY2UsIGFuZCBjb25maXJtIHdpdGggc3VkbyB3ZyBzaG93IHdnMCBwcmVzaGFyZWQta2V5cy4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ2hlY2sgYm90aCBsZWdzIG9mIGEgdHVubmVsIiwKICAgICAgInRleHQiOiAiRm9yIGEgUGluZ2d5IHR1bm5lbCwgcnVuIHNzaCAtdiAtcCA0NDMgLVIwOmxvY2FsaG9zdDo4MDAwIGZyZWUucGluZ2d5LmlvIDI+JjEgfCBncmVwICdrZXg6IGFsZ29yaXRobScgZm9yIHRoZSBTU0ggbGVnLCBhbmQgcmVhZCB0aGUga2V5IGV4Y2hhbmdlIGluIHRoZSBicm93c2VyIERldlRvb2xzIFNlY3VyaXR5IHBhbmVsIGZvciB0aGUgcHVibGljIEhUVFBTIGxlZy4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "nsa_post_quantum_advisory_check_ssh_tls_wireguard/nsa_post_quantum_advisory_check_ssh_tls_wireguard_banner.webp" "Banner asking Is your key exchange post-quantum, with three cards showing the value to look for in SSH (mlkem768x25519-sha256), TLS 1.3 (X25519MLKEM768) and WireGuard (PresharedKey)" >}}

On December 2, 2026 the NSA told the owners, operators and vendors of US national security systems to "immediately accelerate the transition to post-quantum cryptography". The reason is new: not a quantum computer, but findings that AI labs disclosed to the government, which according to the NSA "impact the security of some cryptographic systems currently in use". Nobody has said publicly which systems. The practical question for everyone else is smaller and answerable in ten minutes: which key exchange do your own connections negotiate right now?

I checked a stock Ubuntu 24.04 box, the kind of machine a lot of us deploy to and develop on. Its SSH client already prefers a post-quantum hybrid. Its system OpenSSL cannot speak one at all. And Node on the same machine can, because it carries its own newer OpenSSL. That split is typical, and it is why you have to check per program, not per machine.

{{% tldr %}}

1. **The advisory is about speed, not a published break.** The NSA, CISA and the Office of the National Cyber Director say AI-assisted research affects some cryptography in use, and that it does "not present an immediate and widespread threat". No algorithm has been named.
2. **Key exchange comes first.** Traffic recorded today can be decrypted later, so the fix that matters now is a hybrid key exchange with ML-KEM: `mlkem768x25519-sha256` in SSH, `X25519MLKEM768` in TLS 1.3.
3. **SSH is probably fine already.** OpenSSH has defaulted to a post-quantum hybrid since 9.0 (April 2022). Run `ssh -v` and read the `kex: algorithm` line.
4. **TLS depends on the library, not the OS.** OpenSSL needs 3.5 or later. On Ubuntu 24.04 the system OpenSSL is 3.0.13, so `curl` and nginx negotiate plain X25519 even when the other side offers more.
5. **WireGuard has no post-quantum handshake yet.** Its author's advice for now is the optional 256-bit pre-shared key. A WireGuard v2 is being worked on.

{{% /tldr %}}

## What the NSA advisory says, and what it leaves out

Three documents came out on the same day. The {{< link href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" >}}NSA press release{{< /link >}} carries the urgent wording and comes with a technical advisory for national security systems. A {{< link href="https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities" >}}joint statement from ONCD, NSA and CISA{{< /link >}} is the calmer one, written for the general public: frontier AI models have solved some long-open math problems, this affects cryptography, and after talking to the companies involved the agencies do not see "an immediate and widespread threat". Then Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle {{< link href="https://openai.com/index/joint-statement-post-quantum-cryptography/" >}}signed a short statement{{< /link >}} backing the guidance.

None of the three says which algorithm lost how much security. The only public result in the neighbourhood is from two days earlier: on November 30 Anthropic published four papers on lattice problems, including a quantum algorithm against the math underneath ML-KEM. The cryptographers who reviewed it call the cost "galactic", meaning it only wins at sizes that will never exist, and it needs a quantum computer anyway. That result does not explain an urgent advisory, so people have been reading the advisory's fine print instead.

The most quoted reading is {{< link href="https://words.filippo.io/nsa-advisory/" >}}Filippo Valsorda's{{< /link >}}, who maintains much of Go's cryptography. The advisory asks operators to inventory every use of algorithms outside the NSA's approved suites, and the examples it lists are DSA, old Diffie-Hellman groups, EdDSA, pairing-based crypto, and elliptic curves other than P-384 and P-521. RSA is not on that list. P-384 is explicitly named as an acceptable stopgap for certificate roots, next to RSA 3072. His conclusion: this is a "get off 256-bit elliptic curves" notice, covering P-256 and the Curve25519 family (X25519, Ed25519), and the threat is a classical attack, not a quantum one.

That is an inference, and not everyone buys it. {{< link href="https://unmitigatedrisk.com/2026/12/why-the-nsa-wants-you-to-hurry/" >}}Ryan Hurst points out{{< /link >}} that the NSA's older guidance already required P-384 and RSA 3072, so the same list would appear with or without a new attack. The UK's NCSC responded by pointing at its existing 2031 timetable. What both readings agree on is teh to-do list, and that list was already the plan: hybrid key exchange with ML-KEM now, post-quantum signatures as soon as your stack has them.

{{< image "nsa_post_quantum_advisory_check_ssh_tls_wireguard/nsa_advisory_algorithms_flagged_stopgap_target.webp" "Three columns sorting algorithms by the NSA advisory: inventory and replace P-256, X25519, Ed25519, DSA and old DH groups; RSA 3072 and P-384 allowed as a stopgap; move to ML-KEM, ML-DSA and the X25519MLKEM768 hybrid" >}}

*The sorting follows the advisory's own wording; the reasons behind it are not public.*

## Why key exchange is the part to fix first

A TLS or SSH session uses public-key cryptography for two separate jobs. Key exchange produces the secret that encrypts the session. Authentication (a certificate, a host key) proves who is on the other end.

They fail differently. If someone records your encrypted traffic today and breaks the key exchange in three years, they read today's traffic. That is "harvest now, decrypt later", and no later upgrade un-records the copy. A broken signature algorithm is only useful to an attacker at the moment of the connection, to impersonate a server or sign a fake update. So the order has always been: key exchange now, signatures before anyone can forge them. The advisory compresses the second deadline, but the first one was already overdue.

The replacement for key exchange is ML-KEM, standardised by NIST as FIPS 203. In practice it gets deployed as a hybrid: the client and server run X25519 and ML-KEM-768 side by side and mix both results into the session key, so an attacker has to break both. In TLS 1.3 that hybrid is the group `X25519MLKEM768`, defined in {{< link href="https://www.rfc-editor.org/rfc/rfc10024.html" >}}RFC 10024{{< /link >}}. The NSA used to prefer pure ML-KEM over hybrids; this advisory explicitly says a hybrid configured per RFC 10024 is fine, because it is what software ships today.

The cost is bytes. An X25519 public key is 32 bytes. An ML-KEM-768 public key is 1,184 bytes and the server's reply is 1,088. I measured the effect on a real handshake between two Node 22 processes on localhost:

{{< image "nsa_post_quantum_advisory_check_ssh_tls_wireguard/tls_handshake_size_x25519_vs_x25519mlkem768.webp" "Bar chart of TLS 1.3 handshake sizes: ClientHello grows from 325 bytes with X25519 to 1,559 bytes with X25519MLKEM768, ServerHello from 118 to 1,206 bytes, against a 1,500-byte packet line" >}}

*Data: measured for this post with Node's TLS trace on localhost, December 2026.*

About 2.3 KB extra per new connection is nothing for a web page. The side effect that does bite is that the ClientHello no longer fits in one packet, and some old middleboxes and load balancers choke on a ClientHello split across two. If a client starts timing out during the handshake right after an upgrade, that is the first thing to suspect.

## How to check your SSH connections

SSH is the good news. OpenSSH added the hybrid `sntrup761x25519-sha512` and made it the default key exchange in 9.0, in April 2022. Version 9.9 added `mlkem768x25519-sha256`, and 10.0 (April 2025) made that the default. Both are hybrids with X25519, and both protect against recorded traffic being decrypted later.

List what your client supports and in what order it asks:

```bash
ssh -V
ssh -Q kex | grep -E 'sntrup|mlkem'
ssh -G example.com | grep -i '^kexalgorithms'
```

On Ubuntu 24.04 that prints `OpenSSH_9.6p1`, one line `sntrup761x25519-sha512@openssh.com`, and a preference list that starts with it. So this client has the older hybrid and not ML-KEM.

What a client supports is only half of it. The server has to agree, so check a real connection:

```bash
ssh -v user@your-server 2>&1 | grep 'kex: algorithm'
```

You want `debug1: kex: algorithm: mlkem768x25519-sha256` or the `sntrup761x25519-sha512` one. If it says `curve25519-sha256` or `ecdh-sha2-nistp256`, the session key came from a 256-bit elliptic curve alone. From OpenSSH 10.1 on you do not even need `-v`, because the client prints this on every such connection:

```
** WARNING: connection is not using a post-quantum key exchange algorithm.
** This session may be vulnerable to "store now, decrypt later" attacks.
** The server may need to be upgraded. See https://openssh.com/pq.html
```

The usual causes are a server older than 9.0, an appliance or Git host running its own SSH implementation, or a hardening guide from years ago that pinned `KexAlgorithms` in `sshd_config` to a list without the hybrids. Grep for that line before you blame the version.

One distinction matters if you have to satisfy an auditor. `sntrup761` is not a NIST algorithm. When the NSA says PQC it means ML-KEM, so on paper you want `mlkem768x25519-sha256`, which needs OpenSSH 9.9 or later on both ends. For the practical worry of recorded traffic, either hybrid does the job.

Host keys and user keys are the signature half. OpenSSH 10.6, released in October 2026, enables a hybrid post-quantum signature type, `ssh-mldsa44-ed25519`; the {{< link href="https://www.openssh.org/releasenotes.html" >}}release notes{{< /link >}} give `ssh-keygen -t mldsa44-ed25519` for generating one. I could not test that here, since the test box has 9.6. Until it reaches you, an RSA 3072 key is the conservative choice if you take the "256-bit curves" reading seriously, and it costs nothing to add one next to your Ed25519 key.

## How to check your TLS connections

TLS is where the Ubuntu box falls over. Hybrid ML-KEM arrived in OpenSSL 3.5.0 on April 8, 2025, which also started sending an `X25519MLKEM768` key share by default. Ubuntu 24.04 ships 3.0.13:

```bash
$ openssl version
OpenSSL 3.0.13 30 Jan 2024
$ openssl s_client -groups X25519MLKEM768 -connect example.com:443
Call to SSL_CONF_cmd(-groups, X25519MLKEM768) failed
...group 'X25519MLKEM768' cannot be set
```

Everything linked against that library, `curl` and the distro's nginx included, tops out at X25519. `curl -sv` tells you what it got in one line. Against a local test server that does support the hybrid, the system curl still printed `SSL connection using TLSv1.3 / TLS_AES_256_GCM_SHA384 / X25519 / RSASSA-PSS`.

Node on the same machine is a different story: `node -p process.versions.openssl` prints `3.5.9`, because Node bundles its own copy. That makes it a handy probe when the system `openssl` is too old. This one-liner prints the group the server picked:

```bash
node -e "require('tls').connect({host:'example.com',port:443,servername:'example.com',enableTrace:true},function(){this.end()})" 2>&1 | grep NamedGroup | tail -1
```

A post-quantum handshake ends with `NamedGroup: X25519MLKEM768 (4588)`. A classical one ends with `NamedGroup: ecdh_x25519 (29)`. With OpenSSL 3.5 or later on your PATH, the `s_client` command above does the same job and reports the negotiated group in its summary.

In a browser, open DevTools, go to the Security panel (Chrome moved it under "Privacy and security"), and read the key exchange line for the connection. Chrome and Firefox have both offered `X25519MLKEM768` by default since late 2024, so browser traffic is post-quantum whenever the server is. Cloudflare says 73% of human connections to its network already are.

Where the common pieces stand:

<table style="width:100%;border-collapse:collapse;">
<thead>
<tr>
  <th style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Software</th>
  <th style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Post-quantum key exchange</th>
  <th style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;background:#f5f7fa;color:#333;font-weight:bold;">Since</th>
</tr>
</thead>
<tbody>
<tr>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">OpenSSH</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><code>sntrup761x25519-sha512</code>, then <code>mlkem768x25519-sha256</code></td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">9.0 default; ML-KEM default from 10.0</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">OpenSSL (curl, nginx, Python, Ruby)</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><code>X25519MLKEM768</code></td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">3.5.0, on by default</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">Go <code>crypto/tls</code> (Caddy, Traefik)</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><code>X25519MLKEM768</code></td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">Go 1.24, on by default</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">Node.js</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;"><code>X25519MLKEM768</code></td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">Builds bundling OpenSSL 3.5 (22.23.5 does)</td>
</tr>
<tr>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">WireGuard</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">None; optional pre-shared key</td>
  <td style="border:1px solid #ddd;padding:0.4em 0.4em;text-align:left;">v2 in design</td>
</tr>
</tbody>
</table>

For your own servers the fix is mostly "run a newer TLS library". A Go binary built with 1.24 or later already does it with no config. With nginx on OpenSSL 3.5 the default group list includes the hybrid; if you set `ssl_ecdh_curve` yourself at some point, that line is now what holds you back, and it needs `X25519MLKEM768` at the front. I have not run that nginx config myself, so test it against the Node probe above. If you cannot upgrade the box, putting a CDN or a reverse proxy with a current TLS stack in front fixes the public leg, though the hop behind it stays classical.

Certificates are the unsolved half. Public CAs do not issue ML-DSA certificates for the web yet, so there is nothing for you to rotate to today. Cloudflare has pulled its own "fully post-quantum" target forward from 2029 to 2027 and plans to issue its first post-quantum Merkle Tree Certificates in early 2027. For a private CA you run yourself, the advisory's stopgap is RSA 3072 or P-384 roots.

## How to check your WireGuard tunnels

WireGuard has one fixed set of primitives and no negotiation. The handshake is Curve25519, full stop, so there is nothing to grep for and no flag that turns on ML-KEM. If the 256-bit curve worry is right, WireGuard is squarely in scope.

Jason Donenfeld, WireGuard's author, {{< link href="https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html" >}}answered on the mailing list{{< /link >}} the same day. Two things in that email matter. First, a WireGuard v2 is being investigated, with the frank caveat that fitting today's post-quantum primitives into something as small and clean as WireGuard is hard. Second, there is a mitigation that has been in the protocol since the beginning: an optional 256-bit pre-shared key that gets mixed into every handshake. With it, an attacker who breaks Curve25519 still has to guess a ChaCha20 key.

```bash
wg genpsk > peer1.psk    # 32 random bytes, base64
```

Add it to the `[Peer]` section on both ends and restart the interface:

```ini
[Peer]
PublicKey = <peer public key>
PresharedKey = <contents of peer1.psk>
```

`sudo wg show wg0 preshared-keys` lists each peer with its key, or `(none)` for the peers you missed. I generated the key on the test box but did not bring up an interface there, because its kernel has no WireGuard module loaded.

The catch is in the name. The key has to be shared ahead of time over a channel you already trust, one key per pair of peers. Copying it over an SSH session that itself negotiated a post-quantum key exchange is a reasonable way to do it; pasting it into a chat app is not. For more than a handful of peers this gets tedious, which is the gap tools like {{< link href="https://rosenpass.eu/" >}}Rosenpass{{< /link >}} fill: they run a post-quantum key exchange next to WireGuard and keep rotating the result into the pre-shared key slot. Donenfeld's email describes the same trick. Our [WireGuard vs OpenVPN comparison](/blog/wireguard_vs_openvpn_which_one_to_self_host/) covers the rest of the protocol if you need the background.

## Checking a Pinggy tunnel, one leg at a time

A tunnel is a good exercise for this, because one request crosses two encrypted connections that were negotiated by different software. Say the Ubuntu box runs a dev server on port 8000 and shares it with [Pinggy](https://pinggy.io):

```bash
ssh -p 443 -R0:localhost:8000 free.pinggy.io
```

A visitor's browser makes a TLS connection to the public `https://...pinggy.link` URL. Pinggy forwards the request down the SSH connection your machine opened, and your SSH client hands it to port 8000.

{{< image "nsa_post_quantum_advisory_check_ssh_tls_wireguard/pinggy_tunnel_two_key_exchanges.webp" "A visitor's browser, the Pinggy tunnel server and your machine in a row; the browser leg has a TLS 1.3 key exchange checked in DevTools, the leg to your machine has an SSH key exchange checked with ssh -v" >}}

The SSH leg is yours to inspect, since it is an ordinary SSH connection. Add `-v` and filter:

```bash
ssh -v -p 443 -R0:localhost:8000 free.pinggy.io 2>&1 | grep 'kex: algorithm'
```

The line names what your client and the server agreed on, and with OpenSSH 10.1 or newer the three-line warning shows up if it is not a hybrid. The browser leg is checked the same way as any other site, in the DevTools Security panel or with the Node probe pointed at your tunnel's hostname. The result there depends on the visitor's browser as much as on the server, so an old client can still land on X25519.

I'm deliberately not printing results for those two here. They depend on your client version and change as servers are upgraded, and a number you can reproduce is worth more than one you have to take from a blog post. The same two checks apply to any tunnel or reverse proxy you put in front of a local app.

## What I would do this week

The versions and outputs above were checked on December 3, 2026, on Ubuntu 24.04.5 with OpenSSH 9.6p1, OpenSSL 3.0.13 and Node 22.23.5. The `ssh -v` line and the OpenSSH 10.x warning text are quoted from OpenSSH's documentation; outbound SSH was blocked on the test box, so I could not capture them live.

None of this is a reason to panic, and the agencies say as much. It is a reason to stop treating post-quantum as a 2030 problem, since most of the work is upgrades you would do anyway:

1. Run `ssh -v` against the servers you log in to most. Anything that negotiates `curve25519-sha256` needs a newer `sshd` or a cleaned-up `KexAlgorithms` line.
2. Check which OpenSSL your public endpoints link against. Below 3.5 means no ML-KEM, whatever the config says.
3. Add a pre-shared key to WireGuard peers that carry anything you would mind being read in five years.
4. Write down where Ed25519 and P-256 keys authenticate things: SSH host keys, deploy keys, code signing, internal CAs. You cannot replace most of them yet, but when ML-DSA support lands in your tools you will want the list ready, not a week of archaeology.

The long-lived stuff deserves the most attention. A web session from today is rarely worth decrypting in 2030. A database backup, a password vault sync, or an SSH session where someone pasted a production secret is a diffrent matter.
