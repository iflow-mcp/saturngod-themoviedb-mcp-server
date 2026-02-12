import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { popularTool, now_playing_movie, movie_detail, cast_list, search_movie } from './tools.js';

/**
 * MCP Server using stdio transport
 */

async function main() {
  const server = new McpServer({
    name: 'themoviedb-mcp-server',
    version: '1.0.0',
  }, { capabilities: { logging: {} } });

  // Register tools
  popularTool(server);
  now_playing_movie(server);
  movie_detail(server);
  cast_list(server);
  search_movie(server);

  // Use stdio transport
  const transport = new StdioServerTransport();
  
  console.error('Starting MCP server with stdio transport...');
  await server.connect(transport);
  
  console.error('MCP server started successfully');
}

main().catch((error) => {
  console.error('Error starting MCP server:', error);
  process.exit(1);
});