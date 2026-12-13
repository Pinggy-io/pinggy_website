---
title: "Post-Quantum SSH Keys in 2027: ML-DSA Signatures Are Now in OpenSSH"
description: "OpenSSH 10.6 enabled hybrid ML-DSA-44/Ed25519 post-quantum signatures by default in October 2026. Learn what changed, how to try the new key types, and what to audit before ML-DSA is everywhere."
date: 2026-12-05T10:00:00+05:30
lastmod: 2026-12-05T10:00:00+05:30
draft: false
tags: ["ssh", "security", "networking", "open source"]
og_image: "images/post_quantum_ssh_mldsa_openssh/post_quantum_ssh_mldsa_openssh_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIlBvc3QtUXVhbnR1bSBTU0ggS2V5cyBpbiAyMDI3OiBNTC1EU0EgU2lnbmF0dXJlcyBBcmUgTm93IGluIE9wZW5TU0giLAogICJkZXNjcmlwdGlvbiI6ICJPcGVuU1NIIDEwLjYgZW5hYmxlZCBoeWJyaWQgTUwtRFNBLTQ0L0VkMjU1MTkgcG9zdC1xdWFudHVtIHNpZ25hdHVyZXMgYnkgZGVmYXVsdCBpbiBPY3RvYmVyIDIwMjYuIExlYXJuIHdoYXQgY2hhbmdlZCwgaG93IHRvIHRyeSB0aGUgbmV3IGtleSB0eXBlcywgYW5kIHdoYXQgdG8gYXVkaXQgYmVmb3JlIE1MLURTQSBpcyBldmVyeXdoZXJlLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9wb3N0X3F1YW50dW1fc3NoX21sZHNhX29wZW5zc2gvcG9zdF9xdWFudHVtX3NzaF9tbGRzYV9vcGVuc3NoX2Jhbm5lci53ZWJwIiwKICAiYXV0aG9yIjogICAgeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiB9LAogICJwdWJsaXNoZXIiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTItMDVUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0wNVQxMDowMDowMCswNTozMCIsCiAgIm1haW5FbnRpdHlPZlBhZ2UiOiB7ICJAdHlwZSI6ICJXZWJQYWdlIiwgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL3Bvc3RfcXVhbnR1bV9zc2hfbWxkc2Ffb3BlbnNzaC8iIH0sCiAgImFydGljbGVTZWN0aW9uIjogIlNlY3VyaXR5IiwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJJbnRlcm1lZGlhdGUiLAogICJrZXl3b3JkcyI6ICJwb3N0LXF1YW50dW0gY3J5cHRvZ3JhcGh5LCBTU0gsIE1MLURTQSwgT3BlblNTSCwgcXVhbnR1bS1zYWZlLCBOSVNULCBsYXR0aWNlIGNyeXB0b2dyYXBoeSIsCiAgImFib3V0IjogWwogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJNTC1EU0EiLCAiZGVzY3JpcHRpb24iOiAiTW9kdWxlLUxhdHRpY2UtYmFzZWQgRGlnaXRhbCBTaWduYXR1cmUgQWxnb3JpdGhtLCBOSVNUIEZJUFMgMjA0LCBkZXNpZ25lZCB0byByZXNpc3QgcXVhbnR1bSBhdHRhY2tzIiB9LAogICAgeyAiQHR5cGUiOiAiVGhpbmciLCAibmFtZSI6ICJNTC1LRU0iLCAiZGVzY3JpcHRpb24iOiAiTW9kdWxlLUxhdHRpY2UgS2V5IEVuY2Fwc3VsYXRpb24gTWVjaGFuaXNtLCBOSVNUIEZJUFMgMjAzLCB1c2VkIGZvciBxdWFudHVtLXNhZmUga2V5IGV4Y2hhbmdlIGluIFNTSCIgfSwKICAgIHsgIkB0eXBlIjogIlRoaW5nIiwgIm5hbWUiOiAiT3BlblNTSCIsICJkZXNjcmlwdGlvbiI6ICJPcGVuLXNvdXJjZSBpbXBsZW1lbnRhdGlvbiBvZiB0aGUgU1NIIHByb3RvY29sIHVzZWQgZm9yIHNlY3VyZSByZW1vdGUgYWNjZXNzIGFuZCB0dW5uZWxpbmciIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBvc3QtcXVhbnR1bSBjcnlwdG9ncmFwaHkiLCAiZGVzY3JpcHRpb24iOiAiQ3J5cHRvZ3JhcGhpYyBhbGdvcml0aG1zIGRlc2lnbmVkIHRvIHJlbWFpbiBzZWN1cmUgYWdhaW5zdCBhdHRhY2tzIGJ5IHF1YW50dW0gY29tcHV0ZXJzIiB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "post_quantum_ssh_mldsa_openssh/post_quantum_ssh_mldsa_openssh_banner.webp" "Post-quantum SSH session diagram showing client, ML-DSA signature layer, and server, with key exchange and authentication labels" >}}

