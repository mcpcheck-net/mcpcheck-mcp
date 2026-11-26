# MCPCheck MCP server

[![mcpcheck-mcp MCP server](https://glama.ai/mcp/servers/mcpcheck-net/mcpcheck-mcp/badges/score.svg)](https://glama.ai/mcp/servers/mcpcheck-net/mcpcheck-mcp)

Check an MCP server before you install it, from inside Claude, Cursor or VS Code.

This server connects your client to [MCPCheck](https://mcpcheck.net), a free directory of 19,000+ MCP servers from the official MCP Registry. Each one is run through the same security checks. Ask for a server by what it should do, then read its report before you add it to your config.

## Tools

| Tool | What it does |
|---|---|
| `search_mcp_servers` | Finds servers for a task in plain words ("post messages to slack", "query postgres"). Up to 8 matches, best first. |
| `check_mcp_server` | The full report for one server: each check as pass, warn, fail or info, a 0–100 health score, the keys it asks for, and install configs. |

The checks cover a linked source repo, pinned versions, secrets requested, a known package registry, namespace ownership, install scripts, code red flags and hidden instructions in tool text. [How each check works](https://mcpcheck.net/how-we-check/).

Scanned is not the same as safe. Nothing is executed, so behaviour at run time is not caught.

## Install

Needs Node 18 or later. No API key.

**Claude Code**

```sh
claude mcp add mcpcheck -- npx -y github:mcpcheck-net/mcpcheck-mcp
```

**Claude Desktop, Cursor, Windsurf** (add to the `mcpServers` block of your config)

```json
{
  "mcpServers": {
    "mcpcheck": {
      "command": "npx",
      "args": ["-y", "github:mcpcheck-net/mcpcheck-mcp"]
    }
  }
}
```

**VS Code** (`.vscode/mcp.json`)

```json
{
  "servers": {
    "mcpcheck": {
      "command": "npx",
      "args": ["-y", "github:mcpcheck-net/mcpcheck-mcp"]
    }
  }
}
```

## Try it

- "Find me an MCP server for Postgres and check whether it's safe to install."
- "Check io.github.owner/name before I add it."
- "Which Slack MCP servers ask for the fewest secrets?"

## Without the server

The same data is on the web at [mcpcheck.net](https://mcpcheck.net), and in JSON for scripts: `https://mcpcheck.net/api/search?q=...` and `https://mcpcheck.net/data/servers/<slug>.json`. See [llms.txt](https://mcpcheck.net/llms.txt).

## License

MIT
