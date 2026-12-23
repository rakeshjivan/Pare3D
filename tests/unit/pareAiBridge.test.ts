import { createServer, type Server } from "node:http";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { clientConnected, handleBridge } from "../../mac/ai/bridge.mjs";
import { SERVER_FILES } from "../../mac/ai/ai.mjs";
import { unzipSync, strFromU8 } from "fflate";
import { claudeExtension } from "../../scripts/build-claude-extension.mjs";
import { tools as everyTool } from "../../scripts/layerling-mcp-tools.mjs";
import { pareTools, resolvePareCall } from "../../scripts/pare-mcp-tools.mjs";
import { LEFT_OUT_KINDS, pareLibraryShapes } from "@/lib/editorShared";

let server: Server;
let base = "";

beforeAll(async () => {
  server = createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (!(await handleBridge(req, res, url))) res.writeHead(404).end();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  base = `http://127.0.0.1:${typeof address === "object" && address ? address.port : 0}/api/layerling-mcp`;
});

afterAll(() => {
  server.close();
});

const post = (body: unknown) => fetch(base, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then((response) => response.json());

describe("the desktop app's editor bridge for AI design (build 126)", () => {
  it("tells the editor to connect", async () => {
    expect(await fetch(`${base}?status=1`).then((response) => response.json())).toEqual({ remote: true, app: true });
  });

  it("hands a command to the open editor and returns its result", async () => {
    await post({ type: "heartbeat", editor: { editorId: "e1", editorNumber: 1, projectName: "Test" } });
    const command = post({ type: "command", action: "get_scene", params: {}, timeoutMs: 5000 });
    const polled = await post({ type: "poll", editorId: "e1" });
    expect(polled.command.action).toBe("get_scene");
    await post({ type: "result", editorId: "e1", result: { commandId: polled.command.id, ok: true, data: { shapeCount: 0 } } });
    expect(await command).toMatchObject({ ok: true, data: { shapeCount: 0 } });
  });

  it("knows when Claude is connected", async () => {
    expect(clientConnected()).toBe(false);
    await post({ type: "client" });
    expect(clientConnected()).toBe(true);
  });

  it("frees a waiting poll when the page says it is going away", async () => {
    await post({ type: "heartbeat", editor: { editorId: "e2", editorNumber: 2, projectName: "Other" } });
    const polled = post({ type: "poll", editorId: "e2" });
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(await post({ type: "leave", editorId: "e2" })).toEqual({ ok: true });
    expect(await polled).toEqual({ command: null });
  });
});

describe("what Claude is given (build 141)", () => {
  const tools = pareTools(everyTool) as { name: string; description: string }[];

  it("is a compact tool set in Pare's own words that still reaches every editor tool", () => {
    const names = tools.map((tool) => tool.name);
    expect(names).toContain("pare_create_shape");
    expect(names).toContain("pare_use_tool");
    expect(names.every((name) => name.startsWith("pare_"))).toBe(true);
    expect(JSON.stringify(tools)).not.toMatch(/layerling/i);
    expect(JSON.stringify(tools).length).toBeLessThan(120_000);
  });

  it("does not offer the kinds Pare leaves out", () => {
    const create = JSON.stringify(tools.find((tool) => tool.name === "pare_create_shape"));
    for (const kind of LEFT_OUT_KINDS) expect(create).not.toContain(`"${kind}"`);
    expect(pareLibraryShapes.some((shape) => LEFT_OUT_KINDS.has(shape.kind))).toBe(false);
    expect(pareLibraryShapes.length).toBeGreaterThan(40);
    expect(() => resolvePareCall(everyTool, "pare_create_shape", { kind: "brick" })).toThrow(/no shape of the kind brick/);
  });

  it("is packed as an extension with its manifest and server", async () => {
    const files = unzipSync(await claudeExtension(141));
    const manifest = JSON.parse(strFromU8(files["manifest.json"]));
    expect(manifest.version).toBe("1.141.0");
    expect(files[manifest.server.entry_point]).toBeTruthy();
    for (const name of SERVER_FILES) expect(files[`server/${name}`]).toBeTruthy();
  });
});
