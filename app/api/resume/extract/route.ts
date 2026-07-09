import { NextResponse } from "next/server";
import { createServerClient } from "@insforge/sdk/ssr";
import { cookies } from "next/headers";
import { GoogleGenAI, Type } from "@google/genai";
import { PDFParse } from "pdf-parse";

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

    // 1. Download PDF from InsForge Storage
    const { data: fileData, error: downloadError } = await insforge.storage
      .from("resumes")
      .download(`${user.id}/resume.pdf`);

    if (downloadError || !fileData) {
      return NextResponse.json(
        { error: "Could not find a resume for this user. Please upload one first." },
        { status: 404 }
      );
    }

    // 2. Parse the PDF
    const arrayBuffer = await fileData.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const parser = new PDFParse({ data: buffer });
    const pdfData = await parser.getText();
    const extractedText = pdfData.text.trim();

    if (!extractedText || extractedText.length < 50) {
      return NextResponse.json(
        { error: "Could not extract text from this PDF. Please try a different file." },
        { status: 400 }
      );
    }

    // 3. Prompt Gemini for structured extraction
    const prompt = `You are a resume parser. Extract the candidate's profile information from the following resume text.
If a field is not found or cannot be inferred, omit it or return null. 
Do not invent information.

Pay special attention to extracting:
- GitHub profile URLs (store in github_url)
- Personal portfolio URLs (store in portfolio_url)
- Any personal, academic, or open-source projects listed (store in the projects array with name, description, technologies, and links).

Resume Text:
---
${extractedText}
---`;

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
            location: { type: Type.STRING, description: "City, Country or general location" },
            linkedin_url: { type: Type.STRING },
            portfolio_url: { type: Type.STRING, description: "Personal portfolio URL (not GitHub)" },
            github_url: { type: Type.STRING, description: "GitHub profile URL" },
            current_title: { type: Type.STRING, description: "Most recent job title" },
            experience_level: { type: Type.STRING, enum: ["junior", "mid", "senior", "lead"] },
            years_experience: { type: Type.INTEGER, description: "Total years of professional experience" },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            industries: { type: Type.ARRAY, items: { type: Type.STRING } },
            work_experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  company: { type: Type.STRING },
                  title: { type: Type.STRING },
                  startDate: { type: Type.STRING, description: "e.g. January 2020" },
                  endDate: { type: Type.STRING, description: "e.g. Present or December 2022" },
                  current: { type: Type.BOOLEAN, description: "True if still working here" },
                  responsibilities: { type: Type.STRING, description: "A paragraph summarizing key responsibilities and achievements" }
                }
              },
              description: "Up to 3 most recent or relevant roles"
            },
            projects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING, description: "Summary of the project" },
                  technologies: { type: Type.STRING, description: "Comma separated list of technologies used" },
                  link: { type: Type.STRING, description: "URL to the project if provided" }
                }
              },
              description: "Up to 3 most relevant personal or academic projects"
            },
            education: {
              type: Type.OBJECT,
              properties: {
                degree: { type: Type.STRING, enum: ["high_school", "associate", "bachelor", "master", "phd"] },
                field: { type: Type.STRING, description: "Field of study, e.g. Computer Science" },
                institution: { type: Type.STRING, description: "Name of the school or university" },
                graduationYear: { type: Type.STRING, description: "e.g. 2022" }
              }
            }
          }
        },
        temperature: 0.2
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response from AI");
    }

    const profileData = JSON.parse(resultText);

    return NextResponse.json({ profile: profileData });
  } catch (error: any) {
    console.error("Resume extraction error:", error);
    return NextResponse.json(
      { error: `Extraction error: ${error?.message || "Unknown error"}` },
      { status: 500 }
    );
  }
}
