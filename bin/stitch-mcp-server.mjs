#!/usr/bin/env node
// Stitch MCP Server — exposes @google/stitch-sdk's StitchProxy over stdio
// so Claude Code (or any MCP client) can call Stitch tools directly.
//
// Requires env var: STITCH_API_KEY

import { StitchProxy } from "@google/stitch-sdk";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

if (!process.env.STITCH_API_KEY) {
  console.error("[stitch-mcp] ERROR: STITCH_API_KEY is not set.");
  console.error("[stitch-mcp] Add it to the plugin's .env file, then restart Claude Code.");
  console.error("[stitch-mcp] Get a key at: https://stitch.withgoogle.com/");
  process.exit(1);
}

console.error("[stitch-mcp] Starting Stitch MCP server...");

const proxy = new StitchProxy();
const transport = new StdioServerTransport();

process.on("SIGINT", async () => {
  console.error("[stitch-mcp] Shutting down...");
  await proxy.close();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await proxy.close();
  process.exit(0);
});

await proxy.start(transport);
console.error("[stitch-mcp] Ready. Listening on stdio.");
