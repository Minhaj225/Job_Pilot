import { Stagehand } from "@browserbasehq/stagehand";

export async function createStagehand(): Promise<Stagehand> {
  const stagehand = new Stagehand({
    env: "BROWSERBASE",
    apiKey: process.env.BROWSERBASE_API_KEY!,
    projectId: process.env.BROWSERBASE_PROJECT_ID!,
    model: {
      modelName: "gemini-2.5-flash",
      apiKey: process.env.GEMINI_API_KEY!,
    },
    browserbaseSessionCreateParams: {
      timeout: 120,
    },
    disablePino: true,
    verbose: 0,
  });

  await stagehand.init();
  return stagehand;
}
