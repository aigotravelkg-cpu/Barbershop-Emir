import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  SERVICE_CATEGORY_KEYS,
  SERVICES,
  STUDIO_IMAGES,
} from '../data/barbershopData';
import {
  TRANSLATIONS,
  type Language,
  type LocalizedService,
  type ServiceCategoryKey,
} from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  language: Language;
  onSelectService: (service: LocalizedService) => void;
}

export function ServicesSection({ language, onSelectService }: ServicesSectionProps) {
  const [activeCategoryKey, setActiveCategoryKey] = useState<ServiceCategoryKey>('all');
  const t = TRANSLATIONS[language].services;

  const filteredServices =
    activeCategoryKey === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.categoryKey === activeCategoryKey);

  const royalShaveService = SERVICES.find((s) => s.id === 'royal-shave') || SERVICES[0];

  return (
    <section id="services" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Section Header + Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
            <h2 className="font-display font-semibold text-[clamp(2rem,3.2vw,3rem)] leading-[1.1] text-[#F4F1EA] [text-wrap:balance]">
              {t.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.tabListAria}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#151514] border border-white/10 self-start lg:self-auto"
          >
            {SERVICE_CATEGORY_KEYS.map((categoryKey) => {
              const isActive = activeCategoryKey === categoryKey;
              return (
                <button
                  key={categoryKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategoryKey(categoryKey)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54] ${
                    isActive
                      ? 'bg-[#C89B54] text-[#0D0D0D]'
                      : 'text-[#9E988E] hover:text-[#F4F1EA]'
                  }`}
                >
                  {t.categories[categoryKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Col Layout: Service List + Ritual Visual Feature */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-white/10 border-b border-white/10">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="py-6 first:pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="max-w-xl">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-medium text-[#C89B54] tabular-nums">
                      {service.index}.
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1EA] group-hover:text-[#C89B54] transition-colors duration-150">
                      {service.title[language]}
                    </h3>
                  </div>

                  <p className="mt-2 text-sm leading-[1.6] text-[#9E988E]">
                    {service.description[language]}
                  </p>

                  <p className="mt-2.5 text-xs text-[#7D786F] tabular-nums">
                    {service.categoryLabel[language]} <span aria-hidden="true">·</span>{' '}
                    {service.durationMin} {t.minUnit}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                  <p className="text-lg font-semibold text-[#F4F1EA] tabular-nums whitespace-nowrap">
                    {service.priceKgs.toLocaleString('ru-RU')} {t.currency}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-white/15 text-[#F4F1EA] hover:border-[#C89B54] hover:text-[#C89B54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.selectButton}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Featured Ritual Visual Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#151514] border border-white/10">
            <div className="aspect-[4/3] overflow-hidden bg-[#1C1B19]">
              <ResilientImage
                src={STUDIO_IMAGES.razorShave}
                alt={t.featuredAlt}
                fallbackTitle={t.featuredTitle}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 lg:p-8">
              <p className="text-xs text-[#C89B54]">{t.featuredKicker}</p>
              <h3 className="mt-2 font-display text-2xl lg:text-3xl font-semibold text-[#F4F1EA]">
                {t.featuredTitle}
              </h3>
              <p className="mt-3 text-sm leading-[1.65] text-[#9E988E]">
                {t.featuredDescription}
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#9E988E] tabular-nums">{t.featuredMeta}</p>
                  <p className="text-lg font-semibold text-[#F4F1EA] tabular-nums">
                    {royalShaveService.priceKgs.toLocaleString('ru-RU')} {t.currency}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(royalShaveService)}
                  className="px-5 py-2.5 text-sm font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
                >
                  {t.featuredCta}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
