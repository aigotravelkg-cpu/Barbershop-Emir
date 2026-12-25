import { ArrowUpRight } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/barbershopData';
import { LANGUAGE_OPTIONS, TRANSLATIONS, type Language } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onOpenBooking: () => void;
}

export function HeroSection({
  language,
  onChangeLanguage,
  onOpenBooking,
}: HeroSectionProps) {
  const t = TRANSLATIONS[language].hero;

  return (
    <section id="top" className="pt-6 pb-12 lg:pt-10 lg:pb-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Top Utility Strip: Location Marker + Language Switcher (below header to keep 3-zone Top Bar clean) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 lg:mb-8 border-b border-white/10">
          <p className="text-sm text-[#9E988E] tracking-wide">{t.locationLine}</p>

          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center gap-1 p-1 bg-[#151514] border border-white/10"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isActive = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onChangeLanguage(option.code)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54] ${
                    isActive
                      ? 'bg-[#C89B54] text-[#0D0D0D]'
                      : 'text-[#9E988E] hover:text-[#F4F1EA]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <h1 className="font-display font-semibold text-[clamp(2.4rem,4.1vw,3.9rem)] leading-[1.06] tracking-[-0.015em] text-[#F4F1EA] [text-wrap:balance]">
                {t.headline}
              </h1>

              <p className="mt-6 text-base leading-[1.65] text-[#B8B2A8] max-w-[46ch]">
                {t.subtitle}
              </p>
            </div>

            <div className="mt-8 lg:mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-7 py-3.5 text-sm font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
              >
                {t.ctaPrimary}
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#F4F1EA] hover:text-[#C89B54] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C89B54]"
              >
                <span>{t.ctaSecondary}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] border border-white/10 overflow-hidden bg-[#151514]">
              <ResilientImage
                src={STUDIO_IMAGES.heroInterior}
                alt={t.imageAlt}
                fallbackTitle="KÖL Barber Lounge"
                className="w-full h-full lg:h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Studio Strip */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-white/10">
          {t.facts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`py-5 lg:py-6 ${
                idx !== 0 ? 'sm:border-t-0 border-t border-white/10' : ''
              } ${idx % 2 === 1 ? 'sm:pl-6 lg:border-l lg:border-white/10' : ''} ${
                idx >= 2 ? 'sm:border-t lg:border-t-0 lg:pl-6 lg:border-l lg:border-white/10' : ''
              } ${idx === 1 ? 'lg:pl-6 lg:border-l lg:border-white/10' : ''} lg:pr-6`}
            >
              <p className="text-xs text-[#9E988E]">{fact.label}</p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F1EA] tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
