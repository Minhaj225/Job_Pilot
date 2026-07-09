export type ExperienceLevel = 'junior' | 'mid' | 'senior' | 'lead';
export type RemotePreference = 'remote' | 'onsite' | 'hybrid' | 'any';
export type CoverLetterTone = 'formal' | 'casual' | 'enthusiastic';
export type WorkAuthorization = 'citizen' | 'permanent_resident' | 'visa_required';
export type AgentRunStatus = 'running' | 'completed' | 'failed';
export type JobSource = 'search' | 'url';
export type LogLevel = 'info' | 'success' | 'warning' | 'error';
export type MissingField = 'FULL_NAME' | 'PHONE' | 'LOCATION' | 'TITLE' | 'EXPERIENCE' | 'YEARS' | 'SKILLS' | 'EDUCATION' | 'PREFERENCES';

export interface WorkExperience {
  company: string;
  title: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  responsibilities: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string;
  link: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  graduationYear: string;
}

export interface CompanyResearch {
  companyOverview: string;
  techStack: string[];
  culture: string[];
  whyThisRole: string;
  yourEdge: string[];
  gapsToAddress: string[];
  smartQuestions: string[];
  interviewPrep: string[];
  sources: string[];
}

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  current_title: string | null;
  experience_level: ExperienceLevel | null;
  years_experience: number | null;
  skills: string[] | null;
  industries: string[] | null;
  work_experience: WorkExperience[] | null;
  projects: Project[] | null;
  education: Education | null;
  job_titles_seeking: string[] | null;
  remote_preference: RemotePreference | null;
  preferred_locations: string[] | null;
  salary_expectation: string | null;
  cover_letter_tone: CoverLetterTone | null;
  linkedin_url: string | null;
  portfolio_url: string | null;
  github_url: string | null;
  work_authorization: WorkAuthorization | null;
  resume_pdf_url: string | null;
  is_complete: boolean;
  linkedin_connected: boolean;
  created_at: string;
  updated_at: string;
}

export interface AgentRun {
  id: string;
  user_id: string;
  status: AgentRunStatus | null;
  job_title_searched: string | null;
  location_searched: string | null;
  jobs_found: number | null;
  started_at: string;
  completed_at: string | null;
}

export interface Job {
  id: string;
  run_id: string | null;
  user_id: string;
  source: JobSource | null;
  source_url: string | null;
  external_apply_url: string | null;
  title: string | null;
  company: string | null;
  location: string | null;
  salary: string | null;
  job_type: string | null;
  about_role: string | null;
  responsibilities: string[] | null;
  requirements: string[] | null;
  nice_to_have: string[] | null;
  benefits: string[] | null;
  about_company: string | null;
  match_score: number | null;
  match_reason: string | null;
  matched_skills: string[] | null;
  missing_skills: string[] | null;
  company_research: CompanyResearch | null;
  is_tailored: boolean;
  found_at: string;
}

export interface AgentLog {
  id: string;
  run_id: string | null;
  user_id: string;
  message: string | null;
  level: LogLevel | null;
  job_id: string | null;
  created_at: string;
}
