---
title: "How to Fix ERR_CONNECTION_REFUSED"
description: "ERR_CONNECTION_REFUSED means a computer answered your browser, but nothing was listening on that port. Learn how to find out if the problem is on your side or the site's, and how to fix it on your computer, on localhost and on your own server."
date: 2026-12-31T10:00:00+05:30
lastmod: 2026-12-31T10:00:00+05:30
draft: false
tags: ["Chrome errors", "networking", "troubleshooting", "localhost", "web development"]
og_image: "images/how_to_fix_err_connection_refused/how_to_fix_err_connection_refused_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJIb3dUbyIsCiAgIm5hbWUiOiAiSG93IHRvIEZpeCBFUlJfQ09OTkVDVElPTl9SRUZVU0VEIiwKICAiZGVzY3JpcHRpb24iOiAiRVJSX0NPTk5FQ1RJT05fUkVGVVNFRCBtZWFucyBhIGNvbXB1dGVyIGFuc3dlcmVkIHlvdXIgYnJvd3NlciwgYnV0IG5vdGhpbmcgd2FzIGxpc3RlbmluZyBvbiB0aGF0IHBvcnQuIExlYXJuIGhvdyB0byBmaW5kIG91dCBpZiB0aGUgcHJvYmxlbSBpcyBvbiB5b3VyIHNpZGUgb3IgdGhlIHNpdGUncywgYW5kIGhvdyB0byBmaXggaXQgb24geW91ciBjb21wdXRlciwgb24gbG9jYWxob3N0IGFuZCBvbiB5b3VyIG93biBzZXJ2ZXIuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2hvd190b19maXhfZXJyX2Nvbm5lY3Rpb25fcmVmdXNlZC9ob3dfdG9fZml4X2Vycl9jb25uZWN0aW9uX3JlZnVzZWRfYmFubmVyLndlYnAiLAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTItMzFUMTA6MDA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0zMVQxMDowMDowMCswNTozMCIsCiAgInN0ZXAiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJGaW5kIG91dCB3aG8gaGFzIHRvIGZpeCBpdCIsCiAgICAgICJ0ZXh0IjogIlR1cm4gb2ZmIFdpLUZpIG9uIHlvdXIgcGhvbmUgYW5kIG9wZW4gdGhlIHNhbWUgYWRkcmVzcyBvdmVyIG1vYmlsZSBkYXRhLiBJZiBpdCBpcyByZWZ1c2VkIHRoZXJlIHRvbywgdGhlIHdlYnNpdGUncyBzZXJ2ZXIgaXMgZG93biBhbmQgb25seSBpdHMgb3duZXIgY2FuIGZpeCBpdC4gSWYgaXQgb3BlbnMsIHRoZSBwcm9ibGVtIGlzIG9uIHlvdXIgY29tcHV0ZXIgb3IgbmV0d29yay4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgIm5hbWUiOiAiQ2hlY2sgZm9yIGEgYmxvY2sgb24geW91ciBjb21wdXRlciIsCiAgICAgICJ0ZXh0IjogIlJ1biBwaW5nIHdpdGggdGhlIG5hbWUgb2YgdGhlIHNpdGUgYW5kIHJlYWQgdGhlIGFkZHJlc3MgaW4gdGhlIGZpcnN0IGxpbmUuIElmIGl0IGlzIDAuMC4wLjAgb3IgMTI3LjAuMC4xLCBhbiBhZCBibG9ja2VyIG9yIGEgbGluZSBpbiB0aGUgaG9zdHMgZmlsZSBpcyBibG9ja2luZyB0aGUgc2l0ZS4gQWxsb3cgdGhlIHNpdGUgb3IgZGVsZXRlIHRoZSBsaW5lLiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAibmFtZSI6ICJTdGFydCB5b3VyIGxvY2FsaG9zdCBhcHAgYW5kIHVzZSB0aGUgcmlnaHQgcG9ydCIsCiAgICAgICJ0ZXh0IjogIlN0YXJ0IHRoZSBhcHAgYWdhaW4gYW5kIG9wZW4gdGhlIGV4YWN0IGFkZHJlc3MgaXQgcHJpbnRzIGluIHRoZSB0ZXJtaW5hbC4gVG8gc2VlIHdoYXQgaXMgbGlzdGVuaW5nIG9uIGEgcG9ydCwgcnVuIGxzb2YgLW5QIC1pVENQOjMwMDAgLXNUQ1A6TElTVEVOIG9uIG1hY09TIG9yIExpbnV4LCBvciBuZXRzdGF0IC1hbm8gfCBmaW5kc3RyIDozMDAwIG9uIFdpbmRvd3MuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkNoZWNrIHdoaWNoIGFkZHJlc3MgdGhlIGFwcCBsaXN0ZW5zIG9uIiwKICAgICAgInRleHQiOiAiSWYgbHNvZiBzaG93cyBbOjoxXTozMDAwLCBvcGVuIHRoZSBhcHAgYXMgbG9jYWxob3N0IGFuZCBub3QgYXMgMTI3LjAuMC4xLiBJZiBpdCBoYXMgdG8gb3BlbiBvbiBvdGhlciBkZXZpY2VzLCBzdGFydCBpdCB3aXRoIC0taG9zdCAwLjAuMC4wLCBvciBydW4gc3NoIC1wIDQ0MyAtUjA6bG9jYWxob3N0OjMwMDAgZnJlZS5waW5nZ3kuaW8gdG8gZ2V0IGEgcHVibGljIEhUVFBTIGFkZHJlc3MuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJuYW1lIjogIkZpeCBpdCBvbiB5b3VyIG93biBzZXJ2ZXIiLAogICAgICAidGV4dCI6ICJSdW4gc3VkbyBzcyAtdGxucCBhbmQgbG9vayBmb3IgcG9ydHMgODAgYW5kIDQ0My4gSWYgdGhleSBhcmUgbWlzc2luZywgc3RhcnQgdGhlIHdlYiBzZXJ2ZXIuIElmIHRoZXkgYXJlIHRoZXJlLCBjaGVjayB0aGUgc2VydmVyJ3MgZmlyZXdhbGwgZm9yIGEgcnVsZSB0aGF0IHJlamVjdHMgdmlzaXRvcnMuIgogICAgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "how_to_fix_err_connection_refused/how_to_fix_err_connection_refused_banner.webp" "How to Fix ERR_CONNECTION_REFUSED, next to the real Chrome page that says localhost refused to connect, with a sign that says port 3000 closed" >}}

