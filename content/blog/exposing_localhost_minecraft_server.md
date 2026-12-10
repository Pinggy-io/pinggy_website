---
 title: "Sharing a Minecraft Server running on Localhost with Your Friends Online"
 description: "With Pinggy, we can share a Minecraft Java world running on our own PC with friends anywhere, using one SSH command and no port forwarding. Friends paste the address it prints into Direct Connection and join."
 og_image: "images/minecraft/exposing_localhost_minecraft_server_banner.webp"
 date: 2024-03-01T23:33:55+05:30
 lastmod: 2026-12-09T14:15:25+05:30
 schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmcvIiwKICAiQHR5cGUiOiAiSG93VG8iLAogICJuYW1lIjogIlNoYXJpbmcgYSBNaW5lY3JhZnQgU2VydmVyIHJ1bm5pbmcgb24gTG9jYWxob3N0IHdpdGggWW91ciBGcmllbmRzIE9ubGluZSIsCiAgImRlc2NyaXB0aW9uIjogIldpdGggUGluZ2d5LCB3ZSBjYW4gc2hhcmUgYSBNaW5lY3JhZnQgSmF2YSB3b3JsZCBydW5uaW5nIG9uIG91ciBvd24gUEMgd2l0aCBmcmllbmRzIGFueXdoZXJlLCB1c2luZyBvbmUgU1NIIGNvbW1hbmQgYW5kIG5vIHBvcnQgZm9yd2FyZGluZy4gRnJpZW5kcyBwYXN0ZSB0aGUgYWRkcmVzcyBpdCBwcmludHMgaW50byBEaXJlY3QgQ29ubmVjdGlvbiBhbmQgam9pbi4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvbWluZWNyYWZ0L2V4cG9zaW5nX2xvY2FsaG9zdF9taW5lY3JhZnRfc2VydmVyX2Jhbm5lci53ZWJwIiwKICAic3RlcCI6IFsKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIkJ1eSBNaW5lY3JhZnQ6IEphdmEgJiBCZWRyb2NrIEVkaXRpb24gZm9yIFBDIHdpdGggYSBNaWNyb3NvZnQgYWNjb3VudCwgdGhlbiBpbnN0YWxsIHRoZSBNaW5lY3JhZnQgTGF1bmNoZXIgZnJvbSBtaW5lY3JhZnQubmV0IGFuZCBzaWduIGluIHdpdGggdGhlIHNhbWUgYWNjb3VudC4iLAogICAgICAidXJsIjogImh0dHBzOi8vd3d3Lm1pbmVjcmFmdC5uZXQvZW4tdXMvZG93bmxvYWQiCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiSG93VG9TdGVwIiwKICAgICAgInRleHQiOiAiT3BlbiBhIEphdmEgRWRpdGlvbiB3b3JsZCwgcHJlc3MgRXNjIGFuZCBjbGljayBPcGVuIHRvIExBTi4gT3B0aW9uYWxseSB0eXBlIGEgcG9ydCBzdWNoIGFzIDI1NTY1IGluIHRoZSBQb3J0IE51bWJlciBib3gsIGNsaWNrIFN0YXJ0IExBTiBXb3JsZCBhbmQgbm90ZSB0aGUgcG9ydCBzaG93biBpbiBjaGF0LiIsCiAgICAgICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvbWluZWNyYWZ0L21pbmVjcmFmdF9vcGVuX3RvX2xhbi53ZWJwIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIk9wZW4gYSB0ZXJtaW5hbCBhbmQgcnVuIHNzaCAtcCA0NDMgLVIwOmxvY2FsaG9zdDoyNTU2NSB0Y3BAZnJlZS5waW5nZ3kuaW8sIHdpdGggeW91ciBMQU4gcG9ydCBpbiBwbGFjZSBvZiAyNTU2NS4iLAogICAgICAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvL2RvY3MvdGNwX3R1bm5lbHMvIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIkNvcHkgdGhlIHB1YmxpYyBhZGRyZXNzIFBpbmdneSBwcmludHMsIHN1Y2ggYXMgdGNwOi8vdmJmdXktMjAzLTAtMTEzLTI1LnJ1bi5waW5nZ3ktZnJlZS5saW5rOjQ2ODE3LCBhbmQgc2VuZCBpdCB0byB5b3VyIGZyaWVuZHMgd2l0aG91dCB0aGUgdGNwOi8vIHBhcnQuIiwKICAgICAgImltYWdlIjogImh0dHBzOi8vcGluZ2d5LmlvL2ltYWdlcy9taW5lY3JhZnQvcGluZ2d5X3RjcF90dW5uZWxfbWluZWNyYWZ0X2FkZHJlc3Mud2VicCIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJIb3dUb1N0ZXAiLAogICAgICAidGV4dCI6ICJZb3VyIGZyaWVuZHMgb3BlbiBNdWx0aXBsYXllciwgY2xpY2sgRGlyZWN0IENvbm5lY3Rpb24sIGVudGVyIHRoZSBhZGRyZXNzIGFuZCBjbGljayBKb2luIFNlcnZlci4gS2VlcCB0aGUgd29ybGQgYW5kIHRoZSB0ZXJtaW5hbCBvcGVuIHdoaWxlIHlvdSBwbGF5LiIsCiAgICAgICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvbWluZWNyYWZ0L21pbmVjcmFmdF9qb2luX3NlcnZlci53ZWJwIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIkhvd1RvU3RlcCIsCiAgICAgICJ0ZXh0IjogIk9wdGlvbmFsOiBmcmVlIHR1bm5lbHMgZW5kIGFmdGVyIDYwIG1pbnV0ZXMgYW5kIGdldCBhIG5ldyBhZGRyZXNzIGVhY2ggdGltZS4gUGluZ2d5IFBybyByZW1vdmVzIHRoZSB0aW1lIGxpbWl0IGFuZCBnaXZlcyB5b3UgYSBwZXJzaXN0ZW50IFRDUCBwb3J0LiIsCiAgICAgICJ1cmwiOiAiaHR0cHM6Ly9waW5nZ3kuaW8vI3ByaWNlcyIsCiAgICAgICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvaW90L3BpbmdneV9kYXNoYm9hcmQud2VicCIKICAgIH0KICBdCn0KPC9zY3JpcHQ+Cgo="
 draft: false
 tags: ["minecraft", "guide"]
 outputs:
  - HTML
  - AMP
