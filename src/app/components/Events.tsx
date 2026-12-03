'use client';

import React, { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Calendar, MapPin, Clock, Video, Copy, Check, CalendarPlus, Sparkles, MousePointerClick, Hash, Users, Mail } from 'lucide-react';
import ChristmasFellowshipCard from './ChristmasFellowshipCard';
import { CHRISTMAS_FELLOWSHIP as XMAS, isChristmasActive, daysUntilChristmasFellowship } from '../../lib/christmasFellowship';
import { ZOOM_MEETING_ID, ZOOM_LINK, getUpcomingMeetings, type QuarterlyMeeting } from '../../lib/quarterlyMeetings';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function badge(dateStr: string) {
    const full = dateStr.match(/^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/);
    if (full) {
        const d = new Date(`${full[1]} ${full[2]}, ${full[3]}`);
        return { day: String(d.getDate()), mon: MONTHS[d.getMonth()], iso: `${full[3]}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}` };
    }
    const my = dateStr.match(/^([A-Za-z]+)\s+(\d{4})$/);
    if (my) {
        const d = new Date(`${my[1]} 1, ${my[2]}`);
        return { day: '•••', mon: MONTHS[d.getMonth()], iso: null };
    }
    return { day: '•••', mon: 'TBA', iso: null };
}

function icsHref(m: QuarterlyMeeting, iso: string) {
    const lines = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Florida Conference Lay Organization//EN', 'BEGIN:VEVENT',
        `UID:flclo-${m.id}-${iso}@floridaconferencelay.org`,
        `DTSTAMP:${iso}T000000Z`,
        `DTSTART;VALUE=DATE:${iso}`,
        `SUMMARY:${m.title}${m.time && m.time !== 'TBD' ? ` (${m.time})` : ''}`,
        `DESCRIPTION:Join on Zoom: ${ZOOM_LINK}  Meeting ID: ${ZOOM_MEETING_ID}`,
        `LOCATION:${ZOOM_LINK}`,
        'END:VEVENT', 'END:VCALENDAR',
    ];
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
}

const reveal = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5 },
};

