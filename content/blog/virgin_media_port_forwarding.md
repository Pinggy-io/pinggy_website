---
 title: "Virgin Media Hub Port Forwarding" 
 description: "With a Virgin Media Hub, we can forward a port to a device at home from the Hub's settings page, as long as the line has a public IP and the port isn't blocked. When that doesn't work, Pinggy gives the same service a public address with one SSH command."
 date: 2025-07-10T10:30:25+05:30
 lastmod: 2026-12-09T10:30:25+05:30
 draft: false 
 og_image: "/assets/header.webp"
 tags: ["Virgin Media", "port forwarding", "CGNAT", "tcp"]
 schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmcvIiwKICAiQHR5cGUiOiAiSG93VG8iLAogICJuYW1lIjogIkhvdyB0byBTZXQgVXAgVmlyZ2luIE1lZGlhIEh1YiBQb3J0IEZvcndhcmRpbmciLAogICJkZXNjcmlwdGlvbiI6ICJXaXRoIGEgVmlyZ2luIE1lZGlhIEh1Yiwgd2UgY2FuIGZvcndhcmQgYSBwb3J0IHRvIGEgZGV2aWNlIGF0IGhvbWUgZnJvbSB0aGUgSHViJ3Mgc2V0dGluZ3MgcGFnZSwgYXMgbG9uZyBhcyB0aGUgbGluZSBoYXMgYSBwdWJsaWMgSVAgYW5kIHRoZSBwb3J0IGlzbid0IGJsb2NrZWQuIFdoZW4gdGhhdCBkb2Vzbid0IHdvcmssIFBpbmdneSBnaXZlcyB0aGUgc2FtZSBzZXJ2aWNlIGEgcHVibGljIGFkZHJlc3Mgd2l0aCBvbmUgU1NIIGNvbW1hbmQuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vYXNzZXRzL2hlYWRlci53ZWJwIiwKICAidG90YWxUaW1lIjogIlBUM00iLAogICJ0b29sIjogewogICAgIkB0eXBlIjogIkhvd1RvVG9vbCIsCiAgICAibmFtZSI6ICJQaW5nZ3kiCiAgfSwKICAic3RlcCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIk9wZW4gdGhlIEh1YiBzZXR0aW5ncyBwYWdlIiwKICAgICAgInRleHQiOiAiQ29ubmVjdCB0byB0aGUgSHViIGFuZCBvcGVuIDE5Mi4xNjguMC4xIGluIGEgYnJvd3Nlci4gU2lnbiBpbiB3aXRoIHRoZSBIdWIgc2V0dGluZ3MgcGFzc3dvcmQgcHJpbnRlZCBvbiB0aGUgYmFzZSBvZiB0aGUgSHViLCB3aGljaCBpcyBub3QgeW91ciBXaUZpIHBhc3N3b3JkLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJGaW5kIFBvcnQgRm9yd2FyZGluZyIsCiAgICAgICJ0ZXh0IjogIkdvIHRvIEFkdmFuY2VkIFNldHRpbmdzID4gU2VjdXJpdHkgPiBQb3J0IEZvcndhcmRpbmcuIEZpbmQgdGhlIGRldmljZSdzIGxvY2FsIElQIHVuZGVyIEFkdmFuY2VkIFNldHRpbmdzID4gREhDUCBhbmQgcmVzZXJ2ZSBpdCBzbyBpdCBkb2Vzbid0IGNoYW5nZS4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ3JlYXRlIHRoZSBydWxlIiwKICAgICAgInRleHQiOiAiRW50ZXIgdGhlIGRldmljZSdzIGxvY2FsIElQLCB0aGUgTG9jYWwgU3RhcnQgUG9ydCwgTG9jYWwgRW5kIFBvcnQsIEV4dGVybmFsIFN0YXJ0IFBvcnQgYW5kIEV4dGVybmFsIEVuZCBQb3J0LCBhbmQgdGhlIHByb3RvY29sIChUQ1AsIFVEUCBvciBib3RoKS4gQ2xpY2sgQWRkIFJ1bGUgYW5kIGFwcGx5IHRoZSBjaGFuZ2VzLiBSZXN0YXJ0IHRoZSBIdWIgaWYgdGhlIHJ1bGUgZG9lc24ndCB0YWtlIGVmZmVjdC4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiVGVzdCBmcm9tIG91dHNpZGUiLAogICAgICAidGV4dCI6ICJMb29rIHVwIHlvdXIgcHVibGljIElQIGFuZCBjb25uZWN0IHRvIGl0IG9uIHRoZSBleHRlcm5hbCBwb3J0IGZyb20gb3V0c2lkZSB5b3VyIG5ldHdvcmssIHN1Y2ggYXMgYSBwaG9uZSBvbiBtb2JpbGUgZGF0YS4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiVXNlIFBpbmdneSBpZiBmb3J3YXJkaW5nIGRvZXNuJ3Qgd29yayIsCiAgICAgICJ0ZXh0IjogIklmIHRoZSBwb3J0IGlzIGJsb2NrZWQgb3IgcmVzZXJ2ZWQsIHRoZSBsaW5lIGlzIGJlaGluZCBDRy1OQVQsIG9yIHlvdXIgSHViIDV4IGhhcyBubyBtb2RlbSBtb2RlLCBydW4gc3NoIC1wIDQ0MyAtUjA6bG9jYWxob3N0OjgwMDAgZnJlZS5waW5nZ3kuaW8gZm9yIGFuIEhUVFBTIFVSTCwgb3Igc3NoIC1wIDQ0MyAtUjA6bG9jYWxob3N0OjIyIHRjcEBmcmVlLnBpbmdneS5pbyBmb3IgYSBUQ1AgYWRkcmVzcy4gUmVwbGFjZSB0aGUgcG9ydCB3aXRoIHlvdXIgb3duLiIsCiAgICAgICJ1cmwiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vZG9jcy90Y3BfdHVubmVscy8iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiS2VlcCB0aGUgYWRkcmVzcyIsCiAgICAgICJ0ZXh0IjogIkZyZWUgdHVubmVscyBjbG9zZSBhZnRlciA2MCBtaW51dGVzIGFuZCBnZXQgYSBuZXcgYWRkcmVzcyBlYWNoIHRpbWUuIFNpZ24gaW4gYXQgaHR0cHM6Ly9kYXNoYm9hcmQucGluZ2d5LmlvIHdpdGggUGluZ2d5IFBybyBmb3IgYSBwZXJzaXN0ZW50IHN1YmRvbWFpbiBhbmQgVENQIHBvcnQuIgogICAgfQogIF0KfQo8L3NjcmlwdD4KCg=="
 outputs:
  - HTML
  - AMP
