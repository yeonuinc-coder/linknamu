"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(id: string) {
  const body = JSON.stringify({ id });
  // sendBeacon은 페이지를 떠나는 중에도 요청이 전송되도록 보장합니다.
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/click", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } });
  }
}

export function LinkCard({
  link,
  count,
  onClick,
}: {
  link: LinkItem;
  /** 이 링크의 현재 클릭 수 */
  count: number;
  onClick?: () => void;
}) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(link.id);
        onClick?.();
      }}
      className="group flex min-h-[4.5rem] items-center gap-4 rounded-3xl border border-white/60 bg-white/40 p-3.5 pr-5 shadow-[0_8px_24px_-12px_rgba(124,58,237,0.25)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/55 hover:shadow-[0_12px_28px_-12px_rgba(124,58,237,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)] dark:hover:bg-white/[0.1]"
    >
      <span
        aria-hidden
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/60 text-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:bg-white/10 dark:shadow-none"
      >
        {link.icon ?? "🔗"}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-semibold">{link.title}</span>
        {link.description && (
          <span className="truncate text-sm text-slate-500 dark:text-slate-400">{link.description}</span>
        )}
      </span>
      <span
        aria-label={`클릭 ${count.toLocaleString("ko-KR")}회`}
        className="shrink-0 text-xs tabular-nums text-slate-500 dark:text-slate-400"
      >
        {count.toLocaleString("ko-KR")}회
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-500 dark:group-hover:text-violet-300"
      >
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  );
}
