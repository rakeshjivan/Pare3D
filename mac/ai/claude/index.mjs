// Pare 3D for Claude (build 141): what the Claude app runs. The tools come from the copy Pare 3D keeps in its data
// folder, so an update of Pare 3D updates them too; the copy in this extension is the fallback.
import { existsSync, readFileSync } from "node:fs";
import { homedir, platform } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = platform() === "win32"
  ? join(process.env.LOCALAPPDATA || join(homedir(), "AppData", "Local"), "Pare 3D")
  : platform() === "darwin"
    ? join(homedir(), "Library", "Application Support", "Pare 3D")
    : join(homedir(), ".pare3d");
const kept = join(data, "claude", "server");

let port = 47177;
let build = 0;
try {
  const info = JSON.parse(readFileSync(join(data, "claude", "server.json"), "utf8"));
  if (Number.isInteger(info.port) && info.port > 0 && info.port < 65536) port = info.port;
  build = Number(info.build) || 0;
} catch {
  // Pare 3D has not run yet: its usual port.
}
process.env.PARE_MCP = "1";
process.env.PARE_BUILD = String(build || 1);
process.env.LAYERLING_URL ||= `http://127.0.0.1:${port}`;
process.env.LAYERLING_MCP_OPEN_EDITOR = "0";

const names = [join(kept, "layerling-mcp-server.mjs"), join(here, "layerling-mcp-server.mjs"), join(here, "..", "..", "..", "scripts", "layerling-mcp-server.mjs")];
await import(pathToFileURL(names.find((path) => existsSync(path))).href);
