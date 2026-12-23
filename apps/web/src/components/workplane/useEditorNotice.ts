import { useCallback, useEffect, useRef, useState } from "react";
import { rememberBugReportEvent, type BugReportEvent } from "@/lib/bugReport";
import { NOTICE_AFTER_HOVER_MS, noticeDurationMs } from "@/lib/noticeTiming";

/** The button a message carries; `also` is a second, lesser one beside it (the way to the guide next to "Simplify now"). */
export type NoticeAction = { label: string; run: () => void; also?: { label: string; run: () => void } };

/**
 * Die Statuszeile in der Fusszeile. Eine Bestaetigung - „Gewinde
 * hinzugefuegt" - hat nach ein paar Sekunden ihren Zweck erfuellt und macht
 * wieder Platz. Alles, was etwas von einem will oder schiefgegangen ist,
 * bleibt stehen, bis es abgeloest wird: Eine Aufforderung, die sich von
 * selbst zurueckzieht, ist keine.
 */
export function useEditorNotice() {
  // Leer heisst Ruhe: Dann steht kein Fenster auf der Arbeitsflaeche. Ein
  // „Bereit" braucht niemand zu lesen - dass nichts los ist, sieht man.
  const [notice, setNoticeText] = useState("");
  // A message may carry one button, for what the person can do about it right away (#489).
  const [noticeAction, setNoticeAction] = useState<NoticeAction | null>(null);
  // When the message came (performance.now()), so the editor can tell one that reports a change just made.
  const [noticeAt, setNoticeAt] = useState(0);
  // An ordinary message goes after a few seconds and carries no button of its own: a confirmation, which can be switched off (#1708).
  const [noticeOrdinary, setNoticeOrdinary] = useState(true);
  const noticeTimerRef = useRef<number | null>(null);
  const stayRef = useRef(false);
  // Fuer den Fehlerbericht: die letzten Meldungen dieser Sitzung.
  const reportNoticesRef = useRef<BugReportEvent[]>([]);

  // Fork (build 141): while Claude works, its steps and mistakes are its own business; only what matters to the person
  // (long work, a design that was not saved) still shows.
  const quietRef = useRef(false);
  const quietTimerRef = useRef<number | null>(null);
  const quietNotices = useCallback((quiet: boolean) => {
    if (quietTimerRef.current !== null) window.clearTimeout(quietTimerRef.current);
    quietTimerRef.current = null;
    if (quiet) quietRef.current = true;
    // What a step sets off arrives a moment after it.
    else quietTimerRef.current = window.setTimeout(() => { quietRef.current = false; }, 400);
  }, []);

  const clearLater = useCallback((ms: number) => {
    if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      noticeTimerRef.current = null;
      setNoticeText("");
      setNoticeAction(null);
    }, ms);
  }, []);
  // "stay": the message stays until the next one or the close button - for work that runs long and for what went wrong (#286).
  const setNotice = useCallback((message: string, patient: boolean | "stay" = false, action: NoticeAction | null = null) => {
    reportNoticesRef.current = rememberBugReportEvent(reportNoticesRef.current, message);
    if (quietRef.current && patient === false && action === null) {
      // It replaces the "working on it" line, which has nothing left to say.
      if (!stayRef.current) setNoticeText("");
      return;
    }
    setNoticeText(message);
    setNoticeAction(action);
    setNoticeAt(performance.now());
    setNoticeOrdinary(patient === false && action === null);
    stayRef.current = patient === "stay";
    if (patient === "stay") {
      if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
      return;
    }
    clearLater(noticeDurationMs(message, patient));
  }, [clearLater]);
  // A message stays while the pointer rests on it, and goes a few seconds after it leaves (#422).
  const holdNotice = useCallback(() => {
    if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = null;
  }, []);
  const releaseNotice = useCallback(() => {
    if (stayRef.current) return;
    clearLater(NOTICE_AFTER_HOVER_MS);
  }, [clearLater]);
  const dismissNotice = useCallback(() => {
    stayRef.current = false;
    holdNotice();
    setNoticeText("");
    setNoticeAction(null);
  }, [holdNotice]);

  useEffect(() => () => {
    if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
  }, []);

  return { notice, noticeAction, noticeAt, noticeOrdinary, setNotice, holdNotice, releaseNotice, dismissNotice, quietNotices, reportNoticesRef };
}
