/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AtmosphereSection } from './components/AtmosphereSection';
import { BarbersSection } from './components/BarbersSection';
import { BookingModal, type SavedBooking } from './components/BookingModal';
import { ConciergeChat } from './components/ConciergeChat';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationContactSection } from './components/LocationContactSection';
import { ServicesSection } from './components/ServicesSection';
import { STUDIO_INFO } from './data/barbershopData';
import {
  TRANSLATIONS,
  type Language,
  type LocalizedBarber,
  type LocalizedService,
} from './data/i18n';

const STORAGE_KEY = 'kol_barber_bookings_v1';
const LANG_STORAGE_KEY = 'kol_barber_lang_v1';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ky' || saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'ru';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<LocalizedService | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<LocalizedBarber | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const cancellingIds = useRef(new Set<string>());

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = TRANSLATIONS[language].metaTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage write quota errors
    }
  }, [savedBookings]);

  const handleOpenGeneralBooking = () => {
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedSlot(null);
    setBookingOpen(true);
  };

  const handleSelectService = (service: LocalizedService) => {
    setSelectedService(service);
    setSelectedBarber(null);
    setSelectedSlot(null);
    setBookingOpen(true);
  };

  const handleSelectBarber = (barber: LocalizedBarber, slot?: string) => {
    setSelectedService(null);
    setSelectedBarber(barber);
    setSelectedSlot(slot ?? null);
    setBookingOpen(true);
  };

  const handleConfirmBooking = (booking: SavedBooking) => {
    setSavedBookings((prev) => [booking, ...prev]);
  };

  const handleRemoveBooking = async (id: string) => {
    if (cancellingIds.current.has(id)) return;
    const booking = savedBookings.find((item) => item.id === id);
    const isUpcoming =
      booking && Date.parse(`${booking.dateIso}T${booking.time}:00+06:00`) > Date.now();

    // The barbershop must know about the cancellation before it disappears here.
    if (booking?.cancellation && isUpcoming) {
      cancellingIds.current.add(id);
      try {
        const response = await fetch('/api/bookings/cancel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(booking.cancellation),
        });
        if (!response.ok) throw new Error('Cancellation failed');
      } catch {
        window.alert(TRANSLATIONS[language].booking.errorCancel(STUDIO_INFO.phone));
        return;
      } finally {
        cancellingIds.current.delete(id);
      }
    }
    setSavedBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#F4F1EA] flex flex-col">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header language={language} onOpenBooking={handleOpenGeneralBooking} />

      <main className="flex-1">
        <HeroSection
          language={language}
          onChangeLanguage={setLanguage}
          onOpenBooking={handleOpenGeneralBooking}
        />
        <ServicesSection language={language} onSelectService={handleSelectService} />
        <BarbersSection language={language} onSelectBarber={handleSelectBarber} />
        <AtmosphereSection language={language} />
        <LocationContactSection
          language={language}
          onOpenBooking={handleOpenGeneralBooking}
          savedBookings={savedBookings}
          onRemoveBooking={handleRemoveBooking}
        />
      </main>

      <Footer language={language} onChangeLanguage={setLanguage} />

      <BookingModal
        language={language}
        isOpen={bookingOpen}
        initialService={selectedService}
        initialBarber={selectedBarber}
        initialSlot={selectedSlot}
        onClose={() => setBookingOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />

      <ConciergeChat
        language={language}
        onOpenBooking={handleOpenGeneralBooking}
      />
    </div>
  );
}
