---
title: "Is Your SSH Connection Post-Quantum? How to Check and Fix It"
description: "We can check whether an SSH connection uses post-quantum key exchange with one ssh -v command. This guide shows what the output means, which OpenSSH versions negotiate mlkem768x25519-sha256 or sntrup761, and how to fix the servers that fall back."
date: 2026-12-04T18:30:00+05:30
lastmod: 2026-12-04T18:30:00+05:30
draft: false
eyebrow: "Post-quantum SSH"
tags: ["ssh", "security", "networking", "remote access"]
og_image: "images/post_quantum_ssh_key_exchange_check/post_quantum_ssh_key_exchange_check_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIGNoZWNrIHdoZXRoZXIgYW4gU1NIIGNvbm5lY3Rpb24gdXNlcyBwb3N0LXF1YW50dW0ga2V5IGV4Y2hhbmdlIiwKICAiZGVzY3JpcHRpb24iOiAiV2UgY2FuIGNoZWNrIHdoZXRoZXIgYW4gU1NIIGNvbm5lY3Rpb24gdXNlcyBwb3N0LXF1YW50dW0ga2V5IGV4Y2hhbmdlIHdpdGggb25lIHNzaCAtdiBjb21tYW5kLiBUaGlzIGd1aWRlIHNob3dzIHdoYXQgdGhlIG91dHB1dCBtZWFucywgd2hpY2ggT3BlblNTSCB2ZXJzaW9ucyBuZWdvdGlhdGUgbWxrZW03Njh4MjU1MTktc2hhMjU2IG9yIHNudHJ1cDc2MSwgYW5kIGhvdyB0byBmaXggdGhlIHNlcnZlcnMgdGhhdCBmYWxsIGJhY2suIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL3Bvc3RfcXVhbnR1bV9zc2hfa2V5X2V4Y2hhbmdlX2NoZWNrL3Bvc3RfcXVhbnR1bV9zc2hfa2V5X2V4Y2hhbmdlX2NoZWNrX2Jhbm5lci53ZWJwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMDRUMTg6MzA6MDArMDU6MzAiLAogICJzdGVwIjogWwogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiTGlzdCB0aGUga2V5IGV4Y2hhbmdlIGFsZ29yaXRobXMgeW91ciBjbGllbnQgc3VwcG9ydHMiLAogICAgICAidGV4dCI6ICJSdW4gc3NoIC1WIGFuZCBzc2ggLVEga2V4IHwgZ3JlcCAtRSBcIm1sa2VtfHNudHJ1cFwiLiBPcGVuU1NIIDkuMCB0byA5LjggbGlzdHMgc250cnVwNzYxeDI1NTE5LXNoYTUxMkBvcGVuc3NoLmNvbSBvbmx5LiBPcGVuU1NIIDkuOSBhbmQgbmV3ZXIgYWxzbyBsaXN0IG1sa2VtNzY4eDI1NTE5LXNoYTI1Ni4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiUmVhZCB0aGUgbmVnb3RpYXRlZCBhbGdvcml0aG0gZnJvbSBhIHJlYWwgY29ubmVjdGlvbiIsCiAgICAgICJ0ZXh0IjogIlJ1biBzc2ggLXYgdXNlckBob3N0IGV4aXQgMj4mMSB8IGdyZXAgXCJrZXg6IGFsZ29yaXRobVwiLiBtbGtlbTc2OHgyNTUxOS1zaGEyNTYgb3Igc250cnVwNzYxeDI1NTE5LXNoYTUxMiBpcyBwb3N0LXF1YW50dW0uIGN1cnZlMjU1MTktc2hhMjU2LCBlY2RoLXNoYTItKiBhbmQgZGlmZmllLWhlbGxtYW4tKiBhcmUgbm90LiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJGaW5kIG91dCB3aHkgYSBjb25uZWN0aW9uIGZhbGxzIGJhY2siLAogICAgICAidGV4dCI6ICJDaGVjayB0aGUgc2VydmVyIHZlcnNpb24gd2l0aCBzc2hkIC1WLCBsaXN0IHdoYXQgaXQgb2ZmZXJzIHdpdGggc3VkbyBzc2hkIC1UIHwgZ3JlcCBcIl5rZXhhbGdvcml0aG1zXCIsIGFuZCBzZWFyY2ggZm9yIGEgcGlubmVkIGxpc3Qgd2l0aCBncmVwIC1yaSBrZXhhbGdvcml0aG1zIC9ldGMvc3NoLyB+Ly5zc2gvY29uZmlnLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJGaXggdGhlIGNvbmZpZ3VyYXRpb24iLAogICAgICAidGV4dCI6ICJVcGdyYWRlIHNzaGQgdG8gOS4wIG9yIG5ld2VyIGFuZCByZW1vdmUgYW55IHBpbm5lZCBLZXhBbGdvcml0aG1zIGxpbmUuIElmIGEgcGlubmVkIGxpc3QgaXMgcmVxdWlyZWQsIHVzZSBLZXhBbGdvcml0aG1zIF5tbGtlbTc2OHgyNTUxOS1zaGEyNTYsc250cnVwNzYxeDI1NTE5LXNoYTUxMiBhbmQgcnVuIHN1ZG8gc3NoZCAtdCBiZWZvcmUgcmVsb2FkaW5nLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJLZWVwIHRoZSB3YXJuaW5nIG9uIGZvciBob3N0cyB5b3UgY2Fubm90IGZpeCIsCiAgICAgICJ0ZXh0IjogIk9wZW5TU0ggMTAuMSBhbmQgbmV3ZXIgd2FybiBvbiBldmVyeSBjb25uZWN0aW9uIHdpdGhvdXQgcG9zdC1xdWFudHVtIGtleSBleGNoYW5nZS4gU2lsZW5jZSBpdCBwZXIgaG9zdCB3aXRoIE1hdGNoIGhvc3QgbGVnYWN5LXNmdHAuZXhhbXBsZS5jb20gYW5kIFdhcm5XZWFrQ3J5cHRvIG5vLXBxLWtleCwgbmV2ZXIgZ2xvYmFsbHkuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkNoZWNrIFNTSCB0dW5uZWxzIHRoZSBzYW1lIHdheSIsCiAgICAgICJ0ZXh0IjogIkFkZCAtdiB0byB0aGUgdHVubmVsIGNvbW1hbmQsIGZvciBleGFtcGxlIHNzaCAtdiAtcCA0NDMgLVIwOmxvY2FsaG9zdDo4MDAwIGZyZWUucGluZ2d5LmlvIDI+JjEgfCBncmVwIFwia2V4OiBhbGdvcml0aG1cIi4iCiAgICB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "post_quantum_ssh_key_exchange_check/post_quantum_ssh_key_exchange_check_banner.webp" "An SSH client and a server joined by an X25519 and an ML-KEM-768 key exchange, above the ssh -v line that names mlkem768x25519-sha256" >}}