export default function Events() {
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [upcoming, setUpcoming] = useState<QuarterlyMeeting[]>([]);
    const [xmasDays, setXmasDays] = useState<number | null>(null);

    useEffect(() => {
        setUpcoming(getUpcomingMeetings());
        if (isChristmasActive()) setXmasDays(daysUntilChristmasFellowship());
    }, []);

    const handleCopy = async (id: number) => {
        try {
            await navigator.clipboard.writeText(ZOOM_MEETING_ID);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 2500);
        } catch { /* clipboard unavailable */ }
    };

    return (
        <MotionConfig reducedMotion="user">
            <div className="bg-[#F7F5F0] min-h-screen">
                <section className="relative overflow-hidden text-white" style={{ background: 'radial-gradient(circle at 80% 0%, rgba(201,162,39,0.25) 0%, transparent 45%), radial-gradient(circle at 0% 100%, rgba(155,28,46,0.35) 0%, transparent 45%), #0B214A' }}>
                    <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
                    <div className="relative mx-auto max-w-7xl px-6 py-16 text-center md:py-24">
                        <motion.div {...reveal} className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C9A227]">
                            <Sparkles className="h-3.5 w-3.5" /> Fellowship · Faith · Service
                        </motion.div>
                        <motion.h1 {...reveal} className="font-serif text-5xl font-bold md:text-6xl">What&apos;s Happening</motion.h1>
                        <motion.p {...reveal} className="mx-auto mt-4 max-w-2xl text-lg text-gray-200">Come together with your Florida Conference family. Here&apos;s everything on the calendar.</motion.p>
                        {xmasDays !== null && xmasDays >= 0 && (
                            <motion.a {...reveal} href="#christmas" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C9A227] px-6 py-3 font-bold text-[#0B214A] shadow-lg transition-transform hover:-translate-y-0.5">
                                🎄 Christmas Fellowship in {xmasDays === 0 ? 'hours!' : `${xmasDays} day${xmasDays === 1 ? '' : 's'}`} — see details
                            </motion.a>
                        )}
                    </div>
                </section>

                <div className="mx-auto max-w-7xl px-6 py-14">
                    <div id="christmas" className="mb-16 scroll-mt-24"><ChristmasFellowshipCard /></div>

                    <motion.div {...reveal} className="mb-8 flex items-center gap-3">
                        <Calendar className="h-7 w-7 text-[#C9A227]" />
                        <h2 className="font-serif text-3xl font-bold text-[#0B214A]">On the Calendar</h2>
                    </motion.div>

                    <div className="relative mb-16 space-y-6 pl-0 md:pl-10">
                        <div className="absolute bottom-4 left-[2.1rem] top-4 hidden w-0.5 bg-gradient-to-b from-[#C9A227] via-[#C9A227]/40 to-transparent md:block" />
                        {upcoming.map((m) => {
                            const b = badge(m.date);
                            return (
                                <motion.div key={m.id} {...reveal} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C9A227]/30 bg-white shadow-md transition-all hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-xl md:flex-row">
                                    <div className="flex min-w-[140px] flex-row items-center justify-center gap-3 bg-gradient-to-br from-[#0B214A] to-[#123167] p-5 text-white md:flex-col md:gap-0">
                                        <span className="font-serif text-5xl font-bold text-[#C9A227]">{b.day}</span>
                                        <span className="text-lg font-bold tracking-widest">{b.mon}</span>
                                    </div>
                                    <div className="flex-1 p-6">
                                        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#0B214A]/5 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0B214A]"><Video className="h-3.5 w-3.5 text-[#C9A227]" /> Zoom Meeting</div>
                                        <h3 className="mb-2 text-2xl font-bold text-[#0B214A]">{m.title}</h3>
                                        <p className="mb-4 text-sm leading-relaxed text-gray-600">{m.description}</p>
                                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-gray-600">
                                            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#C9A227]" />{m.time}</span>
                                            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#C9A227]" />{m.location}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-row gap-2 p-6 pt-0 md:w-52 md:flex-col md:justify-center md:pt-6">
                                        <a href={ZOOM_LINK} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B214A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a3a6b]"><Video className="h-4 w-4" /> Join Zoom</a>
                                        {b.iso && <a href={icsHref(m, b.iso)} download={`${m.title.replace(/\s+/g, '-').toLowerCase()}.ics`} className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#C9A227] px-4 py-2 text-sm font-semibold text-[#0B214A] transition-colors hover:bg-[#C9A227]/15"><CalendarPlus className="h-4 w-4" /> Add to Calendar</a>}
                                    </div>
                                </motion.div>
                            );
                        })}
                        <motion.div {...reveal} className="rounded-2xl border-2 border-dashed border-[#C9A227]/50 bg-white/60 p-6 text-center">
                            <Sparkles className="mx-auto mb-2 h-6 w-6 text-[#C9A227]" />
                            <p className="font-semibold text-[#0B214A]">More dates on the way</p>
                            <p className="mt-1 text-sm text-gray-600">The 2027 conference calendar is being finalized. Join the mailing list to be first to know.</p>
                        </motion.div>
                    </div>

                    <motion.div {...reveal} className="mb-16 overflow-hidden rounded-3xl bg-[#0B214A] p-8 text-white md:p-12">
                        <div className="mb-8 text-center">
                            <h2 className="font-serif text-3xl font-bold">Joining by Zoom is easy</h2>
                            <p className="mt-2 text-gray-300">Three steps and you&apos;re in the room with your lay family.</p>
                        </div>
                        <div className="mb-8 grid gap-4 md:grid-cols-3">
                            {[
                                { icon: MousePointerClick, t: '1. Tap Join Zoom', d: 'Use any “Join Zoom” button on this page.' },
                                { icon: Hash, t: '2. Enter the Meeting ID', d: 'Or copy it below and paste it into the Zoom app.' },
                                { icon: Users, t: '3. Say hello!', d: 'Wait for the host to admit you, and join the fellowship.' },
                            ].map(({ icon: Icon, t, d }) => (
                                <div key={t} className="rounded-2xl border border-[#C9A227]/30 bg-white/5 p-5 text-center">
                                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A227]/20"><Icon className="h-6 w-6 text-[#C9A227]" /></div>
                                    <p className="font-bold">{t}</p><p className="mt-1 text-sm text-gray-300">{d}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <div className="text-center sm:text-left"><p className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">Meeting ID</p><p className="font-mono text-3xl font-bold tracking-wider">{ZOOM_MEETING_ID}</p></div>
                            <button onClick={() => handleCopy(0)} className="flex items-center gap-2 rounded-xl border border-[#C9A227]/40 bg-white/10 px-5 py-3 font-semibold text-[#C9A227] transition-colors hover:bg-[#C9A227]/20">
                                {copiedId === 0 ? <><Check className="h-5 w-5" /> Copied!</> : <><Copy className="h-5 w-5" /> Copy ID</>}
                            </button>
                            <a href={ZOOM_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-xl bg-[#C9A227] px-6 py-3 font-bold text-[#0B214A] transition-colors hover:bg-[#d4b03a]"><Video className="h-5 w-5" /> Launch Zoom</a>
                        </div>
                    </motion.div>

                    <motion.div {...reveal} className="rounded-3xl border border-[#C9A227]/40 bg-gradient-to-br from-white to-[#F5E3A1]/30 p-10 text-center shadow-md">
                        <Mail className="mx-auto mb-3 h-10 w-10 text-[#C9A227]" />
                        <h3 className="font-serif text-2xl font-bold text-[#0B214A]">Never miss a gathering</h3>
                        <p className="mx-auto mt-2 mb-6 max-w-xl text-gray-600">Event dates and registration details are announced by email. Get on the list and stay connected.</p>
                        <a href="mailto:Floridaconferencelayorg@gmail.com?subject=Please add me to the mailing list" className="inline-flex items-center gap-2 rounded-full bg-[#0B214A] px-8 py-3.5 font-semibold text-white transition-colors hover:bg-[#1a3a6b]">Join the Mailing List</a>
                    </motion.div>
                </div>
            </div>
        </MotionConfig>
    );
}