OpenSSH 10.6, released on October 6, 2026, enabled hybrid post-quantum signatures by default. Before that, SSH connections with modern OpenSSH were already using quantum-resistant key exchange since version 10.0 in April 2025, but authentication signatures - the part that proves who you are - were still classical Ed25519 or ECDSA. That gap closed with 10.6. Now both halves of the SSH handshake have post-quantum protection, at least when you are running a current client and server.

Then, days ago, a new commit landed in the OpenSSH development tree adding composite `ssh-mldsa87-p384` keys - a stronger variant following an IETF draft - making this a good moment to understand what has changed and what is still coming.

{{% tldr %}}
1. **ML-KEM key exchange** has been the OpenSSH default since version 10.0 (April 2025). The algorithm is `mlkem768x25519-sha256`, a hybrid of ML-KEM-768 and X25519. Key agreement has been quantum-safe on modern systems for over a year.
2. **ML-DSA-44/Ed25519 hybrid signatures** were added experimentally in OpenSSH 10.4 (July 2026) and enabled by default in 10.6 (October 2026). Both host authentication and user key authentication now have post-quantum protection.
3. **A new commit adds composite ML-DSA-87/P-384** keys as an experimental option, following draft-ietf-sshm-composite-sigs-01. This is not yet in a released version.
4. **ML-DSA keys are much larger** than Ed25519. An ML-DSA-87 public key is 2,592 bytes and its signature is 4,627 bytes. Tools that assume small keys - authorized_keys parsers, bastion SSH, CI runners, config management - may need updates.
5. **To try hybrid keys now on macOS**: `brew install openssh`, then `ssh-keygen -t mldsa44-ed25519 -f ~/.ssh/id_mldsa44_ed25519`.
{{% /tldr %}}

## Why SSH needs two separate fixes

SSH does two distinct cryptographic things in every session, and each one needs its own quantum-safe replacement.

The first is **key exchange**. When a connection opens, client and server run a Diffie-Hellman-style protocol to agree on a shared session key without transmitting it. A quantum computer running Shor's algorithm could break the math here, so a quantum-safe algorithm has to replace it.

The second is **authentication signatures**. After key exchange, the server signs its host key to prove it is the right host. When you use an SSH key pair to log in, your client signs a challenge with your private key. Both use Ed25519 or ECDSA, and Shor's algorithm can break those too.

They are separate problems with different urgency. Key exchange is urgent because an adversary can record your encrypted traffic today and decrypt it in the future once a large quantum computer exists - a "harvest now, decrypt later" attack. Signatures are urgent for a different reason: once a quantum computer exists, an adversary could impersonate your server or forge your authentication in real time.

OpenSSH tackled them in order: key exchange first (done in 2025), signatures second (done in October 2026).

## Key exchange: done since OpenSSH 10.0

{{< image "post_quantum_ssh_mldsa_openssh/openssh_pq_timeline.webp" "Timeline of OpenSSH post-quantum milestones from 2024 to 2027, showing ML-KEM key exchange default in 10.0 and ML-DSA signatures default in 10.6" >}}

*OpenSSH's post-quantum rollout, from key exchange (done) to signatures (now default).*

<a href="https://www.openssh.org/pq.html" target="_blank">OpenSSH's official post-quantum page</a> tracks this cleanly. OpenSSH 9.9 added the `mlkem768x25519-sha256` key exchange algorithm. OpenSSH 10.0 (April 9, 2025) made it the default. The algorithm name breaks down as:

- `mlkem768` - ML-KEM with parameter set 768, comparable in security to AES-192
- `x25519` - the classical X25519 elliptic-curve component
- `sha256` - the hash function tying them together

The hybrid design is deliberate: if ML-KEM has a weakness the designers haven't found yet, the X25519 half keeps the session no worse than before. That hedge maters when you are deploying a relatively new algorithm. ML-KEM was standardized by NIST as FIPS 203 in August 2024 - it has had far less real-world scrutiny than X25519.

Starting with OpenSSH 10.1, the client warns when it falls back to a non-quantum-safe key exchange:

```
Warning: Connecting to example.com using quantum-unsafe key exchange.
```

This appears at connection time and is on by default. You can suppress it per-host with `WarnWeakCrypto no` in `~/.ssh/config`, but it is more useful as a signal: servers showing the warning haven't yet received the OpenSSH upgrade.

Chrome, Firefox, Edge, and Safari have been using the same `X25519MLKEM768` hybrid for HTTPS connections since earlier in 2026, as have Go 1.24 and OpenSSL 3.5. The key exchange layer of the internet is quietly moving.

## Signatures: ML-DSA in OpenSSH 10.6

ML-DSA (Module-Lattice-based Digital Signature Algorithm) is the signature counterpart to ML-KEM. NIST standardized it as FIPS 204 in August 2024. Like ML-KEM, it is based on lattice problems that current quantum computers cannot solve.

OpenSSH 10.4 (July 2026) added the first signature hybrid as an experimental, off-by-default option: `ssh-mldsa44-ed25519`. OpenSSH 10.6 (October 6, 2026) enabled it by default and also added server-side logging for clients that still negotiate classical key exchange.

The hybrid pairing works the same way as the key exchange hybrid: ML-DSA-44 provides the quantum-safe part, Ed25519 provides the classical fallback. If you generate an `mldsa44-ed25519` key, the public key has both components, and the server verifies both.

One important note if you experimented with the 10.4 release: the key format changed between 10.4/10.5 and 10.6. Experimental keys from 10.4 and 10.5 have a type string of `ssh-mldsa44-ed25519@openssh.com` (with the `@openssh.com` suffix). The 10.6 format drops the suffix and is not backward-compatible with the experimental versions. If you created keys with 10.4 or 10.5, you need to regenerate them.

You can check what key types your build supports:

```bash
ssh -Q key | grep mldsa
```

If that prints nothing, your installed OpenSSH is older than 10.6.

## The new ML-DSA-87/P-384 composite commit

The commit that surfaced on December 5, 2026 adds a second, stronger hybrid: `ssh-mldsa87-p384`. It follows <a href="https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/" target="_blank">draft-ietf-sshm-composite-sigs-01</a>, adopted by the IETF SSH Maintenance working group in August 2026 as a Standards Track document.

This variant pairs ML-DSA-87 (the highest security level, comparable to AES-256) with ECDSA over the P-384 curve. The NSA's Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) calls for ML-DSA-87 specifically for classified communications, so this combination is aimed at the security-conscious end of the market.

The tradeoff is size. ML-DSA-87 public keys are 2,592 bytes and signatures are 4,627 bytes. For comparison, an Ed25519 public key is 32 bytes and a signature is 64 bytes. That is roughly an 80x expansion. The commit message marks the feature "Not yet enabled by default," and it is in the development tree only - not in any released version as of December 2026.

## How to try post-quantum SSH keys today

You need OpenSSH 10.6p2 or newer on both client and server to use `mldsa44-ed25519` keys.

**Check your installed version:**

```bash
ssh -V
```

Ubuntu 26.04 LTS and RHEL 10 ship OpenSSH 10.6. Older LTS releases - Ubuntu 24.04 ships 9.6 - do not. macOS still bundles an older version, so you need to install via Homebrew:

```bash
brew install openssh
"$(brew --prefix openssh)/bin/ssh" -V
```

**Generate a hybrid key alongside your existing key** (keep the old one as a fallback):

```bash
ssh-keygen -t mldsa44-ed25519 -f ~/.ssh/id_mldsa44_ed25519
```

Add the resulting `id_mldsa44_ed25519.pub` to your server's `~/.ssh/authorized_keys`. Leave your existing key there too until you have confirmed the new one works.

**Prefer the post-quantum algorithms** in `~/.ssh/config` without breaking classical fallback:

```
Host *
  PubkeyAcceptedAlgorithms ^ssh-mldsa44-ed25519
  HostKeyAlgorithms ^ssh-mldsa44-ed25519
  KexAlgorithms ^mlkem768x25519-sha256
```

The `^` prefix moves these algorithms to the front of the list rather than replacing it. If a server doesn't support teh new types, the connection falls back to classical algorithms automatically.

**Verify the connection is using post-quantum algorithms:**

```bash
ssh -vv your-server 2>&1 | grep -E 'kex|host key|identity'
```

Look for `mlkem768x25519` in the key exchange line and `mldsa44-ed25519` in the host key and identity lines.

## What can break

