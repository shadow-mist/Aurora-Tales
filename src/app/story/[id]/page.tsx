import StoryContent from "@/components/StoryContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { db } from "@/db/connection";
import { storiesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const [story] = await db
    .select({ title: storiesTable.title })
    .from(storiesTable)
    .where(eq(storiesTable.id, id))
    .limit(1);

  return {
    title: story ? `${story.title} — Aurora Tales` : "Aurora Tales",
  };
}

export default async function PublicStoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [story] = await db
    .select()
    .from(storiesTable)
    .where(eq(storiesTable.id, id))
    .limit(1);

  if (!story) notFound();

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(story.createdAt));

  const readingTime = `${Math.max(1, Math.round(story.story.trim().split(/\s+/).length / 200))} min read`;

  return (
    <div className="mt-10 flex w-[90%] flex-col gap-8 pb-20 lg:w-[52%]">
      <div className="flex flex-col gap-3 border-b border-stone-800 pb-6">
        <div className="flex items-center gap-2">
          <Badge className="border-amber-500/30 bg-amber-500/20 text-amber-400">
            {story.genre}
          </Badge>
          <Badge variant="outline" className="border-stone-700 text-stone-500 capitalize">
            {story.length}
          </Badge>
        </div>
        <h1 className="font-serif text-4xl font-bold leading-tight text-stone-100">
          {story.title}
        </h1>
        <p className="text-sm text-stone-500">{story.keywords.join(" · ")}</p>
        <div className="flex items-center gap-3 text-xs text-stone-600">
          <span>{formattedDate}</span>
          <span>·</span>
          <span>{readingTime}</span>
        </div>
      </div>

      <StoryContent content={story.story} />

      <div className="flex flex-col items-center gap-4 border-t border-stone-800 pt-10 text-center">
        <p className="font-serif text-lg text-stone-400">
          Want to write your own story?
        </p>
        <Button asChild className="bg-amber-500 font-semibold text-stone-950 hover:bg-amber-400">
          <Link href="/generate">Create a Story →</Link>
        </Button>
      </div>
    </div>
  );
}
