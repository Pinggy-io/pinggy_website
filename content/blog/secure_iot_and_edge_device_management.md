---
title: "How to Set Up Secure IoT and Edge Device Management Without Open Ports"
description: "Secure IoT and edge device management with Pinggy Devices: connect each Raspberry Pi with one outbound connection, open a browser terminal, manage files from the dashboard, lock down and revoke access, then add a short-lived SSH certificate fallback and signed updates."
date: 2026-12-01T10:00:00+05:30
lastmod: 2026-12-01T10:00:00+05:30
draft: false
tags: ["iot", "security", "remote access", "raspberry pi", "ssh"]
eyebrow: "IoT security"
og_image: "images/secure_iot_and_edge_device_management/secure_iot_and_edge_device_management_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIFNldCBVcCBTZWN1cmUgSW9UIGFuZCBFZGdlIERldmljZSBNYW5hZ2VtZW50IFdpdGhvdXQgT3BlbiBQb3J0cyIsCiAgImRlc2NyaXB0aW9uIjogIlNlY3VyZSBJb1QgYW5kIGVkZ2UgZGV2aWNlIG1hbmFnZW1lbnQgd2l0aCBQaW5nZ3kgRGV2aWNlczogY29ubmVjdCBlYWNoIFJhc3BiZXJyeSBQaSB3aXRoIG9uZSBvdXRib3VuZCBjb25uZWN0aW9uLCBvcGVuIGEgYnJvd3NlciB0ZXJtaW5hbCwgbWFuYWdlIGZpbGVzIGZyb20gdGhlIGRhc2hib2FyZCwgbG9jayBkb3duIGFjY2VzcyBhbmQgcmV2b2tlIGRldmljZXMsIHRoZW4gYWRkIGEgc2hvcnQtbGl2ZWQgU1NIIGNlcnRpZmljYXRlIGZhbGxiYWNrIGFuZCBzaWduZWQgdXBkYXRlcy4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvc2VjdXJlX2lvdF9hbmRfZWRnZV9kZXZpY2VfbWFuYWdlbWVudC9zZWN1cmVfaW90X2FuZF9lZGdlX2RldmljZV9tYW5hZ2VtZW50X2Jhbm5lci53ZWJwIiwKICAiZGF0ZVB1Ymxpc2hlZCI6ICIyMDI2LTEyLTAxVDEwOjAwOjAwKzA1OjMwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTItMDFUMTA6MDA6MDArMDU6MzAiLAogICJ0b29sIjogWwogICAgeyAiQHR5cGUiOiAiSG93VG9Ub29sIiwgIm5hbWUiOiAiUGluZ2d5IENMSSBhbmQgUGluZ2d5IERldmljZXMiIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1Rvb2wiLCAibmFtZSI6ICJPcGVuU1NIIChzc2gta2V5Z2VuLCBzc2hkKSIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvVG9vbCIsICJuYW1lIjogIlJBVUMsIFNXVXBkYXRlIG9yIE1lbmRlciIgfQogIF0sCiAgInN0ZXAiOiBbCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJDb25uZWN0IGVhY2ggZGV2aWNlIHdpdGggb25lIG91dGJvdW5kIGNvbm5lY3Rpb24iLCAidGV4dCI6ICJPbiB0aGUgZGV2aWNlIHJ1biBjdXJsIC1mc1NMIGh0dHBzOi8vcGluZ2d5LmlvL2luc3RhbGwuc2ggfCBzaCBhbmQgc2lnbiBpbiB3aXRoIHRoZSBlbWFpbGVkIGNvZGUsIG9yIGZvciBhIGZsZWV0IHVzZSB0aGUgdG9rZW4gY29tbWFuZCBmcm9tIEFkZCBkZXZpY2UgaW4gdGhlIGRhc2hib2FyZDogY3VybCAtZnNTTCBodHRwczovL3BpbmdneS5pby9pbnN0YWxsLnNoIHwgREVWSUNFX0FHRU5UX1RPS0VOPTxUT0tFTj4gc2guIEFuc3dlciB5ZXMgd2hlbiB0aGUgQ0xJIGFza3MgdG8gc3RhcnQgYXQgYm9vdCwgb3IgcnVuIHBpbmdneSBkYWVtb24gc2VydmljZS1pbnN0YWxsLiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIk9wZW4gYSBzaGVsbCBmcm9tIHRoZSBicm93c2VyIiwgInRleHQiOiAiT3BlbiB0aGUgZGV2aWNlIGF0IGRhc2hib2FyZC5waW5nZ3kuaW8vcGluZ2d5LWRldmljZXMsIGdvIHRvIHRoZSBUZXJtaW5hbCB0YWIgYW5kIGNsaWNrIE5ldyBzaGVsbC4gVGhlIHNoZWxsIGtlZXBzIHJ1bm5pbmcgd2hlbiB5b3UgY2xvc2UgdGhlIHRhYiwgcnVucyBhcyB0aGUgdXNlciB3aG8gc3RhcnRlZCB0aGUgYWdlbnQsIGFuZCBlbmRzIGFmdGVyIDMwIG1pbnV0ZXMgaWRsZSBvciA4IGhvdXJzLiIgfSwKICAgIHsgIkB0eXBlIjogIkhvd1RvU3RlcCIsICJuYW1lIjogIk1hbmFnZSBmaWxlcyBmcm9tIHRoZSBGaWxlcyB0YWIiLCAidGV4dCI6ICJVc2UgdGhlIEZpbGVzIHRhYiAoQ0xJIDAuNi4xMSBvciBsYXRlcikgdG8gYnJvd3NlLCBtYWtlIGZvbGRlcnMsIHJlbmFtZSwgY29weSwgbW92ZSBhbmQgZGVsZXRlIGZpbGVzIG9uIHRoZSBkZXZpY2UuIFR1cm4gaXQgb2ZmIG9uIG1hY2hpbmVzIHRoYXQgZG8gbm90IG5lZWQgaXQgd2l0aCBwaW5nZ3kgZGV2aWNlIGNvbm5lY3QgLS1maWxlcyBvZmYuIiB9LAogICAgeyAiQHR5cGUiOiAiSG93VG9TdGVwIiwgIm5hbWUiOiAiTG9jayBkb3duIGFuZCBhdWRpdCBhY2Nlc3MiLCAidGV4dCI6ICJUdXJuIG9uIDItZmFjdG9yIGF1dGhlbnRpY2F0aW9uIG9uIHRoZSBQaW5nZ3kgYWNjb3VudCwgcnVuIHRoZSBhZ2VudCBhcyBhbiB1bnByaXZpbGVnZWQgdXNlciwgY2hlY2sgdGhlIEFjdGl2aXR5IHRhYiBmb3Igc291cmNlIElQIGFkZHJlc3NlcywgYW5kIHJldm9rZSBhIGRldmljZSBieSBkZWxldGluZyBpdCBvciByb3RhdGluZyBpdHMgdG9rZW4gaW4gdGhlIGRhc2hib2FyZC4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJLZWVwIGFuIFNTSCBmYWxsYmFjayB3aXRoIHNob3J0LWxpdmVkIGNlcnRpZmljYXRlcyIsICJ0ZXh0IjogIkJpbmQgc3NoZCB0byAxMjcuMC4wLjEsIHRydXN0IGEgdXNlciBDQSB3aXRoIFRydXN0ZWRVc2VyQ0FLZXlzLCBzaWduIG9wZXJhdG9yIGtleXMgZm9yIDggaG91cnMgd2l0aCBzc2gta2V5Z2VuIC1zIGZsZWV0X3VzZXJfY2EgLUkgYWxpY2VAb3BzIC1uIGZsZWV0LWFkbWluIC1WICs4aCAteiAxMDAxIC1PIGNsZWFyIC1PIHBlcm1pdC1wdHksIGFuZCBleHBvc2UgcG9ydCAyMiB3aXRoIHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDoyMiBUT0tFTit0Y3BAcHJvLnBpbmdneS5pbyB3OkFMTE9XRURfQ0lEUi4iIH0sCiAgICB7ICJAdHlwZSI6ICJIb3dUb1N0ZXAiLCAibmFtZSI6ICJTaGlwIHNpZ25lZCB1cGRhdGVzIGFuZCBrZWVwIHJlY29yZHMiLCAidGV4dCI6ICJTaWduIEEvQiB1cGRhdGUgYnVuZGxlcyB3aXRoIFJBVUMsIFNXVXBkYXRlIG9yIE1lbmRlciBzbyBkZXZpY2VzIHJlamVjdCB1bnNpZ25lZCBpbWFnZXMsIGFuZCBrZWVwIHNzaGQgYW5kIFBpbmdneSBhY3Rpdml0eSBsb2dzIHNvIHlvdSBjYW4gbWVldCB0aGUgRVUgQ3liZXIgUmVzaWxpZW5jZSBBY3QncyAyNC1ob3VyIGVhcmx5IHdhcm5pbmcgYW5kIDcyLWhvdXIgbm90aWZpY2F0aW9uIGRlYWRsaW5lcy4iIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "secure_iot_and_edge_device_management/secure_iot_and_edge_device_management_banner.webp" "An operator laptop with an 8-hour SSH certificate reaches a Raspberry Pi through Pinggy, while the Pi only opens an outbound connection on port 443" >}}

