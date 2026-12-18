
import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import translations from "../translations/translations.js";
function Navbar({ language, onLanguageChange }) {
  const t = translations[language].nav;
  const [menuOpen, setMenuOpen] = useState(false);

  const languages = [
    { code: "EN", name: "English" },
    { code: "IT", name: "Italiano" },
    { code: "ES", name: "Español" },
    { code: "DE", name: "Deutsch" },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        RP.
      </a>

      <div className="navbar-right">
      <div className="navbar-links">
        <a href="#home">{t.home}</a>
        <a href="#work">{t.work}</a>
        <a href="#about">{t.about}</a>
        <a href="#contact">{t.contact}</a>
      </div>

        <div className="language-selector">
          <button
            className="language-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {language}
            <ChevronDown size={15} />
          </button>

          {menuOpen && (
            <div className="language-menu">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onLanguageChange(lang.code);
                    setMenuOpen(false);
                  }}
                >
                  {lang.name}
                  {language === lang.code && <Check size={15} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
