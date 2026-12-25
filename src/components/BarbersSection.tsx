import { BARBERS } from '../data/barbershopData';
import { TRANSLATIONS, type Language, type LocalizedBarber } from '../data/i18n';
import { ResilientImage } from './ResilientImage';

interface BarbersSectionProps {
  language: Language;
  onSelectBarber: (barber: LocalizedBarber, slot?: string) => void;
}

export function BarbersSection({ language, onSelectBarber }: BarbersSectionProps) {
  const t = TRANSLATIONS[language].barbers;

  return (
    <section id="masters" className="py-16 lg:py-24 border-b border-white/10">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
            <h2 className="font-display font-semibold text-[clamp(2rem,3.2vw,3rem)] leading-[1.1] text-[#F4F1EA] [text-wrap:balance]">
              {t.heading}
            </h2>
          </div>

          <p className="text-sm text-[#9E988E] max-w-[42ch]">{t.subtext}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {BARBERS.map((barber) => (
            <article
              key={barber.id}
              className="flex flex-col bg-[#151514] border border-white/10"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#1C1B19]">
                <ResilientImage
                  src={barber.image}
                  alt={`${barber.name[language]} — ${barber.role[language]}`}
                  fallbackTitle={barber.name[language]}
                  className="w-full h-full object-cover object-[50%_15%]"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs text-[#9E988E] tabular-nums">
                    {barber.role[language]} <span aria-hidden="true">·</span>{' '}
                    {t.yearsLabel(barber.experienceYears)}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA]">
                    {barber.name[language]}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-[#C89B54]">
                    {barber.specialty[language]}
                  </p>

                  <p className="mt-3 text-sm leading-[1.6] text-[#9E988E]">
                    {barber.bio[language]}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="text-xs text-[#9E988E] mb-2.5">{t.todaySlots}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {barber.availableSlots.slice(0, 4).map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => onSelectBarber(barber, slot)}
                        className="px-3 py-1.5 text-xs font-medium tabular-nums bg-[#0D0D0D] border border-white/15 text-[#F4F1EA] hover:border-[#C89B54] hover:text-[#C89B54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54]"
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectBarber(barber)}
                    className="w-full py-3 px-4 text-sm font-semibold border border-[#C89B54]/60 text-[#F4F1EA] hover:bg-[#C89B54] hover:text-[#0D0D0D] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54]"
                  >
                    {t.chooseButton}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