Run `ssh -v user@host 2>&1 | grep "kex: algorithm"` against any server you use. If the line that comes back names `mlkem768x25519-sha256` or `sntrup761x25519-sha512`, that session is protected against someone recording it today and decrypting it with a quantum computer later. If it names `curve25519-sha256`, `ecdh-sha2-nistp256` or a `diffie-hellman-*` group, it isn't.

On December 2, 2026, the NSA told operators of US national security systems to speed up their move to post-quantum cryptography, and a joint statement with CISA and the Office of the National Cyber Director said that AI labs had disclosed discoveries that affect "some cryptography currently in use". Nobody has said publicly which algorithms, and the same statement says there is no immediate and widespread threat. Cloudflare moved its own deadline from 2029 to 2027 the next day. SSH is the easy part of that migration, because OpenSSH has shipped post-quantum key exchange by default since version 9.0 in April 2022. Most of us are either already covered or one package upgrade away, and it takes about a minute to find out which.

{{% tldr %}}
1. **One command tells you**: `ssh -v user@host 2>&1 | grep "kex: algorithm"`. Post-quantum means `mlkem768x25519-sha256` or `sntrup761x25519-sha512` in that line.
2. **Both ends must share an algorithm.** OpenSSH 9.0 to 9.8 only knows sntrup761. Servers built on Go's `x/crypto/ssh` only know ML-KEM. Pair those two and you silently get classical `curve25519-sha256`.
3. **OpenSSH 10.1 and newer warn you** on every connection that isn't post-quantum, and sshd 10.6 logs it on the server side too.
4. **The usual causes of a fallback** are an old sshd, an appliance or library that isn't OpenSSH, or a hardening guide's pinned `KexAlgorithms` line.
5. **Your SSH keys are a separate, slower problem.** Ed25519 and RSA keys can't be attacked retroactively. OpenSSH 10.6 added a hybrid `ssh-mldsa44-ed25519` key type for when you want to start.
{{% /tldr %}}

