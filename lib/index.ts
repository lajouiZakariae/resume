import { data as resumeEn } from "../data/resume-en";
import { data as resumeFr } from "../data/resume-fr";

export type Language = "en" | "fr";
export type ResumeData = typeof resumeEn;

export function getResumeData(language: Language = "en"): ResumeData {
  return language === "fr" ? resumeFr : resumeEn;
}

export function removeProtocol(url: string) {
  return url.replace(/(^\w+:|^)\/\//, "");
}
