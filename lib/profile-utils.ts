import { Profile, MissingField } from "@/types";

export function calculateCompletion(profile: Partial<Profile> | null): {
  percentage: number;
  missing: MissingField[];
} {
  if (!profile) {
    return {
      percentage: 0,
      missing: [
        "FULL_NAME",
        "PHONE",
        "LOCATION",
        "TITLE",
        "EXPERIENCE",
        "YEARS",
        "SKILLS",
        "EDUCATION",
        "PREFERENCES",
      ],
    };
  }

  const missing: MissingField[] = [];

  if (!profile.full_name) missing.push("FULL_NAME");
  if (!profile.phone) missing.push("PHONE");
  if (!profile.location) missing.push("LOCATION");
  if (!profile.current_title) missing.push("TITLE");
  if (!profile.experience_level) missing.push("EXPERIENCE");
  if (
    profile.years_experience === null ||
    profile.years_experience === undefined
  ) {
    missing.push("YEARS");
  }
  if (!profile.skills || profile.skills.length === 0) {
    missing.push("SKILLS");
  }
  if (
    !profile.education ||
    !profile.education.degree ||
    !profile.education.institution
  ) {
    missing.push("EDUCATION");
  }
  if (!profile.job_titles_seeking || profile.job_titles_seeking.length === 0) {
    missing.push("PREFERENCES");
  }

  const totalFields = 9;
  const completedFields = totalFields - missing.length;
  const percentage = Math.round((completedFields / totalFields) * 100);

  return { percentage, missing };
}
