'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import { Calendar, Ticket, Clock, MapPin, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { CHRISTMAS_FELLOWSHIP as C, isChristmasActive } from '../../lib/christmasFellowship';
import { useCountdown } from '../../lib/useCountdown';

const SNOW = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 29) % 100}%`,
  size: 2 + (i % 5),
  duration: 8 + (i % 7),
  delay: -((i * 1.7) % 12),
  drift: (i % 2 ? 1 : -1) * (10 + (i % 5) * 6),
}));

function Unit({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex min-w-[64px] flex-col items-center rounded-xl border border-[#C9A227]/40 bg-black/25 px-3 py-3 backdrop-blur sm:min-w-[84px] sm:px-4">
      <span className="font-serif text-3xl font-bold tabular-nums text-white sm:text-5xl">{value}</span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#C9A227] sm:text-xs">{label}</span>
    </div>
  );
}

export default function ChristmasHero() {
  const [active, setActive] = useState(true);
  const [muted, setMuted] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const left = useCountdown(C.startsAt);

  useEffect(() => {
    setActive(isChristmasActive());
    setReduceMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  if (!active) return null;

  const pad = (n: number) => String(n).padStart(2, '0');
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            'radial-gradient(circle at 15% 20%, rgba(155,28,46,0.55) 0%, transparent 45%), radial-gradient(circle at 90% 85%, rgba(31,93,58,0.55) 0%, transparent 45%), linear-gradient(135deg, #0B214A 0%, #0a1a3a 100%)',
        }}
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[#C9A227]/15 blur-3xl" />
        {!reduceMotion && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {SNOW.map((s, i) => (
              <span
                key={i}
                className="fcl-flake"
                style={{
                  left: s.left,
                  width: s.size,
                  height: s.size,
                  animationDuration: `${s.duration}s`,
                  animationDelay: `${s.delay}s`,
                  ['--drift' as string]: `${s.drift}px`,
                }}
              />
            ))}
          </div>
        )}
        <style>{`
          .fcl-flake{position:absolute;top:-12px;border-radius:9999px;background:rgba(255,255,255,.85);animation-name:fcl-snow;animation-timing-function:linear;animation-iteration-count:infinite}
          @keyframes fcl-snow{to{transform:translate3d(var(--drift),110vh,0);opacity:.15}}
          @keyframes fcl-pulse{0%,100%{box-shadow:0 0 0 0 rgba(201,162,39,.55)}50%{box-shadow:0 0 0 14px rgba(201,162,39,0)}}
          .fcl-cta{animation:fcl-pulse 2.2s ease-in-out infinite}
          @media (prefers-reduced-motion: reduce){.fcl-cta{animation:none}}
        `}</style>
        <div className="h-1.5 w-full bg-gradient-to-r from-[#9B1C2E] via-[#C9A227] to-[#1F5D3A]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-20">
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/50 bg-[#9B1C2E]/40 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#F5E3A1]">
              🎄 You&apos;re Invited
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="font-serif text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
              Christmas
              <span className="block bg-gradient-to-r from-[#F5E3A1] via-[#C9A227] to-[#F5E3A1] bg-clip-text text-transparent">Fellowship</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }} className="mt-5 max-w-xl text-lg text-gray-200 sm:text-xl">{C.tagline}</motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[#F5E3A1]">
              <span className="flex items-center gap-2 text-lg font-semibold"><Calendar className="h-5 w-5" /> {C.dateLabel}</span>
              {C.time && <span className="flex items-center gap-2 font-medium"><Clock className="h-5 w-5" /> {C.time}</span>}
              {C.location && <span className="flex items-center gap-2 font-medium"><MapPin className="h-5 w-5" /> {C.location}</span>}
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="mt-8" aria-live="off">
              {left?.done ? (
                <p className="font-serif text-3xl font-bold text-[#C9A227]">It&apos;s here — Merry Christmas! 🎄</p>
              ) : (
                <div className="flex gap-2 sm:gap-3">
                  <Unit value={left ? left.d : '--'} label="Days" />
                  <Unit value={left ? pad(left.h) : '--'} label="Hours" />
                  <Unit value={left ? pad(left.m) : '--'} label="Mins" />
                  <Unit value={left ? pad(left.s) : '--'} label="Secs" />
                </div>
              )}
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55 }} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={C.ticketHref} className="fcl-cta inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A227] px-8 py-4 text-lg font-bold text-[#0B214A] shadow-xl transition-all hover:-translate-y-0.5 hover:bg-[#D4AF37]">
                <Ticket className="h-5 w-5" /> Get Your Ticket · {C.price}
              </Link>
              <Link href="/events" className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-4 font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">Event Details</Link>
            </motion.div>
            <p className="mt-4 max-w-xl text-sm text-gray-300">{C.ticketNote}</p>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 0 }} animate={{ opacity: 1, scale: 1, rotate: reduceMotion ? 0 : 2 }} transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#C9A227] via-[#9B1C2E] to-[#1F5D3A] opacity-70 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border-4 border-[#C9A227] bg-black shadow-2xl">
              <video ref={videoRef} className="aspect-square w-full object-cover" src={C.video} poster={C.poster} autoPlay={!reduceMotion} loop muted playsInline controls={reduceMotion} preload="auto" aria-label="Florida Conference Christmas Fellowship video flyer" />
              {!reduceMotion && (
                <button type="button" onClick={toggleSound} className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur hover:bg-black/85" aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  {muted ? 'Sound on' : 'Sound off'}
                </button>
              )}
            </div>
            <div className="absolute -left-4 -top-4 flex h-24 w-24 -rotate-12 flex-col items-center justify-center rounded-full border-4 border-[#F5E3A1] bg-[#9B1C2E] text-center shadow-xl sm:-left-6 sm:-top-6 sm:h-28 sm:w-28">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5E3A1]">Tickets</span>
              <span className="font-serif text-3xl font-black leading-none text-white sm:text-4xl">{C.price}</span>
            </div>
          </motion.div>
        </div>
        <div className="relative z-10 flex justify-center pb-5 text-[#C9A227]/70" aria-hidden="true"><ChevronDown className="h-6 w-6 animate-bounce" /></div>
      </section>
    </MotionConfig>
  );
}