---

{{< image "minecraft/exposing_localhost_minecraft_server_banner.webp" "A Minecraft world opened to LAN on your PC, shared through Pinggy, with friends entering the public address in Direct Connection to join" >}}

{{< llm-context >}}To share a Minecraft Java world with friends using Pinggy - open the world, press Esc, click Open to LAN and note the port it prints in chat (for example 25565), then run `ssh -p 443 -R0:localhost:25565 tcp@free.pinggy.io` and give friends the host:port it prints, without `tcp://`, to enter in Multiplayer > Direct Connection.{{< /llm-context >}}

Playing Minecraft with friends is easy when everyone is on the same Wi-Fi. Over the internet it usually means renting a server or forwarding a port on your router.

Minecraft: Java Edition can already turn a singleplayer world into a small server with **Open to LAN**. In this guide, we'll share that world with friends anywhere using [Pinggy](https://pinggy.io), with one SSH command and no changes to your router.

{{% tldr %}}

1. In Minecraft: Java Edition, open a world, press **Esc** and click **Open to LAN**.
2. Type a port in **Port Number** (for example **25565**) or leave it empty, click **Start LAN World**, and note the port shown in chat.
3. Open a terminal / cmd, and run the following command (replace 25565 with your port):
   ```bash
   ssh -p 443 -R0:localhost:25565 tcp@free.pinggy.io
   ```
4. This command creates a TCP tunnel and prints a public address like `tcp://vbfuy-203-0-113-25.run.pinggy-free.link:46817`.
5. Your friends enter `vbfuy-203-0-113-25.run.pinggy-free.link:46817` in **Multiplayer > Direct Connection** to join your game.

{{% /tldr %}}

{{< iframe src="https://www.youtube.com/embed/jwHRK6rYDIs" title="How to Host a Minecraft Server for Friends Online (No Port Forwarding)" >}}

## Installing Minecraft Launcher

This guide uses Minecraft: Java Edition, because **Open to LAN** is a Java Edition feature. If you already play Java Edition, skip to the next section.

1. **Visit the Official Minecraft Website:**
   Head over to {{< link href="https://www.minecraft.net" >}}minecraft.net{{< /link >}}. Buying the game, signing in and downloading the launcher all start there.

2. **Create a Minecraft Account:**
   Minecraft uses a Microsoft account, and old Mojang accounts no longer work in the launcher. Choose **Sign in with Microsoft** if you have one, or **Sign up** to create one.

   {{< image "minecraft/minecraft_register.png" "Login/Signup" >}}

3. **Purchase Minecraft:**
   On PC, Java Edition and Bedrock Edition are sold together as **Minecraft: Java & Bedrock Edition for PC**, so one purchase gets you both. Buy it with the Microsoft account you'll use to sign in, since the launcher checks that account for the game.

