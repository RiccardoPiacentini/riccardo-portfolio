
import portrait from "../assets/portrait.png";
import translations from "../translations/translations.js";

function Hero({ language }) {
  const t = translations[language].hero;

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-label">
          {t.label}
        </p>

        <h1>
          {t.greeting}
          <br />
          <span>{t.name}</span>
        </h1>

        <h2>{t.subtitle}</h2>

        <p className="hero-description">
          {t.description}
        </p>

        <div className="hero-buttons">
          <a href="#work" className="hero-button primary">
            {t.explore} <span>→</span>
          </a>

          <a href="#contact" className="hero-button secondary">
            {t.getInTouch} <span>↗</span>
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/RiccardoPiacentini"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://it.linkedin.com/in/riccardo-piacentini-4849b03a8"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        <div className="hero-image-decoration"></div>

        <img
          src={portrait}
          alt="Riccardo Piacentini"
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default Hero;
