"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

// 클릭 수는 늘기만 하므로, 응답이 뒤바뀌어 도착해도 큰 값이 최신 값이다
function mergeCounts(current: Counts, incoming: Counts): Counts {
  const merged = { ...current };
  for (const [id, count] of Object.entries(incoming)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadCounts() {
      try {
        const res = await fetch("/api/clicks", { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const loaded: Counts = await res.json();
        setCounts((current) => mergeCounts(current, loaded));
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("클릭 수 조회 실패:", error);
        }
      }
    }

    loadCounts();
    return () => controller.abort();
  }, []);

  async function recordClick(id: string) {
    try {
      // keepalive: 링크로 이동하면서 페이지가 닫혀도 요청을 끝까지 보낸다
      const res = await fetch(`/api/clicks/${id}`, {
        method: "POST",
        keepalive: true,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { count }: { count: number } = await res.json();
      setCounts((current) => mergeCounts(current, { [id]: count }));
    } catch (error) {
      console.error("클릭 수 저장 실패:", error);
    }
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onOpen={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
