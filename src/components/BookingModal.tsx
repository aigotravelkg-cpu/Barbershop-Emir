import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { BARBERS, SERVICES, STUDIO_INFO } from '../data/barbershopData';
import {
  TRANSLATIONS,
  type Language,
  type LocalizedBarber,
  type LocalizedService,
} from '../data/i18n';

export interface BookingCancellation {
  messageId: number;
  summary: string;
  token: string;
}

export interface SavedBooking {
  id: string;
  code: string;
  serviceId: string;
  serviceTitle: string;
  priceKgs: number;
  durationMin: number;
  barberId: string;
  barberName: string;
  dateIso: string;
  dateLabel: string;
  time: string;
  clientName: string;
  clientPhone: string;
  // Missing on bookings saved before they were sent to the barbershop.
  cancellation?: BookingCancellation;
}

interface BookingModalProps {
  language: Language;
  isOpen: boolean;
  initialService: LocalizedService | null;
  initialBarber: LocalizedBarber | null;
  initialSlot: string | null;
  onClose: () => void;
  onConfirmBooking: (booking: SavedBooking) => void;
}

interface DateOption {
  iso: string;
  shortLabel: string;
  fullLabel: string;
}

function getUpcomingDates(language: Language): DateOption[] {
  const t = TRANSLATIONS[language].booking;
  const result: DateOption[] = [];
  const base = new Date();

  for (let i = 0; i < 6; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dayNum = d.getDate();
    // Local date: toISOString() is UTC and gives yesterday before 06:00 in Kyrgyzstan.
    const iso = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, '0'),
      String(dayNum).padStart(2, '0'),
    ].join('-');
    const monthStr = t.months[d.getMonth()];
    const weekday = t.weekdays[d.getDay()];

    const shortLabel =
      i === 0
        ? `${t.todayPrefix}, ${dayNum}`
        : i === 1
          ? `${t.tomorrowPrefix}, ${dayNum}`
          : `${weekday}, ${dayNum} ${monthStr}`;
    const fullLabel = `${dayNum} ${monthStr} (${weekday})`;
    result.push({ iso, shortLabel, fullLabel });
  }
  return result;
}

const DEFAULT_SLOTS = ['10:30', '12:00', '14:00', '15:30', '17:00', '18:30', '20:00'];