## Why the key exchange is the part that matters now

Every SSH session starts with a key exchange. The client and server agree on a shared secret over the open network, and every byte after that is encrypted with keys derived from it: the commands you type, the files you copy, the ports you forward, and the password if you still use one.

For years that exchange has been elliptic curve Diffie-Hellman, usually X25519. A large enough quantum computer running Shor's algorithm breaks it. No such machine exists today, and {{< link href="https://www.openssh.org/pq.html" >}}the OpenSSH project's own page{{< /link >}} puts the estimates at 5 to 20 years out, with many people expecting the mid-2030s.

The catch is that an attacker doesn't have to wait to start. They can record the encrypted session off the wire now, keep it, and break the key exchange once the hardware exists. This is called "store now, decrypt later", and it's why key exchange is urgent while everything else can move slower. A session you opened in 2026 with classical key exchange is only as private as X25519 is in 2036.

Authentication is different. Your `id_ed25519` key and the server's host key prove identity at the moment of login. To abuse a broken signature scheme, the attacker has to be there during a live connection, in the future, with the quantum computer already built. There's nothing to harvest today.

## How SSH mixes a classical and a post-quantum secret

The post-quantum algorithms in SSH are all hybrids. They run two key exchanges side by side and hash the results together, so an attacker has to break both.

For example, say we connect from a laptop to a server and both ends pick `mlkem768x25519-sha256`. The name spells out the recipe:

- `x25519` is the same elliptic curve exchange SSH has used since 2014. Each side sends a 32-byte public key.
- `mlkem768` is ML-KEM-768, the lattice-based scheme NIST standardised as FIPS 203 in August 2024 (it was called Kyber before that). The client sends a 1,184-byte public key and the server answers with a 1,088-byte ciphertext that only the client can open.
- `sha256` is what glues them. The session's shared secret is `SHA-256(K_PQ || K_CL)`: the ML-KEM secret followed by the X25519 secret, hashed. That formula is from {{< link href="https://www.rfc-editor.org/rfc/rfc10042.html" >}}RFC 10042{{< /link >}}, published in August 2026.

{{< image "post_quantum_ssh_key_exchange_check/ssh_hybrid_key_exchange.webp" "An X25519 exchange and an ML-KEM-768 exchange each feed a secret into SHA-256, which outputs the SSH session secret" >}}

The reason for the hybrid is doubt in both directions. ML-KEM is young compared to elliptic curves, and lattice cryptanalysis is an active field. X25519 is old and well studied, but it falls to a quantum computer. With both hashed together, the session is at least as strong as plain X25519 even if someone finds a hole in ML-KEM next year. This week's news is a good illustration: whichever family those undisclosed findings touch, a hybrid session still has the other half.

