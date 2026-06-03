const wordCount = {
  short: "approximately 500 words",
  medium: "approximately 1000 words",
  long: "approximately 2000 words",
};

const getMoodDescription = (darkness: number, seriousness: number): string => {
  const darkLabel = darkness < 30 ? "light and uplifting" : darkness > 70 ? "dark and heavy" : "balanced in tone";
  const seriousLabel = seriousness < 30 ? "humorous and playful" : seriousness > 70 ? "serious and earnest" : "moderately serious";
  return `${darkLabel}, ${seriousLabel}`;
};

const getPromptInput = (
  keywords: string[],
  genres: string,
  additional: string | null,
  length: "short" | "medium" | "long" = "medium",
  darkness = 50,
  seriousness = 50,
) => {
  const mood = getMoodDescription(darkness, seriousness);
  return `Using the provided keywords ${keywords.join(", ")} and the genre: ${genres}, craft a single captivating story of ${wordCount[length]}. The overall mood and tone should be ${mood}. The story should stay true to the genre's essence while seamlessly integrating the keywords into a well-structured narrative include realistic names for people and places. Include vivid descriptions, engaging characters, and an imaginative plot with a clear beginning, middle, and end. Ensure the tone and style match the genre specified. Use simple english and try to relate to real world reference when possible. The "title" must be a plain string with no markdown. The "story" must use Markdown: ## for scene headings, **bold** for key moments, paragraph breaks between scenes. Do NOT put the title inside the story field. Do not use bullet points or lists. Additional instructions if any: ${additional}`;
};
export default getPromptInput;
