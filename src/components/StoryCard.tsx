import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";

type StoryCardProps = {
  id: string;
  title: string;
  genre: string;
  keywords: string[];
  length: "short" | "medium" | "long";
  createdAt: string;
};

const StoryCard = ({ id, title, genre, keywords, length, createdAt }: StoryCardProps) => {
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(createdAt));

  const wordEstimate = length === "short" ? 500 : length === "medium" ? 1000 : 2000;
  const readingTime = `${Math.round(wordEstimate / 200)} min read`;

  return (
    <Card className="flex flex-col justify-between border-stone-800 bg-stone-900 transition-colors hover:border-stone-700">
      <CardHeader className="gap-2 pb-2">
        <div className="flex items-center gap-2">
          <Badge className="border-amber-500/30 bg-amber-500/20 text-xs text-amber-400">
            {genre}
          </Badge>
          <Badge variant="outline" className="border-stone-700 text-xs text-stone-500 capitalize">
            {length}
          </Badge>
        </div>
        <CardTitle className="line-clamp-2 font-serif text-lg font-bold leading-snug text-stone-100">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="line-clamp-1 text-xs text-stone-600">{keywords.join(" · ")}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between pt-0">
        <div className="flex items-center gap-2 text-xs text-stone-600">
          <span>{formattedDate}</span>
          <span>·</span>
          <span>{readingTime}</span>
        </div>
        <Link
          href={`/library/${id}`}
          className="text-xs font-semibold text-amber-500 transition-colors hover:text-amber-400"
        >
          Read →
        </Link>
      </CardFooter>
    </Card>
  );
};

export default StoryCard;
