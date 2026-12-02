"use client";

import { useState } from "react";

export default function LessonShare({ concept }: { concept: string }) {
  const [copied, setCopied] = useState(false);
  const [manualUrl, setManualUrl] = useState("");

  async function copyLink() {
    const url = new URL("/study", window.location.origin);
    url.searchParams.set("concept", concept);
    setCopied(false);
    setManualUrl(url.href);

    try {
      await navigator.clipboard.writeText(url.href);
      setCopied(true);
      setManualUrl("");
    } catch {
      // The selected URL remains available if clipboard access is denied.
    }
  }

  return (
    <div className="lesson-share">
      <button type="button" onClick={copyLink}>复制讲解链接</button>
      <span className="sr-only" role="status">{copied ? "已复制讲解链接" : ""}</span>
      {copied && <span aria-hidden="true">已复制</span>}
      {manualUrl && (
        <input
          aria-label="手动复制讲解链接"
          type="url"
          readOnly
          value={manualUrl}
          onFocus={event => event.currentTarget.select()}
        />
      )}
    </div>
  );
}
