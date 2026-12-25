import { useState } from 'react';
import { Check, Copy, MapPin, Phone, Trash2 } from 'lucide-react';
import { BARBERS, SERVICES, STUDIO_INFO } from '../data/barbershopData';
import { TRANSLATIONS, type Language } from '../data/i18n';
import type { SavedBooking } from './BookingModal';

interface LocationContactSectionProps {
  language: Language;
  onOpenBooking: () => void;
  savedBookings: SavedBooking[];
  onRemoveBooking: (id: string) => void;
}

export function LocationContactSection({
  language,
  onOpenBooking,
  savedBookings,
  onRemoveBooking,
}: LocationContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  const t = TRANSLATIONS[language].contacts;
  const currency = TRANSLATIONS[language].services.currency;

  const embedUrl = `https://maps.google.com/maps?${new URLSearchParams({
    q: t.mapQuery,
    hl: t.hlCode,
    z: '16',
    t: mapType === 'satellite' ? 'k' : 'm',
    output: 'embed',
  }).toString()}`;

  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    t.mapQuery
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(t.addressValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacts" className="py-16 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Saved Local Appointments Banner */}
        {savedBookings.length > 0 && (
          <div className="mb-12 bg-[#151514] border border-[#C89B54]/40 p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <p className="text-xs text-[#C89B54]">{t.savedKicker}</p>
                <h3 className="font-display text-2xl font-semibold text-[#F4F1EA] mt-1">
                  {t.savedHeading}
                </h3>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="px-4 py-2 text-xs font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                {t.bookAnother}
              </button>
            </div>

            <div className="mt-4 divide-y divide-white/10">
              {savedBookings.map((booking) => {
                const matchedService = SERVICES.find((s) => s.id === booking.serviceId);
                const matchedBarber = BARBERS.find((b) => b.id === booking.barberId);
                const displayServiceTitle =
                  matchedService?.title[language] ?? booking.serviceTitle;
                const displayBarberName =
                  matchedBarber?.name[language] ?? booking.barberName;

                return (
                  <div
                    key={booking.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#F4F1EA]">
                        {displayServiceTitle} <span aria-hidden="true">·</span>{' '}
                        <span className="text-[#C89B54] tabular-nums">
                          {booking.priceKgs.toLocaleString('ru-RU')} {currency}
                        </span>
                      </p>
                      <p className="mt-1 text-xs text-[#9E988E] tabular-nums">
                        {booking.dateLabel} · {booking.time} <span aria-hidden="true">·</span>{' '}
                        {t.masterLabel}: {displayBarberName} <span aria-hidden="true">·</span>{' '}
                        {t.codeLabel}: {booking.code}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveBooking(booking.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#9E988E] hover:text-[#F4F1EA] border border-white/10 hover:border-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.cancelBooking}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Contact Info & Direct Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm text-[#C89B54] mb-2">{t.kicker}</p>
              <h2 className="font-display font-semibold text-[clamp(2rem,3.2vw,3rem)] leading-[1.1] text-[#F4F1EA] [text-wrap:balance]">
                {t.heading}
              </h2>
              <p className="mt-4 text-sm leading-[1.65] text-[#9E988E] max-w-[44ch]">
                {t.subtext}
              </p>

              <dl className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
                <div className="py-4 flex items-start justify-between gap-4">
                  <dt className="text-xs text-[#9E988E]">{t.addressLabel}</dt>
                  <dd className="text-sm font-medium text-[#F4F1EA] text-right">
                    {t.addressValue}
                  </dd>
                </div>
                <div className="py-4 flex items-start justify-between gap-4">
                  <dt className="text-xs text-[#9E988E]">{t.hoursLabel}</dt>
                  <dd className="text-sm font-medium text-[#F4F1EA] text-right tabular-nums">
                    {t.hoursValue}
                  </dd>
                </div>
                <div className="py-4 flex items-start justify-between gap-4">
                  <dt className="text-xs text-[#9E988E]">{t.phoneLabel}</dt>
                  <dd className="text-right">
                    <a
                      href={`tel:${STUDIO_INFO.phoneRaw}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F1EA] hover:text-[#C89B54] transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#C89B54]" aria-hidden="true" />
                      <span>{STUDIO_INFO.phone}</span>
                    </a>
                  </dd>
                </div>
                <div className="py-4 flex items-start justify-between gap-4">
                  <dt className="text-xs text-[#9E988E]">{t.instagramLabel}</dt>
                  <dd className="text-sm font-medium text-[#F4F1EA] text-right">
                    {STUDIO_INFO.instagramHandle}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-7 py-3.5 text-sm font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
              >
                {t.bookOnline}
              </button>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium border border-white/15 text-[#F4F1EA] hover:border-[#C89B54] hover:text-[#C89B54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#C89B54]" aria-hidden="true" />
                    <span>{t.addressCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{t.copyAddress}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Interactive Google Maps Iframe Card */}
          <div className="lg:col-span-7 bg-[#151514] border border-white/10 p-6 lg:p-8 flex flex-col justify-between min-h-[420px]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-sm font-medium text-[#F4F1EA]">
                <MapPin className="w-4 h-4 text-[#C89B54]" aria-hidden="true" />
                <span>{t.mapTitle}</span>
              </div>

              <div
                role="group"
                aria-label={t.mapModeAria}
                className="inline-flex items-center gap-1 p-1 bg-[#0D0D0D] border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setMapType('roadmap')}
                  className={`px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mapType === 'roadmap'
                      ? 'bg-[#C89B54] text-[#0D0D0D]'
                      : 'text-[#9E988E] hover:text-[#F4F1EA]'
                  }`}
                >
                  {t.mapRoadmap}
                </button>
                <button
                  type="button"
                  onClick={() => setMapType('satellite')}
                  className={`px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mapType === 'satellite'
                      ? 'bg-[#C89B54] text-[#0D0D0D]'
                      : 'text-[#9E988E] hover:text-[#F4F1EA]'
                  }`}
                >
                  {t.mapSatellite}
                </button>
              </div>
            </div>

            <div className="relative my-5 flex-1 min-h-[320px] bg-[#0D0D0D] border border-white/10 overflow-hidden">
              <iframe
                title={t.mapIframeTitle}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full min-h-[320px] border-0 block"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9E988E]">
              <span>
                {t.landmarkPrefix} {t.landmarkValue}
              </span>
              <a
                href={externalMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C89B54] hover:text-[#DBB270] transition-colors whitespace-nowrap shrink-0"
              >
                {t.openInGoogleMaps}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