The other hybrid, `sntrup761x25519-sha512`, does the same thing with Streamlined NTRU Prime instead of ML-KEM. It came first and is slower, but it's just as acceptable. Either name in your output is a pass.

The cost is about 2.3 KB of extra handshake data, once per connection. You won't notice it.

## Check a connection with ssh -v

Start with what your client can do. This is a stock Ubuntu 24.04 machine:

```bash
$ ssh -V
OpenSSH_9.6p1 Ubuntu-3ubuntu13.20, OpenSSL 3.0.13 30 Jan 2024

$ ssh -Q kex | grep -E "mlkem|sntrup"
sntrup761x25519-sha512@openssh.com
```

`ssh -Q kex` lists every key exchange algorithm compiled into the binary. This client knows sntrup761 and nothing about ML-KEM, which matters later.

Then look at a real connection. The verbose log prints the algorithm both sides settled on:

```bash
ssh -v git@github.com exit 2>&1 | grep "kex: algorithm"
```

The line has the form `debug1: kex: algorithm: <name>`. GitHub is a handy first target because we know what it offers: it turned on `sntrup761x25519-sha512` on September 17, 2025 and {{< link href="https://github.blog/changelog/2026-09-22-security-improvements-for-ssh" >}}added `mlkem768x25519-sha256` on October 14, 2026{{< /link >}}, so any OpenSSH from 9.0 up should come back with one of the two. I couldn't run this particular command while writing, because the machine I used blocks outbound SSH. The `ssh -V` and `ssh -Q` output above is real.

Reading the result:

| The line names | Post-quantum | What it means |
|---|---|---|
| `mlkem768x25519-sha256` | Yes | Current OpenSSH default (10.0 and newer). |
| `sntrup761x25519-sha512` or `...@openssh.com` | Yes | The 9.0 to 9.9 default. Fine to keep. |
| `curve25519-sha256` | No | Strong today, but recordable for later. |
| `ecdh-sha2-nistp256/384/521` | No | Same story as curve25519. |
| `diffie-hellman-group*` | No | Old servers and appliances. Upgrade these first. |

To see what your client will offer a host before connecting, including anything your `~/.ssh/config` changes, use `ssh -G`:

```bash
$ ssh -G example.com | grep "^kexalgorithms"
kexalgorithms sntrup761x25519-sha512@openssh.com,curve25519-sha256,curve25519-sha256@libssh.org,ecdh-sha2-nistp256,ecdh-sha2-nistp384,ecdh-sha2-nistp521,diffie-hellman-group-exchange-sha256,diffie-hellman-group16-sha512,diffie-hellman-group18-sha512,diffie-hellman-group14-sha256
```

SSH picks the first algorithm in the client's list that the server also supports. So the order here is the client's preference, and the server only gets a veto.

If your client is OpenSSH 10.1 or newer, you don't need to go looking. It prints this on every connection that falls back:

```
** WARNING: connection is not using a post-quantum key exchange algorithm.
** This session may be vulnerable to "store now, decrypt later" attacks.
** The server may need to be upgraded. See https://openssh.com/pq.html
```

## Which OpenSSH versions negotiate what

The whole history fits in six releases, all from the {{< link href="https://www.openssh.org/releasenotes.html" >}}OpenSSH release notes{{< /link >}}:

{{< image "post_quantum_ssh_key_exchange_check/openssh_post_quantum_timeline.webp" "Timeline of OpenSSH releases 9.0, 9.9, 10.0, 10.1, 10.4 and 10.6 from April 2022 to October 2026 with the post-quantum change in each" >}}

*Data: OpenSSH release notes, December 2026.*

