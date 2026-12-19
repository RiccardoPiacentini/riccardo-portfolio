import { useState, useEffect } from "react";
import { X } from "lucide-react";
import translations from "../translations/translations.js";
import "./ProjectModal.css";

function Projects({ language }) {
  const t = translations[language].projects;

  // Indice del progetto aperto nella finestra (null = finestra nascosta)
  const [activeIndex, setActiveIndex] = useState(null);

  const projects = [
    {
      number: "01",
      name: "JARVIS",
      category: t.items[0].category,
      description: t.items[0].description,
      details: t.details[0],
      technologies: ["Python", "Gemini API", "Telegram", "Cloudflare"],
      github: null, // es. "https://github.com/RiccardoPiacentini/jarvis"
    },
    {
      number: "02",
      name: "NOTATUA",
      category: t.items[1].category,
      description: t.items[1].description,
      details: t.details[1],
      technologies: ["Framer", "Stripe", "Suno"],
      github: null,
    },
    {
      number: "03",
      name: "Personal Portfolio",
      category: t.items[2].category,
      description: t.items[2].description,
      details: t.details[2],
      technologies: ["React", "JavaScript", "CSS"],
      github: null,
    },
  ];

  const activeProject =
    activeIndex !== null ? projects[activeIndex] : null;

  const closeModal = () => setActiveIndex(null);

  // Chiusura con ESC e blocco dello scroll della pagina quando la finestra è aperta
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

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
        {projects.map((project, index) => (
          <article
            className="project-card clickable"
            key={project.number}
            onClick={() => setActiveIndex(index)}
          >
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

            <button type="button" className="project-link">
              {t.explore} <span>↗</span>
            </button>
          </article>
        ))}
      </div>

      {activeProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={closeModal}
              aria-label={t.modal.close}
            >
              <X size={18} />
            </button>

            <div className="modal-top">
              <span>{activeProject.number}</span>
              <span>{activeProject.category}</span>
            </div>

            <h3 id="modal-title">{activeProject.name}</h3>

            <div className="modal-section">
              <p className="modal-label">{t.modal.overview}</p>
              <p className="modal-text">
                {activeProject.details.overview}
              </p>
            </div>

            <div className="modal-section">
              <p className="modal-label">{t.modal.features}</p>
              <ul className="modal-features">
                {activeProject.details.features.map(
                  (feature, featureIndex) => (
                    <li key={feature}>
                      <span>
                        {String(featureIndex + 1).padStart(2, "0")}
                      </span>
                      {feature}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="modal-section">
              <p className="modal-label">{t.modal.technologies}</p>
              <div className="project-technologies">
                {activeProject.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            {activeProject.github && (
              <a
                href={activeProject.github}
                target="_blank"
                rel="noreferrer"
                className="hero-button primary modal-github"
              >
                GitHub <span>↗</span>
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
