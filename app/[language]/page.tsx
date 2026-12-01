import Resume from "@/components/resume";
import { getResumeData, type Language } from "@/lib";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;

  if (language !== "en" && language !== "fr") {
    notFound();
  }

  const { name, role } = getResumeData(language as Language);
  return {
    title: `${name} - ${role}`,
    description: `Resume of ${name}, ${role}`,
  };
}

export default async function LanguagePage({
  params,
}: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await params;

  if (language !== "en" && language !== "fr") {
    notFound();
  }

  return <Resume language={language} />;
}
