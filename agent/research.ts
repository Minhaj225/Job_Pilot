import { z } from "zod";
import { GoogleGenAI, Type } from "@google/genai";
import { createStagehand } from "@/lib/stagehand";
import { getPostHogClient } from "@/lib/posthog-server";
import type { Job, Profile, CompanyResearch } from "@/types";
import type {
  HomepageExtraction,
  SubPageExtraction,
  CompanyWebResearch,
  ResearchResult,
} from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const homepageSchema = z.object({
  oneLiner: z.string().describe("What the company does in one sentence"),
  productSummary: z.string().describe("What they build/sell and who it's for"),
  signals: z
    .array(z.string())
    .describe("Funding, notable customers, scale, mission, recent news"),
  pageLinks: z
    .array(
      z.object({
        url: z.string(),
        kind: z.enum([
          "about",
          "careers",
          "blog",
          "engineering",
          "product",
          "team",
          "other",
        ]),
      })
    )
    .describe("Internal links worth visiting"),
});

const subPageSchema = z.object({
  keyPoints: z.array(z.string()),
  technologies: z
    .array(z.string())
    .describe("Specific languages, frameworks, tools, platforms"),
  valuesOrCulture: z
    .array(z.string())
    .describe("Stated values, working style, team norms"),
  notable: z
    .array(z.string())
    .describe("Customers, funding, scale, projects, awards"),
});

const SUB_PAGE_PRIORITY: string[] = [
  "about",
  "blog",
  "engineering",
  "product",
  "team",
];
const MAX_SUB_PAGES = 3;

async function deriveHomepageUrl(
  sourceUrl: string | null,
  companyName: string
): Promise<string> {
  if (sourceUrl) {
    try {
      const response = await fetch(sourceUrl, {
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
      });

      const resolvedUrl = response.url;

      if (!resolvedUrl.includes("adzuna.com")) {
        const url = new URL(resolvedUrl);
        const hostParts = url.hostname.split(".");
        const rootDomain =
          hostParts.length > 2
            ? hostParts.slice(-2).join(".")
            : url.hostname;
        return `https://${rootDomain}`;
      }
    } catch {
      // fetch failed — fall through to company name derivation
    }
  }

  const cleanName = companyName
    .replace(/\s*(Inc\.?|LLC|Ltd\.?|Corp\.?|Co\.?).*$/i, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");

  return `https://www.${cleanName}.com`;
}

async function browseCompany(
  homepageUrl: string
): Promise<CompanyWebResearch> {
  const research: CompanyWebResearch = {
    homepage: null,
    subPages: [],
    sources: [homepageUrl],
  };

  const stagehand = await createStagehand();

  try {
    const page = stagehand.context.activePage()!;
    await page.goto(homepageUrl, { waitUntil: "domcontentloaded" });

    let homepageData: HomepageExtraction;
    try {
      homepageData = await stagehand.extract(
        "This is a company's homepage. Capture what the company actually does, who it's for, and any concrete signals (funding, customers, scale, mission, recent launches). Then find the internal links most worth visiting to research them as an employer.",
        homepageSchema
      );
    } catch {
      return research;
    }

    research.homepage = homepageData;

    if (!homepageData.oneLiner && !homepageData.productSummary) {
      return research;
    }

    const sortedLinks = homepageData.pageLinks
      .filter((link) => link.kind !== "careers")
      .sort((a, b) => {
        const aIdx = SUB_PAGE_PRIORITY.indexOf(a.kind);
        const bIdx = SUB_PAGE_PRIORITY.indexOf(b.kind);
        return (
          (aIdx === -1 ? SUB_PAGE_PRIORITY.length : aIdx) -
          (bIdx === -1 ? SUB_PAGE_PRIORITY.length : bIdx)
        );
      })
      .slice(0, MAX_SUB_PAGES);

    for (const link of sortedLinks) {
      try {
        await page.goto(link.url, { waitUntil: "domcontentloaded" });

        const subPageData: SubPageExtraction = await stagehand.extract(
          "Extract substance that helps a candidate understand this company before applying: what they do, their values and how they work, the specific technologies and tools they use, notable projects or customers, and how the team operates. Ignore nav, footers, cookie banners, and generic marketing copy.",
          subPageSchema
        );

        research.subPages.push(subPageData);
        research.sources.push(link.url);
      } catch {
        // sub-page extraction failed — continue to next
      }
    }

    return research;
  } finally {
    await stagehand.close();
  }
}

function buildSynthesisPrompt(
  companyResearch: CompanyWebResearch,
  job: Job,
  profile: Profile
): { systemPrompt: string; userPrompt: string } {
  const systemPrompt = `You are a sharp career strategist preparing a candidate to apply for a specific role.
You are given (a) research collected from the company's own website, (b) the job posting, and (c) the candidate's profile. Produce a concise, concrete briefing that gives this specific candidate an edge for this specific role.

Rules:
- Ground every company claim in the provided research or job posting. Never invent funding, customers, headcount, or facts. If research was thin, infer carefully from the job posting and say what's inferred.
- Be specific to THIS candidate. Connect their actual skills and past work to this company's stack, product, and values. No generic advice that would apply to anyone.
- Turn the candidate's missing skills into a strategy: how to frame the gap honestly and what adjacent experience to lean on.
- Talking points and questions must reference real things from the research, the kind of detail that signals the candidate did their homework.
- Keep every item tight: one or two sentences. No fluff.`;

  const userPrompt = `COMPANY RESEARCH (from their website):
${JSON.stringify(companyResearch)}

JOB POSTING:
Title: ${job.title}
Company: ${job.company}
Description: ${job.about_role}
Matched skills (already computed): ${(job.matched_skills || []).join(", ")}
Missing skills (already computed): ${(job.missing_skills || []).join(", ")}

CANDIDATE PROFILE:
Current title: ${profile.current_title}
Experience: ${profile.years_experience} years, level ${profile.experience_level}
Skills: ${(profile.skills || []).join(", ")}
Work history: ${JSON.stringify(profile.work_experience)}`;

  return { systemPrompt, userPrompt };
}

async function synthesizeDossier(
  companyResearch: CompanyWebResearch,
  job: Job,
  profile: Profile
): Promise<CompanyResearch> {
  const { systemPrompt, userPrompt } = buildSynthesisPrompt(
    companyResearch,
    job,
    profile
  );

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: userPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          companyOverview: { type: Type.STRING },
          techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
          culture: { type: Type.ARRAY, items: { type: Type.STRING } },
          whyThisRole: { type: Type.STRING },
          yourEdge: { type: Type.ARRAY, items: { type: Type.STRING } },
          gapsToAddress: { type: Type.ARRAY, items: { type: Type.STRING } },
          smartQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          interviewPrep: { type: Type.ARRAY, items: { type: Type.STRING } },
          sources: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
      },
      systemInstruction: systemPrompt,
      temperature: 0.4,
    },
  });

  const resultText = response.text;
  if (!resultText) {
    throw new Error("Empty response from Gemini during synthesis");
  }

  const dossier = JSON.parse(resultText) as CompanyResearch;

  if (!dossier.sources || dossier.sources.length === 0) {
    dossier.sources = companyResearch.sources;
  }

  return dossier;
}

