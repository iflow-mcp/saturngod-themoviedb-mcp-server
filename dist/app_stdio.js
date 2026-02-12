#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const tools_js_1 = require("./tools.js");
/**
 * MCP Server using stdio transport
 */
async function main() {
    const server = new mcp_js_1.McpServer({
        name: 'themoviedb-mcp-server',
        version: '1.0.0',
    }, { capabilities: { logging: {} } });
    // Register tools
    (0, tools_js_1.popularTool)(server);
    (0, tools_js_1.now_playing_movie)(server);
    (0, tools_js_1.movie_detail)(server);
    (0, tools_js_1.cast_list)(server);
    (0, tools_js_1.search_movie)(server);
    // Use stdio transport
    const transport = new stdio_js_1.StdioServerTransport();
    console.error('Starting MCP server with stdio transport...');
    await server.connect(transport);
    console.error('MCP server started successfully');
}
main().catch((error) => {
    console.error('Error starting MCP server:', error);
    process.exit(1);
});