import { STUDIO_INFO } from '../data/barbershopData';
import { LANGUAGE_OPTIONS, TRANSLATIONS, type Language } from '../data/i18n';

interface FooterProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

export function Footer({ language, onChangeLanguage }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="border-t border-white/10 bg-[#0D0D0D] py-10">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="font-display text-xl font-semibold tracking-[0.06em] text-[#F4F1EA]">
            {STUDIO_INFO.name}
          </p>
          <p className="mt-1 text-xs text-[#9E988E]">{t.footer.locationHours}</p>
        </div>

        <nav
          aria-label={t.footer.navAria}
          className="flex flex-wrap items-center gap-6 text-xs text-[#9E988E]"
        >
          <a href="#services" className="hover:text-[#F4F1EA] transition-colors">
            {t.nav.services}
          </a>
          <a href="#masters" className="hover:text-[#F4F1EA] transition-colors">
            {t.nav.masters}
          </a>
          <a href="#atmosphere" className="hover:text-[#F4F1EA] transition-colors">
            {t.nav.atmosphere}
          </a>
          <a href="#contacts" className="hover:text-[#F4F1EA] transition-colors">
            {t.nav.contacts}
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-3 text-xs">
            {LANGUAGE_OPTIONS.map((option) => (
              <button
                key={option.code}
                type="button"
                onClick={() => onChangeLanguage(option.code)}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === option.code
                    ? 'text-[#C89B54] font-semibold'
                    : 'text-[#7D786F] hover:text-[#F4F1EA]'
                }`}
              >
                {option.shortLabel}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#7D786F]">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
