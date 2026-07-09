"use client";

import { useState, useTransition, useEffect } from "react";
import { X, ChevronDown, Loader2 } from "lucide-react";
import { Profile, WorkExperience, Project } from "@/types";
import { saveProfile } from "@/actions/profile";
import { useProfileContext } from "./ProfileContext";

const EXPERIENCE_LEVELS = [
  { value: "junior", label: "Junior" },
  { value: "mid", label: "Mid" },
  { value: "senior", label: "Senior" },
  { value: "lead", label: "Lead" },
];

const WORK_AUTHORIZATIONS = [
  { value: "citizen", label: "Citizen" },
  { value: "permanent_resident", label: "Permanent Resident" },
  { value: "visa_required", label: "Visa Required" },
];

const DEGREE_OPTIONS = [
  { value: "high_school", label: "High School" },
  { value: "associate", label: "Associate" },
  { value: "bachelor", label: "Bachelor's" },
  { value: "master", label: "Master's" },
  { value: "phd", label: "PhD" },
];

const REMOTE_OPTIONS = [
  { value: "any", label: "Any" },
  { value: "remote", label: "Remote" },
  { value: "onsite", label: "Onsite" },
  { value: "hybrid", label: "Hybrid" },
];

const TONE_OPTIONS = [
  { value: "formal", label: "Formal" },
  { value: "casual", label: "Casual" },
  { value: "enthusiastic", label: "Enthusiastic" },
];

const INPUT_CLASSES =
  "w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors";

const LABEL_CLASSES =
  "block text-xs font-medium uppercase tracking-wider text-text-secondary mb-1.5";

const SELECT_CLASSES =
  "w-full appearance-none bg-surface border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:ring-1 focus:ring-accent focus:border-accent outline-none transition-colors pr-8";

