'use client';

import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import {
  Vote, Download, FileText, Mail, MapPin, CalendarClock, ShieldCheck, Camera, PenLine, Users,
} from 'lucide-react';
import { ELECTION as E, isElectionOpen, daysUntilDeadline } from '../../lib/elections';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

export default function Elections() {
  const [state, setState] = useState<{ open: boolean; days: number } | null>(null);

  useEffect(() => {
    setState({ open: isElectionOpen(), days: daysUntilDeadline() });
  }, []);

  const open = state?.open ?? true;
  const days = state?.days;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0]">
        <section
          className="relative overflow-hidden text-white"
          style={{
            background:
              'radial-gradient(circle at 85% 0%, rgba(201,162,39,0.28) 0%, transparent 45%), radial-gradient(circle at 0% 100%, rgba(31,93,58,0.35) 0%, transparent 45%), #0B214A',
          }}
        >
          <div className="mx-auto max-w-5xl px-6 py-16 text-center md:py-24">
            <motion.div {...reveal} className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C9A227]">
              <Vote className="h-3.5 w-3.5" /> {E.convention}
            </motion.div>
            <motion.h1 {...reveal} className="font-serif text-5xl font-bold md:text-6xl">
              Answer the Call to Serve
            </motion.h1>
            <motion.p {...reveal} className="mx-auto mt-4 max-w-2xl text-lg text-gray-200">
              The Florida Conference Lay Organization is welcoming Letters of Intent from members who are willing to serve in conference leadership.
            </motion.p>

            <motion.div {...reveal} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {open ? (
                <>
                  <a href={E.pdf} download className="inline-flex items-center gap-2 rounded-xl bg-[#C9A227] px-7 py-3.5 text-lg font-bold text-[#0B214A] shadow-xl transition-all hover:-translate-y-0.5 hover:bg-[#D4AF37]">
                    <Download className="h-5 w-5" /> Download the LOI (PDF)
                  </a>
                  <a href={E.docx} download className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
                    <FileText className="h-5 w-5" /> Word version
                  </a>
                </>
              ) : (
                <p className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-semibold">
                  The Letter of Intent deadline has passed.
                </p>
              )}
            </motion.div>

            {open && days !== undefined && days >= 0 && (
              <motion.p {...reveal} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#9B1C2E] px-5 py-2 text-sm font-bold">
                <CalendarClock className="h-4 w-4" />
                Deadline {E.deadlineLabel} · {days === 0 ? 'today!' : days === 1 ? 'tomorrow!' : `${days} days left`}
              </motion.p>
            )}
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6 py-14">
          <motion.div {...reveal} className="mb-14 rounded-2xl border-2 border-[#C9A227] bg-white p-6 shadow-md md:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#C9A227]/20">
                <CalendarClock className="h-6 w-6 text-[#8a6d12]" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#0B214A]">Deadline: {E.deadlineLabel}</h2>
                <p className="mt-1 text-gray-600">{E.deadlineNote}</p>
              </div>
            </div>
          </motion.div>

          <motion.h2 {...reveal} className="mb-6 font-serif text-3xl font-bold text-[#0B214A]">How to Submit</motion.h2>
          <div className="mb-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {E.steps.map((step, i) => (
              <motion.div key={step.t} {...reveal} className="rounded-2xl border border-[#C9A227]/30 bg-white p-6 shadow-sm">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B214A] font-serif text-lg font-bold text-[#C9A227]">
                  {i + 1}
                </div>
                <h3 className="mb-1 font-bold text-[#0B214A]">{step.t}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{step.d}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...reveal} className="mb-14 grid gap-4 md:grid-cols-3">
            {[
              { icon: ShieldCheck, t: 'Good standing', d: 'Be a member in good and regular standing in your local church, district, and the Annual Conference Lay and Conference Lay Organizations.' },
              { icon: PenLine, t: 'Two signatures', d: 'Your Local Lay President (or designee) and your District Lay President must sign your LOI.' },
              { icon: Camera, t: 'A photo', d: 'Please include a photo with your Letter of Intent.' },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl bg-[#0B214A] p-6 text-white">
                <Icon className="mb-3 h-7 w-7 text-[#C9A227]" />
                <h3 className="mb-1 font-bold">{t}</h3>
                <p className="text-sm leading-relaxed text-gray-300">{d}</p>
              </div>
            ))}
          </motion.div>

          <motion.div {...reveal} className="mb-14 rounded-3xl border border-[#C9A227]/30 bg-white p-8 shadow-sm md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <Users className="h-7 w-7 text-[#C9A227]" />
              <h2 className="font-serif text-3xl font-bold text-[#0B214A]">Offices Open for Election</h2>
            </div>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {E.offices.map((office) => (
                <li key={office} className="flex items-center gap-2 text-gray-700">
                  <span className="h-2 w-2 flex-shrink-0 rounded-full bg-[#C9A227]" /> {office}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gray-500">
              Duties and qualifications for each office are in the Florida Conference Constitution and By-Laws (Articles V &amp; VIII).{' '}
              <a href="/constitution" className="font-semibold text-[#0B214A] underline decoration-[#C9A227] underline-offset-2">
                Read the Constitution
              </a>
            </p>
          </motion.div>

          <motion.div {...reveal} className="rounded-3xl bg-gradient-to-br from-[#0B214A] to-[#123167] p-8 text-white md:p-10">
            <h2 className="mb-1 font-serif text-3xl font-bold">Send Your Letter of Intent</h2>
            <p className="mb-6 text-gray-300">{E.chair}, {E.chairTitle}</p>
            <div className="grid gap-4 md:grid-cols-2">
              <a
                href={`mailto:${E.email}?subject=Letter of Intent - 2027 Conference Election`}
                className="flex items-start gap-3 rounded-2xl border border-[#C9A227]/30 bg-white/5 p-5 transition-colors hover:bg-white/10"
              >
                <Mail className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#C9A227]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">By email</p>
                  <p className="font-semibold">{E.email}</p>
                </div>
              </a>
              <div className="flex items-start gap-3 rounded-2xl border border-[#C9A227]/30 bg-white/5 p-5">
                <MapPin className="mt-0.5 h-6 w-6 flex-shrink-0 text-[#C9A227]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">By mail</p>
                  {E.mailTo.map((line) => <p key={line} className="font-semibold">{line}</p>)}
                </div>
              </div>
            </div>
            <p className="mt-5 text-sm text-gray-300">
              Mailed letters must be postmarked by 11:59 p.m. on {E.deadlineLabel}. Falsifying information on the LOI is an automatic disqualification.
            </p>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
