"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Sparkles, X } from "lucide-react";
import { GuideHelpLink } from "@/components/GuideHelpLink";
import { CLAUDE_DOWNLOAD_URL, claudeStatus, installClaudeExtension, openClaudeApp, type ClaudeStatus } from "@/lib/claudeConnect";
import { t } from "@/lib/i18n";

/**
 * Connect Claude (build 141): the button in the top row and its small window. Claude designs from the Claude app and
 * works on the design open here; this only sets the connection up and says whether it stands.
 */
export function ClaudeConnect() {
  const [status, setStatus] = useState<ClaudeStatus | null>(null);
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState(false);
  const [failed, setFailed] = useState("");
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState({ top: 48, right: 16 });
  // In the page itself, so the docked Shapes panel does not lie over it.
  useLayoutEffect(() => {
    if (!open) return;
    const put = () => {
      const box = rootRef.current?.getBoundingClientRect();
      if (box) setPlace({ top: box.bottom + 8, right: Math.max(12, Math.min(window.innerWidth - box.right, window.innerWidth - 352)) });
    };
    put();
    window.addEventListener("resize", put);
    return () => window.removeEventListener("resize", put);
  }, [open]);

  const refresh = useCallback(() => void claudeStatus().then(setStatus), []);
  // Quick while its window is open, so "Connected" shows as soon as Claude is there; otherwise now and then.
  useEffect(() => {
    refresh();
    const timer = window.setInterval(() => { if (!document.hidden) refresh(); }, open ? 2000 : 20000);
    return () => window.clearInterval(timer);
  }, [open, refresh]);
  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node) && !windowRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  if (!status?.bundle) return null;
  const connected = status.connected;
  const act = async (action: () => Promise<{ opened: boolean }>, message: string) => {
    setFailed("");
    const { opened } = await action().catch(() => ({ opened: false }));
    if (!opened) setFailed(message);
    else setAsked(true);
  };
  return (
    <div className="claude-connect" ref={rootRef}>
      <button
        type="button"
        className={`claude-connect-button ${connected ? "is-connected" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-layerling-tool="connect-claude"
        title={t(connected ? "claude.connectedHint" : "claude.connectHint")}
        onClick={() => setOpen((shown) => !shown)}
      >
        {connected ? <span className="claude-connect-dot" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
        {t(connected ? "claude.name" : "claude.connect")}
      </button>
      {open ? createPortal(
        <div className="claude-connect-window" ref={windowRef} style={place} role="dialog" aria-label={t("claude.title")}>
          <header>
            <strong>{t("claude.title")}</strong>
            <GuideHelpLink chapter="ai" />
            <button type="button" aria-label={t("claude.close")} onClick={() => setOpen(false)}><X aria-hidden="true" /></button>
          </header>
          {connected ? (
            <>
              <p className="claude-connect-state"><Check aria-hidden="true" />{t("claude.connected")}</p>
              <p>{t("claude.connectedBody")}</p>
              <p className="claude-connect-example">{t("claude.example")}</p>
              <button type="button" className="claude-connect-main" onClick={() => void act(openClaudeApp, t("claude.openFailed"))}>{t("claude.open")}</button>
            </>
          ) : (
            <>
              <p>{t("claude.intro")}</p>
              <ol>
                <li>
                  {t("claude.stepApp")} <a href={CLAUDE_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer">{t("claude.getApp")}</a>
                  {status.app === true ? <Check className="claude-connect-done" aria-label={t("claude.found")} /> : null}
                </li>
                <li>
                  {t("claude.stepInstall")}
                  {status.extension ? <Check className="claude-connect-done" aria-label={t("claude.added")} /> : null}
                </li>
                <li>{t("claude.stepAsk")} <span className="claude-connect-example">{t("claude.example")}</span></li>
              </ol>
              <button type="button" className="claude-connect-main" onClick={() => void act(installClaudeExtension, t("claude.installFailed"))}>{t(status.extension ? "claude.addAgain" : "claude.add")}</button>
              {status.extension ? <button type="button" className="claude-connect-second" onClick={() => void act(openClaudeApp, t("claude.openFailed"))}>{t("claude.open")}</button> : null}
              {asked && !failed ? <p className="claude-connect-note">{t("claude.waiting")}</p> : null}
            </>
          )}
          {failed ? <p className="claude-connect-error" role="alert">{failed}</p> : null}
          <details>
            <summary>{t("claude.codeTitle")}</summary>
            <p>{t("claude.codeBody")}</p>
            <pre>{status.code}</pre>
            <button
              type="button"
              className="claude-connect-second"
              onClick={() => void navigator.clipboard.writeText(status.code).then(() => setCopied(true)).catch(() => undefined)}
            >
              <Copy aria-hidden="true" />{t(copied ? "claude.copied" : "claude.copy")}
            </button>
          </details>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
