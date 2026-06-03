"use client";

const parseInline = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-stone-100">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={i} className="italic text-stone-400">{part.slice(1, -1)}</em>;
    }
    return part;
  });
};

const StoryContent = ({ content }: { content: string }) => {
  if (!content) return null;

  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let paraBuffer: string[] = [];

  const flushPara = (key: number) => {
    if (paraBuffer.length === 0) return;
    const text = paraBuffer.join(" ").trim();
    if (text) {
      elements.push(
        <p key={`p-${key}`} className="mb-6 font-serif text-[1.0625rem] leading-[1.9] text-stone-300">
          {parseInline(text)}
        </p>
      );
    }
    paraBuffer = [];
  };

  lines.forEach((line, i) => {
    if (line.startsWith("## ")) {
      flushPara(i);
      elements.push(
        <h2 key={`h2-${i}`} className="mb-4 mt-10 font-serif text-xl font-semibold text-stone-200 first:mt-0">
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      flushPara(i);
      elements.push(
        <h3 key={`h3-${i}`} className="mb-3 mt-8 font-serif text-lg font-semibold text-stone-300">
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith("---") || line.startsWith("***")) {
      flushPara(i);
      elements.push(<hr key={`hr-${i}`} className="my-8 border-stone-800" />);
    } else if (line.trim() === "") {
      flushPara(i);
    } else {
      paraBuffer.push(line);
    }
  });

  flushPara(lines.length);

  return <div>{elements}</div>;
};

export default StoryContent;