---

{{< figure src="/assets/header.webp" alt="Virgin Media Hub Port Forwarding with Pinggy" >}}

{{< llm-context >}}To reach a local service on Virgin Media broadband with Pinggy - start the service (for example a web server on port 8000), then run `ssh -p 443 -R0:localhost:8000 free.pinggy.io` for a public HTTPS URL, or `ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io` for a public TCP address, with no port forwarding on the Hub.{{< /llm-context >}}

Home broadband is set up for browsing, not hosting. Reaching a web server, game server or camera at home from outside means opening a door in the router, and on Virgin Media that door is the port forwarding page of the Virgin Media Hub.

This guide shows how we can set up port forwarding on a Virgin Media Hub, what can stop it from working, and how Pinggy gives the same service a public address when it doesn't.

{{% tldr %}}

1. Open `192.168.0.1` and sign in with the Hub settings password printed on the base of the Hub.
2. Go to **Advanced Settings > Security > Port Forwarding**.
3. Create a port forwarding rule with:
   - The local IP address of your device
   - Local and external start and end ports
   - Protocol (TCP, UDP or both)

   Then add the rule, apply it, and restart the Hub if it doesn't take effect.
4. If port forwarding is blocked or not working, use Pinggy as a workaround:
   ```
   ssh -p 443 -R0:localhost:80 tcp@free.pinggy.io
   ```
   (Replace `80` with the port you want to forward)
