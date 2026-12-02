'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CHRISTMAS_FELLOWSHIP as C, isChristmasActive } from '../../lib/christmasFellowship';

export default function ChristmasPill() {
  const [active, setActive] = useState(false);
  useEffect(() => setActive(isChristmasActive()), []);
  if (!active) return null;

  return (
    <Link
      href="/events"
      className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-transform hover:-translate-y-0.5"
      style={{
        background: 'rgba(155,28,46,0.35)',
        border: '1px solid rgba(200,165,80,0.5)',
        color: '#F5E3A1',
      }}
    >
      Christmas Fellowship · Sat, Dec 12 · {C.price}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
