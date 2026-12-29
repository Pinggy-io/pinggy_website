---
title: "Pinggy Devices - remote terminal, files, and tunnels for your machines"
description: "Connect a machine to the Pinggy dashboard with 1 install command or from the Pinggy app. Open a terminal, manage, download, and upload its files, see its CPU and memory, and start or stop its tunnels from your browser. Works behind NAT and firewalls."
date: 2026-11-01T12:00:00+05:30
lastmod: 2026-12-28T12:00:00+05:30
draft: false
---

# Pinggy Devices

Pinggy Devices connects a machine to the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy dashboard{{</ link >}}. Once a machine is connected, you can:

- Open a terminal on it from your browser.
- Browse its files, make folders, and rename, copy, move, or delete files and folders.
- Download files and folders from it, and upload files and folders to it.
- See its hostname, OS, CPU, and memory, with live CPU, load, and memory usage.
- List its tunnels and saved tunnel configs, and start, stop, restart, or edit them.
- See an activity log of what happened on the device, with source IP addresses.

The Pinggy CLI or the Pinggy app runs an agent on the machine. The agent opens 1 outbound connection to the dashboard and keeps it open. The machine needs no open port, no public IP, and no SSH server, so it works behind NAT, CGNAT, and firewalls.

## Add a device

There are 3 ways to add a machine:

