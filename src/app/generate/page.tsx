/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePromptContext } from "@/hooks/usePromptContext";
import { genres } from "@/lib/genres";
import { cn } from "@/lib/utils";
import { Plus, X } from "lucide-react";
import { redirect } from "next/navigation";
import React, { useState } from "react";

const Label = ({ children, hint }: { children: React.ReactNode; hint?: string }) => (
  <div className="flex items-baseline justify-between">
    <p className="text-sm font-medium text-stone-300">{children}</p>
    {hint && <span className="text-xs text-stone-500">{hint}</span>}
  </div>
);

const page = () => {
  const [keyword, setKeyword] = useState("");
  const [customGenre, setCustomGenre] = useState("");

  const {
    additionalInfo, setAdditionalInfo,
    keywords, setKeywords,
    genre, setGenre,
    length, setLength,
    darkness, setDarkness,
    seriousness, setSeriousness,
  } = usePromptContext();

  const addKeyword = (val: string) => {
    const trimmed = val.trim();
    if (trimmed && !keywords.includes(trimmed)) {
      setKeywords([...keywords, trimmed]);
    }
    setKeyword("");
  };

  const addCustomGenre = () => {
    const trimmed = customGenre.trim();
    if (trimmed) {
      setGenre(trimmed);
      setCustomGenre("");
    }
  };

  const handleGenerate = () => {
    if (keywords.length < 3) {
      alert("Please add at least 3 keywords");
      return;
    }
    if (!genre) {
      alert("Please select a genre");
      return;
    }
    redirect("/generate/output");
  };

  const darknessLabel = darkness < 30 ? "Light" : darkness > 70 ? "Dark" : "Balanced";
  const seriousnessLabel = seriousness < 30 ? "Playful" : seriousness > 70 ? "Serious" : "Neutral";

  const isReady = keywords.length >= 3 && !!genre;

  return (
    <div className="w-full max-w-xl px-4 py-12">

      {/* Header */}
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-semibold text-stone-100">
          New Story
        </h1>
        <p className="mt-1.5 text-sm text-stone-500">
          Set your parameters and generate a story.
        </p>
      </div>

      <div className="flex flex-col gap-8">

        {/* ── Keywords ── */}
        <div className="flex flex-col gap-3">
          <Label hint={`${keywords.length} / min 3`}>Keywords</Label>
          <div className="flex gap-2">
            <Input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === "Enter") { e.preventDefault(); addKeyword(e.currentTarget.value); }
              }}
              placeholder="Add a keyword and press Enter"
              className="border-stone-700 bg-stone-800/50 text-stone-200 placeholder:text-stone-600 focus-visible:border-amber-500/60 focus-visible:ring-0"
            />
            <Button
              onClick={() => addKeyword(keyword)}
              size="icon"
              variant="outline"
              className="shrink-0 border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200"
            >
              <Plus size={16} />
            </Button>
          </div>
          {keywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {keywords.map((kw, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 rounded border border-stone-700 bg-stone-800 px-2.5 py-1 text-xs text-stone-300"
                >
                  {kw}
                  <button
                    onClick={() => setKeywords(keywords.filter((_, idx) => idx !== i))}
                    className="text-stone-600 hover:text-stone-400"
                  >
                    <X size={10} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ── Genre ── */}
        <div className="flex flex-col gap-3">
          <Label>Genre</Label>
          <div className="flex flex-wrap gap-1.5">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setGenre(genre === g ? null : g)}
                className={cn(
                  "rounded border px-3 py-1.5 text-xs transition-colors",
                  genre === g
                    ? "border-amber-500/70 bg-amber-500/10 text-amber-400"
                    : "border-stone-700 bg-stone-800/30 text-stone-500 hover:border-stone-600 hover:text-stone-300",
                )}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Custom genre */}
          <div className="mt-1 flex gap-2">
            <Input
              value={customGenre}
              onChange={(e) => setCustomGenre(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === "Enter") { e.preventDefault(); addCustomGenre(); }
              }}
              placeholder="Or type a custom genre…"
              className="border-stone-700 bg-stone-800/50 text-stone-200 placeholder:text-stone-600 focus-visible:border-amber-500/60 focus-visible:ring-0"
            />
            <Button
              onClick={addCustomGenre}
              size="icon"
              variant="outline"
              className="shrink-0 border-stone-700 text-stone-400 hover:border-stone-500 hover:text-stone-200"
            >
              <Plus size={16} />
            </Button>
          </div>

          {/* Show active custom genre if not in preset list */}
          {genre && !genres.includes(genre) && (
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded border border-amber-500/70 bg-amber-500/10 px-2.5 py-1 text-xs text-amber-400">
                {genre}
                <button onClick={() => setGenre(null)} className="text-amber-500/60 hover:text-amber-400">
                  <X size={10} />
                </button>
              </span>
              <span className="text-xs text-stone-600">Custom genre</span>
            </div>
          )}
        </div>

        {/* ── Story Length ── */}
        <div className="flex flex-col gap-3">
          <Label>Length</Label>
          <div className="grid grid-cols-3 gap-2">
            {(["short", "medium", "long"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLength(l)}
                className={cn(
                  "rounded border py-2.5 text-center transition-colors",
                  length === l
                    ? "border-amber-500/70 bg-amber-500/10 text-amber-400"
                    : "border-stone-700 bg-stone-800/30 text-stone-500 hover:border-stone-600 hover:text-stone-300",
                )}
              >
                <p className="text-xs font-medium capitalize">{l}</p>
                <p className="mt-0.5 text-[10px] text-stone-600">
                  {l === "short" ? "~500 words" : l === "medium" ? "~1000 words" : "~2000 words"}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* ── Mood & Tone ── */}
        <div className="flex flex-col gap-5">
          <Label>Mood & Tone</Label>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-500">Darkness</span>
              <span className="text-xs font-medium text-stone-400">{darknessLabel}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-14 text-right text-xs text-stone-600">Light</span>
              <input
                type="range"
                min={0}
                max={100}
                value={darkness}
                onChange={(e) => setDarkness(Number(e.target.value))}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-stone-700 accent-amber-500"
              />
              <span className="w-14 text-xs text-stone-600">Dark</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-stone-500">Tone</span>
              <span className="text-xs font-medium text-stone-400">{seriousnessLabel}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-14 text-right text-xs text-stone-600">Playful</span>
              <input
                type="range"
                min={0}
                max={100}
                value={seriousness}
                onChange={(e) => setSeriousness(Number(e.target.value))}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-stone-700 accent-amber-500"
              />
              <span className="w-14 text-xs text-stone-600">Serious</span>
            </div>
          </div>
        </div>

        {/* ── Additional Notes ── */}
        <div className="flex flex-col gap-3">
          <Label hint="Optional">Notes</Label>
          <Textarea
            onChange={(e) => setAdditionalInfo(e.target.value)}
            value={additionalInfo ?? ""}
            rows={3}
            placeholder="Any specific instructions — a twist, a tone, a character detail…"
            className="resize-none border-stone-700 bg-stone-800/50 text-stone-200 placeholder:text-stone-600 focus-visible:border-amber-500/60 focus-visible:ring-0"
          />
        </div>

        {/* ── Submit ── */}
        <div className="flex flex-col gap-2 pt-2">
          <Button
            onClick={handleGenerate}
            size="lg"
            disabled={!isReady}
            className="w-full bg-amber-500 font-semibold text-stone-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Generate Story
          </Button>
          {!isReady && (
            <p className="text-center text-xs text-stone-600">
              {keywords.length < 3 ? `${3 - keywords.length} more keyword${3 - keywords.length > 1 ? "s" : ""} needed` : "Select a genre to continue"}
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

export default page;
