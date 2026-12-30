"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { attribution } from "../attribution";

type Action = "view" | "link_copied" | "text_started" | "email_started" | "video_started" | "video_completed" | "resource_external_clicked";

// A reload starts a new anonymous visit. Nothing is written to cookies or browser storage.
let visit: string | undefined;

export function track(action: Action, resourceId?: string, url = new URL(window.location.href)) {
  const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (privacy.globalPrivacyControl || privacy.doNotTrack === "1" || !crypto.randomUUID) return;
  const { path, page, legacyId } = attribution(url);
  if (!page) return;
  visit ??= crypto.randomUUID();
  void fetch("/api/metrics", {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, path, legacyId, resourceId, visit }),
  }).catch(() => {
    // Analytics must never interrupt sharing, navigation or playback.
  });
}

export function Analytics() {
  const path = usePathname();
  const search = useSearchParams();
  const previous = useRef<string | null>(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const key = path + ":" + (attribution(url).legacyId ?? "");
    if (previous.current === key) return;
    previous.current = key;
    track("view", undefined, url);
  }, [path, search]);

  useEffect(() => {
    function onExit(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("a[data-resource-exit]")) {
        track("resource_external_clicked");
      }
    }
    document.addEventListener("click", onExit);
    return () => document.removeEventListener("click", onExit);
  }, []);
  return null;
}
