import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY!;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export const generateContent = async (prompt: string): Promise<string> => {
  const fullPrompt = `${prompt}

Respond with ONLY a valid JSON object in this exact format, no markdown code blocks, no extra text:
{"title":"<story title here>","story":"<full story here>"}`;

  const response = await model.generateContent(fullPrompt);
  const text = response.response.text().trim();

  // Strip markdown code fences if model wraps in ```json ... ```
  const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  return cleaned;
};
