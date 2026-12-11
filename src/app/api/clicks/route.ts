import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { dbName, getMongoClient } from "@/lib/mongodb";

// 요청마다 최신 값을 읽도록 캐시하지 않습니다.
export const dynamic = "force-dynamic";

/** 모든 링크의 클릭 수를 한 번에 돌려줍니다: { counts: { [linkId]: number } } */
export async function GET() {
  // 기록이 없는 링크도 0으로 채워 둡니다.
  const counts: Record<string, number> = Object.fromEntries(links.map((link) => [link.id, 0]));

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return NextResponse.json({ counts, recorded: false });
  }

  try {
    const client = await clientPromise;
    const docs = await client
      .db(dbName)
      .collection<{ linkId: string; count: number }>("clicks")
      .find({ linkId: { $in: Object.keys(counts) } }, { projection: { _id: 0, linkId: 1, count: 1 } })
      .toArray();
    for (const doc of docs) counts[doc.linkId] = doc.count;
    return NextResponse.json({ counts, recorded: true });
  } catch (error) {
    console.error("[clicks] failed to read", error);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }
}
