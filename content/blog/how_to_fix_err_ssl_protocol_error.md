---
title: "How to Fix ERR_SSL_PROTOCOL_ERROR"
description: "ERR_SSL_PROTOCOL_ERROR means a website answered your browser without encryption. Learn how to find out if the problem is on your side or the site's, and how to fix it on your computer, on localhost, and in nginx, Apache or Docker."
date: 2026-12-28T10:00:00+05:30
lastmod: 2026-12-28T10:00:00+05:30
draft: false
tags: ["SSL errors", "networking", "troubleshooting", "localhost", "web development"]
og_image: "images/how_to_fix_err_ssl_protocol_error/how_to_fix_err_ssl_protocol_error_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIkhvdyB0byBGaXggRVJSX1NTTF9QUk9UT0NPTF9FUlJPUiIsCiAgImRlc2NyaXB0aW9uIjogIkVSUl9TU0xfUFJPVE9DT0xfRVJST1IgbWVhbnMgYSB3ZWJzaXRlIGFuc3dlcmVkIHlvdXIgYnJvd3NlciB3aXRob3V0IGVuY3J5cHRpb24uIExlYXJuIGhvdyB0byBmaW5kIG91dCBpZiB0aGUgcHJvYmxlbSBpcyBvbiB5b3VyIHNpZGUgb3IgdGhlIHNpdGUncywgYW5kIGhvdyB0byBmaXggaXQgb24geW91ciBjb21wdXRlciwgb24gbG9jYWxob3N0LCBhbmQgaW4gbmdpbngsIEFwYWNoZSBvciBEb2NrZXIuIiwKICAiaW1hZ2UiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vaW1hZ2VzL2hvd190b19maXhfZXJyX3NzbF9wcm90b2NvbF9lcnJvci9ob3dfdG9fZml4X2Vycl9zc2xfcHJvdG9jb2xfZXJyb3JfYmFubmVyLndlYnAiLAogICJhdXRob3IiOiB7CiAgICAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwKICAgICJuYW1lIjogIlBpbmdneSIKICB9LAogICJwdWJsaXNoZXIiOiB7CiAgICAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwKICAgICJuYW1lIjogIlBpbmdneSIsCiAgICAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIgogIH0sCiAgImRhdGVQdWJsaXNoZWQiOiAiMjAyNi0xMi0yOFQxMDowMDowMCswNTozMCIsCiAgImRhdGVNb2RpZmllZCI6ICIyMDI2LTEyLTI4VDEwOjAwOjAwKzA1OjMwIiwKICAibWFpbkVudGl0eU9mUGFnZSI6IHsKICAgICJAdHlwZSI6ICJXZWJQYWdlIiwKICAgICJAaWQiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vYmxvZy9ob3dfdG9fZml4X2Vycl9zc2xfcHJvdG9jb2xfZXJyb3IvIgogIH0sCiAgImFydGljbGVTZWN0aW9uIjogIlRyb3VibGVzaG9vdGluZyIsCiAgInByb2ZpY2llbmN5TGV2ZWwiOiAiQmVnaW5uZXIiLAogICJrZXl3b3JkcyI6ICJlcnJfc3NsX3Byb3RvY29sX2Vycm9yLCB0aGlzIHNpdGUgY2FuJ3QgcHJvdmlkZSBhIHNlY3VyZSBjb25uZWN0aW9uLCBzZW50IGFuIGludmFsaWQgcmVzcG9uc2UsIGVycl9zc2xfcHJvdG9jb2xfZXJyb3IgbG9jYWxob3N0LCBlcnJfc3NsX3Byb3RvY29sX2Vycm9yIG5naW54LCBlcnJfc3NsX3Byb3RvY29sX2Vycm9yIGNocm9tZSIsCiAgImFib3V0IjogWwogICAgewogICAgICAiQHR5cGUiOiAiVGhpbmciLAogICAgICAibmFtZSI6ICJFUlJfU1NMX1BST1RPQ09MX0VSUk9SIiwKICAgICAgImRlc2NyaXB0aW9uIjogIkEgQ2hyb21lIGVycm9yIHNob3duIHdoZW4gYSBzZXJ2ZXIgYW5zd2VycyBhbiBIVFRQUyBjb25uZWN0aW9uIHdpdGggc29tZXRoaW5nIHRoYXQgaXMgbm90IGEgdmFsaWQgVExTIGhhbmRzaGFrZS4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiVGhpbmciLAogICAgICAibmFtZSI6ICJIVFRQUyIsCiAgICAgICJkZXNjcmlwdGlvbiI6ICJIVFRQIG92ZXIgYW4gZW5jcnlwdGVkIFRMUyBjb25uZWN0aW9uLiIKICAgIH0KICBdCn0KPC9zY3JpcHQ+Cg=="
outputs:
  - HTML
  - AMP
