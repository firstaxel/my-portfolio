"use client";

import { createContext, useContext } from "react";
import type { ReactNode } from "react";

import type { Project } from "@/lib/projects";
import type { PortfolioSettingsData } from "@/lib/site";

interface PortfolioContent {
  settings: PortfolioSettingsData;
  projects: Project[];
}

const PortfolioContentContext = createContext<PortfolioContent | null>(null);

export function PortfolioContentProvider({
  content,
  children,
}: {
  content: PortfolioContent;
  children: ReactNode;
}) {
  return (
    <PortfolioContentContext.Provider value={content}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent() {
  const content = useContext(PortfolioContentContext);
  if (!content)
    throw new Error("PortfolioContentProvider is missing from this route.");
  return content;
}
