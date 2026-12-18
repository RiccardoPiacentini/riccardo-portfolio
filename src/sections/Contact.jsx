
import { useEffect, useState } from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import translations from "../translations/translations.js";

function getItalianTime() {
  const now = new Date();

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  });

  const parts = formatter.formatToParts(now);

  const hour = Number(
    parts.find((part) => part.type === "hour").value
  );

  const minute = parts.find(
    (part) => part.type === "minute"
  ).value;

  const timezone = parts.find(
    (part) => part.type === "timeZoneName"
  ).value;

  return {
    hour,
    time: `${hour.toString().padStart(2, "0")}:${minute}`,
    timezone,
  };
}

function Contact({ language }) {
  const t = translations[language].contact;

  const [localTime, setLocalTime] = useState(getItalianTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setLocalTime(getItalianTime());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const isAvailable =
    localTime.hour >= 8 && localTime.hour < 21;

  return (
    <section id="contact" className="contact">
      <div className="contact-header">
        <p className="section-label">{t.label}</p>

        <h2>
          {t.title}
          <br />
          <span>{t.titleAccent}</span>
        </h2>

        <p className="contact-description">
          {t.description}
        </p>
      </div>

      <div className="contact-main">
        <a
          href="mailto:riccardopiace06.lavoro@gmail.com"
          className="contact-email"
        >
          <div className="contact-icon">
            <Mail size={21} />
          </div>

          <div>
            <span className="contact-item-label">
              {t.emailLabel}
            </span>
            <h3>riccardopiace06.lavoro@gmail.com</h3>
          </div>

          <ArrowUpRight className="contact-arrow" size={22} />
        </a>

        <div className="availability">
          <div className="availability-status">
            <span
              className={`status-dot ${
                isAvailable ? "online" : "offline"
              }`}
            ></span>

            <span>
              {isAvailable ? t.available : t.asleep}
            </span>
          </div>

          <div className="local-clock">
            <span>{t.localTime}</span>
            <strong>
              {localTime.time}
              <small> {localTime.timezone}</small>
            </strong>
          </div>
        </div>
      </div>

      <div className="contact-bottom">
        <div>
          <span className="contact-item-label">
            {t.findMe}
          </span>

          <div className="social-links">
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

        <p className="contact-note">
          {t.note}
        </p>
      </div>
    </section>
  );
}

export default Contact;