You reload `http://localhost:3000` after a crash, or click a link to a site whose backend is down, and Chrome shows `ERR_CONNECTION_REFUSED`. The message sounds like a broken network, but the request was answered: the computer on the other end got it and replied with a quick no because no program was listening on that port. Clearing the cache, changing your DNS server and turning off the proxy will not fix that. We reproduced the error several ways to see what sets it off, and those three tips each produced a different Chrome code.

{{% tldr %}}

1. **Find out who has to fix it.** Open the site on your phone over mobile data. If it is refused there too, the server is down and only its owner can fix it.
2. **On localhost**, start your app again and open the exact URL it prints in the terminal, including the port.
3. **If the app is running**, see what is listening with `lsof -nP -iTCP:3000 -sTCP:LISTEN` on macOS or Linux, or `netstat -ano | findstr :3000` on Windows.
4. **If only your computer is refused**, look for an ad blocker or a hosts file entry that blocks the site.
5. **On your own server**, check that the web server is running and listening on ports 80 and 443.

{{% /tldr %}}

## What the error means

Before a page can load, your browser asks the other computer to open a TCP connection to a numbered port: 443 for an HTTPS site, 3000 or 5173 for a typical dev server. If a program is listening on that port, the connection opens and the page starts to load. If nothing is listening, the operating system turns the request down by itself. The {{< link href="https://www.rfc-editor.org/rfc/rfc9293.html" >}}TCP standard{{< /link >}} specifies that reset, and Chrome turns it into this page:

{{< image "how_to_fix_err_connection_refused/localhost_refused_to_connect_in_chrome.webp" "Chrome error page that says This site can't be reached, localhost refused to connect, ERR_CONNECTION_REFUSED" >}}

*The error in Chrome. We opened port 3000 with no app running on it.*

The word to hold on to is "refused". Your browser reached a real computer, so the name resolved and the network path worked; that computer just had nothing waiting on the port you asked for. A firewall can also reject a connection on purpose, though that is less common than an app simply not being there.

A refusal also comes back fast. In our test it arrived in well under a second. An address that never answers at all keeps Chrome waiting for 75 seconds before it gives up with a different code, `ERR_CONNECTION_TIMED_OUT`.

{{< image "how_to_fix_err_connection_refused/connection_refused_vs_timed_out.webp" "Diagram titled Connection refused vs timed out in Chrome: a refused connection gets a no in under a second because nothing is listening on the port, and a timed-out one gets no answer, so Chrome waits 75 seconds" >}}

Edge, Brave and Opera use the same engine and show the same code. Firefox says it is unable to connect, Safari says it cannot connect to the server, and in Node.js and most command line tools the same failure appears as `ECONNREFUSED`.

## Find out who has to fix it

Turn off Wi-Fi on your phone and open the same address over mobile data. It takes a minute and tells you which part of this guide applies.

