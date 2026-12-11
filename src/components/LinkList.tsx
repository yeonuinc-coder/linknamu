"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import { LinkCard } from "@/components/LinkCard";

export function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모든 링크를 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Record<string, number> } | null) => {
        if (cancelled || !data?.counts) return;
        // 받아 온 값을 기준으로 삼습니다. 그 사이 화면에서만 올린 +1은 서버 값으로 맞춰집니다.
        setCounts(data.counts);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(id: string) {
    // 서버 응답을 기다리지 않고 화면의 숫자를 바로 1 올립니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <ul className="mt-10 flex flex-col gap-4">
      {links.map((link, index) => (
        <li
          key={link.id}
          className="animate-fade-up"
          style={{ animationDelay: `${120 + index * 70}ms` }}
        >
          <LinkCard link={link} count={counts[link.id] ?? 0} onClick={() => handleClick(link.id)} />
        </li>
      ))}
    </ul>
  );
}
