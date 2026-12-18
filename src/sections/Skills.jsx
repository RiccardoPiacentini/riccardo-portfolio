
import translations from "../translations/translations.js";

function Skills({ language }) {
  const t = translations[language].skills;

  const skillGroups = [
    {
      number: "01",
      title: t.groups[0].title,
      description: t.groups[0].description,
      skills: ["Python", "JavaScript", "HTML", "CSS"],
    },
    {
      number: "02",
      title: t.groups[1].title,
      description: t.groups[1].description,
      skills: ["React", "Vite", "Responsive Design"],
    },
    {
      number: "03",
      title: t.groups[2].title,
      description: t.groups[2].description,
      skills: ["Git", "GitHub", "Cloudflare", "Framer"],
    },
    {
      number: "04",
      title: t.groups[3].title,
      description: t.groups[3].description,
      skills: ["Gemini API", "Telegram Bot API", "Stripe"],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-header">
        <p className="section-label">{t.label}</p>

        <h2>
          {t.title} <span>{t.titleAccent}</span>
        </h2>

        <p>{t.description}</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.number}>
            <div className="skill-card-top">
              <span>{group.number}</span>
              <span>+</span>
            </div>

            <h3>{group.title}</h3>
            <p>{group.description}</p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