- If the phone is refused too, the website's server is down or restarting. When the site is not yours, all you can do is wait and try again later, or tell the owner.
- If the page opens on the phone, your computer or your local network is refusing the connection. The next section covers that.
- If the address starts with `localhost` or `127.0.0.1`, skip the phone test and go to [the localhost section](#fix-it-on-localhost). That server runs on your own machine, so another device says nothing about it.

## Fix it as a visitor

When a site opens on your phone but not on your computer, something close to you is standing in for the site. Work through these in order:

1. Check the address. If it ends in a port such as `:8080`, that number has to be right. For a router, printer or NAS at home, try `http://` instead of `https://`, since many of them have nothing listening on the HTTPS port. Do not drop HTTPS on a public website where you type a password.
2. Check whether the site is blocked on purpose. Run `ping example.com` with the name of the site and read the address in the first line. If it shows `0.0.0.0` or `127.0.0.1`, your computer is being sent to itself instead of to the site. Ad blockers such as Pi-hole {{< link href="https://docs.pi-hole.net/ftldns/blockingmode/" >}}block sites this way{{< /link >}}, and an old line in your hosts file does the same. We pointed Chrome at both addresses on a Mac and got this error each time, while on Windows a `0.0.0.0` block can show {{< link href="https://discourse.pi-hole.net/t/err-address-invalid-when-using-pihole/59187" >}}ERR_ADDRESS_INVALID{{< /link >}} instead.
3. Remove the block. Allow the site in the ad blocker, or delete its line from `/etc/hosts` on macOS and Linux, or `C:\Windows\System32\drivers\etc\hosts` on Windows.
4. Turn off your VPN, or try another network. A firewall at work or school, or on the VPN, can refuse connections for everyone behind it.

### Popular fixes that belong to other errors

These turn up in almost every guide, but Chrome has separate codes for the problems they solve:

- Turning off the proxy. We pointed Chrome at a proxy that was not running and got `ERR_PROXY_CONNECTION_FAILED`.
- Changing the DNS server. When DNS cannot find a site, Chrome shows [`DNS_PROBE_FINISHED_NXDOMAIN`](/blog/what_is_dns_probe_finished_nxdomain_and_how_to_fix_it/). DNS matters here only when it returns the wrong address, as in the ad blocker case above.
- Clearing cookies and the cache. The connection is refused before Chrome sends a cookie or asks for a page, so deleting them mostly signs you out of your accounts.

## Fix it on localhost

On your own machine, almost every refusal comes from one of the five cases below. We use port 3000 in the examples, so replace it with yours.

### The app isn't running

Look at the terminal where you started the app. If it crashed, or you closed the window, nothing is listening on that port any more. Start it again and read the last few lines, since an app that exits right after launch usually prints the reason there.

### The app is on another port

Dev servers print their address on startup, and that is the one to open. When the usual port is taken, tools like Vite and Next.js move to the next free one, so the app may be on [port 3001](/know_your_port/localhost_3001/) while you keep reloading [port 3000](/know_your_port/localhost_3000/).

To see what is really listening, run this on macOS or Linux:

```bash
lsof -nP -iTCP:3000 -sTCP:LISTEN
```

On Windows, run `netstat -ano | findstr :3000`. If the command prints nothing, nothing you started is using that port. If it prints a line, read the address in it, because that decides who can connect.

### The app listens on a different address

An app can listen on one address of your computer and refuse you on another. We started the same small Node.js app three ways and tried to open it:

| Address in lsof | Who can open it |
|---|---|
| `127.0.0.1:3000` | Only your computer, with `localhost` or `127.0.0.1` |
| `[::1]:3000` | Only your computer, and only with `localhost` |
| `*:3000` | Your computer and other devices on your network |

Everyone else was refused. If the app runs on Windows, other devices may see a time-out instead, because its firewall {{< link href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/disable-stealth-mode" >}}hides closed ports{{< /link >}}.

The second row is the one that confuses people. `::1` is the IPv6 version of `127.0.0.1`, and an app that listens on the name `localhost`, which is {{< link href="https://vite.dev/config/server-options" >}}Vite's default{{< /link >}}, may end up on that address only. It did on our Mac: `http://localhost:3000` worked and `http://127.0.0.1:3000` was refused. Open the app with `localhost`, or start it with `--host 0.0.0.0` if the tool supports that option.

### The page opens but its requests fail

Here the error appears in the browser console instead of on the page: `Failed to load resource: net::ERR_CONNECTION_REFUSED`, often next to `TypeError: Failed to fetch`. The frontend itself is fine, but the backend it calls is not running or is on another port. Copy the URL from the console, open it in a new tab, and fix it like any other address in this section.

### The app runs in Docker

Run `docker ps` and look at the PORTS column. If it says `3000/tcp` and nothing more, the port is open inside the container but not on your computer. {{< link href="https://docs.docker.com/engine/network/port-publishing/" >}}Publish the port{{< /link >}} by starting the container again with `-p 3000:3000`. The column should change to `0.0.0.0:3000->3000/tcp`.

## Open your local app on a phone

This one catches many people. On a phone, `localhost` means the phone itself, and nothing is listening there, so you recieve the same error even when the app is healthy on your laptop.

If both devices are on the same Wi-Fi, make the app listen on all addresses (`npm run dev -- --host` for Vite, or {{< link href="https://flask.palletsprojects.com/en/stable/quickstart/" >}}flask run --host=0.0.0.0{{< /link >}} for Flask) and open your laptop's address on the phone, such as `http://192.168.1.20:3000`.

To reach it from any network, or send it to someone else, use a tunnel. [Pinggy](https://pinggy.io/) gives your app a public HTTPS address with one command, and the app can stay on `127.0.0.1`:

```bash
ssh -p 443 -R0:localhost:3000 free.pinggy.io
```

{{< image "how_to_fix_err_connection_refused/open_localhost_app_on_phone.webp" "Two phone screens titled Open a localhost app on your phone: localhost:3000 shows This site can't be reached, and the Pinggy link opens the page Hello from my app" >}}

Keep the app running while you share it. If it stops, the link stays up but visitors get `ERR_EMPTY_RESPONSE`. A free tunnel lasts 60 minutes and shows visitors a [notice page](https://pinggy.io/docs/http_tunnels/screening/) the first time, and you can [add a password](https://pinggy.io/docs/http_tunnels/basic_auth/) if the app is not meant for everyone.

## Fix it on your own website

When your site refuses everyone, log in to the server and list the ports that are in use:

```bash
sudo ss -tlnp
```

Look for `:80` and `:443` in the output. What you find points to the fix:

- Neither port is there. The web server is not running. Check it with `sudo systemctl status nginx`, test the config with `sudo nginx -t`, and start it again. On Ubuntu, the Apache service is called `apache2`.
- Only `:80` is there. The site has no HTTPS yet, so every `https://` link to it is refused. Add a certificate and a `listen 443 ssl;` line.
- The line says `127.0.0.1:443`. Only the server itself can connect. Remove the local address from the `listen` line and reload.
- Both ports look right. A firewall is refusing visitors. With ufw, a {{< link href="https://manpages.debian.org/bookworm/ufw/ufw.8.en.html" >}}reject rule{{< /link >}} tells the visitor no and produces this error, while a `deny` rule stays silent and produces a time-out. Run `sudo ufw status` to see which rules you have.

A cloud firewall is rarely the reason. For SSH, AWS files its security group failures under {{< link href="https://repost.aws/knowledge-center/ec2-linux-resolve-ssh-connection-errors" >}}"Connection timed out"{{< /link >}} rather than "Connection refused", so a refusal means the request did reach your server. And if nginx is running while the app behind it is down, visitors see [502 Bad Gateway](/blog/502_bad_gateway_meaning/) instead of this error.

## Errors that look similar

Chrome uses nearly the same page for all of these, so read the code at the bottom. This is what we got in our tests:

| What happened | Code in Chrome |
|---|---|
| Nothing was listening on the port | ERR_<wbr>CONNECTION_<wbr>REFUSED |
| The site's name pointed to `0.0.0.0` | ERR_<wbr>CONNECTION_<wbr>REFUSED |
| The address never answered | ERR_<wbr>CONNECTION_<wbr>TIMED_<wbr>OUT |
| The server hung up without a reply | ERR_<wbr>EMPTY_<wbr>RESPONSE |
| The server cut the connection | ERR_<wbr>CONNECTION_<wbr>RESET |
| The proxy wasn't running | ERR_<wbr>PROXY_<wbr>CONNECTION_<wbr>FAILED |
| The site's name doesn't exist | [DNS_<wbr>PROBE_<wbr>FINISHED_<wbr>NXDOMAIN](/blog/what_is_dns_probe_finished_nxdomain_and_how_to_fix_it/) |
| Plain HTTP on an HTTPS port | [ERR_<wbr>SSL_<wbr>PROTOCOL_<wbr>ERROR](/blog/how_to_fix_err_ssl_protocol_error/) |

## Conclusion

`ERR_CONNECTION_REFUSED` means your browser reached a computer and nothing there was listening on the port you asked for. When a public website refuses you, test it on your phone first. When your own app refuses you, check the terminal and the port before touching anything in the browser. To see the error for yourself, open `http://localhost:4999` in Chrome while no app is using that port, and teh page you get is the same one shown above.
