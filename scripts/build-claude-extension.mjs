// Builds the extension the Claude app installs (an MCP bundle: a zip with manifest.json at its top).
//   node scripts/build-claude-extension.mjs <file.mcpb> [build number]
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strToU8, zipSync } from "fflate";
import { SERVER_FILES } from "../mac/ai/ai.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

export async function claudeExtension(build) {
  const manifest = JSON.parse((await readFile(join(root, "mac/ai/claude/manifest.json"), "utf8")).replace("__VERSION__", `1.${Number(build) || 0}.0`));
  // The spec has no word of its own for "the list is longer than this": tools are listed once the server runs.
  const files = { "manifest.json": strToU8(JSON.stringify(manifest, null, 2)), "icon.png": new Uint8Array(await readFile(join(root, "mac/ai/claude/icon.png"))) };
  files["server/index.mjs"] = new Uint8Array(await readFile(join(root, "mac/ai/claude/index.mjs")));
  for (const name of SERVER_FILES) files[`server/${name}`] = new Uint8Array(await readFile(join(root, "scripts", name)));
  return zipSync(files, { level: 9 });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [, , target, build] = process.argv;
  if (!target) throw new Error("Say where the extension goes.");
  await writeFile(target, await claudeExtension(build));
}
