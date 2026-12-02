'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Ticket, Volume2, VolumeX, CalendarPlus } from 'lucide-react';
import {
  CHRISTMAS_FELLOWSHIP as C,
  isChristmasActive,
  daysUntilChristmasFellowship,
} from '../../lib/christmasFellowship';

const SNOW = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 3 + (i % 4),
  duration: 7 + (i % 6),
  delay: -((i * 1.3) % 9),
}));

function buildIcs(): string {
  const d = C.isoDate.replace(/-/g, '');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Florida Conference Lay Organization//EN',
    'BEGIN:VEVENT',
    `UID:christmas-fellowship-${d}@floridaconferencelay.org`,
    `DTSTAMP:${d}T000000Z`,
    `DTSTART;VALUE=DATE:${d}`,
    `SUMMARY:${C.title}`,
    `DESCRIPTION:${C.ticketNote}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
}

export default function ChristmasFellowshipCard() {
  const [state, setState] = useState<{ active: boolean; days: number } | null>(null);
  const [muted, setMuted] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setState({ active: isChristmasActive(), days: daysUntilChristmasFellowship() });
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  if (!state || !state.active) return null;

  const countdown =
    state.days > 1 ? `${state.days} days to go!` : state.days === 1 ? 'Tomorrow!' : state.days === 0 ? 'Today is the day!' : '';

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-[#C9A227] bg-gradient-to-br from-[#0B214A] to-[#123167] shadow-xl">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#9B1C2E] via-[#C9A227] to-[#1F5D3A]" />
      {!reduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {SNOW.map((snow, i) => (
            <span
              key={i}
              className="fcl-snow"
              style={{
                left: snow.left,
                width: snow.size,
                height: snow.size,
                animationDuration: `${snow.duration}s`,
                animationDelay: `${snow.delay}s`,
              }}
            />
          ))}
        </div>
      )}
      <style>{`
        .fcl-snow { position:absolute; top:-10px; border-radius:9999px; background:rgba(255,255,255,.7); animation-name:fcl-fall; animation-timing-function:linear; animation-iteration-count:infinite; }
        @keyframes fcl-fall { to { transform: translateY(520px) translateX(18px); opacity:.2; } }
      `}</style>

      <div className="relative grid gap-8 p-6 md:grid-cols-2 md:p-10 items-center">
        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border border-[#C9A227]/40 bg-black shadow-lg">
          <video
            ref={videoRef}
            className="aspect-square w-full object-cover"
            src={C.video}
            poster={C.poster}
            autoPlay={!reduceMotion}
            loop
            muted
            playsInline
            controls={reduceMotion}
            preload="metadata"
            aria-label="Florida Conference Christmas Fellowship video flyer"
          />
          {!reduceMotion && (
            <button
              type="button"
              onClick={toggleSound}
              className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-black/80"
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {muted ? 'Sound on' : 'Sound off'}
            </button>
          )}
        </div>

        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#C9A227] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#0B214A]">
            Featured Event
          </div>
          <h3 className="mb-3 font-serif text-3xl font-bold text-white md:text-4xl">{C.title}</h3>
          <p className="mb-5 text-gray-200">{C.tagline}</p>

          <div className="mb-5 space-y-2 text-[#C9A227]">
            <p className="flex items-center gap-2 text-lg font-semibold">
              <Calendar className="h-5 w-5 flex-shrink-0" /> {C.dateLabel}
            </p>
            {C.time && (
              <p className="flex items-center gap-2 font-medium">
                <Clock className="h-5 w-5 flex-shrink-0" /> {C.time}
              </p>
            )}
            {C.location && (
              <p className="flex items-center gap-2 font-medium">
                <MapPin className="h-5 w-5 flex-shrink-0" /> {C.location}
              </p>
            )}
            <p className="flex items-center gap-2 text-lg font-semibold">
              <Ticket className="h-5 w-5 flex-shrink-0" /> Tickets: {C.price}
            </p>
          </div>

          <p className="mb-6 rounded-xl border border-[#C9A227]/30 bg-white/5 p-4 text-sm text-gray-200">
            {C.ticketNote}
          </p>

          {countdown && (
            <p className="mb-5 inline-block rounded-full bg-[#9B1C2E] px-4 py-1.5 text-sm font-bold text-white">
              {countdown}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={C.ticketHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A227] px-6 py-3 font-bold text-[#0B214A] shadow-md transition-colors hover:bg-[#D4AF37]"
            >
              <Ticket className="h-5 w-5" /> {C.ticketLabel}
            </Link>
            <a
              href={buildIcs()}
              download="florida-conference-christmas-fellowship.ics"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/20"
            >
              <CalendarPlus className="h-5 w-5" /> Add to Calendar
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
