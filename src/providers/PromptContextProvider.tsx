import { createContext, ReactNode, useState } from "react";

type PromptContextType = {
  keywords: string[];
  setKeywords: (keywords: string[]) => void;
  genre: string | null;
  setGenre: (genre: string | null) => void;
  additionalInfo: string | null;
  setAdditionalInfo: (additionalInfo: string | null) => void;
  length: "short" | "medium" | "long";
  setLength: (length: "short" | "medium" | "long") => void;
  darkness: number;
  setDarkness: (v: number) => void;
  seriousness: number;
  setSeriousness: (v: number) => void;
};

export const PromptContext = createContext<PromptContextType>({
  keywords: [],
  setKeywords: () => {},
  genre: null,
  setGenre: () => {},
  additionalInfo: null,
  setAdditionalInfo: () => {},
  length: "medium",
  setLength: () => {},
  darkness: 50,
  setDarkness: () => {},
  seriousness: 50,
  setSeriousness: () => {},
});

const PromptContextProvider = ({ children }: { children: ReactNode }) => {
  const [keywords, setKeywords] = useState<string[]>([]);
  const [genre, setGenre] = useState<string | null>(null);
  const [additionalInfo, setAdditionalInfo] = useState<string | null>(null);
  const [length, setLength] = useState<"short" | "medium" | "long">("medium");
  const [darkness, setDarkness] = useState(50);
  const [seriousness, setSeriousness] = useState(50);

  return (
    <PromptContext.Provider
      value={{
        keywords,
        setKeywords,
        genre,
        setGenre,
        additionalInfo,
        setAdditionalInfo,
        length,
        setLength,
        darkness,
        setDarkness,
        seriousness,
        setSeriousness,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
};
export default PromptContextProvider;
