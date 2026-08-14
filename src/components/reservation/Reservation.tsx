'use client';

import { useState } from 'react';
import { ReservationFormState } from '@/types';
import { Reveal } from '../motion/Reveal';

export function Reservation() {
  const [formState, setFormState] = useState<ReservationFormState>({
    date: '',
    guests: '2',
    time: '19:00',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { [key: string]: string } = {};
    if (!formState.date) newErrors.date = 'Please select a date.';
    if (!formState.guests) newErrors.guests = 'Please select the number of guests.';
    if (!formState.time) newErrors.time = 'Please select a reservation time.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate clean frontend submission lifecycle (ready for future API integration)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormState({
      date: '',
      guests: '2',
      time: '19:00',
      name: '',
      email: '',
      phone: '',
      specialRequests: '',
    });
    setErrors({});
  };

  return (
    <section
      id="reservation"
      className="w-full bg-savora-brown text-savora-ivory py-24 md:py-36 px-6 sm:px-10 md:px-16 overflow-hidden border-t border-savora-gold/15"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Information & Details - Left 5 Columns */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Reveal direction="up">
                <span className="text-[11px] font-sans tracking-[0.3em] text-savora-gold uppercase block mb-4">
                  RESERVATIONS
                </span>
              </Reveal>

              <Reveal direction="up" delay={0.1}>
                <h2 className="font-serif text-5xl sm:text-7xl font-light tracking-tight text-savora-ivory mb-6">
                  Your Table Awaits.
                </h2>
              </Reveal>

              <Reveal direction="up" delay={0.2}>
                <p className="font-sans text-sm sm:text-base text-savora-beige/85 leading-relaxed mb-10">
                  Join us for an evening shaped by Indonesian flavor, contemporary craft, and
                  thoughtful hospitality.
                </p>
              </Reveal>
            </div>

            {/* Info Cards */}
            <Reveal direction="up" delay={0.3} className="space-y-6 border-t border-savora-gold/20 pt-8">
              <div>
                <span className="text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase block mb-1">
                  OPENING HOURS
                </span>
                <p className="font-serif text-lg text-savora-ivory font-light">
                  Tuesday — Sunday · 18:00 — 23:00
                </p>
              </div>

              <div>
                <span className="text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase block mb-1">
                  LOCATION
                </span>
                <p className="font-serif text-lg text-savora-ivory font-light">
                  Jakarta, Indonesia
                </p>
              </div>

              <div className="p-4 bg-savora-olive/50 border-l-2 border-savora-gold rounded-r-sm">
                <p className="text-xs font-sans text-savora-beige/80 leading-relaxed">
                  For parties of 8 or more, please contact our reservations team directly.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form / Confirmation - Right 7 Columns */}
          <div className="lg:col-span-7 bg-savora-olive/30 p-8 sm:p-12 border border-savora-gold/20 rounded-sm">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12 animate-fade-in">
                <div className="w-12 h-12 rounded-full border border-savora-gold flex items-center justify-center text-savora-gold mb-6">
                  ✓
                </div>
                <h3 className="font-serif text-4xl sm:text-5xl font-light text-savora-ivory mb-4">
                  Your Table Is Reserved.
                </h3>
                <p className="font-sans text-sm sm:text-base text-savora-beige/85 max-w-md leading-relaxed mb-8">
                  We look forward to welcoming you to SAVORA. A confirmation has been sent to your email.
                </p>
                <button
                  onClick={handleReset}
                  className="px-8 py-3.5 text-xs font-sans tracking-[0.2em] font-medium uppercase text-savora-brown bg-savora-gold hover:bg-savora-beige transition-colors rounded-sm"
                >
                  RETURN HOME
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Date Input */}
                  <div>
                    <label htmlFor="res-date" className="block text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase mb-2">
                      DATE *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      name="date"
                      value={formState.date}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-savora-gold/30 focus:border-savora-gold py-2 text-sm font-sans text-savora-ivory focus:outline-none transition-colors"
                    />
                    {errors.date && (
                      <p className="text-[11px] font-sans text-amber-400 mt-1">{errors.date}</p>
                    )}
                  </div>

                  {/* Guests Select */}
                  <div>
                    <label htmlFor="res-guests" className="block text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase mb-2">
                      GUESTS *
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      value={formState.guests}
                      onChange={handleChange}
                      className="w-full bg-savora-brown border-b border-savora-gold/30 focus:border-savora-gold py-2 text-sm font-sans text-savora-ivory focus:outline-none transition-colors"
                    >
                      {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                        <option key={num} value={num.toString()}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p className="text-[11px] font-sans text-amber-400 mt-1">{errors.guests}</p>
                    )}
                  </div>

                  {/* Time Select */}
                  <div>
                    <label htmlFor="res-time" className="block text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase mb-2">
                      TIME *
                    </label>
                    <select
                      id="res-time"
                      name="time"
                      value={formState.time}
                      onChange={handleChange}
                      className="w-full bg-savora-brown border-b border-savora-gold/30 focus:border-savora-gold py-2 text-sm font-sans text-savora-ivory focus:outline-none transition-colors"
                    >
                      {['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'].map(
                        (t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        )
                      )}
                    </select>
                    {errors.time && (
                      <p className="text-[11px] font-sans text-amber-400 mt-1">{errors.time}</p>
                    )}
                  </div>
                </div>

                {/* Optional Guest Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-savora-gold/15">
                  <div>
                    <label htmlFor="res-name" className="block text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase mb-2">
                      YOUR NAME
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-savora-gold/30 focus:border-savora-gold py-2 text-sm font-sans text-savora-ivory placeholder-savora-beige/40 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-email" className="block text-[10px] font-sans tracking-[0.25em] text-savora-gold uppercase mb-2">
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      name="email"
                      placeholder="email@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-savora-gold/30 focus:border-savora-gold py-2 text-sm font-sans text-savora-ivory placeholder-savora-beige/40 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-cursor="RESERVE"
                  className="w-full py-4 text-xs font-sans tracking-[0.2em] font-medium uppercase text-savora-brown bg-savora-gold hover:bg-savora-beige transition-colors rounded-sm shadow-lg flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Checking availability...</span>
                  ) : (
                    <>
                      <span>RESERVE A TABLE</span>
                      <span>→</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
