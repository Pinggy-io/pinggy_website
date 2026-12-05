---
title: "What the NSA's Elliptic Curve Advisory Means for Your SSH Keys"
description: "The NSA's December advisory puts Ed25519 and P-256 on the list of algorithms to inventory. Here is how we can check an SSH setup in a few commands: the key exchange first, then user keys and host keys, and which key type to generate today."
date: 2026-12-05T18:30:00+05:30
lastmod: 2026-12-05T18:30:00+05:30
draft: false
tags: ["ssh", "security", "networking", "guide"]
eyebrow: "SSH"
og_image: "images/ssh_keys_after_nsa_elliptic_curve_advisory/ssh_keys_after_nsa_elliptic_curve_advisory_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIGNoZWNrIGFuZCByZXBsYWNlIFNTSCBrZXlzIGFmdGVyIHRoZSBOU0EgZWxsaXB0aWMgY3VydmUgYWR2aXNvcnkiLAogICJkZXNjcmlwdGlvbiI6ICJUaGUgTlNBJ3MgRGVjZW1iZXIgYWR2aXNvcnkgcHV0cyBFZDI1NTE5IGFuZCBQLTI1NiBvbiB0aGUgbGlzdCBvZiBhbGdvcml0aG1zIHRvIGludmVudG9yeS4gSGVyZSBpcyBob3cgd2UgY2FuIGNoZWNrIGFuIFNTSCBzZXR1cCBpbiBhIGZldyBjb21tYW5kczogdGhlIGtleSBleGNoYW5nZSBmaXJzdCwgdGhlbiB1c2VyIGtleXMgYW5kIGhvc3Qga2V5cywgYW5kIHdoaWNoIGtleSB0eXBlIHRvIGdlbmVyYXRlIHRvZGF5LiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9zc2hfa2V5c19hZnRlcl9uc2FfZWxsaXB0aWNfY3VydmVfYWR2aXNvcnkvc3NoX2tleXNfYWZ0ZXJfbnNhX2VsbGlwdGljX2N1cnZlX2Fkdmlzb3J5X2Jhbm5lci53ZWJwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMDVUMTg6MzA6MDArMDU6MzAiLAogICJzdGVwIjogWwogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiQ2hlY2sgdGhlIGtleSBleGNoYW5nZSIsICJ0ZXh0IjogIlJ1biBzc2ggLXYgdnBzLmV4YW1wbGUuY29tIGV4aXQgMj4mMSB8IGdyZXAgJ2tleDogYWxnb3JpdGhtJy4gVGhlIGxpbmUgc2hvdWxkIG5hbWUgbWxrZW03Njh4MjU1MTktc2hhMjU2IG9yIHNudHJ1cDc2MXgyNTUxOS1zaGE1MTIuIElmIGl0IG5hbWVzIGN1cnZlMjU1MTktc2hhMjU2IG9yIGVjZGgtc2hhMi1uaXN0cDI1NiwgdXBncmFkZSBzc2hkIG9uIHRoZSBzZXJ2ZXIuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiRmluZCBldmVyeSBrZXkgb24gYSAyNTYtYml0IGN1cnZlIiwgInRleHQiOiAiUnVuIHNzaC1rZXlnZW4gLWxmIG9uIGVhY2ggZmlsZSBpbiB+Ly5zc2gvKi5wdWIsIG9uIH4vLnNzaC9hdXRob3JpemVkX2tleXMgYW5kIG9uIC9ldGMvc3NoL3NzaF9ob3N0Xypfa2V5LnB1Yi4gS2V5cyBvZiB0eXBlIHNzaC1lZDI1NTE5LCBlY2RzYS1zaGEyLW5pc3RwMjU2IGFuZCB0aGVpciBzay0gdmFyaWFudHMgYXJlIG9uIHRoZSBhZHZpc29yeSdzIGxpc3QuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiUGljayB0aGUgcmVwbGFjZW1lbnQga2V5IHR5cGUiLCAidGV4dCI6ICJXaGVyZSBib3RoIGVuZHMgcnVuIE9wZW5TU0ggMTAuNiBvciBuZXdlciwgcnVuIHNzaC1rZXlnZW4gLXQgbWxkc2E0NC1lZDI1NTE5LiBPdGhlcndpc2UgcnVuIHNzaC1rZXlnZW4gLXQgcnNhIC1iIDQwOTYgb3Igc3NoLWtleWdlbiAtdCBlY2RzYSAtYiAzODQuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiUm9sbCB0aGUgdXNlciBrZXkiLCAidGV4dCI6ICJBZGQgdGhlIG5ldyBwdWJsaWMga2V5IHdpdGggc3NoLWNvcHktaWQgLWkgfi8uc3NoL2lkX21sZHNhNDRfZWQyNTUxOS5wdWIgdnBzLmV4YW1wbGUuY29tLCB0ZXN0IGl0IHdpdGggc3NoIC1pIH4vLnNzaC9pZF9tbGRzYTQ0X2VkMjU1MTkgLW8gSWRlbnRpdGllc09ubHk9eWVzLCB0aGVuIHJlbW92ZSB0aGUgb2xkIGxpbmUgZnJvbSBhdXRob3JpemVkX2tleXMuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiUmVwbGFjZSB0aGUgaG9zdCBrZXkiLCAidGV4dCI6ICJSdW4gc3VkbyBzc2gta2V5Z2VuIC10IG1sZHNhNDQtZWQyNTUxOSAtTiBcIlwiIC1mIC9ldGMvc3NoL3NzaF9ob3N0X21sZHNhNDRfZWQyNTUxOV9rZXksIGFkZCBhIEhvc3RLZXkgbGluZSBmb3IgaXQgdG8gL2V0Yy9zc2gvc3NoZF9jb25maWcsIGNoZWNrIHdpdGggc3VkbyBzc2hkIC10IGFuZCByZWxvYWQgc3NoZC4gUmVtb3ZlIHRoZSBvbGQgaG9zdCBrZXlzIGFmdGVyIGNsaWVudHMgaGF2ZSBsZWFybmVkIHRoZSBuZXcgb25lLiIgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "ssh_keys_after_nsa_elliptic_curve_advisory/ssh_keys_after_nsa_elliptic_curve_advisory_banner.webp" "An ssh-ed25519 key line crossed out, with an arrow to an ssh-mldsa44-ed25519 key line labelled key type on OpenSSH 10.6" >}}

