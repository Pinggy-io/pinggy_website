---
 title: "Use Pinggy with AI Agents"
 description: "Connect Claude, ChatGPT, Gemini, Claude Code, or Cursor to your Pinggy Devices with the Pinggy MCP server, or install the Pinggy skill to teach a coding agent how to create tunnels."
 date: 2026-06-01T14:15:25+05:30
 lastmod: 2026-12-28T14:15:25+05:30
 draft: false
---

# Use Pinggy with AI Agents

There are 2 ways to use Pinggy with AI agents, and you can use both together:

- **[MCP server](#install-the-pinggy-mcp-server):** connect an AI app such as Claude or ChatGPT to your [Pinggy Devices](/docs/devices/). It can then run commands and manage tunnels on your machines from the chat.
- **[Skill](#install-the-pinggy-skill):** teach a coding agent such as Claude Code or Cursor to use Pinggy on the machine it runs on.

| | MCP server | Skill |
|---|---|---|
| Works with | Claude, ChatGPT, Gemini, Claude Code, Cursor | Any coding agent that supports Agent Skills |
| Works on | Every device you allow | The machine the agent runs on |
| Pinggy account | Needed | Not needed for free tunnels |

## Connect an AI app to Pinggy Devices with MCP {#install-the-pinggy-mcp-server}

### Step 1: Add your devices

Run the install command on each machine the AI app should use:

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

You can also [add a device from the Pinggy app or the dashboard](/docs/devices/#add-a-device).

### Step 2: Add the MCP server to your AI app

{{< install-callout label="Pinggy MCP server URL" >}}
```text
https://mcp.pinggy.io/mcp
```
{{< /install-callout >}}

{{< tabs groupId="ai-app" >}}
{{% tab name="Claude" %}}
1. Open your {{< link href="https://claude.ai/customize/connectors" >}}Claude connectors{{< /link >}}.
2. Click **+ Add**, then **Add custom connector**. Paste the URL and click **Continue**.
3. Name it `Pinggy`, keep **OAuth**, and click **Add**.
4. Click **Connect** on the Pinggy connector.

The Free plan of Claude allows 1 custom connector. On Team and Enterprise, an owner adds Pinggy in the organization settings first.
{{% /tab %}}
{{% tab name="ChatGPT" %}}
1. In ChatGPT on the web, open {{< link href="https://chatgpt.com/plugins" >}}Plugins{{< /link >}}.
2. Click **Add**, then **Add custom MCP server**. Name it `Pinggy`, paste the URL as the **Server URL**, and pick **OAuth**.
3. Tick **I understand and want to continue**, then click **Create as a plugin**.
4. Click **Continue**.

On Business, only an admin or owner can add it. On Enterprise and Edu, an admin may need to allow it first.
{{% /tab %}}
{{% tab name="Gemini" %}}
1. In Gemini on a computer, open {{< link href="https://gemini.google.com/customize/connectors" >}}Customize > Connectors{{< /link >}} and click **+ Custom**.
2. Paste the URL and click **Next**. If Gemini asks for a name, enter `Pinggy`.
3. Agree to link your Google and Pinggy accounts.

Google offers this to personal accounts in the US. Once connected, it also works in the Gemini mobile app.
{{% /tab %}}
{{% tab name="Claude Code" %}}
1. Run this in a terminal. To use it in all your projects, add `--scope user`.

   ```bash
   claude mcp add --transport http pinggy https://mcp.pinggy.io/mcp
   ```

2. In Claude Code, run `/mcp`, pick **pinggy**, and choose **Authenticate**.
{{% /tab %}}
{{% tab name="Cursor" %}}
1. Add this to `~/.cursor/mcp.json`, or to `.cursor/mcp.json` in a project. Keep the client ID as it is.

   ```json
   {
     "mcpServers": {
       "pinggy": {
         "url": "https://mcp.pinggy.io/mcp",
         "auth": { "CLIENT_ID": "pinggy-cursor" }
       }
     }
   }
   ```

2. Open the MCP settings in Cursor and start the sign-in beside **pinggy**.
{{% /tab %}}
{{< /tabs >}}

Other AI apps can't sign in to Pinggy yet. For another coding agent, such as VS Code or Windsurf, [install the skill](#install-the-pinggy-skill).

### Step 3: Sign in and pick your devices

The app opens a Pinggy page. Sign in, tick the devices the app may use, and click **Allow**. If you use 2-factor authentication, enter your authenticator code too.

### Step 4: Ask in plain language

- "List my Pinggy devices."
- "Run the tests on my laptop and tell me what failed."
- "Start the dev server on my Windows PC and give me a public URL for port 3000."
- "Only allow traffic from 203.0.113.4 to that tunnel."
- "Stop the tunnel."

In ChatGPT and Gemini, type `@` and pick Pinggy first. In Claude, click **+** in the chat and check that Pinggy is on.

### Control what an AI app can reach

- **Change an app's devices or disconnect it** on the {{< link href="https://dashboard.pinggy.io/mcp" >}}AI apps - MCP{{< /link >}} page in the dashboard.
- **Hide a device from every AI app** by turning off **Allow AI control** on the device's page.
- **See what an app did** in the device's **Activity** tab, which lists the commands it ran and the tunnels it started.

This works on every Pinggy plan. The Free plan includes 1 device, so you need Pro or Enterprise to use several. See [Plans](/docs/devices/#plans).

> **Using the older `pinggy-mcp` server?** That is the one that runs with `uvx`. Use the server above instead. To remove the old one from Claude Code, run `claude mcp remove pinggy-mcp`. In other apps, delete `pinggy-mcp` from the app's MCP config file.

## Install the Pinggy skill

The skill teaches a coding agent Pinggy's tunnel types, commands, and SDKs. The agent then runs the commands itself. You need Node.js to install it.

{{< install-callout label="Install the skill in any agent" >}}
```bash
npx skills add https://pinggy.io
```
{{< /install-callout >}}

The skill goes into the current project by default. To use it in all your projects, add `-g`:

```bash
npx skills add https://pinggy.io -g
```

To get the latest version later, run `npx skills update pinggy`.

Then ask the agent for what you need, such as "Expose my dev server on port 3000" or "Open a TCP tunnel to port 22".

**Without Node.js**, download the files listed in {{< link href="https://pinggy.io/.well-known/skills/index.json" >}}index.json{{< /link >}} from `https://pinggy.io/.well-known/skills/pinggy/`. Put them in a `pinggy` folder in your agent's skills folder, such as `.claude/skills/pinggy/` for Claude Code.

## Plain-text docs for LLMs

Every Pinggy doc page is also published as Markdown at the same path with an `index.md` suffix, for example [https://pinggy.io/docs/cli/index.md](https://pinggy.io/docs/cli/index.md). The site also serves a single overview at [https://pinggy.io/llms.txt](https://pinggy.io/llms.txt) that an agent can fetch to learn how Pinggy works.

## See also

- [Pinggy Devices](/docs/devices/)
- [Computer control for AI apps](/ai-computer-control/)
- [Pinggy CLI](/docs/cli/)
- {{< link href="https://pinggy-io.github.io/sdk-nodejs/" >}}Node.js SDK{{< /link >}} and {{< link href="https://pypi.org/project/pinggy/" >}}Python SDK{{< /link >}}