export function ProfileForm({
  initialData,
}: {
  initialData: Partial<Profile> | null;
}) {
  const [isPending, startTransition] = useTransition();
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const { extractedData, setExtractedData } = useProfileContext();

  // Personal info
  const [fullName, setFullName] = useState(initialData?.full_name || "");
  const [email] = useState(initialData?.email || "");
  const [phone, setPhone] = useState(initialData?.phone || "");
  const [location, setLocation] = useState(initialData?.location || "");
  const [linkedinUrl, setLinkedinUrl] = useState(
    initialData?.linkedin_url || "",
  );
  const [portfolioUrl, setPortfolioUrl] = useState(
    initialData?.portfolio_url || "",
  );
  const [githubUrl, setGithubUrl] = useState(initialData?.github_url || "");
  const [workAuthorization, setWorkAuthorization] = useState(
    initialData?.work_authorization || "citizen",
  );

  // Professional info
  const [currentTitle, setCurrentTitle] = useState(
    initialData?.current_title || "",
  );
  const [experienceLevel, setExperienceLevel] = useState(
    initialData?.experience_level || "junior",
  );
  const [yearsExperience, setYearsExperience] = useState(
    initialData?.years_experience?.toString() || "",
  );
  const [skills, setSkills] = useState<string[]>(initialData?.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [industries, setIndustries] = useState<string[]>(
    initialData?.industries || [],
  );
  const [industryInput, setIndustryInput] = useState("");

  // Work experience & Projects
  const [workExperience, setWorkExperience] = useState<WorkExperience[]>(
    initialData?.work_experience || [],
  );
  const [projects, setProjects] = useState<Project[]>(
    initialData?.projects || [],
  );

  // Education
  const [degree, setDegree] = useState(
    initialData?.education?.degree || "high_school",
  );
  const [fieldOfStudy, setFieldOfStudy] = useState(
    initialData?.education?.field || "",
  );
  const [institution, setInstitution] = useState(
    initialData?.education?.institution || "",
  );
  const [graduationYear, setGraduationYear] = useState(
    initialData?.education?.graduationYear || "",
  );

  // Job preferences
  const [jobTitlesSeeking, setJobTitlesSeeking] = useState(
    initialData?.job_titles_seeking?.join(", ") || "",
  );
  const [remotePreference, setRemotePreference] = useState(
    initialData?.remote_preference || "any",
  );
  const [salaryExpectation, setSalaryExpectation] = useState(
    initialData?.salary_expectation || "",
  );
  const [preferredLocations, setPreferredLocations] = useState(
    initialData?.preferred_locations?.join(", ") || "",
  );
  const [coverLetterTone, setCoverLetterTone] = useState(
    initialData?.cover_letter_tone || "formal",
  );

  useEffect(() => {
    if (extractedData) {
      if (extractedData.full_name) setFullName(extractedData.full_name);
      if (extractedData.phone) setPhone(extractedData.phone);
      if (extractedData.location) setLocation(extractedData.location);
      if (extractedData.linkedin_url)
        setLinkedinUrl(extractedData.linkedin_url);
      if (extractedData.portfolio_url)
        setPortfolioUrl(extractedData.portfolio_url);
      if (extractedData.github_url) setGithubUrl(extractedData.github_url);
      if (extractedData.work_authorization)
        setWorkAuthorization(extractedData.work_authorization);

      if (extractedData.current_title)
        setCurrentTitle(extractedData.current_title);
      if (extractedData.experience_level)
        setExperienceLevel(extractedData.experience_level);
      if (
        extractedData.years_experience !== undefined &&
        extractedData.years_experience !== null
      ) {
        setYearsExperience(extractedData.years_experience.toString());
      }
      if (extractedData.skills) setSkills(extractedData.skills);
      if (extractedData.industries) setIndustries(extractedData.industries);
      if (extractedData.work_experience)
        setWorkExperience(extractedData.work_experience);
      if (extractedData.projects) setProjects(extractedData.projects);

      if (extractedData.education) {
        if (extractedData.education.degree)
          setDegree(extractedData.education.degree);
        if (extractedData.education.field)
          setFieldOfStudy(extractedData.education.field);
        if (extractedData.education.institution)
          setInstitution(extractedData.education.institution);
        if (extractedData.education.graduationYear)
          setGraduationYear(extractedData.education.graduationYear);
      }

      if (extractedData.job_titles_seeking)
        setJobTitlesSeeking(extractedData.job_titles_seeking.join(", "));
      if (extractedData.remote_preference)
        setRemotePreference(extractedData.remote_preference);
      if (extractedData.salary_expectation)
        setSalaryExpectation(extractedData.salary_expectation);
      if (extractedData.preferred_locations)
        setPreferredLocations(extractedData.preferred_locations.join(", "));
      if (extractedData.cover_letter_tone)
        setCoverLetterTone(extractedData.cover_letter_tone);

      // Clear the extracted data so it only runs once per extraction
      setExtractedData(null);
    }
  }, [extractedData, setExtractedData]);

  function addSkill() {
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setSkillInput("");
    }
  }

  function removeSkill(skill: string) {
    setSkills(skills.filter((s) => s !== skill));
  }

  function addIndustry() {
    const trimmed = industryInput.trim();
    if (trimmed && !industries.includes(trimmed)) {
      setIndustries([...industries, trimmed]);
      setIndustryInput("");
    }
  }

  function removeIndustry(industry: string) {
    setIndustries(industries.filter((i) => i !== industry));
  }

  function addProject() {
    if (projects.length >= 3) return;
    setProjects([
      ...projects,
      {
        name: "",
        description: "",
        technologies: "",
        link: "",
      },
    ]);
  }

  function updateProject(index: number, field: keyof Project, value: string) {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    setProjects(updated);
  }

  function addWorkExperience() {
    if (workExperience.length >= 3) return;
    setWorkExperience([
      ...workExperience,
      {
        company: "",
        title: "",
        startDate: "",
        endDate: "",
        current: false,
        responsibilities: "",
      },
    ]);
  }

  function updateWorkExperience(
    index: number,
    field: keyof WorkExperience,
    value: string | boolean,
  ) {
    const updated = [...workExperience];
    updated[index] = { ...updated[index], [field]: value };
    if (field === "current" && value === true) {
      updated[index].endDate = "";
    }
    setWorkExperience(updated);
  }

  function handleSave() {
    startTransition(async () => {
      setSaveStatus("idle");
      const data: Partial<Profile> = {
        full_name: fullName,
        phone,
        location,
        linkedin_url: linkedinUrl,
        portfolio_url: portfolioUrl,
        github_url: githubUrl,
        work_authorization: workAuthorization as any,
        current_title: currentTitle,
        experience_level: experienceLevel as any,
        years_experience: parseInt(yearsExperience) || null,
        skills,
        industries,
        work_experience: workExperience,
        projects,
        education: {
          degree,
          field: fieldOfStudy,
          institution,
          graduationYear,
        },
        job_titles_seeking: jobTitlesSeeking
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        remote_preference: remotePreference as any,
        salary_expectation: salaryExpectation,
        preferred_locations: preferredLocations
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        cover_letter_tone: coverLetterTone as any,
      };

      const res = await saveProfile(data);
      if (res?.error) {
        setSaveStatus("error");
      } else {
        setSaveStatus("success");
        setTimeout(() => setSaveStatus("idle"), 3000);
      }
    });
  }

  return (
    <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-text-primary">
        Profile Information
      </h2>
      <p className="text-sm text-text-secondary mt-1">
        This context is used to accurately represent you in agent interactions.
      </p>

      {/* ── Personal Info ── */}
      <div className="mt-8">
        <h3 className="text-base font-semibold text-text-primary mb-4">
          Personal Info
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASSES}>Full Name</label>
            <input
              type="text"
              className={INPUT_CLASSES}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>Email</label>
            <input
              type="email"
              className={`${INPUT_CLASSES} disabled:bg-surface-secondary disabled:cursor-not-allowed`}
              value={email}
              disabled
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>Phone Number</label>
            <input
              type="tel"
              className={INPUT_CLASSES}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>Location</label>
            <input
              type="text"
              className={INPUT_CLASSES}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, Country"
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>LinkedIn URL</label>
            <input
              type="url"
              className={INPUT_CLASSES}
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>Portfolio URL</label>
            <input
              type="url"
              className={INPUT_CLASSES}
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>GitHub URL</label>
            <input
              type="url"
              className={INPUT_CLASSES}
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className={LABEL_CLASSES}>Work Authorization</label>
            <div className="relative">
              <select
                className={SELECT_CLASSES}
                value={workAuthorization}
                onChange={(e) => setWorkAuthorization(e.target.value as any)}
              >
                {WORK_AUTHORIZATIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Professional Info ── */}
      <div className="mt-10">
        <h3 className="text-base font-semibold text-text-primary mb-4">
          Professional Info
        </h3>

        <div>
          <label className={LABEL_CLASSES}>Current/Recent Job Title</label>
          <input
            type="text"
            className={INPUT_CLASSES}
            value={currentTitle}
            onChange={(e) => setCurrentTitle(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className={LABEL_CLASSES}>Experience Level</label>
            <div className="relative">
              <select
                className={SELECT_CLASSES}
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value as any)}
              >
                {EXPERIENCE_LEVELS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted pointer-events-none" />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASSES}>Years of Experience</label>
            <input
              type="number"
              className={INPUT_CLASSES}
              value={yearsExperience}
              onChange={(e) => setYearsExperience(e.target.value)}
            />
          </div>
        </div>

        {/* Skills tag input */}
        <div className="mt-4">
          <label className={LABEL_CLASSES}>Skills</label>
          <div className="flex gap-2">
            <input
              type="text"
              className={`flex-1 ${INPUT_CLASSES}`}
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="Add a skill"
            />
            <button
              type="button"
              onClick={addSkill}
              className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors"
            >
              Add
            </button>
          </div>
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-sm text-text-primary"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="text-text-muted hover:text-text-primary transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Industries tag input */}
        <div className="mt-4">
          <label className={LABEL_CLASSES}>
            Industries Worked In (Optional)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              className={`flex-1 ${INPUT_CLASSES}`}
              value={industryInput}
              onChange={(e) => setIndustryInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addIndustry();
                }
              }}
              placeholder="E.g. FinTech, Healthcare"
            />
            <button
              type="button"
              onClick={addIndustry}
              className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors"
            >
              Add
            </button>
          </div>
          {industries.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {industries.map((industry) => (
                <span
                  key={industry}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-sm text-text-primary"
                >
                  {industry}
                  <button
                    type="button"
                    onClick={() => removeIndustry(industry)}
                    className="text-text-muted hover:text-text-primary transition-colors"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Projects ── */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-text-primary">
            Project Details
          </h3>
          {projects.length < 3 && (
            <button
              type="button"
              onClick={addProject}
              className="text-sm font-medium text-accent hover:text-accent-dark transition-colors"
            >
              + Add project
            </button>
          )}
        </div>

        <div className="space-y-4">
          {projects.map((entry, index) => (
            <div
              key={index}
              className="rounded-lg border border-border p-4 space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASSES}>Project Name</label>
                  <input
                    type="text"
                    className={INPUT_CLASSES}
                    value={entry.name || ""}
                    onChange={(e) =>
                      updateProject(index, "name", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASSES}>Link / URL</label>
                  <input
                    type="url"
                    className={INPUT_CLASSES}
                    value={entry.link || ""}
                    onChange={(e) =>
                      updateProject(index, "link", e.target.value)
                    }
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLASSES}>
                  Technologies Used (comma separated)
                </label>
                <input
                  type="text"
                  className={INPUT_CLASSES}
                  value={entry.technologies || ""}
                  onChange={(e) =>
                    updateProject(index, "technologies", e.target.value)
                  }
                  placeholder="React, Node.js, PostgreSQL"
                />
              </div>

              <div>
                <label className={LABEL_CLASSES}>Description</label>
                <textarea
                  className={`${INPUT_CLASSES} min-h-[60px] resize-y`}
                  value={entry.description || ""}
                  onChange={(e) =>
                    updateProject(index, "description", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Work Experience ── */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-text-primary">
            Work Experience
          </h3>
          {workExperience.length < 3 && (
            <button
              type="button"
              onClick={addWorkExperience}
              className="text-sm font-medium text-accent hover:text-accent-dark transition-colors"
            >
              + Add role
            </button>
          )}
        </div>

        <div className="space-y-4">
          {workExperience.map((entry, index) => (
            <div
              key={index}
              className="rounded-lg border border-border p-4 space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASSES}>Company Name</label>
                  <input
                    type="text"
                    className={INPUT_CLASSES}
                    value={entry.company || ""}
                    onChange={(e) =>
                      updateWorkExperience(index, "company", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className={LABEL_CLASSES}>Job Title</label>
                  <input
                    type="text"
                    className={INPUT_CLASSES}
                    value={entry.title || ""}
                    onChange={(e) =>
                      updateWorkExperience(index, "title", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASSES}>Start Date</label>
                  <input
                    type="text"
                    className={INPUT_CLASSES}
                    value={entry.startDate || ""}
                    onChange={(e) =>
                      updateWorkExperience(index, "startDate", e.target.value)
                    }
                    placeholder="January 2022"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                      End Date
                    </span>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!entry.current}
                        onChange={(e) =>
                          updateWorkExperience(
                            index,
                            "current",
                            e.target.checked,
                          )
                        }
                        className="h-4 w-4 rounded border-border-muted text-accent focus:ring-accent accent-accent"
                      />
                      <span className="text-xs text-text-secondary">
                        Currently working here
                      </span>
                    </label>
                  </div>
                  <input
                    type="text"
                    className={`${INPUT_CLASSES} ${
                      entry.current
                        ? "bg-surface-secondary text-text-muted cursor-not-allowed"
                        : ""
                    }`}
                    value={entry.endDate || ""}
                    onChange={(e) =>
                      updateWorkExperience(index, "endDate", e.target.value)
                    }
                    placeholder="December 2024"
                    disabled={entry.current}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLASSES}>Key Responsibilities</label>
                <textarea
                  className={`${INPUT_CLASSES} min-h-[80px] resize-y`}
                  value={entry.responsibilities || ""}
                  onChange={(e) =>
                    updateWorkExperience(
                      index,
                      "responsibilities",
                      e.target.value,
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Education ── */}
      <div className="mt-10">
        <h3 className="text-base font-semibold text-text-primary mb-4">
          Education
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASSES}>Highest Degree</label>
            <div className="relative">
              <select
                className={SELECT_CLASSES}
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
              >
                {DEGREE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted pointer-events-none" />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASSES}>Field of Study</label>
            <input
              type="text"
              className={INPUT_CLASSES}
              value={fieldOfStudy}
              onChange={(e) => setFieldOfStudy(e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>Institution Name</label>
            <input
              type="text"
              className={INPUT_CLASSES}
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="E.g. State University"
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>Graduation Year</label>
            <input
              type="text"
              className={INPUT_CLASSES}
              value={graduationYear}
              onChange={(e) => setGraduationYear(e.target.value)}
              placeholder="YYYY"
            />
          </div>
        </div>
      </div>

      {/* ── Job Preferences ── */}
      <div className="mt-10">
        <h3 className="text-base font-semibold text-text-primary mb-4">
          Job Preferences
        </h3>

        <div>
          <label className={LABEL_CLASSES}>Job Titles Seeking</label>
          <input
            type="text"
            className={INPUT_CLASSES}
            value={jobTitlesSeeking}
            onChange={(e) => setJobTitlesSeeking(e.target.value)}
            placeholder="E.g. Software Engineer, Full Stack Developer"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className={LABEL_CLASSES}>Remote Preference</label>
            <div className="relative">
              <select
                className={SELECT_CLASSES}
                value={remotePreference}
                onChange={(e) => setRemotePreference(e.target.value as any)}
              >
                {REMOTE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted pointer-events-none" />
            </div>
          </div>
          <div>
            <label className={LABEL_CLASSES}>
              Salary Expectation (Optional)
            </label>
            <input
              type="text"
              className={INPUT_CLASSES}
              value={salaryExpectation}
              onChange={(e) => setSalaryExpectation(e.target.value)}
              placeholder="E.g. ₹12L+"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className={LABEL_CLASSES}>
              Preferred Locations (Optional)
            </label>
            <input
              type="text"
              className={INPUT_CLASSES}
              value={preferredLocations}
              onChange={(e) => setPreferredLocations(e.target.value)}
              placeholder="Bangalore"
            />
          </div>
          <div>
            <label className={LABEL_CLASSES}>Cover Letter Tone</label>
            <div className="relative">
              <select
                className={SELECT_CLASSES}
                value={coverLetterTone}
                onChange={(e) => setCoverLetterTone(e.target.value as any)}
              >
                {TONE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Save Button ── */}
      <div className="mt-10">
        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          className="w-full flex items-center justify-center gap-2 rounded-md bg-accent py-3 text-sm font-medium text-accent-foreground hover:bg-accent-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          {isPending
            ? "Saving..."
            : saveStatus === "success"
              ? "Saved Successfully"
              : "Save Profile"}
        </button>
        {saveStatus === "error" && (
          <p className="text-sm text-error mt-2 text-center">
            Failed to save profile. Please try again.
          </p>
        )}
      </div>
    </div>
  );
}
