---
title: "What is a Jumpbox and How it Helps in Remote Access"
description: "A jumpbox is one locked-down server that we log in to first, and from there we reach the private servers behind it. This guide explains how a jumpbox works, how to use it with SSH ProxyJump, and when a tunnel is the simpler choice."
date: 2025-07-15T14:15:25+05:30
lastmod: 2026-12-18T14:15:25+05:30
draft: false
tags: ["security", "ssh", "remote access", "networking"]
categories: ["Security", "Networking", "DevOps"]
og_image: "images/what_is_a_jumpbox_and_how_it_helps_in_remote_access/what_is_a_jumpbox_and_how_it_helps_in_remote_access.png"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIHNldCB1cCBhbmQgdXNlIGEganVtcGJveCAoYmFzdGlvbiBob3N0KSBmb3IgcmVtb3RlIGFjY2VzcyIsCiAgImRlc2NyaXB0aW9uIjogIkEganVtcGJveCBpcyBvbmUgbG9ja2VkLWRvd24gc2VydmVyIHRoYXQgd2UgbG9nIGluIHRvIGZpcnN0LCBhbmQgZnJvbSB0aGVyZSB3ZSByZWFjaCB0aGUgcHJpdmF0ZSBzZXJ2ZXJzIGJlaGluZCBpdC4gVGhpcyBndWlkZSBleHBsYWlucyBob3cgYSBqdW1wYm94IHdvcmtzLCBob3cgdG8gdXNlIGl0IHdpdGggU1NIIFByb3h5SnVtcCwgYW5kIHdoZW4gYSB0dW5uZWwgaXMgdGhlIHNpbXBsZXIgY2hvaWNlLiIsCiAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy93aGF0X2lzX2FfanVtcGJveF9hbmRfaG93X2l0X2hlbHBzX2luX3JlbW90ZV9hY2Nlc3Mvd2hhdF9pc19hX2p1bXBib3hfYW5kX2hvd19pdF9oZWxwc19pbl9yZW1vdGVfYWNjZXNzLnBuZyIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTE4VDE0OjE1OjI1KzA1OjMwIiwKICAic3RlcCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlN0YXJ0IGEgc21hbGwgTGludXggc2VydmVyIGFzIHRoZSBqdW1wYm94IiwKICAgICAgInRleHQiOiAiU3RhcnQgYSBzbWFsbCBMaW51eCBWTSAoVWJ1bnR1LCBEZWJpYW4gb3IgUm9ja3kgTGludXgpIGluIHRoZSBwdWJsaWMgc3VibmV0IGFuZCBpbnN0YWxsIGFzIGxpdHRsZSBzb2Z0d2FyZSBhcyB5b3UgY2FuLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJMb2NrIGRvd24gU1NIIG9uIHRoZSBqdW1wYm94IiwKICAgICAgInRleHQiOiAiR2l2ZSBlYWNoIHBlcnNvbiB0aGVpciBvd24gU1NIIGtleSBwYWlyIGFuZCBzZXQgUGFzc3dvcmRBdXRoZW50aWNhdGlvbiBubywgS2JkSW50ZXJhY3RpdmVBdXRoZW50aWNhdGlvbiBubywgUGVybWl0Um9vdExvZ2luIG5vLCBBbGxvd0FnZW50Rm9yd2FyZGluZyBubyBhbmQgQWxsb3dUY3BGb3J3YXJkaW5nIGxvY2FsIGluIC9ldGMvc3NoL3NzaGRfY29uZmlnLCB0aGVuIHJlc3RhcnQgU1NILiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJTZXQgdGhlIGZpcmV3YWxsIHJ1bGVzIiwKICAgICAgInRleHQiOiAiT3BlbiBvbmx5IHBvcnQgMjIgb24gdGhlIGp1bXBib3gsIGlmIHBvc3NpYmxlIG9ubHkgZm9yIHlvdXIgdGVhbSdzIElQIGFkZHJlc3NlcywgYW5kIGxldCB0aGUgcHJpdmF0ZSBzZXJ2ZXJzIGFjY2VwdCBTU0ggb25seSBmcm9tIHRoZSBqdW1wYm94J3MgcHJpdmF0ZSBJUC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ29ubmVjdCB0aHJvdWdoIHRoZSBqdW1wYm94IHdpdGggUHJveHlKdW1wIiwKICAgICAgInRleHQiOiAiUnVuIHNzaCAtSiB1c2VyQGp1bXBib3guZXhhbXBsZS5jb20gdXNlckBwcml2YXRlLXNlcnZlci5sb2NhbCwgb3IgYWRkIGEgSG9zdCBlbnRyeSB3aXRoIFByb3h5SnVtcCBqdW1wYm94IHRvIH4vLnNzaC9jb25maWcgYW5kIHJ1biBzc2ggcHJpdmF0ZS1zZXJ2ZXIuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIlR1cm4gb24gbG9nZ2luZyBhbmQgY2hlY2sgaXQiLAogICAgICAidGV4dCI6ICJUZXN0IHRoZSBmdWxsIHBhdGggdG8gb25lIHByaXZhdGUgc2VydmVyLCB0dXJuIG9uIGxvZ2dpbmcgb24gdGhlIGp1bXBib3ggYW5kIHJlYWQgdGhlIGxvZ3Mgbm93IGFuZCB0aGVuLiIKICAgIH0KICBdCn0KPC9zY3JpcHQ+"
outputs:
  - HTML
  - AMP
