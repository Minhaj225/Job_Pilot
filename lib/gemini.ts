import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export type ScoredJob = {
  jobId: string;
  matchScore: number;
  matchReason: string;
  matchedSkills: string[];
  missingSkills: string[];
};

export async function scoreJobMatches(
  jobs: { id: string; description: string; title: string; company: string }[],
  userProfile: { current_title?: string; years_experience?: number; skills?: string[] }
): Promise<ScoredJob[]> {
  const prompt = `You are a job matching assistant.
Compare the following job posting snippets against the candidate's profile and score the match for each one.
Be critical but fair. Return a JSON array of objects, where each object contains the jobId, match score, reasoning, matched skills, and missing skills.

CANDIDATE PROFILE:
Title: ${userProfile.current_title}
Experience: ${userProfile.years_experience} years
Skills: ${userProfile.skills?.join(", ")}

JOBS TO SCORE:
${jobs.map(j => `JOB ID: ${j.id}\nTitle: ${j.title}\nCompany: ${j.company}\nDescription Snippet: ${j.description}\n---`).join("\n")}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            jobId: { type: Type.STRING },
            matchScore: { type: Type.INTEGER, description: "Match percentage 0-100" },
            matchReason: { type: Type.STRING, description: "One sentence explaining why this score was given" },
            matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          }
        }
      },
      temperature: 0.3
    }
  });

  const resultText = response.text;
  if (!resultText) {
    throw new Error("Empty response from AI when scoring jobs");
  }

  const result = JSON.parse(resultText);
  return result as ScoredJob[];
}
