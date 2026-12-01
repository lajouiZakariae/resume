import { removeProtocol, type Language, type ResumeData } from "@/lib";

export default function Projects({ data, language }: { data: ResumeData; language: Language }) {
  const { projects } = data;
  return (
    <section className="resume-section resume-section--compact">
      <h2 className="resume-section__heading">{language === "en" ? "Notable Projects" : "Projets notables"}</h2>
      <div className="resume-section__content">
        {projects.map((project) => (
          <article key={project.name} className="resume-project">
            <div className="resume-project__header">
              <div className="resume-project__name">{project.name}</div>
              <a href={project.link} className="resume-project__link">
                {removeProtocol(project.link)}
              </a>
            </div>
            <div className="resume-project__tech">
              {language === "en" ? "Tech Stack" : "Technologies"}: {project.techStack}
            </div>
            <div className="resume-project__description">
              {project.description}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