- [Run 1 command](#add-a-device-with-1-command) in its terminal and sign in with your email.
- [Use the Pinggy app](#add-a-device-from-the-pinggy-app) if you prefer a desktop app to the terminal.
- [Start from the dashboard](#add-a-device-from-the-dashboard) and run a command with the device's token. This also works in scripts and CI jobs.

### Add a device with 1 command

Run 1 command on the machine you want to add.

{{< tabs groupId="install" >}}
{{% tab name="macOS / Linux" %}}
```bash
curl -fsSL https://pinggy.io/install.sh | sh
```
{{% /tab %}}
{{% tab name="Windows (PowerShell)" %}}
```powershell
irm https://pinggy.io/install.ps1 | iex
```
{{% /tab %}}
{{< /tabs >}}

The command installs or updates the Pinggy CLI (no `sudo` or administrator rights needed) and signs the machine in.

Enter your email, then type the 6-digit code you receive or click **Approve sign-in** in the email. Approve only if the page shows the same **Device Code** as your terminal. If you use 2-factor authentication, enter your authenticator code too. If you don't have a Pinggy account, a free one is created.

You then get a link and a QR code to the device's page in the dashboard. The device is named after the machine's hostname and stays connected after you close the terminal.

> The Linux binaries need glibc, as on Debian, Ubuntu, and Fedora. On Alpine and other musl-based systems, install with `npm install -g pinggy` instead.

### Add a device from the Pinggy app

1. [Download the Pinggy app](/app/) for macOS, Windows, or Linux, and open it. You need version 1.3.9 or later. In an older app, the page in the next step asks for an API key instead.
2. Click **Remote Management** in the sidebar. You don't need to click **Sign in** at the top of the app first.
3. Enter your Pinggy account email and click **Send code**. If you don't have an account, a free one is created. To keep the dashboard away from this computer's files, clear **Allow file access from the Pinggy dashboard** first.

   {{< figure src="/doc_img/pinggy_devices/app_connect_this_computer.webp" alt="Remote Management page of the Pinggy app, with the account email, the file access checkbox, and the Send code button" >}}

4. Type the 6-digit code you receive, or click **Approve sign-in** in the email and [approve it in your browser](#approve-the-sign-in-in-your-browser). If you use 2-factor authentication, enter your authenticator code too.

   {{< figure src="/doc_img/pinggy_devices/app_enter_email_code.webp" alt="Check your email step in the Pinggy app, with the device code KTR-WPD and boxes for the 6-digit code from the email" >}}

The app then shows the computer as **Online**. Click **Open in dashboard** to open its terminal and files in your browser.

{{< figure src="/doc_img/pinggy_devices/app_device_online.webp" alt="Pinggy app showing this computer as Online, with the Open in dashboard and Disconnect buttons and the settings for file access and startup" >}}

- **To go offline**, click **Disconnect**. Click **Connect** to come back.
- **To come back online after a restart**, turn on both **Connect when Pinggy starts** and **Open Pinggy when you log in**.
- **Closing the window keeps the device online**, because the app keeps running. Quitting the app takes the device offline, unless a `pinggy` command started the agent.

### Approve the sign-in in your browser

The **Approve sign-in** button in the email opens this page. It works the same for the terminal and the app:

{{< figure src="/doc_img/pinggy_devices/approve_sign_in_page.webp" alt="Approve a device sign-in page, with the device name, system, IP address, request time, the device code KTR-WPD, and the Approve button" >}}

Check that the code on the page matches the **Device Code** in your terminal or in the app, then click **Approve**. If the codes differ, someone else started that sign-in, so close the page. The page mentions the terminal even when you use the app. If you use 2-factor authentication, the page asks for your authenticator code, unless that browser is already signed in to the account.

After you approve, the browser opens the device's page in the dashboard.

### Add a device from the dashboard

On the {{< link href="https://dashboard.pinggy.io/pinggy-devices" >}}Pinggy Devices{{</ link >}} page, click **Add device**. Enter a name for the device and click **Add device** again.

{{< figure src="/doc_img/pinggy_devices/dashboard_add_device_name.webp" alt="Add a device dialog in the Pinggy dashboard, with the Name and Description fields" >}}

The dashboard shows a command with the device's token in it. Copy the one for the machine's OS and run it there.

{{< figure src="/doc_img/pinggy_devices/dashboard_add_device_command.webp" alt="Add a device dialog in the Pinggy dashboard, with the install command for macOS, Linux, and Windows" >}}

{{< tabs groupId="token" >}}
{{% tab name="macOS / Linux" %}}
```bash
curl -fsSL https://pinggy.io/install.sh | DEVICE_AGENT_TOKEN=<TOKEN> sh
```
{{% /tab %}}
{{% tab name="Windows (PowerShell)" %}}
```powershell
$env:DEVICE_AGENT_TOKEN='<TOKEN>'; irm https://pinggy.io/install.ps1 | iex
```
{{% /tab %}}
{{< /tabs >}}

This command installs or updates the CLI, then connects the machine as that device, with the agent in the background. It asks for no email and no code, and it needs no keyboard, so it also works in CI jobs, in `docker run` without `-t`, and on machines you reach only through a script. The token reaches the CLI in an environment variable, never on a command line, and the CLI removes the variable before it starts anything else.

### If the CLI is already installed

```bash
pinggy device login                     # sign in with your email
pinggy device connect --token <TOKEN>   # or connect with a token from the dashboard
```

Both run the agent in the background and exit once the device connects. The first successful connect saves the token on the machine, so later runs need only `pinggy device connect`.

## The agent runs in the background

The Pinggy CLI daemon runs the agent, the same daemon that runs background tunnels. The agent keeps running after you close the terminal. Before `login` and `connect` exit, they print the commands that manage the device:

```
Manage this device:
  pinggy device status   Show this device, and whether its agent runs
  pinggy device stop     Stop the agent. The device shows offline
  pinggy device connect  Start the agent again, after a stop or a reboot
  pinggy device remove   Forget this machine's credential
```

The agent stops with `pinggy device stop`, when the daemon stops (`pinggy daemon stop`), and when the machine reboots. After a reboot, run `pinggy device connect` again. The token is saved, so it asks nothing.

To keep the agent in the terminal instead, add `--foreground`. It runs until you press `Ctrl+C`:

```bash
pinggy device connect --foreground
pinggy device login --foreground
```

An older CLI runs the agent in the terminal unless you add `-b`. Run the install command again to update it.

## Open a remote terminal

Open the device in the dashboard and go to the **Terminal** tab. Click **New shell** to start a shell on the machine. Each shell gets its own tab.

- **A shell keeps running when you close the browser tab**, and when the machine's connection drops for a while. Open the Terminal tab again to go back to it. The screen is redrawn as you left it.
- **The shell runs as the user who ran `pinggy`**, with that user's permissions. On macOS and Linux it is a shell listed in `/etc/shells`. On Windows it is PowerShell or `cmd.exe`.
- **`Ctrl+C` works as in a local terminal.** It stops the program running in the shell, not the shell.
- **On macOS and Linux, each tab shows the shell's current directory and the program running in it.**

A shell ends when you close it or type `exit`. It also ends:

- After 30 minutes with no activity.
- After 8 hours, whatever its activity.
- When the agent stops: `pinggy device stop`, `pinggy daemon stop`, or `Ctrl+C` on an agent started with `--foreground`.

If the Terminal tab is greyed out, the CLI on that machine is too old to open a shell. Run the install command again to update it.

## Manage tunnels on a device

The **Tunnels** tab lists the tunnels running on the machine and the tunnel configs saved there with `pinggy config save`. From it you can:

- Start, stop, and restart tunnels.
- Edit a saved config, or the config of a running tunnel.
- Start a new tunnel on the machine from a config you define in the dashboard.

Tunnels started from the dashboard run in the background on the machine, as `pinggy start -b` does. Stopping the device agent leaves running tunnels alone. See the [Pinggy CLI](/docs/cli/) docs for saved configs and background tunnels.

## Manage files on a device

Open the device in the dashboard and go to the **Files** tab. It opens in the home folder of the user who runs the agent. From it you can:

- Browse the machine's folders, sort them, and show hidden files.
- See an item's size, permissions, owner, and dates.
- Make folders, and rename, copy, move, or delete files and folders.
- Download and upload files and folders. See [Download and upload files](#download-and-upload-files).

{{< figure src="/doc_img/pinggy_devices/files_tab.webp" alt="Files tab of a Pinggy device in the dashboard, with a folder list and the details of the selected folder" >}}

Select items with their checkboxes, then pick an action from the selection bar or from the `...` menu on a row.

{{< figure src="/doc_img/pinggy_devices/files_actions_menu.webp" alt="Actions menu in the Pinggy Devices Files tab, with Rename, Copy to, Move to, Download, Copy path, and Delete" >}}

- **Changes run as the user who ran `pinggy`**, with that user's permissions, as the terminal does.
- **Delete has no trash.** Deleting a folder asks you to type its name first.
- **If a name is already taken** in the destination, the dashboard asks whether to skip the item, keep both, or replace the existing one.
- **Progress shows in a tray on the tab**, with each item that failed and why. Keep the device page open until a change finishes. Leaving the page stops the items not started yet.
- **Pinggy does not delete or move** system folders, home folders, the Pinggy CLI's own files, or a mounted disk.

{{< figure src="/doc_img/pinggy_devices/files_changes_tray.webp" alt="Changes tray in the Pinggy Devices Files tab, showing a folder moving to another disk" >}}

If the Files tab is greyed out, the CLI on that machine is older than 0.6.11. Run the install command again to update it.

### Download and upload files

The Files tab also moves files between your computer and the machine:

- **Download:** select items, then click **Download** in the selection bar or in a row's `...` menu.
- **Upload:** click the upload button in the toolbar, then pick **Upload files...** or **Upload a folder...**. You can also drag files and folders from your computer onto the list. A drop on a folder row uploads into that folder.

{{< figure src="/doc_img/pinggy_devices/files_upload_drop.webp" alt="3 files dragged onto the Documents folder in the Pinggy Devices Files tab, with the row marked Drop to upload here" >}}

- **A download is always 1 zip**, even for 1 file. `report.pdf` downloads as `report.pdf.zip`. Several items download as 1 zip named after their folder.
- **Large downloads work best in Chrome or Edge.** Firefox and Safari limit a download to the storage they give the site.
- **An upload never replaces anything.** If the name is taken, the item goes in as `name (1).ext`, and the tray says so.
- **The tray shows each transfer's progress and speed**, with **Cancel** while it runs and **Retry** when it stopped with items left. Up to 3 transfers run at once on a device, and the rest wait their turn.
- **Keep the device page open until transfers finish.** Leaving the page stops them.

{{< figure src="/doc_img/pinggy_devices/files_transfer_tray.webp" alt="Downloads and uploads tray in the Pinggy Devices Files tab, with 3 files uploading to Documents, their progress and speed, and a Cancel button" >}}

If Download and Upload are greyed out, the CLI on that machine is older than 0.7.1. Run the install command again to update it.

### Turn file access on or off

The person on the machine decides whether the dashboard can reach its files. `pinggy device login` and `pinggy device connect` ask once, before the agent starts:

```
Allow file access from the Pinggy dashboard? Your account can browse, download,
upload, copy, move and delete this machine's files from the browser. [Y/n]
```

In the Pinggy app, change the answer with the **Allow file access from the Pinggy dashboard** switch on the **Remote Management** page. With the CLI, run 1 of these on the machine:

```bash
pinggy device connect --files off   # turn file access off
pinggy device connect --files on    # turn it back on
```

- **Without a terminal**, as with the token install in a CI job, nothing asks and file access is on.
- **`pinggy device status`** shows whether file access is on.
- **File access covers the Files tab only**, downloads and uploads included. A shell in the Terminal tab can still reach the same files.

## Plans

| Plan | Devices | Shells open on 1 device | Shells open across all devices |
|------|---------|-------------------------|--------------------------------|
| Free | 1 | 1 | 1 |
| Pro | 25 per seat | 10 | 25 per seat |
| Enterprise | 25 per seat | 10 | 25 per seat |

A Pro plan with 3 seats allows 75 devices and 75 open shells, with at most 10 on any 1 device. Every plan gets the Files tab on every device, downloads and uploads included. See [pricing](/#prices) for the plans.

## Commands

| Command | What it does |
|---------|--------------|
| `pinggy device login` | Sign this machine in with your email, then run the agent in the background |
| `pinggy device connect` | Connect with the saved token, or with `--token <TOKEN>`, then run the agent in the background |
| `pinggy device stop` | Stop the agent running in the background |
| `pinggy device status` | Show the saved device id, dashboard, and masked token, and whether a background agent runs |
| `pinggy device remove` | Forget the saved token on this machine. The device stays in the dashboard |

| Option | Applies to | Meaning |
|--------|------------|---------|
| `--foreground` | `login`, `connect` | Run the agent in this terminal until `Ctrl+C`, not in the background |
| `-b` | `login`, `connect` | Run the agent in the background, in the daemon. This is the default |
| `--token <TOKEN>` | `connect` | The device token from the dashboard. It is not the tunnel token of the same name |
| `--name <NAME>` | `login` | The device name. Default: the machine's hostname |
| `--files on`, `--files off` | `login`, `connect` | Allow or refuse file access from the dashboard, without asking. See [Turn file access on or off](#turn-file-access-on-or-off) |

1 machine holds 1 device credential. Running a second agent with the same credential does not work: the dashboard refuses the second connection while the first one is open.

## Security

- **The machine only makes an outbound connection.** It accepts no incoming connection.
- **The device token is saved in `device.json`** in the CLI's config directory: `~/.config/pinggy/` on macOS and Linux, where only your user can read it, and `%APPDATA%\pinggy\` on Windows.
- **The agent never logs what you type in a shell.** The copy of a shell's screen that redraws a reopened tab is kept in memory only, and it is gone when the shell ends.
- **The Activity tab** lists the device's events, with source IP addresses. File changes from the Files tab do not show in it.
- **Downloads and uploads do not pass through the dashboard.** They go over an encrypted WebRTC connection between your browser and the machine.
- **The person on the machine can turn file access off** with `pinggy device connect --files off`. See [Turn file access on or off](#turn-file-access-on-or-off).
- **To revoke a device, delete it or rotate its token in the dashboard.** `pinggy device remove` only deletes the token from the machine. A machine without its token cannot authenticate a delete.

Anyone signed in to your Pinggy account can open a shell on your devices, change their files, and download them. Turn on 2-factor authentication for your account.

## Pinggy Devices and the old Remote Management

The **Remote Management** page in the Pinggy app connects your computer to Pinggy Devices. The [old version of Remote Management](/docs/remote_devices/) is a separate feature and is deprecated. It runs `pinggy --remote-management <API_KEY>` and only lets the dashboard control the tunnels on that machine.

Pinggy Devices does that too, and adds the terminal, file management, machine metrics, saved configs, and the activity log. The 2 features use different credentials and can run on the same machine.

## Troubleshooting

| Message | What to do |
|---------|------------|
| `"pinggy devices" is now "pinggy device"` | Use `pinggy device`, without the `s` |
| `Your plan allows 1 device. Delete one in the dashboard, or upgrade, to add another.` | Delete a device in the dashboard, or upgrade your plan |
| `This machine already runs as device <id> in the background. Stop it first: pinggy device stop` | A background agent is running. Stop it before you run `login` or `connect` with `--foreground` |
| `-b and --foreground contradict each other` | Use 1 of the 2. Without either, the agent runs in the background |
| The agent stops and says the token was refused or revoked | The device was deleted or its token was rotated. Add the device again |
| `this Linux uses musl libc, as Alpine does` | Install with `npm install -g pinggy` |
| Terminal tab greyed out | Update the CLI: run the install command again |
| Files tab greyed out | Update the CLI to 0.6.11 or later: run the install command again |
| `File access is off on this device` | On the machine, run `pinggy device connect --files on` |
| Download and Upload greyed out: `Update the Pinggy CLI on this device to download and upload files.` | Update the CLI to 0.7.1 or later: run the install command again |
| `This browser cannot connect to the device directly, so it cannot download or upload.` | Use a current Chrome, Edge, Firefox, or Safari, with WebRTC not blocked by an extension |
| `Could not reach the device directly. A firewall on either network may block it.` | The machine's network must allow outgoing UDP. Try again from another network |
| `This download needs ... and this browser lets the site store ...` | Download in Chrome or Edge, which save a download of any size to disk |
| `The upload needs ... free while it unpacks` | Free space on the machine's disk, or upload to another disk |
