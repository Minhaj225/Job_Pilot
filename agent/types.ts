export type HomepageExtraction = {
  oneLiner: string;
  productSummary: string;
  signals: string[];
  pageLinks: { url: string; kind: string }[];
};

export type SubPageExtraction = {
  keyPoints: string[];
  technologies: string[];
  valuesOrCulture: string[];
  notable: string[];
};

export type CompanyWebResearch = {
  homepage: HomepageExtraction | null;
  subPages: SubPageExtraction[];
  sources: string[];
};

export type ResearchResult = {
  success: boolean;
  dossier?: import("@/types").CompanyResearch;
  error?: string;
};
