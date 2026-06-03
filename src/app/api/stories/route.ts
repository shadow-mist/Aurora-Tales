import { db } from "@/db/connection";
import { storiesTable } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, title, story, genre, keywords, length } = body;

    const missing = ["userId", "title", "story", "genre", "keywords"].filter(
      (k) => body[k] === undefined || body[k] === null || body[k] === "",
    );
    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missing.join(", ")}` },
        { status: 400 },
      );
    }

    const [saved] = await db
      .insert(storiesTable)
      .values({ userId, title, story, genre, keywords, length: length ?? "medium" })
      .returning({ id: storiesTable.id });

    return NextResponse.json({ id: saved.id }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/stories]", err);
    return NextResponse.json({ error: "Failed to save story" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");

  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  try {
    const stories = await db
      .select({
        id: storiesTable.id,
        title: storiesTable.title,
        genre: storiesTable.genre,
        keywords: storiesTable.keywords,
        length: storiesTable.length,
        createdAt: storiesTable.createdAt,
      })
      .from(storiesTable)
      .where(eq(storiesTable.userId, userId))
      .orderBy(desc(storiesTable.createdAt));

    return NextResponse.json(stories);
  } catch (err) {
    console.error("[GET /api/stories]", err);
    return NextResponse.json({ error: "Failed to fetch stories" }, { status: 500 });
  }
}