IoT devices like Raspberry Pis rarely sit on a network you control. They live behind CGNAT, on cellular data or in a customer's home, and whatever remote access you add to reach them becomes the most privileged path into all of them.

Attackers know it. Cloudflare traced a 29.7 Tbps DDoS attack to the {{< link href="https://www.cloudflare.com/threat-intelligence/research/report/aisuru-botnet/" >}}Aisuru botnet{{< /link >}}, built from hijacked routers and cameras. And if you sell connected products in the EU, the {{< link href="https://digital-strategy.ec.europa.eu/en/policies/cra-reporting" >}}Cyber Resilience Act{{< /link >}} now gives you 24 hours to report an actively exploited vulnerability.

This guide manages a Raspberry Pi fleet with {{< link href="/remote-terminal/" newtab=false >}}Pinggy Devices{{< /link >}}: a browser terminal, a file manager and an activity log for every machine, over one outbound connection and no open ports. We tested the Devices side on a Mac and ran the SSH and RAUC commands on Debian 13, the base of Raspberry Pi OS.

{{< llm-context >}}To manage IoT devices securely with Pinggy - on each device run `curl -fsSL https://pinggy.io/install.sh | sh` (or `curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh` with a token from the dashboard's Add device button), then open the device at https://dashboard.pinggy.io/pinggy-devices for a browser terminal and a Files tab. Turn file access off with `pinggy device connect --files off`. For an SSH fallback, run `ssh -p 443 -R0:localhost:22 <TOKEN>+tcp@pro.pinggy.io w:<YOUR_IP>/32` on the device.{{< /llm-context >}}

{{% tldr %}}
1. **One outbound connection per device.** `curl -fsSL https://pinggy.io/install.sh | sh` installs the agent without `sudo`; a <a href="https://pinggy.io/docs/devices/" target="_blank">device token</a> does the same with no keyboard, so it fits a fleet rollout.
2. **A shell in the browser, no SSH server.** The Terminal tab opens shells that survive a closed tab, end after 30 minutes idle or 8 hours, and run as the user who started the agent.
3. **Files without SCP.** The Files tab browses, renames, copies, moves and deletes files on the device. Turn it off where you don't need it with `pinggy device connect --files off`.
4. **The account is the key to every device.** Turn on 2-factor authentication, revoke a device by deleting it or rotating its token, and read the Activity tab for source IPs.
5. **Keep a second path and signed updates.** 8-hour <a href="https://man.openbsd.org/ssh-keygen#CERTIFICATES" target="_blank">SSH certificates</a> behind an IP-allowlisted tunnel, and <a href="https://github.com/rauc/rauc" target="_blank">RAUC</a>-signed A/B updates, cover what the dashboard doesn't.
{{% /tldr %}}

## What secure device management has to cover

The worked example is a fleet of Raspberry Pi 5 boards on customer sites, one of which is `pi-0042`. Operators need a shell and a way to fix a config file, the fleet needs updates, and an auditor will eventually ask who logged in last Tuesday. That takes per-device identity, no public ports, revocable access, verified updates and a log of who did what. Steps 1 to 4 cover the first three and the log with Pinggy Devices; Steps 5 and 6 add a backup path and signed updates.

{{< image "secure_iot_and_edge_device_management/secure_iot_management_architecture.webp" "Architecture of secure management for a Raspberry Pi fleet: an offline fleet CA signs an 8-hour certificate for the operator laptop, which reaches pi-0042 through a Pinggy TCP tunnel with an IP allowlist or through Pinggy Devices, while the Pi opens both connections outbound on port 443 and keeps sshd on 127.0.0.1:22 and RAUC A/B slots" >}}

## Step 1: Connect each device with one outbound connection

A device that accepts no incoming connection can't be scanned or brute-forced, and outbound is the only direction that works behind CGNAT anyway. Pinggy Devices runs the Pinggy CLI as an agent that dials the dashboard and keeps that connection open, with no open port, public IP or SSH server. On a single device, run:

```bash
curl -fsSL https://pinggy.io/install.sh | sh
```

The script needs no `sudo`. It puts the binary in `~/.pinggy/bin/pinggy`, then runs `pinggy device login`, which asks for your email and prints a **Device Code**. If you approve from the email instead of typing the 6-digit code, check that the page shows the same Device Code; a different one means someone else started that sign-in.

For a fleet, the dashboard's **Add device** button gives a command with a device token that needs no keyboard, so it works from a provisioning script. The token travels in an environment variable, not on the command line, and the CLI removes the variable before starting anything else. Here's what it printed when we connected a Mac (token, device ID and email replaced, download lines trimmed):

```text
$ curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh
Installed pinggy 0.6.11 to ~/.pinggy/bin/pinggy

Manage this device:
  pinggy device status   Show this device, and whether its agent runs
  pinggy device stop     Stop the agent until the daemon starts again. The device shows offline
  pinggy device start    Start the agent again after a stop
  pinggy device connect  Same as start
  pinggy device remove   Stop the agent and forget this machine's credential

Starting the device agent in the background...
 ✔ Success: Running in the background as device <device-id>
Signed in as you@example.com
Start pinggy automatically when this computer starts? [Y/n] n
To start pinggy when this computer starts, run: pinggy daemon service-install
```

On an unattended device, answer `y` to that last question or run `pinggy daemon service-install` afterwards, so the agent comes back after a power cut. Two Raspberry Pi gotchas: the install script only ships x64 and arm64 binaries built against glibc, so you need the 64-bit Raspberry Pi OS, and on musl systems such as Alpine you install with `npm install -g pinggy` instead.

{{< image "secure_iot_and_edge_device_management/pinggy_devices_remote_terminal.webp" "The install command signing a machine in on the left, one outbound connection to Pinggy in the middle, and the Pinggy dashboard showing the machine online with a bash shell open on the right" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}.*

## Step 2: Open a shell from the browser

Open the device in the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy Devices dashboard{{< /link >}}, go to the **Terminal** tab and click **New shell**. Each shell gets its own tab.

What matters on edge devices is a flaky network. A shell keeps running when you close the browser tab or the device's connection drops for a while, and reopening the tab redraws the screen as you left it, so a long `apt full-upgrade` on a 4G link survives. Shells end on `exit`, after 30 minutes idle, after 8 hours regardless, or when the agent stops; anything longer belongs in `tmux` or a systemd unit.

The shell runs as the user who ran `pinggy`. That's the first security decision: start the agent as an unprivileged account and use `sudo` per command, rather than handing root to every dashboard session. Per the {{< link href="/docs/devices/" newtab=false >}}Devices docs{{< /link >}}, Free covers 1 device with 1 shell; Pro and Enterprise allow 25 devices and 25 open shells per seat, at most 10 on one device.

## Step 3: Manage files without SCP

The **Files** tab (CLI 0.6.11 or later) replaces the SSH-and-`scp` routine for fixing a file. It opens in the agent user's home folder and lets you browse (hidden files included), check permissions and owners, make folders, and rename, copy, move or delete, which covers most "fix one config file" jobs.

{{< image "secure_iot_and_edge_device_management/pinggy_devices_files_tab.webp" "The Files tab of a device in the Pinggy dashboard, listing the home folder with a details panel for the selected folder showing its permissions and access" >}}

*The Files tab on a connected Mac. Dates, the username and one folder name are blurred.*

Know the limits before trusting it with a fleet. Changes run with the agent user's permissions, which is one more reason not to run the agent as root. Delete has no trash. Pinggy won't delete or move system folders, home folders, its own files or a mounted disk. There's no upload or download, so shipping a new binary is still a job for your update system (Step 6).

File access is a per-device switch, and the person at the machine controls it. `pinggy device login` and `pinggy device connect` ask once whether the dashboard may reach the files. Change it later with:

```bash
pinggy device connect --files off   # refuse file access from the dashboard
pinggy device connect --files on    # allow it again
pinggy device status                # shows whether file access is on
```

There's a catch for fleets: a token install has no terminal to ask, so file access is on. If a device class doesn't need it, add `pinggy device connect --files off` to your provisioning script. Also remember that the switch covers the Files tab only. A shell in the Terminal tab can still read and change the same files.

## Step 4: Lock down who can reach a device

Pinggy Devices moves the attack surface from each device to your Pinggy account: anyone signed in can open a shell on every device. Turn on 2-factor authentication and keep the account small. On the device, the token lives in `~/.config/pinggy/device.json`, readable only by that user, and the agent never logs what you type. To cut a device off, delete it or rotate its token in the dashboard. `pinggy device remove` only forgets the token on the machine, which doesn't help when the machine itself is the problem.

{{< image "secure_iot_and_edge_device_management/pinggy_devices_security_activity_log.webp" "The security section of the Pinggy remote terminal page, listing how the device token is stored and revoked next to an example activity log with shell, tunnel and agent events and their source IP addresses" >}}

*Screenshot: {{< link href="/remote-terminal/" newtab=false >}}pinggy.io/remote-terminal{{< /link >}}, with example IP addresses.*

The **Activity** tab lists each device's events with source IP addresses. One gap: the docs say file changes from the Files tab don't show in it. If you need a record of who changed which file, keep the Files tab off on those devices.

## Step 5: Keep an SSH fallback with short-lived certificates

A second, independent path covers the day your Pinggy account is locked or you need `scp` and VNC. Make it SSH with certificates rather than an `authorized_keys` file that outlives the people who added keys to it. Bind `sshd` to loopback and trust a user CA; Debian and Raspberry Pi OS read this drop-in before the main config:

```text
# /etc/ssh/sshd_config.d/10-fleet.conf
ListenAddress 127.0.0.1
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin no
AuthorizedKeysFile none
TrustedUserCAKeys /etc/ssh/fleet_user_ca.pub
AuthorizedPrincipalsFile /etc/ssh/principals/%u
RevokedKeys /etc/ssh/revoked_keys
```

Put `fleet-admin` in `/etc/ssh/principals/pi-admin`, create an empty `/etc/ssh/revoked_keys`, check with `sudo sshd -t` and restart `ssh`. Then sign an operator's key on the offline CA machine for one shift:

```bash
ssh-keygen -t ed25519 -f fleet_user_ca -C "fleet user CA"      # once
ssh-keygen -s fleet_user_ca -I alice@ops -n fleet-admin -V +8h -z 1001 \
  -O clear -O permit-pty ~/.ssh/id_ed25519.pub
```

`-O clear -O permit-pty` strips forwarding, so a stolen certificate can't pivot into the customer's LAN (our test forward failed with `administratively prohibited`). To kill one early, revoke its serial and push the file to the fleet:

```bash
echo "serial: 1001" > krl_spec
ssh-keygen -k -f revoked_keys -s fleet_user_ca.pub krl_spec
```

To reach that loopback `sshd`, keep a Pinggy TCP tunnel running on the device (from a systemd unit with `Restart=always`), with an allowlist so only your office or bastion can connect:

```bash
ssh -p 443 -T -o ServerAliveInterval=30 -o ExitOnForwardFailure=yes \
  -R0:localhost:22 <TOKEN>+tcp@pro.pinggy.io w:203.0.113.0/24
```

Through a live tunnel, our certificate login worked from an allowlisted IP and was reset from any other. With a wrong token the tunnel doesn't fail: it prints `You are not authenticated.` and falls back to a free 60-minute tunnel, so check the log after every token change.

## Step 6: Ship signed updates and keep the records

Neither tab is an update system. Use an A/B tool that writes the new image to the inactive slot and falls back if it fails its health check. {{< link href="https://rauc.readthedocs.io/" >}}RAUC{{< /link >}} verifies bundles against an X.509 keyring, SWUpdate signs its `sw-description` manifest, and Mender signs artifacts with RSA or ECDSA keys. With RAUC (tested with 1.13, the version Debian 13 packages), only the certificate goes on the device:

```bash
rauc bundle --cert=fleet-signing.cert.pem --key=fleet-signing.key.pem bundle/ update-1.4.0.raucb
rauc info --keyring=fleet-signing.cert.pem update-1.4.0.raucb
```

```text
Verified inline signature by 'CN = fleet update signing'
Compatible:     'fleet-pi5'
Version:        '1.4.0'
```

Against a different keyring the same bundle fails with `signature verification failed`. Rollback protects you from a bad update, not a malicous one; only the signature does that.

For the records, `sshd` logs each login's certificate ID and serial (`ID alice@ops (serial 1001)`) and the Activity tab holds the dashboard side; ship both to central storage. Under the CRA, manufacturers send the 24-hour early warning, then a full notification within 72 hours, through ENISA's {{< link href="https://www.enisa.europa.eu/topics/product-security-and-certification/single-reporting-platform-srp" >}}Single Reporting Platform{{< /link >}}. Those logs are how you tell which devices were touched, and by whom, in time to write it.

## Troubleshooting

A greyed-out Terminal or Files tab means the device's CLI is too old (Files needs 0.6.11); run the install command again. `File access is off on this device` means someone ran `--files off`.

`Your plan allows 1 device` means the Free plan is full. If the agent says its token was refused or revoked, the device was deleted or its token rotated, so add it again.

On the SSH side, `Permission denied (publickey)` with a fresh certificate usually means the principal doesn't match, and the `sshd` log says `Certificate does not contain an authorized principal`. A connection reset right after connecting means your IP isn't in the allowlist. If you recieve `You are not authenticated` in the tunnel log, the token is wrong.

## Conclusion

Start with Pinggy Devices on one Pi: install it as an unprivileged user, turn on 2FA, decide whether that device needs the Files tab, and enable start at boot. Then delete the device from the dashboard and confirm the agent reports its token as revoked. Once that works, add the SSH certificate fallback and roll both out to the rest of teh fleet.