On December 2 the NSA told operators of US national security systems to speed up their move to post-quantum cryptography, citing "recent discoveries that impact the security of some cryptographic systems currently in use". The advisory's inventory list flags every ECDH and ECDSA curve other than P-384 and P-521, and it flags EdDSA. That covers `ssh-ed25519`, the key type `ssh-keygen` has created by default for years, and `ecdsa-sha2-nistp256`. A day later Chrome said it will stop trusting CA keys that use P-256 on March 15, 2027.

Nobody has published an attack. What we have is the wording of the advisory, {{< link href="https://words.filippo.io/nsa-advisory/" >}}Filippo Valsorda's reading of it{{< /link >}} (a classical attack, not a quantum one, that makes 256-bit curves "likely broken or significantly weaker than we thought"), and a browser vendor acting on a 102-day deadline. That is enough to spend twenty minutes on an SSH setup. This guide shows how we can check the three places SSH uses elliptic curves, in the order that matters, and what to generate instead.

{{% tldr %}}
1. **The key exchange comes first.** It protects everything typed in a session, and recorded traffic can be attacked later. OpenSSH 10.0 and newer already default to the hybrid `mlkem768x25519-sha256`, which holds as long as either half does.
2. **Then list the keys.** Anything of type `ssh-ed25519`, `ecdsa-sha2-nistp256` or their `sk-` hardware variants sits on a 256-bit curve. Check `~/.ssh`, the agent, every `authorized_keys` file and the server's host keys.
3. **Generate `ssh-mldsa44-ed25519` where both ends run OpenSSH 10.6.** It pairs ML-DSA-44 with Ed25519, and a forger has to break both.
4. **Use RSA 3072 or 4096, or ECDSA P-384, everywhere else.** GitHub does not accept ML-DSA keys yet, and Ubuntu 26.04 ships OpenSSH 10.2.
5. **None of this is an emergency for one person.** The joint US government statement says the advances "do not present an immediate and widespread threat". Rotate in the next few weeks, not tonight.
{{% /tldr %}}

