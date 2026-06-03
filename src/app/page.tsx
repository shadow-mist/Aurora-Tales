"use client";

import { Button } from "@/components/ui/button";
import { useOAuthContext } from "@/hooks/useOAuthContext";
import Link from "next/link";

export default function Home() {
  const { user } = useOAuthContext();
  return (
    <div className="mt-[12%] flex w-[90%] flex-col items-center justify-center gap-6 text-center lg:w-[50%]">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">
        AI Story Generation
      </p>
      <h1 className="font-serif text-5xl font-bold leading-tight text-stone-100 lg:text-7xl">
        Aurora Tales
      </h1>
      <p className="max-w-md text-base leading-relaxed text-stone-400">
        Transform your keywords into captivating stories. Choose a genre, set your scene, and let the narrative unfold.
      </p>
      {user?.user_metadata.name && (
        <p className="text-sm text-stone-500">
          Welcome back,{" "}
          <span className="text-amber-400">{user.user_metadata.name}</span>
        </p>
      )}
      <Button
        asChild
        size="lg"
        className="mt-2 bg-amber-500 font-semibold text-stone-950 hover:bg-amber-400"
      >
        <Link href="/generate">Begin Writing</Link>
      </Button>
    </div>
  );
}
