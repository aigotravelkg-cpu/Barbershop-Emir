import { REVIEWS, STUDIO_IMAGES } from '../data/barbershopData';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface AtmosphereSectionProps {
  language: Language;
}

export function AtmosphereSection({ language }: AtmosphereSectionProps) {
  const t = TRANSLATIONS[language].atmosphere;

  return (
    <section id="atmosphere" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Part 1: Craft & Tools Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] border border-white/10 overflow-hidden bg-[#151514]">
              <ResilientImage
                src={STUDIO_IMAGES.groomingTools}
                alt={t.toolsAlt}
                fallbackTitle="KÖL Barber"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
              <h2 className="font-display font-semibold text-[clamp(2rem,3.2vw,3rem)] leading-[1.1] text-[#F4F1EA] [text-wrap:balance]">
                {t.heading}
              </h2>
            </div>

            <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
              {t.standards.map((item) => (
                <div key={item.index} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#C89B54] tabular-nums">
                      {item.index}.
                    </span>
                    <h3 className="text-base font-semibold text-[#F4F1EA]">{item.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-[1.6] text-[#9E988E] pl-6">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Part 2: Adjacent Client Proof (Testimonials) */}
        <div className="mt-16 lg:mt-20 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-[#C89B54] mb-1.5">{t.reviewsKicker}</p>
              <h3 className="font-display text-2xl lg:text-3xl font-semibold text-[#F4F1EA]">
                {t.reviewsHeading}
              </h3>
            </div>
            <p className="text-xs text-[#9E988E] tabular-nums">{t.reviewsSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-[#151514] border border-white/10 p-6 flex flex-col justify-between"
              >
                <p className="text-sm leading-[1.7] text-[#D8D3C9]">
                  «{review.quote[language]}»
                </p>

                <footer className="mt-6 pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold text-[#F4F1EA]">
                    {review.author[language]}
                  </p>
                  <p className="mt-1 text-xs text-[#9E988E]">{review.origin[language]}</p>
                  <p className="mt-1.5 text-xs text-[#7D786F]">
                    {review.service[language]} <span aria-hidden="true">·</span>{' '}
                    {review.visitDate[language]}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
