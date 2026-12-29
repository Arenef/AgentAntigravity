const companionRoutes = require("./companion.routes");
const scheduleRoutes = require("./schedule.routes");
const { APP_URI } = require("../service/companion.service");

const allTools = [...companionRoutes.tools, ...scheduleRoutes.tools];
const toolRouteMap = {
  ...companionRoutes.routes,
  ...scheduleRoutes.routes,
};

const dispatch = async (req) => {
  const { id, method, params = {} } = req;

  if (method === "notifications/initialized") return null;

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: String(params.protocolVersion || "2025-06-18"),
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: { name: "pink", version: "0.2.0" },
      },
    };
  }

  if (method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: allTools } };
  }

  if (method === "tools/call") {
    const handler = toolRouteMap[params.name];
    if (!handler) {
      return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${params.name}` } };
    }
    const result = await handler(params.arguments || {});
    return { jsonrpc: "2.0", id, result };
  }

  if (method === "resources/list") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        resources: [{ uri: APP_URI, name: "Pink UI", mimeType: "text/html;profile=mcp-app" }],
      },
    };
  }

  if (method === "resources/read") {
    if (params.uri !== APP_URI) {
      return { jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown resource: ${params.uri}` } };
    }
    const result = await companionRoutes.readAppResource();
    return { jsonrpc: "2.0", id, result };
  }

  if (id !== undefined && id !== null) {
    return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  }
  return null;
};

module.exports = { dispatch };