export async function researchCompany(
  job: Job,
  profile: Profile,
  userId: string,
  insforge: any
): Promise<ResearchResult> {
  const companyName = job.company || "Unknown Company";

  try {
    const homepageUrl = await deriveHomepageUrl(job.source_url, companyName);

    let companyResearch: CompanyWebResearch;
    try {
      companyResearch = await browseCompany(homepageUrl);
    } catch {
      companyResearch = {
        homepage: null,
        subPages: [],
        sources: [homepageUrl],
      };
    }

    const dossier = await synthesizeDossier(companyResearch, job, profile);

    const { error: updateError } = await insforge.database
      .from("jobs")
      .update({ company_research: dossier as unknown as Record<string, unknown> })
      .eq("id", job.id)
      .eq("user_id", userId);

    if (updateError) {
      console.error("[agent/research] DB update failed:", updateError);
      return { success: false, error: "Failed to save research to database" };
    }

    try {
      const posthog = getPostHogClient();
      posthog.capture({
        distinctId: userId,
        event: "company_researched",
        properties: { userId, jobId: job.id, company: companyName },
      });
      await posthog.shutdown();
    } catch {
      // PostHog failure should not fail the research
    }

    try {
      await insforge.database.from("agent_logs").insert([
        {
          user_id: userId,
          job_id: job.id,
          message: `Company research completed for ${companyName}`,
          level: "success",
        },
      ]);
    } catch {
      // logging failure should not fail the research
    }

    return { success: true, dossier };
  } catch (error) {
    console.error("[agent/research]", error);

    try {
      await insforge.database.from("agent_logs").insert([
        {
          user_id: userId,
          job_id: job.id,
          message: `Company research failed for ${companyName}: ${String(error)}`,
          level: "error",
        },
      ]);
    } catch {
      // logging failure should not mask original error
    }

    return { success: false, error: String(error) };
  }
}
