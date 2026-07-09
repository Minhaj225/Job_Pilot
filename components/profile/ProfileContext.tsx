"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Profile } from "@/types";

interface ProfileContextType {
  extractedData: Partial<Profile> | null;
  setExtractedData: (data: Partial<Profile> | null) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [extractedData, setExtractedData] = useState<Partial<Profile> | null>(null);

  return (
    <ProfileContext.Provider value={{ extractedData, setExtractedData }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfileContext() {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error("useProfileContext must be used within a ProfileProvider");
  }
  return context;
}
