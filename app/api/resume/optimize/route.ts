import { NextResponse } from "next/server";
import { createServerClient } from "@insforge/sdk/ssr";
import { cookies } from "next/headers";
import { GoogleGenAI, Type } from "@google/genai";

// Setup Google Gen AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const insforge = createServerClient({ cookies: cookieStore });
    const { data: { user } } = await insforge.auth.getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { profile } = await req.json();

    if (!profile) {
      return NextResponse.json({ error: "Missing profile data" }, { status: 400 });
    }

    const prompt = `You are an expert resume writer and ATS optimization specialist. 
Your task is to take the provided JSON profile and optimize the content for Applicant Tracking Systems (ATS).

Rules:
1. DO NOT change the structure of the JSON or invent new jobs/degrees.
2. Rewrite the 'responsibilities' field for each work experience entry and the 'description' field for each project to use strong action verbs (e.g., "Spearheaded", "Architected", "Engineered").
3. Ensure bullet points highlight impact and metrics where implied.
4. Improve grammar, spelling, and professional tone across all string fields (e.g., current_title).
5. Standardize job titles if they are overly verbose.
6. PRESERVE all other original data exactly as provided (e.g., company names, dates, urls, names). Do not omit any fields that were present in the input.
7. Return the fully optimized profile matching the exact input JSON structure.

Original Profile:
${JSON.stringify(profile, null, 2)}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            full_name: { type: Type.STRING },
            phone: { type: Type.STRING },
            location: { type: Type.STRING },
            linkedin_url: { type: Type.STRING },
            portfolio_url: { type: Type.STRING },
            github_url: { type: Type.STRING },
            current_title: { type: Type.STRING },
            experience_level: { type: Type.STRING, enum: ["junior", "mid", "senior", "lead"] },
            years_experience: { type: Type.INTEGER },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            industries: { type: Type.ARRAY, items: { type: Type.STRING } },
            work_experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  company: { type: Type.STRING },
                  title: { type: Type.STRING },
                  startDate: { type: Type.STRING },
                  endDate: { type: Type.STRING },
                  current: { type: Type.BOOLEAN },
                  responsibilities: { type: Type.STRING }
                }
              }
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  technologies: { type: Type.STRING },
                  link: { type: Type.STRING }
                }
              }
            },
            education: {
              type: Type.OBJECT,
              properties: {
                degree: { type: Type.STRING, enum: ["high_school", "associate", "bachelor", "master", "phd"] },
                field: { type: Type.STRING },
                institution: { type: Type.STRING },
                graduationYear: { type: Type.STRING }
              }
            }
          }
        },
        temperature: 0.3
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from AI");
    }

    const optimizedProfile = JSON.parse(resultText);

    return NextResponse.json({ profile: optimizedProfile });
  } catch (error: any) {
    console.error("Resume optimization error:", error);
    return NextResponse.json(
      { error: `Optimization error: ${error?.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}
