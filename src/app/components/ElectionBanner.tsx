'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Vote, ChevronRight } from 'lucide-react';
import { ELECTION as E, isElectionOpen, daysUntilDeadline } from '../../lib/elections';

export default function ElectionBanner() {
  const [state, setState] = useState<{ open: boolean; days: number } | null>(null);

  useEffect(() => {
    setState({ open: isElectionOpen(), days: daysUntilDeadline() });
  }, []);

  if (!state || !state.open) return null;
  const { days } = state;

  return (
    <section className="bg-[#F5F5F5] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#C9A227] bg-gradient-to-r from-[#0B214A] to-[#123167] p-8 text-white shadow-xl md:p-10">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#C9A227]/10" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#C9A227]/20">
                <Vote className="h-7 w-7 text-[#C9A227]" />
              </div>
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#C9A227]">Election Season</p>
                <h2 className="font-serif text-2xl font-bold md:text-3xl">Letters of Intent are open</h2>
                <p className="mt-1 text-gray-300">
                  Willing to serve? Submit by {E.deadlineLabel}
                  {days >= 0 && ` · ${days === 0 ? 'today' : days === 1 ? 'tomorrow' : `${days} days left`}`}.
                </p>
              </div>
            </div>
            <Link
              href="/elections"
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-[#C9A227] px-6 py-3.5 font-bold text-[#0B214A] shadow-md transition-colors hover:bg-[#D4AF37]"
            >
              Learn More &amp; Apply <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
