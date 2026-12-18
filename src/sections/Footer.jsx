
import translations from "../translations/translations.js";

function Footer({ language }) {
  const t = translations[language].footer;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo">
          RP.
        </a>

        <p>
          © {currentYear} Riccardo Piacentini.
          {t.copyright}
        </p>

        <a href="#home" className="back-to-top">
          {t.backToTop} ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
