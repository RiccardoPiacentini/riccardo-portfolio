
import translations from "../translations/translations.js";

function Projects({ language }) {
  const t = translations[language].projects;

  const projects = [
    {
      number: "01",
      name: "JARVIS",
      category: t.items[0].category,
      description: t.items[0].description,
      technologies: ["Python", "Gemini API", "Telegram", "Cloudflare"],
      link: "#",
    },
    {
      number: "02",
      name: "NOTATUA",
      category: t.items[1].category,
      description: t.items[1].description,
      technologies: ["Framer", "Stripe", "Suno"],
      link: "#",
    },
    {
      number: "03",
      name: "Personal Portfolio",
      category: t.items[2].category,
      description: t.items[2].description,
      technologies: ["React", "JavaScript", "CSS"],
      link: "#",
    },
  ];

  return (
    <section id="work" className="projects">
      <div className="projects-header">
        <p className="section-label">{t.label}</p>

        <h2>
          {t.title} <span>{t.titleAccent}</span>
        </h2>

        <p>{t.description}</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>

            <h3>{project.name}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <a href={project.link} className="project-link">
              {t.explore} <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
