
import translations from "../translations/translations.js";

function About({ language }) {
  const t = translations[language].about;

  return (
    <section id="about" className="about">
      <div className="about-heading">
        <p className="section-label">{t.label}</p>

        <h2>
          {t.title} <span>{t.titleAccent}</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>
            {t.subtitle}
            <br />
            {t.subtitleAccent}
          </h3>

          <p>{t.description[0]}</p>
          <p>{t.description[1]}</p>
          <p>{t.description[2]}</p>
        </div>

        <div className="about-details">
          <div className="about-detail">
            <span className="detail-number">01</span>
            <div>
              <h4>{t.education}</h4>
              <p>{t.university}</p>
              <span>{t.degree}</span>
            </div>
          </div>

          <div className="about-detail">
            <span className="detail-number">02</span>
            <div>
              <h4>{t.interests}</h4>
              <p>{t.interestItems[0]}</p>
              <span>
                {t.interestItems.slice(1).join(" · ")}
              </span>
            </div>
          </div>

          <div className="about-detail">
            <span className="detail-number">03</span>
            <div>
              <h4>{t.mindset}</h4>
              <p>{t.mindsetItems[0]}</p>
              <span>
                {t.mindsetItems.slice(1).join(" · ")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