## What the advisory says, and what it leaves out

Three documents came out together: an NSA press release, a joint statement from the Office of the National Cyber Director, the NSA and CISA, and an advisory with the action list. The joint statement credits the findings to frontier AI companies, without naming the companies or the algorithms.

The algorithms come from the advisory's inventory step. It asks operators to flag anything outside the CNSA 1.0 and 2.0 suites: DSA, ECDH and ECDSA on curves other than P-384 and P-521, EdDSA, deprecated Diffie-Hellman groups and pairing-based schemes. RSA is not on the list, and "RSA 3K" and P-384 are named as acceptable roots while the post-quantum algorithms roll out. P-256 is flagged by omission. Ed25519 is the only EdDSA curve in the NIST specs, and it shares Curve25519 with X25519, the key exchange behind most TLS and SSH connections today.

So the common reading is that something makes 256-bit curves cheaper to attack than the roughly 2^128 operations we all assumed, while 384-bit curves and RSA are untouched by it. How much cheaper is not public. If the cost were low, the statement would not say "not immediate", and Chrome would not have given CAs until March.

The plain version: we are acting on a strong hint, not on a paper. That shapes the advice. Moving off 256-bit curves costs little, so do it. Don't delete keys in a panic and lock yourself out of a server.

## Where one SSH connection uses elliptic curves

There are three separate uses, and they fail differently.

{{< image "ssh_keys_after_nsa_elliptic_curve_advisory/ssh_connection_elliptic_curves.webp" "Sequence diagram of one SSH login between a laptop and a server: key exchange with mlkem768x25519-sha256, then the host key and the user key, both ssh-ed25519, above the encrypted session" >}}

**The key exchange** produces the session keys. An attacker who records the connection and later breaks the exchange can read all of it: commands, file contents, any password typed into `sudo`. This is the "store now, decrypt later" problem, and it is why the key exchange matters more than the keys.

**The host key** is how the server proves it is your server. Someone who can derive its private key from the public one can impersonate the host to you, but only in a live man-in-the-middle position, and only from now on.

**The user key** is how you prove you are you. Public keys are not secret, and for Git hosts they are published: `https://github.com/<username>.keys` returns anyone's. If a private key can be computed from a public one, that is a login. Again, it can't be done retroactively. A signature made last year stays a valid login from last year.

## Step 1: Check the key exchange

OpenSSH has shipped a post-quantum hybrid key exchange by default since 9.0 in April 2022 (`sntrup761x25519-sha512`), and switched the default to `mlkem768x25519-sha256` in 10.0 in April 2025. Both combine a post-quantum scheme with X25519 and are secure if either part is. If X25519 turns out weak, ML-KEM-768 still carries the session. Check the client supports it:

```bash
ssh -V
ssh -Q kex | grep -E 'mlkem|sntrup'
```

Then see what a real connection negotiates. For example, say we have a laptop that logs in to one VPS at `vps.example.com` and pushes to GitHub:

```bash
ssh -v vps.example.com exit 2>&1 | grep 'kex: algorithm'
ssh -v -T git@github.com 2>&1 | grep 'kex: algorithm'
```

A good line reads `debug1: kex: algorithm: mlkem768x25519-sha256`. A line with `curve25519-sha256` or `ecdh-sha2-nistp256` means one side is too old to offer the hybrids. From 10.1 the client also says so without `-v`:

```
** WARNING: connection is not using a post-quantum key exchange algorithm.
** This session may be vulnerable to "store now, decrypt later" attacks.
** The server may need to be upgraded. See https://openssh.com/pq.html
```

The fix is on teh server: upgrade `sshd` to at least 9.0, better 10.x. Once every machine you connect to is new enough, pin the client so it can never fall back:

```
# ~/.ssh/config
Host *
    KexAlgorithms mlkem768x25519-sha256,sntrup761x25519-sha512
```

A note on testing: I didn't have an OpenSSH 10.6 machine available while writing this, so the commands in this post come from the OpenSSH 10.6 manual pages and release notes and are untested here. Run the read-only ones first.

## Step 2: Find every key on a 256-bit curve

