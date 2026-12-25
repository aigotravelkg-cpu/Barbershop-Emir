import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';

interface HeaderProps {
  language: Language;
  onOpenBooking: () => void;
}

export function Header({ language, onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  const navLinks = [
    { href: '#services', label: t.services },
    { href: '#masters', label: t.masters },
    { href: '#atmosphere', label: t.atmosphere },
    { href: '#contacts', label: t.contacts },
  ];

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0D0D0D]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-[0.06em] text-[#F4F1EA] hover:text-[#C89B54] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B54]"
        >
          KÖL BARBER
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label={t.ariaMain}
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#9E988E]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F4F1EA] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#C89B54] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B54]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-5 py-2.5 text-sm font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
          >
            {t.book}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F4F1EA] border border-white/15 hover:border-[#C89B54] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#151514] border-b border-white/10 px-6 py-5">
          <nav aria-label={t.ariaMobile} className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="py-2.5 text-base font-medium text-[#F4F1EA] hover:text-[#C89B54] border-b border-white/5 last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
