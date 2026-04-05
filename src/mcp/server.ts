import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import * as fs from "fs-extra";
import * as path from "path";

const server = new Server(
  {
    name: "omw-server",
    version: "0.1.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/**
 * Tool: get_omw_module
 * Retrieves the content of a specific OMW module (e.g. 'core/verification')
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_omw_module",
        description: "Fetch a specific OMW workflow module or rule set.",
        inputSchema: {
          type: "object",
          properties: {
            moduleName: { type: "string", description: "Path to module, e.g., 'core/verification'" },
          },
          required: ["moduleName"],
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "get_omw_module") {
    const moduleName = (request.params.arguments as any).moduleName;
    const filePath = path.join(process.cwd(), "modules", `${moduleName}.cursorrules`);

    if (fs.existsSync(filePath)) {
      const content = await fs.readFile(filePath, "utf-8");
      return {
        content: [{ type: "text", text: content }],
      };
    } else {
      return {
        content: [{ type: "text", text: `Module ${moduleName} not found.` }],
        isError: true,
      };
    }
  }

  throw new Error("Tool not found");
});

const transport = new StdioServerTransport();
server.connect(transport).catch(console.error);
console.log("OMW MCP Server running via STDIO");
