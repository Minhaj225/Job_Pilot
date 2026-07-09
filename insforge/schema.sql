-- `profiles`
CREATE TABLE public.profiles (
  id uuid references auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name text,
  email text,
  phone text,
  location text,
  current_title text,
  experience_level text,
  years_experience integer,
  skills text[],
  industries text[],
  work_experience jsonb,
  education jsonb,
  job_titles_seeking text[],
  remote_preference text,
  preferred_locations text[],
  salary_expectation text,
  cover_letter_tone text,
  linkedin_url text,
  portfolio_url text,
  github_url text,
  work_authorization text,
  resume_pdf_url text,
  projects jsonb,
  is_complete boolean DEFAULT false,
  linkedin_connected boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- `agent_runs`
CREATE TABLE public.agent_runs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles ON DELETE CASCADE NOT NULL,
  status text,
  job_title_searched text,
  location_searched text,
  jobs_found integer,
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- `jobs`
CREATE TABLE public.jobs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  run_id uuid REFERENCES public.agent_runs ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles ON DELETE CASCADE NOT NULL,
  source text,
  source_url text,
  external_apply_url text,
  title text,
  company text,
  location text,
  salary text,
  job_type text,
  about_role text,
  responsibilities text[],
  requirements text[],
  nice_to_have text[],
  benefits text[],
  about_company text,
  match_score integer,
  match_reason text,
  matched_skills text[],
  missing_skills text[],
  company_research jsonb,
  is_tailored boolean DEFAULT false,
  found_at timestamptz DEFAULT now()
);

-- `agent_logs`
CREATE TABLE public.agent_logs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  run_id uuid REFERENCES public.agent_runs ON DELETE CASCADE,
  user_id uuid REFERENCES public.profiles ON DELETE CASCADE NOT NULL,
  message text,
  level text,
  job_id uuid REFERENCES public.jobs ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS and create SELECT/INSERT/UPDATE/DELETE policies scoped to auth.uid()
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agent_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agent_logs ENABLE ROW LEVEL SECURITY;

-- profiles RLS
CREATE POLICY "Users can select their own profile." ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can delete their own profile." ON public.profiles FOR DELETE USING (auth.uid() = id);

-- agent_runs RLS
CREATE POLICY "Users can select their own agent runs." ON public.agent_runs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own agent runs." ON public.agent_runs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own agent runs." ON public.agent_runs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own agent runs." ON public.agent_runs FOR DELETE USING (auth.uid() = user_id);

-- jobs RLS
CREATE POLICY "Users can select their own jobs." ON public.jobs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own jobs." ON public.jobs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own jobs." ON public.jobs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own jobs." ON public.jobs FOR DELETE USING (auth.uid() = user_id);

-- agent_logs RLS
CREATE POLICY "Users can select their own logs." ON public.agent_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own logs." ON public.agent_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own logs." ON public.agent_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own logs." ON public.agent_logs FOR DELETE USING (auth.uid() = user_id);

-- Create the handle_new_user Postgres function + trigger on auth.users INSERT
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Create the handle_updated_at Postgres function + trigger on profiles UPDATE
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER on_profiles_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();