---

{{< image "what_is_a_jumpbox_and_how_it_helps_in_remote_access/what_is_a_jumpbox_and_how_it_helps_in_remote_access.png" "jumpbox bastion host architecture for secure remote access" >}}


Most companies keep their important servers in a private network. The database, the internal tools and the build servers have no public IP address, so nobody on the internet can reach them. That is on purpose. The trouble starts when you need to fix one of them at 11 pm from your kitchen table.

That's what a jumpbox is for. It's one server (people also call it a bastion host or a jump server) that sits at the edge of the private network. You SSH into it first, then hop from there to the machine you actually need. Because it's the only way in, there's only one door to lock and one place to look when something seems wrong.

{{% tldr %}}

1. **What is a Jumpbox?**
   - One hardened server that is the only way into a private network
   - Bastion host and jump server are other names for it
   - You SSH to it first, then on to the real server

2. **Key Benefits:**
   - Access rules live in one place
   - Every login leaves a trace in the jumpbox logs
   - Your database and internal servers never face the internet

3. **SSH ProxyJump Configuration:**
   ```bash
   # Connect through jumpbox
   ssh -J user@jumpbox.example.com user@private-server.local
   ```

4. **Best Practices:**
   - MFA on the jumpbox, and SSH keys instead of passwords
   - Patch it often, since it's the one server attackers can see
   - For a quick one-off job, a [Pinggy](https://pinggy.io) tunnel can replace the jumpbox

{{% /tldr %}}

## What is a Jumpbox?

Picture the front desk of an office building. Visitors can't just walk up to the fifth floor. They sign in at the desk, and the guard decides where they may go. A jumpbox does that job for your network. It lives in a public subnet (the part of the network the internet can reach), and it also has a connection into the private subnets where your real servers live.

Say you run a small app on AWS. The web server is public, but the Postgres database at `10.0.1.100` sits in a private subnet with no public IP. Without a jumpbox, you'd need to give that database a public address just to manage it (please don't). With one, only the jumpbox is on the internet.

## Jumpbox vs Bastion Host: Understanding the Difference

Most people use the two names for the same thing. There is a small diffrence, though.

**Jumpbox** is the casual word. It's often an ordinary server that people use as a step to other machines, and over time it collects extra tools like a database client or a few scripts.

**Bastion Host** is the security team's word. A bastion is built for this one job. It has almost no software on it, strict rules and full logs. The name comes from old castle walls, where the bastion was the strong corner built to take the attack.

In the cloud the difference matters even less. Azure sells a managed service called Azure Bastion, and many AWS teams use Systems Manager Session Manager instead of their own jump server.

## How Jumpboxes Work

The idea behind it is called network segmentation: you split the network into zones, and only the jumpbox may talk from the outside zone to the private one. A connection goes like this. You SSH from your laptop to the jumpbox, and it checks your key. From the jumpbox, you SSH again to the database server at `10.0.1.100`. Two hops, and the jumpbox just passes the traffic on. The database server only accepts SSH from the jumpbox, so a scanner on the internet never even sees its port 22.


{{< image "what_is_a_jumpbox_and_how_it_helps_in_remote_access/jumpserver.webp" "A computer connects over the internet and through a firewall to jumpbox.example.com, which then reaches servers with private IPs such as 10.0.1.100 in a different security zone" >}}


## SSH ProxyJump: Streamlining Jumpbox Connections

Typing two SSH commands gets boring by the third time. Since OpenSSH 7.3, the `-J` flag (ProxyJump) does both hops in one command.

It also fixes a bad habit. Many people copy their private key onto the jumpbox to SSH onward from there, so anyone who breaks into the jumpbox gets that key too. With ProxyJump, the key never leaves your laptop, and the jumpbox only forwards the encrypted connection.

### Basic ProxyJump Usage

```bash
# Connect directly through jumpbox
ssh -J user@jumpbox.example.com user@private-server.local
```

### SSH Config File Configuration

If you do this every day, save it once in `~/.ssh/config`:

```bash
# ~/.ssh/config
Host jumpbox
    HostName jumpbox.example.com
    User jumpbox-user
    IdentityFile ~/.ssh/jumpbox_key

Host private-server
    HostName 10.0.1.100
    User ubuntu
    ProxyJump jumpbox
    IdentityFile ~/.ssh/private_key
```

After that, this is enough:
```bash
ssh private-server
```

`scp`, `rsync` and the Remote SSH extension in VS Code read the same file, so they go through the jumpbox too.

## Security Benefits of Using a Jumpbox

Here's what you get in return for the extra hop:

**Centralized Access Control**: There's one place to add or remove people. When someone leaves, you delete their key on the jumpbox, and they lose access to every server behind it.

**Reduced Attack Surface**: Attackers can see exactly one machine. One door to try instead of twenty.

**Enhanced Monitoring and Auditing**: Every login ends up in the jumpbox logs, so when something breaks at 3 am, you can see who was in. Some teams also record whole sessions.

**Network Segmentation**: The private servers accept SSH only from the jumpbox's IP. Even a valid key is useless from anywhere else.

## Common Use Cases for Jumpboxes

You'll find jumpboxes in a few typical places:

**Cloud Infrastructure Management**: On AWS, Azure or Google Cloud, servers in private subnets have no public IP. A small jumpbox in the public subnet is the classic way in.

**Development and Testing Environments**: Developers get to staging and test servers without anyone building a full VPN.

**Database Administration**: A database should never be open to the internet. Admins forward the database port through the jumpbox with `ssh -L 5432:10.0.1.100:5432 jumpbox`, then point a tool like pgAdmin at `localhost:5432`.

**Compliance Requirements**: Standards like PCI DSS ask for controlled, logged access to sensitive systems. One logged path in makes the audit much easier.

## Alternative Solutions: Tunneling Services

A jumpbox is still one more server to build, patch and pay for, and it has to sit on the internet. Tunneling services like [Pinggy](https://pinggy.io) do it the other way around. The private machine makes an outgoing connection to the tunnel server, so nothing on your side listens on the internet, and there's no public jumpbox to look after.

To reach SSH on a private machine for a quick fix, run this on that machine:

```bash
ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io
```

It prints an address such as `tcp://abcde-203-0-113-7.run.pinggy-free.link:42195`, and you connect from your laptop with `ssh -p 42195 user@abcde-203-0-113-7.run.pinggy-free.link`. Free tunnels close after 60 minutes, which is fine for a quick fix and annoying for daily work.

For daily work there's Pinggy Devices. You install the Pinggy agent on the machine once, and then you open its terminal and files from the Pinggy dashboard in your browser. No jumpbox, no keys to copy and no open port. For IoT devices, the [SSH for IoT devices](https://pinggy.io/docs/guides/ssh_iot/) guide shows the same idea step by step.

{{< image "what_is_a_jumpbox_and_how_it_helps_in_remote_access/pinggy_devices_terminal_raspberrypi.webp" "A terminal on a device named raspberrypi, opened in the browser from the Pinggy Devices dashboard, with two terminal tabs and the device shown Online" >}}

Still, a tunnel won't replace a proper bastion in a big company. If you need session recording and detailed rules for hundreds of servers, stay with a hardened bastion host or a ZTNA product.

## Setting Up Your First Jumpbox

Start with a small Linux VM (Ubuntu, Debian or Rocky Linux) in the public subnet, and install as little as you can. Every package you skip is one less thing to patch.

Then lock down SSH. Give each person their own key pair, so you can remove one person without touching teh others, and turn off password logins. These lines in `/etc/ssh/sshd_config` cover most of it:

```bash
# /etc/ssh/sshd_config on the jumpbox
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
AllowAgentForwarding no
AllowTcpForwarding local
```

Keep `AllowTcpForwarding` at `local` (or the default `yes`), because ProxyJump needs it. Restart SSH after saving.

Now the firewall. On the jumpbox, open only port 22, and only for your team's IP addresses if you can. On the private servers, allow SSH only from the jumpbox's private IP.

Last, test the full path with `ssh -J` to one private server, turn on logging, and read the logs now and then.

## Conclusion

A jumpbox gives you one locked door into a private network, and ProxyJump makes that door easy to use every day. For a small team or a one-off fix, a Pinggy tunnel or Pinggy Devices can do the same job without an extra server to maintain. Whichever you pick, use SSH keys and MFA, and check the logs.

For more examples, see [Accessing Remote Servers with SSH ProxyJump and Jump Hosts](/blog/accessing_remote_servers_with_ssh_proxyjump_and_jump_hosts/) and [VPN Replacement for Secure Remote Access](/blog/vpn_replacement_for_secure_remote_access/).
