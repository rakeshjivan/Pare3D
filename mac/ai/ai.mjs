// Pare 3D (build 141): Connect Claude, in the app's own server.
//
// Claude designs from the Claude app, on the person's own Claude plan: Pare 3D hands the app a small extension
// (claude/pare-3d.mcpb, an MCP bundle), the person presses Install there, and Claude then drives the open editor
// through the bridge (bridge.mjs). Pare 3D never sees the account, a password or a key.
//
// Loaded by serve.mjs from the app files (_pare-ai/), so an update brings a newer copy.

/** Which serve.mjs this module fits; serve.mjs loads an updated copy (from the app files) only if it matches. */
export const AI_PROTOCOL = 1;

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { homedir, platform } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { clientConnected, listEditors } from "./bridge.mjs";

const here = dirname(fileURLToPath(import.meta.url));
/** What the extension runs; kept in the data folder so an update of Pare 3D reaches an extension installed earlier. */
export const SERVER_FILES = [
  "layerling-mcp-server.mjs", "layerling-mcp-tools.mjs", "layerling-mcp-shape-settings.mjs", "layerling-mcp-open.mjs",
  "layerling-mcp-notes-wait.mjs", "layerling-mcp-files.mjs", "pare-mcp-tools.mjs",
];
const BUNDLE = "pare-3d.mcpb";

let dataDir = "";
let ready = Promise.resolve();

export function configureAi({ dataDirectory, port }) {
  dataDir = join(dataDirectory, "claude");
  ready = keepServerFiles(port).catch(() => {});
}

async function keepServerFiles(port) {
  const folder = join(dataDir, "server");
  await mkdir(folder, { recursive: true });
  const source = existsSync(join(here, SERVER_FILES[0])) ? here : join(here, "..", "..", "scripts");
  for (const name of SERVER_FILES) await copyFile(join(source, name), join(folder, name));
  if (existsSync(join(here, "claude", "index.mjs"))) await copyFile(join(here, "claude", "index.mjs"), join(folder, "index.mjs"));
  const build = Number(await readFile(join(here, "..", "pare-build.txt"), "utf8").catch(() => "0")) || 0;
  await writeFile(join(dataDir, "server.json"), JSON.stringify({ port, build }));
}

function run(command, args) {
  return new Promise((resolve) => {
    try {
      const child = spawn(command, args, { stdio: "ignore", windowsHide: true });
      child.on("error", () => resolve(false));
      child.on("exit", (code) => resolve(code === 0));
    } catch {
      resolve(false);
    }
  });
}

/** Whether the Claude app is on this computer; null where that cannot be told (Windows keeps it in several places). */
function claudeApp() {
  if (platform() === "darwin") return ["/Applications/Claude.app", join(homedir(), "Applications", "Claude.app")].some((path) => existsSync(path));
  if (platform() === "win32") return existsSync(join(process.env.LOCALAPPDATA || "", "AnthropicClaude")) ? true : null;
  return false;
}

/** Whether the extension is in the Claude app: its folder there carries the extension's name. */
async function extensionInstalled() {
  const folder = platform() === "darwin"
    ? join(homedir(), "Library", "Application Support", "Claude", "Claude Extensions")
    : platform() === "win32" ? join(process.env.APPDATA || "", "Claude", "Claude Extensions") : "";
  if (!folder) return false;
  try {
    return (await readdir(folder)).some((name) => name.toLowerCase().includes("pare-3d"));
  } catch {
    return false;
  }
}

/** The line that adds Pare 3D to Claude Code: this app's own runtime, so nothing needs installing. */
function claudeCodeCommand() {
  const quote = (text) => (platform() === "win32" ? `"${text}"` : `'${text.replace(/'/g, "'\\''")}'`);
  return `claude mcp add --scope user pare-3d -- ${quote(process.execPath)} ${quote(join(dataDir, "server", "index.mjs"))}`;
}

async function status() {
  return {
    ok: true,
    features: ["claude"],
    editors: listEditors().length,
    claude: { app: claudeApp(), extension: await extensionInstalled(), connected: clientConnected(), bundle: existsSync(join(here, "claude", BUNDLE)), code: claudeCodeCommand() },
  };
}

/** Opens the extension in the Claude app, which asks to install it. */
async function install() {
  await ready;
  const source = join(here, "claude", BUNDLE);
  if (!existsSync(source)) return { opened: false };
  await mkdir(dataDir, { recursive: true });
  const file = join(dataDir, "Pare 3D.mcpb");
  await copyFile(source, file);
  if (platform() === "darwin") return { opened: (await run("/usr/bin/open", ["-a", "Claude", file])) || (await run("/usr/bin/open", [file])), file };
  if (platform() === "win32") return { opened: await run("cmd.exe", ["/c", "start", "", file]), file };
  return { opened: false, file };
}

async function openClaude() {
  if (platform() === "darwin") return { opened: await run("/usr/bin/open", ["-a", "Claude"]) };
  if (platform() === "win32") return { opened: await run("cmd.exe", ["/c", "start", "", "claude://"]) };
  return { opened: false };
}

function send(res, code, body) {
  res.writeHead(code, { "content-type": "application/json", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}

/** Answers /__ai/… (serve.mjs lets only the app's own page post). */
export async function handleAi(req, res, url) {
  const path = url.pathname.slice("/__ai".length) || "/";
  try {
    if (path === "/" || path === "/status") send(res, 200, await status());
    else if (req.method !== "POST") send(res, 405, { error: "POST only" });
    else if (path === "/claude/install") send(res, 200, await install());
    else if (path === "/claude/open") send(res, 200, await openClaude());
    else send(res, 404, { error: "Unknown request." });
  } catch (error) {
    send(res, 500, { error: error instanceof Error ? error.message : String(error) });
  }
  return true;
}
