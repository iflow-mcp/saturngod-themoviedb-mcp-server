"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const sse_js_1 = require("@modelcontextprotocol/sdk/server/sse.js");
const cors_1 = __importDefault(require("cors"));
const tools_js_1 = require("./tools.js");
/**
 * This example server demonstrates the deprecated HTTP+SSE transport
 * (protocol version 2024-11-05). It mainly used for testing backward compatible clients.
 *
 * The server exposes two endpoints:
 * - /mcp: For establishing the SSE stream (GET)
 * - /:sessionId/messages: For receiving client messages (POST)
 */
// Create an MCP server instance
const getServer = () => {
    const server = new mcp_js_1.McpServer({
        name: 'imdb-mcp-server',
        version: '1.0.0',
    }, { capabilities: { logging: {} } });
    (0, tools_js_1.popularTool)(server);
    (0, tools_js_1.now_playing_movie)(server);
    (0, tools_js_1.movie_detail)(server);
    (0, tools_js_1.cast_list)(server);
    (0, tools_js_1.search_movie)(server);
    return server;
};
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)()); // Enable CORS for all routes
// Store transports by session ID
const transports = {};
// SSE endpoint for establishing the stream
app.get('/mcp', async (req, res) => {
    console.log('Received GET request to /mcp (establishing SSE stream)');
    try {
        // Create a new SSE transport for the client
        const transport = new sse_js_1.SSEServerTransport('/messages', res);
        // Store the transport by session ID
        const sessionId = transport.sessionId;
        transports[sessionId] = transport;
        console.log(`[SSE] Transport created for sessionId: ${sessionId}`);
        // Set up onclose handler to clean up transport when closed
        transport.onclose = () => {
            console.log(`SSE transport closed for session ${sessionId}`);
            delete transports[sessionId];
            console.log(`[SSE] Transport deleted for sessionId: ${sessionId}`);
        };
        // Connect the transport to the MCP server
        const server = getServer();
        await server.connect(transport);
        console.log(`[SSE] Server connected to transport for sessionId: ${sessionId}`);
        console.log(`Established SSE stream with session ID: ${sessionId}`);
    }
    catch (error) {
        console.error('Error establishing SSE stream:', error);
        if (!res.headersSent) {
            res.status(500).send('Error establishing SSE stream');
        }
    }
});
// Messages endpoint for receiving client JSON-RPC requests
app.post('/messages', async (req, res) => {
    console.log('Received POST request to /messages');
    console.log(`[POST] Query:`, req.query);
    console.log(`[POST] Body:`, req.body);
    console.log(`[POST] Headers:`, req.headers);
    console.log(`[POST] Request method:`, req.method);
    console.log(`[POST] Request URL:`, req.url);
    // Extract session ID from query string
    const sessionId = req.query.sessionId;
    console.log(`[POST] Extracted sessionId from query: ${sessionId}`);
    if (!sessionId) {
        console.error('No session ID provided in query string');
        res.status(400).json({ error: 'Missing sessionId parameter' });
        return;
    }
    const transport = transports[sessionId];
    if (!transport) {
        console.error(`[POST] No active transport found for session ID: ${sessionId}`);
        console.log(`[POST] Current transports:`, Object.keys(transports));
        res.status(404).json({ error: 'Session not found' });
        return;
    }
    try {
        // Handle the POST message with the transport
        console.log(`[POST] Handling message for sessionId: ${sessionId}`);
        await transport.handlePostMessage(req, res, req.body);
        console.log(`[POST] Message handled for sessionId: ${sessionId}`);
    }
    catch (error) {
        console.error('Error handling request:', error);
        if (!res.headersSent) {
            res.status(500).json({ error: 'Error handling request' });
        }
    }
});
// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// Start the server
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
    console.log(`Simple SSE Server (deprecated protocol version 2024-11-05) listening on port ${PORT}`);
});
// Handle server shutdown gracefully
const shutdown = async () => {
    console.log('Shutting down server...');
    // Close all active transports to properly clean up resources
    for (const sessionId in transports) {
        try {
            console.log(`Closing transport for session ${sessionId}`);
            await transports[sessionId].close();
            delete transports[sessionId];
        }
        catch (error) {
            console.error(`Error closing transport for session ${sessionId}:`, error);
        }
    }
    // Close the HTTP server
    server.close(() => {
        console.log('Server shutdown complete');
        process.exit(0);
    });
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
//# sourceMappingURL=app.js.map