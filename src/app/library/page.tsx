"use client";

import StoryCard from "@/components/StoryCard";
import { Button } from "@/components/ui/button";
import { useOAuthContext } from "@/hooks/useOAuthContext";
import Link from "next/link";
import { useEffect, useState } from "react";

type Story = {
  id: string;
  title: string;
  genre: string;
  keywords: string[];
  length: "short" | "medium" | "long";
  createdAt: string;
};

const LibraryPage = () => {
  const { user, isLoading: authLoading, OAuthLogin } = useOAuthContext();
  const [stories, setStories] = useState<Story[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setIsLoading(false);
      return;
    }

    const fetchStories = async () => {
      try {
        const res = await fetch(`/api/stories?userId=${user.id}`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setStories(data);
      } catch {
        setError("Failed to load your library. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchStories();
  }, [user, authLoading]);

  if (authLoading || isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-serif text-lg italic text-stone-500">
          Loading your library…
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <p className="font-serif text-2xl font-bold text-stone-300">
          Your library awaits
        </p>
        <p className="max-w-sm text-sm text-stone-500">
          Sign in to save and revisit your generated stories.
        </p>
        <Button
          onClick={OAuthLogin}
          className="bg-amber-500 font-semibold text-stone-950 hover:bg-amber-400"
        >
          Sign In
        </Button>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="mt-10 flex w-[90%] flex-col gap-8 pb-20 lg:w-[80%]">
      <div className="flex items-end justify-between border-b border-stone-800 pb-6">
        <div>
          <h1 className="font-serif text-4xl font-bold text-stone-100">
            My Library
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            {stories.length} {stories.length === 1 ? "story" : "stories"} saved
          </p>
        </div>
        <Button
          asChild
          className="bg-amber-500 font-semibold text-stone-950 hover:bg-amber-400"
        >
          <Link href="/generate">+ New Story</Link>
        </Button>
      </div>

      {stories.length === 0 ? (
        <div className="flex flex-col items-center gap-6 py-20 text-center">
          <p className="font-serif text-xl text-stone-400">No stories yet</p>
          <p className="text-sm text-stone-600">
            Generate a story and save it to build your library.
          </p>
          <Button
            asChild
            variant="outline"
            className="border-stone-700 text-stone-400 hover:border-amber-500 hover:text-amber-400"
          >
            <Link href="/generate">Start Writing</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard
              key={story.id}
              id={story.id}
              title={story.title}
              genre={story.genre}
              keywords={story.keywords}
              length={story.length}
              createdAt={story.createdAt}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default LibraryPage;