export function BookingModal({
  language,
  isOpen,
  initialService,
  initialBarber,
  initialSlot,
  onClose,
  onConfirmBooking,
}: BookingModalProps) {
  const dates = getUpcomingDates(language);
  const t = TRANSLATIONS[language].booking;
  const ts = TRANSLATIONS[language].services;

  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState<string>('any');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(dates[0].iso);
  const [selectedTime, setSelectedTime] = useState<string>(DEFAULT_SLOTS[1]);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('+996 ');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedServiceId(initialService?.id ?? SERVICES[0].id);
    setSelectedBarberId(initialBarber?.id ?? 'any');
    setSelectedTime(
      initialSlot ?? initialBarber?.availableSlots[0] ?? DEFAULT_SLOTS[1]
    );
    setFormError(null);
    setConfirmedBooking(null);
  }, [isOpen, initialService, initialBarber, initialSlot]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const activeBarber =
    selectedBarberId === 'any'
      ? null
      : BARBERS.find((b) => b.id === selectedBarberId) ?? null;

  const availableSlots = activeBarber ? activeBarber.availableSlots : DEFAULT_SLOTS;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmitting) return;
    const trimmedName = clientName.trim();
    const digitsOnly = clientPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError(t.errorName);
      return;
    }

    if (digitsOnly.length < 9) {
      setFormError(t.errorPhone);
      return;
    }

    const chosenDate = dates.find((d) => d.iso === selectedDateIso) ?? dates[0];
    const assignedBarber =
      activeBarber ?? BARBERS[Math.floor(Math.random() * BARBERS.length)];
    const code = `KB-${Math.floor(1000 + Math.random() * 9000)}`;

    const booking: SavedBooking = {
      id: `${Date.now()}`,
      code,
      serviceId: activeService.id,
      serviceTitle: activeService.title[language],
      priceKgs: activeService.priceKgs,
      durationMin: activeService.durationMin,
      barberId: assignedBarber.id,
      barberName:
        selectedBarberId === 'any'
          ? `${assignedBarber.name[language]} ${t.firstAvailableSuffix}`
          : assignedBarber.name[language],
      dateIso: chosenDate.iso,
      dateLabel: chosenDate.fullLabel,
      time: selectedTime,
      clientName: trimmedName,
      clientPhone: clientPhone.trim(),
    };

    setFormError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: booking.code,
          serviceId: booking.serviceId,
          barberId: booking.barberId,
          anyBarber: selectedBarberId === 'any',
          dateIso: booking.dateIso,
          time: booking.time,
          clientName: booking.clientName,
          clientPhone: booking.clientPhone,
        }),
      });
      const result = (await response.json()) as {
        error?: string;
        cancellation?: BookingCancellation;
      };
      if (!response.ok) {
        setFormError(
          result.error === 'slot_past' ? t.errorPast : t.errorSend(STUDIO_INFO.phone)
        );
        return;
      }
      const sentBooking = { ...booking, cancellation: result.cancellation };
      onConfirmBooking(sentBooking);
      setConfirmedBooking(sentBooking);
    } catch {
      setFormError(t.errorSend(STUDIO_INFO.phone));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-[#151514] border border-white/15 text-[#F4F1EA] my-auto">
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-white/10">
          <div>
            <p className="text-xs text-[#C89B54]">{t.locationHeader}</p>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA] mt-0.5"
            >
              {confirmedBooking ? t.modalTitleConfirm : t.modalTitleDefault}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-[#9E988E] hover:text-[#F4F1EA] hover:border-[#C89B54] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start gap-3 p-4 bg-[#0D0D0D] border border-[#C89B54]/40">
              <CheckCircle2
                className="w-5 h-5 text-[#C89B54] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#F4F1EA]">
                  {t.confirmedLead(confirmedBooking.clientName)}
                </p>
                <p className="mt-1 text-xs text-[#9E988E]">
                  {t.confirmedSub(confirmedBooking.clientPhone)}
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-white/10 border-t border-b border-white/10">
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-xs text-[#9E988E]">{t.codeField}</dt>
                <dd className="text-sm font-semibold text-[#C89B54] tabular-nums">
                  {confirmedBooking.code}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-xs text-[#9E988E]">{t.serviceField}</dt>
                <dd className="text-sm font-medium text-[#F4F1EA] text-right">
                  {confirmedBooking.serviceTitle} ({confirmedBooking.durationMin} {ts.minUnit})
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-xs text-[#9E988E]">{t.barberField}</dt>
                <dd className="text-sm font-medium text-[#F4F1EA] text-right">
                  {confirmedBooking.barberName}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-xs text-[#9E988E]">{t.dateTimeField}</dt>
                <dd className="text-sm font-medium text-[#F4F1EA] tabular-nums text-right">
                  {confirmedBooking.dateLabel} · {confirmedBooking.time}
                </dd>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <dt className="text-xs text-[#9E988E]">{t.priceField}</dt>
                <dd className="text-sm font-semibold text-[#F4F1EA] tabular-nums text-right">
                  {confirmedBooking.priceKgs.toLocaleString('ru-RU')} {ts.currency}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="px-5 py-3 text-sm font-medium border border-white/15 text-[#F4F1EA] hover:border-[#C89B54] transition-colors cursor-pointer"
              >
                {t.createAnother}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 text-sm font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors cursor-pointer"
              >
                {t.done}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* Step 1: Service */}
            <div>
              <label
                htmlFor="booking-service"
                className="block text-xs font-medium text-[#9E988E] mb-2"
              >
                {t.stepService}
              </label>
              <select
                id="booking-service"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#0D0D0D] border border-white/15 text-[#F4F1EA] focus:border-[#C89B54] focus:outline-none"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title[language]} — {service.priceKgs.toLocaleString('ru-RU')}{' '}
                    {ts.currency} ({service.durationMin} {ts.minUnit})
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Barber */}
            <div>
              <p className="text-xs font-medium text-[#9E988E] mb-2">{t.stepBarber}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedBarberId('any')}
                  className={`px-4 py-3 text-left text-sm border transition-colors cursor-pointer ${
                    selectedBarberId === 'any'
                      ? 'bg-[#C89B54]/15 border-[#C89B54] text-[#F4F1EA]'
                      : 'bg-[#0D0D0D] border-white/15 text-[#9E988E] hover:text-[#F4F1EA]'
                  }`}
                >
                  <span className="block font-medium text-[#F4F1EA]">
                    {t.anyBarberTitle}
                  </span>
                  <span className="block text-xs text-[#9E988E] mt-0.5">
                    {t.anyBarberSub}
                  </span>
                </button>

                {BARBERS.map((barber) => {
                  const active = selectedBarberId === barber.id;
                  return (
                    <button
                      key={barber.id}
                      type="button"
                      onClick={() => {
                        setSelectedBarberId(barber.id);
                        if (!barber.availableSlots.includes(selectedTime)) {
                          setSelectedTime(barber.availableSlots[0]);
                        }
                      }}
                      className={`px-4 py-3 text-left text-sm border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#C89B54]/15 border-[#C89B54] text-[#F4F1EA]'
                          : 'bg-[#0D0D0D] border-white/15 text-[#9E988E] hover:text-[#F4F1EA]'
                      }`}
                    >
                      <span className="block font-medium text-[#F4F1EA]">
                        {barber.name[language]}
                      </span>
                      <span className="block text-xs text-[#9E988E] mt-0.5">
                        {barber.role[language]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-medium text-[#9E988E] mb-2"
                >
                  {t.stepDate}
                </label>
                <select
                  id="booking-date"
                  value={selectedDateIso}
                  onChange={(e) => setSelectedDateIso(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#0D0D0D] border border-white/15 text-[#F4F1EA] focus:border-[#C89B54] focus:outline-none"
                >
                  {dates.map((d) => (
                    <option key={d.iso} value={d.iso}>
                      {d.shortLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs font-medium text-[#9E988E] mb-2">{t.stepTime}</p>
                <div className="flex flex-wrap gap-2">
                  {availableSlots.map((slot) => {
                    const isSelected = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`px-3 py-2 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#C89B54] border-[#C89B54] text-[#0D0D0D]'
                            : 'bg-[#0D0D0D] border-white/15 text-[#F4F1EA] hover:border-[#C89B54]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Client Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-xs font-medium text-[#9E988E] mb-2"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-4 py-3 text-sm bg-[#0D0D0D] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B665F] focus:border-[#C89B54] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="client-phone"
                  className="block text-xs font-medium text-[#9E988E] mb-2"
                >
                  {t.phoneLabel}
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder="+996 555 00 00 00"
                  className="w-full px-4 py-3 text-sm bg-[#0D0D0D] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B665F] tabular-nums focus:border-[#C89B54] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="flex items-center gap-2.5 p-3.5 bg-[#2A1414] border border-red-400/40 text-xs text-red-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-300" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#9E988E]">{t.totalLabel}</p>
                <p className="text-lg font-semibold text-[#F4F1EA] tabular-nums">
                  {activeService.priceKgs.toLocaleString('ru-RU')} {ts.currency}{' '}
                  <span className="text-xs font-normal text-[#9E988E]">
                    · {activeService.durationMin} {ts.minUnit}
                  </span>
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="disabled:opacity-60 px-7 py-3.5 text-sm font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F1EA]"
              >
                {isSubmitting ? t.sending : t.confirmButton}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
