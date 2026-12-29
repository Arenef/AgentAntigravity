#!/usr/bin/env node
const readline = require("node:readline");
const { initCompanionService } = require("./service/companion.service");
const { initScheduleService } = require("./service/schedule.service");
const mcpRoutes = require("./routes/mcp.routes");

const parseArgs = (argv) => {
  const opts = {};
  for (const arg of argv) {
    if (arg.startsWith("--plugin_root=")) opts.pluginRoot = arg.slice("--plugin_root=".length);
    else if (arg.startsWith("--data_dir=")) opts.dataDir = arg.slice("--data_dir=".length);
  }
  if (!opts.pluginRoot || !opts.dataDir) {
    throw new Error("Missing required --plugin_root or --data_dir");
  }
  return opts;
};

const { pluginRoot, dataDir } = parseArgs(process.argv.slice(2));
initCompanionService(pluginRoot);
initScheduleService(dataDir);

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const req = JSON.parse(trimmed);
    const resp = await mcpRoutes.dispatch(req);
    if (resp !== null) {
      process.stdout.write(JSON.stringify(resp) + "\n");
    }
  } catch (err) {
    console.error("Error in server dispatch:", err?.message || err);
  }
});

