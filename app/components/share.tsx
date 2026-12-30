"use client";

import { Check, Link2, Mail, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { attribution } from "../attribution";
import { sharePath } from "../content";
import { track } from "./analytics";

export function Share({ resourceId, title }: { resourceId: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  function getLink() {
    const current = new URL(window.location.href);
    const path = sharePath(resourceId, attribution(current).page?.braider_id);
    return { current, url: new URL(path, current.origin).href };
  }

  // Opens a message the visitor can address and send themselves.
  function write(action: "text_started" | "email_started") {
    const { current, url } = getLink();
    const body = encodeURIComponent(`I thought you might find this helpful: ${title}\n\n${url}`);
    track(action, resourceId, current);
    window.location.href = action === "text_started"
      ? `sms:?&body=${body}`
      : `mailto:?subject=${encodeURIComponent(title)}&body=${body}`;
  }

  async function copy() {
    const { current, url } = getLink();
    try {
      await navigator.clipboard.writeText(url);
      track("link_copied", resourceId, current);
      setManualLink("");
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setManualLink(url);
    }
  }

  return (
    <div className="share" role="group" aria-label={`Share ${title}`}>
      {/* Hidden on computers, where many visitors have no app for texting. */}
      <button className="share-button share-text" type="button" onClick={() => write("text_started")}>
        <MessageCircle size={18} /> Text
      </button>
      <button className="share-button" type="button" onClick={() => write("email_started")}>
        <Mail size={18} /> Email
      </button>
      <button className="share-button" type="button" onClick={copy}>
        {copied ? <Check size={18} /> : <Link2 size={18} />}
        <span aria-live="polite">{copied ? "Copied!" : "Copy link"}</span>
      </button>
      {manualLink && (
        <label className="manual-link">
          Select and copy this link
          <input readOnly value={manualLink} onFocus={(event) => event.target.select()} />
        </label>
      )}
    </div>
  );
}