- **9.0** (April 8, 2022) made `sntrup761x25519-sha512@openssh.com` the default.
- **9.9** (September 19, 2024) added `mlkem768x25519-sha256` and gave sntrup761 its suffix-free IANA name.
- **10.0** (April 9, 2025) moved ML-KEM to the front of the list.
- **10.1** (October 6, 2025) added the client warning and the `WarnWeakCrypto` option.
- **10.4** (July 6, 2026) added an experimental hybrid signature scheme, ML-DSA-44 plus Ed25519.
- **10.6** (October 6, 2026) enabled that scheme as `ssh-mldsa44-ed25519` and gave sshd its own `WarnWeakCrypto`, which logs clients that connect without post-quantum key exchange.

What you actually have depends on your distro. Ubuntu 22.04 ships 8.9, Debian 12 ships 9.2, Ubuntu 24.04 ships 9.6, RHEL 10 ships 9.9 and Debian 13 ships 10.0. RHEL 9 is on 8.7. Check with `ssh -V` on the client and `sshd -V` on the server rather than trusting a table, since distros backport.

The part that catches people is that "has post-quantum support" isn't a yes or no. There are two algorithms, and a client and server only get one if they share it.

{{< image "post_quantum_ssh_key_exchange_check/openssh_client_server_pq_matrix.webp" "Grid of OpenSSH client versions against server versions showing whether each pair negotiates classical, sntrup761 or ML-KEM key exchange" >}}

*Outlined cell: an OpenSSH 9.0 to 9.8 client and a Go x/crypto/ssh server share no post-quantum algorithm.*

That Go column deserves a sentence. A lot of SSH servers that aren't OpenSSH are written in Go on top of `golang.org/x/crypto/ssh`: Git forges, bastions, tunnel services. {{< link href="https://pkg.go.dev/golang.org/x/crypto/ssh" >}}That package{{< /link >}} implements `mlkem768x25519-sha256` (it needs Go 1.24) and has no sntrup761 at all. Now look back at teh Ubuntu 24.04 client from earlier: sntrup761 only. Put those two together and they share no post-quantum algorithm, so they agree on `curve25519-sha256` without complaint. A 9.6 client is too old to print the warning, so the only way you'd know is the `ssh -v` check.

Other implementations have caught up at their own pace. {{< link href="https://github.com/mkj/dropbear/blob/master/CHANGES" >}}Dropbear{{< /link >}}, the small SSH server on most routers and embedded boards, got both algorithms in 2025.87 (March 2025). PuTTY has had NTRU Prime since 0.78 and ML-KEM since 0.83. Whether the firmware on your switch has picked those releases up is another matter.

## Fix a connection that falls back

Work through these in order. The first one that applies is almost always the answer.

**The server is old.** Anything before 9.0 has no post-quantum key exchange in its defaults. Upgrade the distro or the `openssh-server` package. After that, the server's `sshd -T` shows what it will offer:

```bash
sudo sshd -T | grep "^kexalgorithms"
```

**Someone pinned `KexAlgorithms`.** This is the common one on servers that went through a hardening guide in 2019. A line like `KexAlgorithms curve25519-sha256,diffie-hellman-group16-sha512` in `/etc/ssh/sshd_config` was good advice then and now blocks both hybrids, even on a brand new sshd. Look for it on both ends:

```bash
grep -ri kexalgorithms /etc/ssh/ ~/.ssh/config
```

The best fix is to delete the line and take the defaults, which the OpenSSH developers keep current. If you need a pinned list for compliance, put the hybrids at the front instead of replacing the list. The `^` prefix does that:

```
KexAlgorithms ^mlkem768x25519-sha256,sntrup761x25519-sha512
```

Leave out any name your version doesn't know. On 9.6, `mlkem768x25519-sha256` in the config is a hard error (`Unsupported KEX algorithm "mlkem768x25519-sha256"`) and ssh refuses to start, which on a server means sshd won't come back after a restart. Run `sudo sshd -t` before you reload.

**The client is old.** If the server is on 10.x and you still get sntrup761, that's fine, leave it. If you get classical against a server that only speaks ML-KEM, the client needs 9.9 or newer.

