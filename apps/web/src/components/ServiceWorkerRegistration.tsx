"use client";

import { useEffect } from "react";
import { withBase } from "@/lib/basePath";
import { offlineAvailable } from "@/lib/offlineSupport";

/** Pare 3D: the offline copy is stored quietly, without a card saying so. */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (!offlineAvailable()) return;
    navigator.serviceWorker.register(withBase("/sw.js"), { scope: withBase("/") }).catch(() => {
      // Without it the app works exactly as before, just not offline.
    });
  }, []);
  return null;
}
