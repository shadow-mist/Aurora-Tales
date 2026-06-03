import StoryContent from "@/components/StoryContent";
import { Badge } from "@/components/ui/badge";
import { db } from "@/db/connection";
import { storiesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function LibraryStoryPage({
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
      <Link
        href="/library"
        className="self-start text-sm text-stone-500 transition-colors hover:text-amber-400"
      >
        ← Back to Library
      </Link>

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
    </div>
  );
}