---

{{< image "how_to_fix_err_ssl_protocol_error/how_to_fix_err_ssl_protocol_error_banner.webp" "How to Fix ERR_SSL_PROTOCOL_ERROR, next to the real Chrome error page that says This site can't provide a secure connection" >}}

Before any `https://` page loads, your browser and the server spend a few milliseconds agreeing on how to encrypt the connection. You never notice that exchange until it fails, and then Chrome shows "This site can't provide a secure connection" with `ERR_SSL_PROTOCOL_ERROR` at the bottom of the page. In plain words, the browser asked for encryption and got back something that was not a handshake, which usually means a server - or your own app on localhost - answered with plain HTTP on an address that should have been speaking HTTPS. We broke a few test servers on purpose to see which faults really cause this error, and some of the popular fixes people recommend turned out to belong to other errors.

{{% tldr %}}

1. **Find out who has to fix it.** Open the site on your phone over mobile data. If it fails there too, the website is broken and nothing you change on your computer will help.
2. **If only your computer fails**, turn off the VPN or proxy, sign in to the Wi-Fi if it's public, and pause HTTPS scanning in your antivirus.
3. **On localhost**, open `http://localhost:3000` and not `https://`. Most dev servers don't use HTTPS.
4. **If your local app needs HTTPS**, turn it on in the dev server, or use a [Pinggy](https://pinggy.io/) tunnel to get an HTTPS address.
5. **On your own website**, turn on SSL for port 443. That's `listen 443 ssl;` in nginx and `SSLEngine on` in Apache.

{{% /tldr %}}

## What the error means

An `https://` connection starts with a handshake: the browser says hello, the server answers with its certificate, and everything after that is encrypted. The encryption protocol is called TLS, while SSL is its older name and the one that stuck in browser error codes. When the first reply from the server isn't part of a handshake, Chrome stops before rendering anything and shows this page:

{{< image "how_to_fix_err_ssl_protocol_error/err_ssl_protocol_error_in_chrome.webp" "Chrome error page that says This site can't provide a secure connection, shop.example.com sent an invalid response, ERR_SSL_PROTOCOL_ERROR" >}}

*The error in Chrome. We caused it with a test web server that had SSL turned off on its HTTPS port.*

The useful part is "sent an invalid response". Something did answer, so the site isn't offline and your internet connection works; it just answered with something other than encryption.

{{< image "how_to_fix_err_ssl_protocol_error/how_err_ssl_protocol_error_happens.webp" "Diagram titled What causes ERR_SSL_PROTOCOL_ERROR: in a working handshake the browser asks for encryption and the server sends its certificate, and in a broken one the server answers with a plain HTTP page, so Chrome shows the error" >}}

`ERR_SSL_PROTOCOL_ERROR` is also a catch-all. Chrome has seperate codes for an expired certificate, an old TLS version and plenty of other faults, and it falls back to this one when none of the specific codes fits, as you can see in Chromium's {{< link href="https://chromium.googlesource.com/chromium/src/+/main/net/ssl/openssl_ssl_util.cc" >}}SSL error mapping{{< /link >}}. Edge, Brave and Opera run on the same engine and show the same code; Firefox calls the same fault `SSL_ERROR_RX_RECORD_TOO_LONG`, and Safari only says it can't establish a secure connection to the server.

## Find out who has to fix it

One quick test saves a lot of time here, and it takes less than a minute: turn off Wi-Fi on your phone and open the same address over mobile data.

- If it fails on the phone too, the problem is on the website's side. When the site isn't yours, the only thing you can do is tell the owner and try again later.
- If it works on the phone, the fault is somewhere on your computer or your network, and the checklist in the next section covers that.
- If the address starts with `localhost`, skip the phone test because the problem is on your own machine and belongs in [the localhost section](#fix-it-on-localhost).

{{< image "how_to_fix_err_ssl_protocol_error/who_has_to_fix_err_ssl_protocol_error.webp" "Diagram titled Who has to fix ERR_SSL_PROTOCOL_ERROR: open the site on a phone over mobile data. If it fails there too the website owner has to fix it, and if it works check the VPN, Wi-Fi login and antivirus on your computer" >}}

## Fix it as a visitor

When a site loads on your phone but fails in Chrome on your computer, something between the two is answering in place of the site, which is why the page says "sent an invalid response". Work through these in order and reload the page after each one:

1. Check the address. For a router, printer or NAS in your home, such as `https://192.168.1.1`, try `http://` instead, because many of these admin pages have no HTTPS at all. Don't do this on a public website where you type a password.
2. Turn off your VPN or proxy. All of your traffic goes through it, so one bad setting there breaks websites that are otherwise fine.
3. Sign in to the Wi-Fi. Hotels and airports block websites until you accept their terms. Open {{< link href="http://neverssl.com" >}}neverssl.com{{< /link >}}, a page that never uses HTTPS, and the sign-in page should show up.
4. Pause HTTPS scanning in your antivirus. Some antivirus programs open encrypted traffic to check it and break the connection on the way. If pausing it helps, add the site to the exceptions and turn the scanning back on.
5. Open the site in an incognito window. Extensions are off there by default, so if the site works, turn your extensions off one by one until you find the cause.
6. Update your browser. In Chrome, open `chrome://settings/help` and restart when it's done.

If every HTTPS site fails and not only one, our first suspect is the VPN or the antivirus, since they touch all of your traffic.

### Popular fixes that belong to other errors

You'll often read that you should correct the clock, turn off QUIC or allow old TLS versions. Those problems are real, but Chrome reports them under different codes, so none of them fixes this one:

- A wrong clock makes a good certificate look expired, and Chrome has {{< link href="https://chromium.googlesource.com/chromium/src/+/main/net/base/net_error_list.h" >}}its own code{{< /link >}} for that, `ERR_CERT_DATE_INVALID`.
- A QUIC problem shows up as [`ERR_QUIC_PROTOCOL_ERROR`](/blog/what_is_err_quic_protocol_error_and_how_to_fix_it/).
- An old TLS version gave us [`ERR_SSL_VERSION_OR_CIPHER_MISMATCH`](/blog/err_ssl_version_or_cipher_mismatch/) when we opened a test site that only has TLS 1.0. Turning old versions back on makes your browser less safe, so leave them off.

## Fix it on localhost

On localhost the cause is nearly always simple: the dev server uses plain HTTP and something opened it with `https://`. We ran a small app on port 3000 to check. `http://localhost:3000` worked, and `https://localhost:3000` gave the error, so the useful question is where the `https://` came from:

- You typed it or copied it. Change it to `http://localhost:3000`, with your own port.
- Your code calls it. The page loads, but the console shows `Failed to load resource: net::ERR_SSL_PROTOCOL_ERROR`. Look for a URL like `https://localhost:5000/api` and change it to `http://`. For WebSockets, change `wss://` to `ws://`.
- The app redirects you. Settings like `config.force_ssl` in Rails or `UseHttpsRedirection` in ASP.NET Core send every visit to HTTPS, so turn them off in development.
- The browser remembers an old redirect. Try an incognito window; if the app opens there, clear the site data for localhost.

Older guides also tell you to delete localhost at `chrome://net-internals/#hsts`. You can skip that in a current browser, because Chrome {{< link href="https://textslashplain.com/2022/05/16/unexpectedly-https/" >}}ignores this setting for localhost{{< /link >}} since version 132.

### If your local app needs HTTPS

Some features only work over HTTPS, such as webhooks, many login providers, or the camera when you test on your phone. There are two ways to get it on localhost.

You can turn it on in the dev server: the {{< link href="https://nextjs.org/docs/app/api-reference/cli/next" >}}Next.js CLI reference{{< /link >}} notes the `next dev --experimental-https` flag, and the {{< link href="https://vite.dev/config/server-options" >}}Vite server options{{< /link >}} page notes the `@vitejs/plugin-basic-ssl` plugin for a basic setup. Both create the certificate on your computer, which is fine for your own browser, but your phone or a webhook service won't trust a self-signed certificate.

Or you can leave the app as it is and put a tunnel in front of it. [Pinggy](https://pinggy.io/) gives you a public HTTPS address with a certificate that every browser trusts and forwards visitors to your app over plain HTTP. For an app on port 3000, run:

```bash
ssh -p 443 -R0:localhost:3000 free.pinggy.io
```

Then open the `https://` address that it prints. This is the same app before and after:

{{< image "how_to_fix_err_ssl_protocol_error/localhost_https_error_and_pinggy_tunnel.webp" "Two Chrome screenshots of the same local app: https://localhost:3000 shows ERR_SSL_PROTOCOL_ERROR, and the https address from Pinggy shows the page Hello from my app" >}}

Anyone who has the link can open the app, so [add a password](https://pinggy.io/docs/http_tunnels/basic_auth/) if it isn't meant for everyone. A free tunnel runs for 60 minutes and shows visitors a [notice page](https://pinggy.io/docs/http_tunnels/screening/) the first time. [Pinggy Pro](https://pinggy.io/#prices) removes both.

## Fix it on your own website

Start by asking port 443 for a page without encryption, using your own domain:

```bash
curl -I http://example.com:443
```

A healthy HTTPS port refuses this request. nginx answers `400 Bad Request`, and other servers may just close the connection. If you get a normal `200 OK` or a redirect, port 443 is speaking plain HTTP and you've found the fault.

### SSL is off on port 443

In nginx the word `ssl` is easy to miss in the {{< link href="https://nginx.org/en/docs/http/configuring_https_servers.html" >}}listen line{{< /link >}}. Without it, nginx sends plain HTTP even when the certificate lines are there, and `nginx -t` won't warn you; our broken config passed that test.

```nginx
server {
    listen 443 ssl;   # not just "listen 443;"
    server_name example.com;
    ssl_certificate     /etc/ssl/example.com.crt;
    ssl_certificate_key /etc/ssl/example.com.key;
}
```

In {{< link href="https://httpd.apache.org/docs/2.4/ssl/ssl_howto.html" >}}Apache{{< /link >}}, the line to look for is `SSLEngine on` inside `<VirtualHost *:443>`. We left it out on a test server and Chrome showed `ERR_SSL_PROTOCOL_ERROR`; with the line back in, the error was gone. Reload the server after either change and run the `curl` command again. It should stop answering with `200 OK`.

### Port 443 is connected to port 80

This one is common with Docker. `docker run -p 443:80` looks right, but it connects your HTTPS port to the plain HTTP port inside the container. Map 443 to a port where the container really uses HTTPS, or put a reverse proxy such as Caddy in front to do the encryption.

Kubernetes has the same trap: a service with `port: 443` and `targetPort: 80` {{< link href="https://serverfault.com/questions/997435/err-ssl-protocol-error-on-otherwise-working-kubernetes-ingress-service" >}}gives this exact error{{< /link >}}. Load balancers can do it too, so check which port your HTTPS listener sends traffic to.

### The server has no certificate for that name

Sometimes SSL is on, but the server doesn't know the name you opened. This command shows what the server does:

```bash
openssl s_client -connect example.com:443 -servername example.com
```

Look for `tlsv1 alert internal error` in the output. It means the server understood the handshake and then gave up, and Chrome shows the same error page for it. Caddy does this when you {{< link href="https://caddy.community/t/ssl-error-internal-error-alert/16899" >}}open it by IP address{{< /link >}} or with a domain that isn't in its config. Add the name to the config and make sure its DNS record points to your server, so it can recieve a certificate.

### The server software is very old

If the site works in an old browser and fails in a new Chrome, the server may still sign the handshake with SHA-1. {{< link href="https://serverfault.com/questions/1144894/https-compatibility-issue-with-chrome-116-117-err-ssl-protocol-error" >}}Chrome stopped accepting that{{< /link >}}, even when the certificate itself is fine. The fix is to update OpenSSL or the operating system on the server.

## Errors that look similar

Chrome uses nearly the same page for several faults, so read the code at the bottom. This is what we got from our test servers:

| What the server did | Code in Chrome |
|---|---|
| Answered with plain HTTP | ERR_<wbr>SSL_<wbr>PROTOCOL_<wbr>ERROR |
| Had no certificate for the name | ERR_<wbr>SSL_<wbr>PROTOCOL_<wbr>ERROR |
| Only had an old TLS version | [ERR_<wbr>SSL_<wbr>VERSION_<wbr>OR_<wbr>CIPHER_<wbr>MISMATCH](/blog/err_ssl_version_or_cipher_mismatch/) |
| Used a self-signed certificate | [ERR_<wbr>CERT_<wbr>AUTHORITY_<wbr>INVALID](/blog/err_cert_authority_invalid_error/) |
| Closed the connection | ERR_<wbr>CONNECTION_<wbr>CLOSED or ERR_<wbr>CONNECTION_<wbr>RESET |
| Wasn't running | ERR_<wbr>CONNECTION_<wbr>REFUSED |

## Conclusion

`ERR_SSL_PROTOCOL_ERROR` means the browser asked for encryption and something answered without it. Test the site over mobile data first, because that tells you whether to look at your computer or at the server, and if the server is yours, port 443 is the first place to check. You can reproduce the failure on your own machine in two commands: start a plain HTTP server with `python3 -m http.server 3000` and open `https://localhost:3000` in Chrome. The page you get is the same one shown above.
