import type { Language, ResumeData } from "@/lib";

export default function TechnicalSkills({ data, language }: { data: ResumeData; language: Language }) {
  const { technicalSkills } = data;
  return (
    <section className="resume-section resume-section--compact">
      <h2 className="resume-section__heading">{language === "en" ? "Technical Skills" : "Compétences techniques"}</h2>
      <div className="resume-section__content">
        {technicalSkills.map((skill) => (
          <div key={skill.category} className="resume-skills__category">
            <div className="resume-skills__category-name">
              {skill.category}:
            </div>
            <div className="resume-skills__list">{skill.skills.join(", ")}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
