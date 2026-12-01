import Education from "@/components/sections/education";
import Header from "@/components/sections/header";
import Languages from "@/components/sections/languages";
import ProfessionalExperience from "@/components/sections/professional-experience";
import Projects from "@/components/sections/projects";
import TechnicalSkills from "@/components/sections/technical-skills";
import { inter } from "@/app/fonts";
import { getResumeData, type Language } from "@/lib";

export default function Resume({ language }: { language: Language }) {
  const resume = getResumeData(language);

  return (
    <div className={`resume ${inter.className}`} lang={language}>
      <Header data={resume} />
      <ProfessionalExperience data={resume} />
      <TechnicalSkills data={resume} />
      <Projects data={resume} />
      <Education data={resume} />
      <Languages data={resume} />
    </div>
  );
}