The key type is the first word of a public key line. These four are on the advisory's list: `ssh-ed25519`, `ecdsa-sha2-nistp256`, `sk-ssh-ed25519@openssh.com` and `sk-ecdsa-sha2-nistp256@openssh.com`. Start with the files and the agent on the laptop:

```bash
for f in ~/.ssh/*.pub; do ssh-keygen -lf "$f"; done
ssh-add -L | grep -E '^[^ ]*(nistp256|25519)' | grep -vE '^[^ ]*ml-?dsa'
```

The first prints one line per key ending in the type, such as `(ED25519)`, `(ECDSA)` or `(RSA)`, with the size in bits at the front. The second is from {{< link href="https://sethmlarson.dev/how-to-find-and-upgrade-256-bit-curve-keys" >}}Seth Larson's write-up{{< /link >}}, and its second `grep` keeps the new hybrid type out of the results, since its name also contains `25519`.

Then the places those keys are trusted. On the VPS:

```bash
ssh-keygen -lf ~/.ssh/authorized_keys
for f in /etc/ssh/ssh_host_*_key.pub; do ssh-keygen -lf "$f"; done
```

`ssh-keygen -lf` reads every line of an `authorized_keys` file, so old laptops and forgotten CI keys show up here too. On GitHub, open `https://github.com/<username>.keys`. Deploy keys and keys stored in a CI secret don't appear there or in the agent, so check those by hand.

## Step 3: Pick the replacement key type

{{< image "ssh_keys_after_nsa_elliptic_curve_advisory/which_ssh_key_type.webp" "Decision flow for a replacement SSH key: mldsa44-ed25519 when both ends run OpenSSH 10.6 or newer, otherwise ECDSA P-384 if the other end accepts it, otherwise RSA 4096" >}}

OpenSSH 10.6, released on October 6, turned on `ssh-mldsa44-ed25519`. It is a composite signature: every signature contains an ML-DSA-44 signature and an Ed25519 signature, and both must verify. A weak Ed25519 half does not weaken it, because the forger still needs the ML-DSA half. ML-DSA-44 is the smallest ML-DSA parameter set, so this is not what the NSA wants for its own systems (CNSA 2.0 asks for ML-DSA-87), but it is the post-quantum key type that exists in a released OpenSSH.

```bash
ssh-keygen -t mldsa44-ed25519 -C "laptop, december"
```

The key lands in `~/.ssh/id_mldsa44_ed25519`. If you tried the experimental version in 10.4 or 10.5, those keys used an `@openssh.com` suffix and have to be regenerated.

The catch is that both ends need 10.6. On the client, `ssh -Q key | grep mldsa` prints nothing on anything older, and most distributions are older: Ubuntu 26.04.1 ships 10.2p1. GitHub is {{< link href="https://github.com/orgs/community/discussions/214623" >}}tracking support{{< /link >}} for the new type for both authentication and commit signing, with no date given as of December 4.

For everything that can't take the hybrid yet, the stopgap is a classical key that the advisory does not flag:

```bash
ssh-keygen -t rsa -b 4096 -C "laptop, december"     # works everywhere, GitHub included
ssh-keygen -t ecdsa -b 384 -C "laptop, december"    # smaller, but check the other end accepts it
```

RSA is the boring choice, and boring is what we want here. `ssh-keygen` defaults to 3072 bits for RSA, which matches the advisory's "RSA 3K", and GitHub's own docs use 4096. A few things I found annoying:

- **Hardware keys have no stopgap.** The FIDO key types are `ed25519-sk` and `ecdsa-sk`, and `ecdsa-sk` is P-256 only. The manual says `-b` is ignored for them. Moving to RSA means moving the private key from a token to a file on disk, which is a real downgrade against the far more common threat of a stolen laptop. I'd keep the hardware key for now and switch when tokens and OpenSSH support a post-quantum `-sk` type.
- **Password managers lag.** Bitwarden's SSH agent stores Ed25519 and RSA keys only, so P-384 is out if your keys live there.
- **Sizes grow.** This is the cost of the post-quantum half.

{{< image "ssh_keys_after_nsa_elliptic_curve_advisory/ssh_key_signature_sizes.webp" "Bar chart of raw signature sizes in bytes: Ed25519 64, ECDSA P-384 96, RSA 4096 512, ML-DSA-44 plus Ed25519 2,484" >}}

