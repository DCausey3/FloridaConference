'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CHRISTMAS_FELLOWSHIP as C, isChristmasActive } from '../../lib/christmasFellowship';

export default function ChristmasRibbon() {
  const [active, setActive] = useState(true);
  useEffect(() => setActive(isChristmasActive()), []);
  if (!active) return null;

  const msg = `🎄  CHRISTMAS FELLOWSHIP  ✦  SAT, DEC 12  ✦  ${C.price}  ✦  GET YOUR TICKET FROM YOUR DISTRICT LAY PRESIDENT  `;

  return (
    <Link
      href="/events"
      className="block overflow-hidden bg-gradient-to-r from-[#9B1C2E] via-[#7d1626] to-[#1F5D3A] text-[#F5E3A1] hover:brightness-110"
      aria-label="Christmas Fellowship, Saturday December 12. Click for details."
    >
      <style>{`
        @keyframes fcl-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .fcl-marquee{display:flex;width:max-content;animation:fcl-marquee 28s linear infinite}
        @media (prefers-reduced-motion: reduce){.fcl-marquee{animation:none}}
      `}</style>
      <div className="fcl-marquee py-2 text-xs font-bold tracking-widest sm:text-sm">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="whitespace-pre px-2">{msg}</span>
        ))}
      </div>
    </Link>
  );
}
