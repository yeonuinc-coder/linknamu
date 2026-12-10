import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { dbName, getMongoClient } from "@/lib/mongodb";

const knownIds = new Set(links.map((link) => link.id));

export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  if (typeof id !== "string" || !knownIds.has(id)) {
    return NextResponse.json({ error: "unknown link" }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    // MONGODB_URI가 없으면 집계를 건너뜁니다 (로컬 개발용).
    return NextResponse.json({ ok: true, recorded: false });
  }

  try {
    const client = await clientPromise;
    await client
      .db(dbName)
      .collection("clicks")
      .updateOne(
        { linkId: id },
        { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
        { upsert: true },
      );
    return NextResponse.json({ ok: true, recorded: true });
  } catch (error) {
    console.error("[click] failed to record", error);
    return NextResponse.json({ error: "db error" }, { status: 500 });
  }
}