*Data: FIPS 204, RFC 8032, FIPS 186-5.*

For SSH, 2.4 KB per login is invisible. The same growth is a real problem for DNSSEC records and for tokens stuffed into HTTP headers, which is part of why the web is going to Merkle Tree Certificates instead of just swapping algorithms.

## Step 4: Roll the user key without locking yourself out

Add first, test, then remove. With the new public key in hand:

```bash
ssh-copy-id -i ~/.ssh/id_mldsa44_ed25519.pub vps.example.com
ssh -i ~/.ssh/id_mldsa44_ed25519 -o IdentitiesOnly=yes -v vps.example.com exit 2>&1 | grep 'Server accepts key'
```

`ssh-copy-id` still logs in with the old key to append the new one. The second command forces the new key and should print a `Server accepts key:` line naming the new key file. `IdentitiesOnly=yes` matters: without it the client can also offer the old key from the agent, so you may recieve a successful login that tells you nothing about the new key.

Only then delete the old line from `~/.ssh/authorized_keys` on the server, remove the old key from GitHub after uploading the RSA one, and run `ssh-add -d ~/.ssh/id_ed25519` to drop it from the agent. Keep per-host settings in `~/.ssh/config` so each destination gets the key it supports:

```
Host github.com
    IdentityFile ~/.ssh/id_rsa
    IdentitiesOnly yes

Host vps.example.com
    IdentityFile ~/.ssh/id_mldsa44_ed25519
    IdentitiesOnly yes
```

## Step 5: Replace the host key

On the VPS, generate a new host key next to the existing ones and tell `sshd` about it:

```bash
sudo ssh-keygen -t mldsa44-ed25519 -N "" -f /etc/ssh/ssh_host_mldsa44_ed25519_key
echo 'HostKey /etc/ssh/ssh_host_mldsa44_ed25519_key' | sudo tee -a /etc/ssh/sshd_config
sudo sshd -t && sudo systemctl reload ssh
```

A `HostKey` line replaces the built-in defaults, so if `sshd_config` had none before, add lines for the existing key files too, or the server will offer only the new one. `sshd -t` checks the config before the reload, which is the difference between a typo and a locked door. The service is called `sshd` on Fedora and RHEL.

Clients don't need a scary "host key changed" prompt for this. OpenSSH clients have `UpdateHostKeys` on by default, so the next time you connect and the server proves itself with the old key, the client learns the new one and writes it to `known_hosts`. Leave both keys in place for a couple of weeks, then remove the Ed25519 and P-256 `HostKey` files. On a server older than 10.6, do the same with `-t rsa -b 4096`.

## SSH through a Pinggy tunnel

A lot of home servers and Raspberry Pis sit behind NAT and are reached through a tunnel, and it is fair to ask where they stand. With a [Pinggy TCP tunnel](https://pinggy.io/docs/tcp_tunnels/) to port 22 there are two SSH connections, one inside the other:

```bash
ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io
```

This prints a `tcp://` address with a port. When you later run `ssh -p <port> user@<that host>` from somewhere else, that session is negotiated end to end between your client and your own `sshd`. Pinggy forwards bytes and never sees inside it. Its key exchange, host key and user key are exactly the ones from steps 1 to 5, so upgrading `sshd` and rotating keys on the device covers it, tunnel or not.

The outer connection, the one that carries the tunnel, is an ordinary SSH session too. A free tunnel needs no key at all, so there is nothing to rotate. To see which key exchange it negotiates from your machine, add `-v` to the tunnel command and look for the same `kex: algorithm` line as in step 1. For more on how `-R` works, see our post on [SSH reverse tunnelling](/blog/ssh_reverse_tunnelling/).

## What to watch next

Three things will change this advice. If details of the attack are published, we'll know whether P-384 is a comfortable stopgap or a short one. GitHub's changelog will announce ML-DSA key uploads, at which point the RSA key in the example can go. And distributions need to ship OpenSSH 10.6: until `ssh -Q key | grep mldsa` prints something on your servers, the hybrid key is for machines you build yourself.

Until then the checklist is short. Run the two `kex: algorithm` commands from step 1 today, since that is the part that can't be fixed after the fact. Then put a date in the calendar for the key rotation, and do it calmly.