5. After running the tunneling command, you'll get a public address to reach your service from anywhere.

{{% /tldr %}}


## What is Port Forwarding?

Port forwarding is a networking technique that redirects incoming internet traffic from specific ports to devices on your local network. It allows external users to access services running on your local machines by creating a pathway through your router's firewall.

For developers, port forwarding is useful for:
- Testing web applications with external tools
- Hosting game servers
- Setting up remote access to home devices
- Receiving webhooks from third-party services
- Sharing local development environments with clients or team members

{{< image "virgin_media_port_forwarding/virgin_media_hub_port_forwarding_diagram.webp" "How port forwarding works on a Virgin Media Hub: a friend connects to the Hub's public IP on port 8080, and a forwarding rule sends that traffic to a web server at 192.168.0.20:8080 while the camera and NAS stay closed" >}}

## Virgin Media Hub Port Forwarding Challenges

Virgin Media customers often run into a few limits when setting up port forwarding:

1. **Dynamic IP Addresses**: Your public IPv4 address isn't fixed. It can stay the same for a long time, but switching the Hub into modem mode, for example, gives you a different one. Virgin Media says it can't change IP addresses for individual customers, and static IPs come with Virgin Media Business connections.

2. **Port Restrictions**: Virgin Media blocks TCP and UDP ports 135, 137, 138, 139 (NetBIOS) and 445 (SMB) across its network, so services on those ports can't be reached from outside. Ports 80 and 443 aren't on that list. Hub 5x owners also report that the Hub rejects rules on some ports with the error `The configured port range cannot contain one of the following reserved ports (25,53,135,137,138,139,161,162,445,1080)`.

3. **Hub Limitations**: Hub models (Hub 3, Hub 4, Hub 5 and Hub 5x) run different firmware. Modem mode, which lets you put your own router behind the Hub and forward ports there, works on the Super Hub 1, 2 and 2AC and the Hub 3, 4 and 5, but isn't available on the Hub 5x. Hub 5 and 5x owners also report rules that save but only start working after a restart.

4. **CG-NAT Implementation**: Port forwarding needs a public IPv4 address on the Hub. Forum regulars say Virgin Media UK lines get one, while Virgin Media Ireland puts lines with IPv6 behind Carrier-Grade NAT (CG-NAT) unless you ask for IPv4 only. If the WAN address on the Hub's status page is between 100.64.0.0 and 100.127.255.255, or doesn't match what a "what is my IP" site shows, forwarded ports won't reach you.

## Standard Port Forwarding on Virgin Media Hub

If your Virgin Media connection provides a public IP address (not behind CG-NAT), you can set up port forwarding through your Hub's settings page:

### Step 1: Access Your Virgin Media Hub Admin Panel

1. Connect to the Hub over WiFi or Ethernet and open `192.168.0.1` in a web browser.
2. Sign in with the Hub settings password printed on the base of the Hub. This isn't your WiFi password.

If the Hub is in modem mode, its settings page moves to `192.168.100.1` and the Hub stops routing for you, so set up port forwarding on your own router instead.

### Step 2: Navigate to Port Forwarding Settings

Virgin Media's guide for the Hub 3 puts port forwarding under **Advanced Settings > Security > Port Forwarding**, and the Super Hub 1, 2 and 2AC use the same path. The Hub 4 and Hub 5 keep it in the same place.

Before adding the rule, find the device's local IP address under **Advanced Settings > DHCP**, and reserve it there so it doesn't change after a reboot.

### Step 3: Create a Port Forwarding Rule

