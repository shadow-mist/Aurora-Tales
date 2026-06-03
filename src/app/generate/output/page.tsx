/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import StoryContent from "@/components/StoryContent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useOAuthContext } from "@/hooks/useOAuthContext";
import { usePromptContext } from "@/hooks/usePromptContext";
import getPromptInput from "@/utils/getPromptInput";
import { redirect } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { generateContent } from "./gemini";

const LOADING_PHRASES = [
  "Weaving your narrative…",
  "Breathing life into characters…",
  "Painting the scene…",
  "Finding the perfect words…",
  "Crafting the opening line…",
  "Building the world…",
  "Setting the mood…",
  "Shaping the plot…",
  "Adding the finishing touches…",
  "Almost ready…",
];

const getReadingTime = (text: string) => {
  if (!text) return "—";
  const words = text.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
};

const page = () => {
  const { genre, additionalInfo, keywords, length, darkness, seriousness } = usePromptContext();
  const { user } = useOAuthContext();

  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(20);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [response, setResponse] = useState<{ title: string; story: string }>({ title: "", story: "" });
  const [savedStoryId, setSavedStoryId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [copyStorySuccess, setCopyStorySuccess] = useState(false);
  const [regenerateKey, setRegenerateKey] = useState(0);

  const hasGenerated = useRef(false);
  const keywordsKey = keywords.join(",");

  // Cycle loading phrases
  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % LOADING_PHRASES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (hasGenerated.current) return;

    if (genre && keywords.length > 0) {
      hasGenerated.current = true;
      const generateResponse = async () => {
        const prompt = getPromptInput(keywords, genre!, additionalInfo, length, darkness, seriousness);
        setProgress(60);
        timeout = setTimeout(() => setProgress(80), 1000);
        const raw = JSON.parse(await generateContent(prompt));
        // Fallback: extract title from first ## heading if model puts it there
        if (!raw.title && raw.story) {
          const match = raw.story.match(/^##\s+(.+)/m);
          if (match) {
            raw.title = match[1].trim();
            raw.story = raw.story.replace(match[0], "").trimStart();
          }
        }
        setResponse(raw);
        setIsLoading(false);
        setProgress(100);
      };
      generateResponse();
    } else {
      redirect("/generate");
    }

    return () => clearTimeout(timeout);
  }, [additionalInfo, genre, keywordsKey, regenerateKey]);

  const handleRegenerate = () => {
    hasGenerated.current = false;
    setResponse({ title: "", story: "" });
    setProgress(20);
    setPhraseIndex(0);
    setIsLoading(true);
    setSavedStoryId(null);
    setSaveError(null);
    setRegenerateKey((k) => k + 1);
  };

  const handleSave = async () => {
    if (!user || isSaving) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      const payload = {
        userId: user.id,
        title: response.title,
        story: response.story,
        genre,
        keywords,
        length,
      };
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Save failed");
      setSavedStoryId(data.id);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = async () => {
    if (!savedStoryId) return;
    await navigator.clipboard.writeText(`${window.location.origin}/story/${savedStoryId}`);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleCopyStory = async () => {
    const plain = `${response.title}\n\n${response.story.replace(/#{1,3}\s+/g, "").replace(/\*\*/g, "").replace(/\*/g, "")}`;
    await navigator.clipboard.writeText(plain);
    setCopyStorySuccess(true);
    setTimeout(() => setCopyStorySuccess(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="flex w-80 flex-col items-center gap-8 text-center">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 animate-ping rounded-full bg-amber-500/10" />
            <span className="text-4xl">✦</span>
          </div>
          <div className="h-8 overflow-hidden">
            <p
              key={phraseIndex}
              className="font-serif text-lg italic text-amber-400"
              style={{ animation: "fadeSlideIn 0.5s ease forwards" }}
            >
              {LOADING_PHRASES[phraseIndex]}
            </p>
          </div>
          <div className="w-full space-y-2">
            <Progress value={progress} className="h-0.5 bg-stone-800 [&>div]:bg-amber-500 [&>div]:transition-all [&>div]:duration-700" />
            <p className="text-xs text-stone-600">{progress}%</p>
          </div>
        </div>
      </div>
    );
  }

  const readingTime = getReadingTime(response.story);

  return (
    <div className="mt-10 flex w-[90%] flex-col gap-8 pb-20 lg:w-[52%]">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-stone-800 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="border-amber-500/30 bg-amber-500/20 text-amber-400">{genre}</Badge>
          <Badge variant="outline" className="border-stone-700 text-stone-500 capitalize">{length}</Badge>
          <Badge variant="outline" className="border-stone-700 text-stone-500">{readingTime}</Badge>
        </div>
        <h1 className="font-serif text-4xl font-bold leading-tight text-stone-100">
          {response.title}
        </h1>
        <p className="text-sm text-stone-500">{keywords.join(" · ")}</p>
      </div>

      {/* Story Body */}
      <StoryContent content={response.story} />

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3 border-t border-stone-800 pt-6">
        <Button
          onClick={handleRegenerate}
          variant="outline"
          className="border-stone-700 text-stone-400 hover:border-amber-500 hover:text-amber-400"
        >
          ↺ Regenerate
        </Button>

        <Button
          onClick={handleCopyStory}
          variant="outline"
          className="border-stone-700 text-stone-400 hover:border-amber-500 hover:text-amber-400"
        >
          {copyStorySuccess ? "Copied!" : "Copy Story"}
        </Button>

        {user && (
          <Button
            onClick={handleSave}
            disabled={isSaving || !!savedStoryId}
            className="bg-amber-500 font-semibold text-stone-950 hover:bg-amber-400 disabled:opacity-60"
          >
            {savedStoryId ? "Saved ✓" : isSaving ? "Saving…" : "Save Story"}
          </Button>
        )}

        {savedStoryId && (
          <Button
            onClick={handleShare}
            variant="outline"
            className="border-stone-700 text-stone-400 hover:border-amber-500 hover:text-amber-400"
          >
            {copySuccess ? "Link Copied!" : "Share Link"}
          </Button>
        )}

        {!user && <p className="text-xs text-stone-600">Sign in to save stories</p>}
        {saveError && <p className="text-xs text-red-400">{saveError}</p>}
      </div>
    </div>
  );
};

export default page;
