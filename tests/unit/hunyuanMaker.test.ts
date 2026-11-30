import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Build 139: Hunyuan3D 2.1 as the second free mesh maker, next to TRELLIS.2.
const home = mkdtempSync(join(tmpdir(), "pare-hunyuan-"));
const previousHome = process.env.HOME;
let server: Server;
let base = "";

function fakeHunyuan(withWeights: boolean) {
  const folder = join(home, "hunyuan3d-2.1-mac");
  mkdirSync(join(folder, "venv", "bin"), { recursive: true });
  mkdirSync(join(folder, "Hunyuan3D-2.1", "hy3dshape"), { recursive: true });
  writeFileSync(join(folder, "backend.py"), "");
  try {
    symlinkSync(execFileSync("which", ["python3"]).toString().trim(), join(folder, "venv", "bin", "python"));
  } catch {
    // Already there from an earlier test.
  }
  if (withWeights) mkdirSync(join(folder, "weights", "Hunyuan3D-2.1", "hunyuan3d-dit-v2-1"), { recursive: true });
}

beforeAll(async () => {
  process.env.HOME = home;
  const { configureAi, handleAi } = await import("../../mac/ai/ai.mjs");
  configureAi({ dataDirectory: join(home, ".pare3d"), port: 0 });
  server = createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (!(await handleAi(req, res, url))) res.writeHead(404).end();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  base = `http://127.0.0.1:${typeof address === "object" && address ? address.port : 0}/__ai`;
});

afterAll(() => {
  server?.close();
  process.env.HOME = previousHome;
});

const status = () => fetch(`${base}/status`).then((response) => response.json());

describe("Hunyuan3D as a second free mesh maker (build 139)", () => {
  it("is not ready until its model is downloaded", async () => {
    expect((await status()).meshMaker.makers).toEqual({ trellis: false, hunyuan: false });
    fakeHunyuan(false);
    expect((await status()).meshMaker.makers.hunyuan).toBe(false);
    fakeHunyuan(true);
    const ready = await status();
    expect(ready.meshMaker).toMatchObject({ installed: true, makers: { trellis: false, hunyuan: true } });
    expect(ready.features).toContain("mesh-makers");
  });

  it("ships its runner with the desktop apps and their updates", () => {
    expect(readFileSync("scripts/package-desktop.sh", "utf8")).toContain('"$ROOT/mac/ai/hunyuan.py"');
    expect(readFileSync("mac/ai/hunyuan.py", "utf8")).toContain("Hunyuan3DDiTFlowMatchingPipeline");
  });
});