1. Enter your device's local IP address, such as `192.168.0.20`.
2. Fill in **Local Start Port**, **Local End Port**, **External Start Port** and **External End Port**. For a single port, use the same number in all four. The local and external ranges must cover the same number of ports, otherwise the Hub 5x refuses the rule with `The port range should match`.
3. Select the protocol: TCP, UDP or both.
4. Click **Add Rule** and apply the changes. If the port still looks closed, restart the Hub, since several Hub 5 and 5x owners found their rules only worked after a reboot.

### Step 4: Test Your Port Forwarding

To test if your port forwarding is working:
1. Find your public IP address by searching "what is my IP".
2. From outside your network, such as a phone on mobile data, open `http://[your-public-ip]:[external-port]`. Keep teh service running while you test, or the port will look closed even when the rule is right.

## Using Pinggy When Port Forwarding Doesn't Work

If you encounter any of the following issues:
- The port you need is blocked by Virgin Media or reserved on your Hub
- Your connection is behind CG-NAT
- Your public IP changes and you need a stable address
- Your Hub 5 rules save but never open, or your Hub 5x has no modem mode

You can use [Pinggy](https://pinggy.io) as a workaround.

### How Pinggy Helps Overcome Virgin Media Limitations

Pinggy doesn't need any port opened on the Hub. It works by:

1. Opening an outbound SSH connection from your device to Pinggy on port 443
2. Giving you a public address on Pinggy's servers
3. Sending traffic from that address back through the connection to your local service

Because the connection starts from inside your network, this works behind CG-NAT and on a Hub 5x, and your service can use any local port.

## Steps for Port Forwarding Using Pinggy

### For HTTP Services (Web Servers, APIs, etc.):

1. Open terminal or command prompt.

2. Run the following command (replace `8000` with your local port):
   ```
   ssh -p 443 -R0:localhost:8000 free.pinggy.io
   ```

3. Pinggy prints two HTTPS URLs, such as `https://xxxxx-203-0-113-25.run.pinggy-free.link`, that you can share with others. The middle part is your public IP with dashes.

   {{< image "virgin_media_port_forwarding/pinggy_http_tunnel_output.webp" "Pinggy terminal output for a free HTTP tunnel to localhost:8000, showing the 60 minute notice, two public HTTPS URLs with the public IP blurred, and a GET 200 OK request" >}}

   {{< pinggytunnel box="true" tunnelstring="Paste this command to start a tunnel:" portstring="Localhost port" localport="8000" webdebugenabled=true keepalive=true tryYourselfText="Customize the command for required features and better reliability:" >}}
   {{< /pinggytunnel >}}

### For TCP Services (Game Servers, SSH, etc.):

1. Open terminal or command prompt.

2. Run the following command (replace `22` with your local port):
   ```
   ssh -p 443 -R0:localhost:22 tcp@free.pinggy.io
   ```

3. You'll recieve a TCP address in the format `tcp://xxxxx-203-0-113-25.run.pinggy-free.link:41234`, where the number at the end is the public port. For SSH, connect with `ssh -p 41234 user@xxxxx-203-0-113-25.run.pinggy-free.link`.

   {{< pinggytunnel box="true" mode="tcp" tunnelstring="Paste this command to start a TCP tunnel:" portstring="TCP Port" localport="22" webdebugenabled=false keepalive=true tryYourselfText="You can customize the command with more options:" >}}
   {{< /pinggytunnel >}}

4. Free tunnels close after 60 minutes and come back with a new address. For a persistent subdomain and TCP port, use Pinggy Pro ($2.50 a month billed annually) and sign in to https://dashboard.pinggy.io

## Conclusion

On a Virgin Media Hub, port forwarding takes a few minutes when the line has a public IP and the port isn't blocked. When the Hub gets in the way, through CG-NAT, reserved ports or a Hub 5x without modem mode, one Pinggy command gives the same service a public address without touching the Hub.