The size difference is the main practical problem. Tools and infrastructure that parsed or stored SSH keys and signatures without worrying about their size may hit limits.

**`authorized_keys` parsers** - some custom parsers (in bastion hosts, secrets management tools, SSH CA implementations) have hard-coded or practically-sized buffers. An ML-DSA public key at 2,592 bytes is about 3.5 KB as a base64 line in `authorized_keys`. That is longer than most of these tools expect.

**SSH agents** - `ssh-agent` handles the new types, but older agents might not forward them correctly. This matters if your agent is running on a macOS host with the system OpenSSH while your client binary is a Homebrew build.

**Bastions and jump hosts** - if the bastion is running an older OpenSSH, it won't understand `mldsa44-ed25519` as a user key type. The client will fail to authenticate through it. Upgrade bastions before requiring the new key types from users.

**CI/CD and config management** - if Ansible, Terraform, or your CI runner constructs `authorized_keys` files or parses host key fingerprints, check the buffer assumptions in those tools. The fingerprint hash itself is still a fixed size (SHA-256 is 32 bytes), but the key material being hashed is now much larger.

**SSH certificates** - if you are using an SSH CA, the CA's signing key and all issued certificates need to move to post-quantum algorithms together. CA-signed `mldsa44-ed25519` certificates were not stable until 10.6, and CAs typically require careful coordinated rollouts.

## The urgency behind this shift

The practical threat from quantum computers remains distant. NSA, CISA, and the Office of the National Cyber Director said in December 2026 that the recent advances - including published research on quantum attacks against structured lattices - do not represent an immediate widespread threat. NSA's public guidance sets 2033 as the deadline for full migration of national security systems.

But "distant" is not "ignore." Long-lived infrastructure takes years to upgrade: kernel versions, SSH client versions on embedded systems, legacy certificate chains. The organizations that start auditing and piloting now have a realistic path to meeting the 2033 deadline. The ones that wait will be dealing with this during a time crunch.

The OpenSSH project's pace tells you something about urgency: ML-KEM key exchange went from added (9.9, late 2024) to default (10.0, April 2025) in one release cycle, about six months. ML-DSA signatures went from added (10.4, July 2026) to default (10.6, October 2026) in three months. That is fast for a core protocol.

## What this means for SSH-based tools

Anything that uses OpenSSH under the hood will pick up these changes automatically as it upgrades. That includes SSH tunneling tools: for example, Pinggy creates its tunnels using the standard SSH protocol, so as the system OpenSSH or the tunnel's server-side SSH upgrades, the key exchange layer is already quantum-safe. The user-key authentication layer follows when both sides run 10.6+.

If you run your own jump host or tunnel server, the checklist is straightforward:
- Upgrade the server to OpenSSH 10.6 or later.
- Confirm `mlkem768x25519-sha256` appears in the negotiated key exchange with `ssh -vv`.
- Generate an `mldsa44-ed25519` host key with `ssh-keygen -t mldsa44-ed25519`, add it to `sshd_config` as a `HostKey`, and distribute the new fingerprint to users.
- Keep the Ed25519 host key alongside it during the transition period.

You don't have to do all of this at once. The hybrid approach means upgrading one part at a time improves your security without breaking clients that haven't upgraded yet.

## A note on ML-DSA-87 timing

The `ssh-mldsa87-p384` composite key from the new commit is the stronger variant, but it is experimental and not in a release. For now, `mldsa44-ed25519` is the right choice for anyone who wants to pilot post-quantum signatures today. It is in a stable release (10.6p2), it is on by default on current distros, and the IETF specification process for the composite variant is still ongoing.

If you want to watch the ML-DSA-87 progress, the IETF composite signatures draft is at <a href="https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/" target="_blank">draft-ietf-sshm-composite-sigs</a>. When it reaches RFC status and OpenSSH includes it in a stable release, that is the time to start planning your migration to the stronger variant.

For 2027, the practical move is to upgrade your servers and bastions to OpenSSH 10.6, pilot `mldsa44-ed25519` user keys on non-critical systems, audit anything that parses SSH keys for size assumptions, and let the warnings in OpenSSH 10.1+ flag the remaining classical-only hosts in your infrastructure.

{{< image "post_quantum_ssh_mldsa_openssh/ssh_key_size_comparison.webp" "Bar chart comparing public key and signature sizes for Ed25519, mldsa44-ed25519, and mldsa87-p384, showing the 40-70x size increase with ML-DSA hybrids" >}}

*ML-DSA signatures are 40 to 70x larger than Ed25519. This matters for anything that stores or parses keys.*