**The other end isn't yours to fix.** A managed appliance, a vendor's SFTP endpoint, a Git host that hasn't moved. You can't upgrade it, but you should recieve the warning each time so you don't forget about it. When that gets noisy in scripts, silence it for that one host and nobody else:

```
Match host legacy-sftp.example.com
    WarnWeakCrypto no-pq-kex
```

Don't set `WarnWeakCrypto no` globally. The warning is the cheapest inventory tool you have.

On servers running 10.6 or newer, the same option in `sshd_config` is on by default and writes a log line whenever a client connects with classical key exchange. Grep the auth log after a week and you have a list of the laptops, CI runners and cron jobs that still need a newer client.

## What about SSH keys and host keys

Your Ed25519 and RSA keys are not post-quantum, and for now that's acceptable. As covered above, signatures can't be harvested, so the deadline is "before a quantum computer exists", not "before someone taps the line".

OpenSSH 10.6 is the first release with a post-quantum signature option turned on: `ssh-mldsa44-ed25519`, a composite of ML-DSA-44 (FIPS 204) and Ed25519 that follows the same hybrid idea as the key exchange.

```bash
ssh-keygen -t mldsa44-ed25519
```

I'd treat this as something to try on one machine, not roll out. Both ends need 10.6, which few distros ship yet. A hosted Git service has to add the key type before you can upload one, and FIDO security keys still sign with Ed25519 or ECDSA. Also, keys made with the experimental 10.4 and 10.5 builds have to be regenerated, because the algorithm name dropped its `@openssh.com` suffix in 10.6. Keep your Ed25519 key as the one you rely on.

If you run an SSH certificate authority, that's the piece worth planning early, since the CA key is the long-lived one that's painful to rotate. 10.6p2 allows `ssh-mldsa44-ed25519` as a CA signature algorithm.

## The same check for an SSH tunnel

Everything above applies to any connection that the `ssh` binary makes, not only shell logins. A reverse tunnel is the same handshake followed by forwarded traffic, so if the key exchange is classical, whatever flows through the tunnel is just as recordable.

A [Pinggy](https://pinggy.io) tunnel is a good case to look at, because it's a plain `ssh` command. This one publishes a local server on port 8000:

```bash
ssh -p 443 -R0:localhost:8000 free.pinggy.io
```

Add `-v` and the grep to see what your client and the Pinggy server agreed on. The tunnel stays up as usual; press Ctrl+C when you've read the line:

```bash
ssh -v -p 443 -R0:localhost:8000 free.pinggy.io 2>&1 | grep "kex: algorithm"
```

Two things to keep in mind when you read the result. First, the matrix above applies here too: the outcome depends on your client version as much as on the server, so a 9.x client and a 10.x client can get different answers from the same host. Second, the SSH leg is only half of a tunnel. It covers the path from your machine to Pinggy. A visitor opening the public `https://` URL is on a separate TLS connection from their browser, with its own key exchange (the TLS counterpart is called `X25519MLKEM768`), and that one is negotiated by the browser.

If you'd like the background on how the forwarding itself works, [SSH reverse tunnelling](/blog/ssh_reverse_tunnelling/) covers `-R` in detail.

## A ten-minute audit

For a handful of servers, a loop does it. `BatchMode` stops ssh from prompting, and the key exchange finishes before authentication, so this works even on hosts where the login would fail:

```bash
for h in web1.example.com db1.example.com git@github.com; do
  printf "%-24s " "$h"
  ssh -v -o BatchMode=yes -o ConnectTimeout=5 "$h" exit 2>&1 \
    | grep -o "kex: algorithm: .*" || echo "no answer"
done
```

Anything that prints `curve25519`, `ecdh` or `diffie-hellman` goes on the list. Then check the three places people forget: the CI runner's SSH client (container images pin old ones), the Git remote your deploys pull from, and any tunnel or bastion that sits between you and production. Once the list is empty for key exchange, you've done the part that protects today's traffic, and the signature migration can wait for your distro to ship 10.6.