4. **Choose Your Platform:**
   The {{< link href="https://www.minecraft.net/en-us/download" >}}download page{{< /link >}} has the Minecraft Launcher for Windows 10/11, macOS and Linux, with a `.deb` for Debian and Ubuntu, an AUR package for Arch and a `.tar.gz` for other distributions. The iOS and Android links go to the app stores for the mobile game, which can't host a Java world.

5. **Select Your Edition:**
   One launcher covers both editions. Java Edition runs on Windows, macOS and Linux, while Bedrock Edition in the launcher runs only on Windows. For this guide, pick **Minecraft: Java Edition** in the launcher's sidebar.

6. **Run the Installer:**
   Open the file you downloaded and follow the on-screen steps. On Windows 10/11 the launcher comes through the Microsoft Store, so sign in to the Store first.

7. **Launch the Minecraft Launcher:**
   Start the launcher, sign in with the Microsoft account that owns the game, choose **Java Edition** and press **Play**.

   {{< image "minecraft/minecraft_launcher.webp" "Minecraft Launcher" >}}

That's all the setup on your side. Each friend who wants to join needs their own copy of Java Edition too.

## Starting a Map

Start a singleplayer world, either a new one or a saved one. Then press **Esc** and click **Open to LAN**.

{{< image "minecraft/minecraft_open_to_lan.webp" "Open to LAN" >}}

Pick the game mode for other players and whether they can use commands (cheats). Current versions also have a **Port Number** box, which the older version in this screenshot doesn't show. Type a port such as `25565` there, or leave it empty and the game picks a random one. Then click **Start LAN World**.

{{< image "minecraft/minecraft_start_lan_world.webp" "Start LAN World" >}}

Minecraft prints teh port in chat as `Local game hosted on port [...]`. Note it down. In this screenshot the game picked a random port, **37624**, so the Pinggy command below would use 37624 instead of 25565. The game doesn't remember a port you type, so enter it again each time you open the world to LAN.

{{< image "minecraft/minecraft_port_opened.webp" "Port Opened" >}}

## Exposing the Server with Pinggy

Now, let's use Pinggy to expose the server to the internet. The world keeps running on your computer, and Pinggy forwards your friends' connections to it over SSH.

1. Open a terminal and run the following command, with your port in place of 25565:

   ```bash
   ssh -p 443 -R0:localhost:25565 tcp@free.pinggy.io
   ```

   The first time you connect, SSH asks whether to trust Pinggy's host key. Type `yes`.

   {{< pinggytunnel box="true" mode="tcp" tunnelstring="Paste this command to start the tunnel" portstring="Server Port" localport="25565" webdebugenabled=false keepalive=true tryYourselfText="Customize your command:" >}}{{< /pinggytunnel >}}

2. After running the tunneling command, you will recieve a public address in this format: `tcp://vbfuy-203-0-113-25.run.pinggy-free.link:46817`. The middle of the hostname is your public IP address with dashes (a placeholder address here), and the port at the end changes every time you start the tunnel. This address can be used to connect to your Minecraft server from anywhere.

   {{< image "minecraft/pinggy_tcp_tunnel_minecraft_address.webp" "Pinggy terminal output for a free TCP tunnel, showing the 60 minute notice and a public tcp:// address on run.pinggy-free.link, with the public IP blurred" >}}

## Joining the Server

Your friends open **Multiplayer**, click **Direct Connection** (or **Add Server** to save it), and enter the address without `tcp://`: `vbfuy-203-0-113-25.run.pinggy-free.link:46817`. Then they click **Join Server**.

{{< image "minecraft/minecraft_join_server.webp" "Join Server" >}}

Everyone needs the same game version as the host, and each player needs their own account, since one account can't join the same world twice. Keep the world open and the terminal running while you play: the LAN world closes when you leave it, and closing the terminal ends the tunnel.

## Tips

Use [Pinggy Dashboard](https://dashboard.pinggy.io/) to manage your tunnels, tokens and advanced controls.

{{< image "iot/pinggy_dashboard.webp" "Pinggy Dashboard" >}}

Free tunnels last 60 minutes, and each new tunnel gets a new address, so your friends have to enter it again. Pinggy Pro costs $2.50 a month billed annually ($3 billed monthly), removes the time limit and gives you a persistent TCP port, so the same address works every session. See Pinggy's [pricing](https://pinggy.io/#prices) for the details.

That's the whole setup: Open to LAN, one SSH command, and an address for your friends. The world is only online while your PC runs it, so for a server that stays up around the clock, look at our guide to [Minecraft server hosting](/blog/best_minecraft_server_hosting/).
