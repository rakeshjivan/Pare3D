/**
 * Pare 3D (build 141): Connect Claude. The desktop app's own server hands the Claude app an extension and tells
 * whether Claude is connected (mac/ai/ai.mjs); this file is the page's side of that. A plain browser has none of it.
 */

export type ClaudeStatus = {
  /** The Claude app is on this computer; null where that cannot be told. */
  app: boolean | null;
  extension: boolean;
  connected: boolean;
  /** This copy of Pare 3D carries the extension. */
  bundle: boolean;
  /** The line that adds Pare 3D to Claude Code. */
  code: string;
};

export const CLAUDE_DOWNLOAD_URL = "https://claude.com/download";
const HEADERS = { "content-type": "application/json", "x-pare3d-send": "1" };

/** The desktop app serves Pare 3D from this computer; the web version never has the connection. */
export function inDesktopApp() {
  return typeof window !== "undefined" && ["localhost", "127.0.0.1"].includes(window.location.hostname);
}

/** Null when this app's server knows nothing of Claude (the web version, or an app older than build 141). */
export async function claudeStatus(): Promise<ClaudeStatus | null> {
  if (!inDesktopApp()) return null;
  try {
    const response = await fetch("/__ai/status", { cache: "no-store" });
    if (!response.ok) return null;
    const value = (await response.json()) as { ok?: boolean; claude?: ClaudeStatus };
    return value?.ok && value.claude ? value.claude : null;
  } catch {
    return null;
  }
}

async function post(path: string): Promise<{ opened: boolean }> {
  const response = await fetch(`/__ai/claude/${path}`, { method: "POST", headers: HEADERS, body: "{}" });
  if (!response.ok) return { opened: false };
  return (await response.json()) as { opened: boolean };
}

/** Opens the extension in the Claude app, which asks to install it. */
export const installClaudeExtension = () => post("install");
export const openClaudeApp = () => post("open");
