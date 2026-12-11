"use client";

import { useState } from "react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    // 모바일에서는 기기의 공유 시트를, 그 밖에는 링크 복사를 사용합니다.
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if ((error as DOMException).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={share}
        aria-label="이 페이지 공유하기"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/40 text-slate-600 shadow-sm backdrop-blur-xl transition hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/[0.12]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
          <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
          <path d="M12 3v13" />
          <path d="m7 8 5-5 5 5" />
        </svg>
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute left-0 top-12 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs text-white shadow transition dark:bg-white dark:text-slate-900 ${
          copied ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
        }`}
      >
        {copied ? "링크를 복사했어요" : ""}
      </span>
    </div>
  );
}
