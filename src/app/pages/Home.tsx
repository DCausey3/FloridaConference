"use client";

import Link from 'next/link';
import { ChevronRight, BookOpen, Church, Calendar, Video, Copy, Check, MapPin, Clock } from 'lucide-react';
import PanhandleMap from '../components/PanhandleMap';
import { Hero } from '../components/Hero';
import HeroCarousel from '../components/HeroCarousel';
import GalleryCarousel from '../components/gallery/GalleryCarousel';
import ElectionBanner from '../components/ElectionBanner';
import { useState, useEffect } from 'react';
import { ZOOM_MEETING_ID, ZOOM_LINK, getUpcomingMeetings, quarterlyMeetings } from '../../lib/quarterlyMeetings';
import { CHRISTMAS_FELLOWSHIP as C } from '../../lib/christmasFellowship';
import { ELECTION } from '../../lib/elections';

// Derived from the function's return type so this works whether or not
// ../lib/quarterlyMeetings exports a QuarterlyMeeting type.
type QuarterlyMeeting = ReturnType<typeof getUpcomingMeetings>[number];

type EventItem = {
    title: string;
    date: string;
    dateIso: string;
    label: string;
    time?: string;
    location?: string;
    description: string;
    featured?: boolean;
    href?: string;
};

const upcomingEvents: EventItem[] = [
    {
        title: C.title,
        date: C.dateLabel,
        dateIso: C.isoDate,
        label: 'Christmas Fellowship',
        location: C.location,
        description: `${C.tagline} Tickets are ${C.price}; contact your District Lay President to purchase.`,
        href: '/events',
    },
    ...quarterlyMeetings
        .filter((meeting) => meeting.date === 'January 31, 2027')
        .map((meeting) => ({
            title: meeting.title,
            date: meeting.date,
            dateIso: '2027-01-31',
            label: 'Quarterly Meeting',
            time: meeting.time,
            location: meeting.location,
            description: meeting.description,
            href: '/events',
        })),
    {
        title: '2027 Conference Elections',
        date: ELECTION.deadlineLabel,
        dateIso: ELECTION.deadlineEnd.slice(0, 10),
        label: 'Letter of Intent Deadline',
        description: `Submit your Letter of Intent by ${ELECTION.deadlineLabel}. ${ELECTION.deadlineNote}`,
        href: '/elections',
    },
];

export default function Home() {
    const [copied, setCopied] = useState(false);
    const [upcomingMeetings, setUpcomingMeetings] = useState<QuarterlyMeeting[]>([]);
    const [meetingsLoaded, setMeetingsLoaded] = useState(false);
    const [activeEvents, setActiveEvents] = useState(upcomingEvents);

    // Computed on the client after mount so "upcoming" is based on the visitor's
    // current date (not the date the page was built) and avoids hydration mismatches.
    useEffect(() => {
        setUpcomingMeetings(getUpcomingMeetings());
        setMeetingsLoaded(true);
        setActiveEvents(
            upcomingEvents.filter((event) => new Date(`${event.dateIso}T23:59:59`) >= new Date())
        );
    }, []);

    const handleNavigate = (page: string) => {
        window.location.href = `/${page}`;
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(ZOOM_MEETING_ID);
        } catch {
            // Fallback for non-HTTPS pages or denied clipboard permission
            const textarea = document.createElement('textarea');
            textarea.value = ZOOM_MEETING_ID;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
            } catch {
                return; // Couldn't copy; don't show the "Copied" state
            }
            document.body.removeChild(textarea);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <div>
            {/* Rotating banner: Christmas (until Dec 12) + main hero */}
            <HeroCarousel onNavigate={handleNavigate} />

            {/* Quick links stay put under the rotating banner */}
            <Hero onNavigate={handleNavigate} part="links" />

            {/* Officer Spotlight Section */}
            <section className="bg-[#F5F5F5] py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif text-[#0B214A] mb-3">Meet Our Leadership</h2>
                        <p className="text-gray-600">Dedicated officers serving the Florida Conference</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            {
                                initials: 'DR',
                                name: 'Brother Donald L. Russell',
                                title: 'Conference President',
                            },
                            {
                                initials: 'CH',
                                name: 'Sister Carolyn Hill',
                                title: '1st Vice President',
                            },
                            {
                                initials: 'LJ',
                                name: 'Sister La\'Tasha Jones',
                                title: 'Treasurer',
                            },
                            {
                                initials: 'MW',
                                name: 'Sister Marrie W. McQueen',
                                title: 'Financial Secretary',
                            },
                        ].map((officer, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all"
                            >
                                <div className="aspect-square bg-gradient-to-br from-[#0B214A] to-[#1E3A8A] flex items-center justify-center">
                                    <div className="text-5xl font-bold text-[#C9A227]">{officer.initials}</div>
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-lg font-bold text-[#0B214A] mb-1">{officer.name}</h3>
                                    <p className="text-sm font-medium text-[#C9A227]">{officer.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/officers"
                            className="inline-flex items-center gap-2 text-[#0B214A] font-bold hover:gap-3 transition-all"
                        >
                            View Full Leadership Team <ChevronRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            <ElectionBanner />

            {/* Quarterly Zoom Meetings */}
            <section className="bg-[#0B214A] py-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A227]/5 rounded-full blur-3xl pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-[#C9A227]/20 px-4 py-2 rounded-full mb-4 border border-[#C9A227]/30">
                            <Video className="w-4 h-4 text-[#C9A227]" />
                            <span className="text-sm font-semibold text-[#C9A227]">Virtual Gatherings</span>
                        </div>
                        <h2 className="text-4xl font-serif text-white mb-3">Quarterly Zoom Meetings</h2>
                        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                            Join your fellow lay members for quarterly business meetings held virtually on Zoom. All members are welcome.
                        </p>
                    </div>

                    {!meetingsLoaded ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8" aria-hidden="true">
                            {[0, 1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className="bg-white/5 rounded-lg p-4 border border-[#C9A227]/10 h-[88px] animate-pulse"
                                />
                            ))}
                        </div>
                    ) : upcomingMeetings.length === 1 ? (
                        // Special Prominent View when exactly ONE meeting is present
                        <div className="mb-8 bg-gradient-to-r from-white/10 via-white/15 to-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 border-2 border-[#C9A227] shadow-xl relative overflow-hidden">
                            <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
                                <Calendar className="w-48 h-48 text-[#C9A227]" />
                            </div>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                                <div>
                                    <div className="inline-flex items-center gap-1.5 bg-[#C9A227] text-[#0B214A] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                                        <Clock className="w-3.5 h-3.5" /> Next Upcoming Meeting
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                                        {upcomingMeetings[0].title}
                                    </h3>
                                    <p className="text-[#C9A227] font-semibold text-xl flex items-center gap-2">
                                        <Calendar className="w-5 h-5" /> {upcomingMeetings[0].date}
                                        {upcomingMeetings[0].time && upcomingMeetings[0].time !== 'TBD' && (
                                            <span className="text-white/80 font-medium text-base">· {upcomingMeetings[0].time}</span>
                                        )}
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <a
                                        href={ZOOM_LINK}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#d4b03a] text-[#0B214A] font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
                                    >
                                        <Video className="w-5 h-5" />
                                        Join Meeting Now
                                    </a>
                                </div>
                            </div>
                        </div>
                    ) : upcomingMeetings.length > 1 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            {upcomingMeetings.map((meeting, index) => (
                                <div
                                    key={meeting.id}
                                    className={`backdrop-blur-sm rounded-xl p-5 transition-all ${
                                        index === 0
                                            ? 'bg-white/15 border-2 border-[#C9A227] shadow-lg'
                                            : 'bg-white/10 border border-[#C9A227]/30 hover:border-[#C9A227]'
                                    }`}
                                >
                                    {index === 0 && (
                                        <span className="text-[10px] font-bold tracking-wider uppercase text-[#C9A227] bg-[#C9A227]/20 px-2 py-0.5 rounded mb-2 inline-block">
                                            Next Up
                                        </span>
                                    )}
                                    <div className="text-[#C9A227] font-bold text-lg mb-1">{meeting.date}</div>
                                    <div className="text-white text-sm font-medium">{meeting.title}</div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white/5 backdrop-blur-sm border border-dashed border-[#C9A227]/30 rounded-2xl p-8 text-center mb-8 max-w-2xl mx-auto">
                            <Calendar className="w-10 h-10 text-[#C9A227] mx-auto mb-3 opacity-60" />
                            <h3 className="text-white font-bold text-lg mb-1">No Upcoming Meetings Scheduled</h3>
                            <p className="text-gray-300 text-sm">
                                Specific upcoming meeting dates will be announced via email as soon as they are finalized.
                            </p>
                        </div>
                    )}

                    <div className="bg-white/5 backdrop-blur-sm border border-[#C9A227]/30 rounded-2xl p-8">
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div>
                                <p className="text-[#C9A227] text-xs font-bold uppercase tracking-wider mb-2">Permanent Meeting Credentials</p>
                                <p className="text-white font-mono font-bold text-3xl mb-3 tracking-wider">{ZOOM_MEETING_ID}</p>
                                <p className="text-gray-300 text-sm leading-relaxed">
                                    Use this meeting ID to join any of our scheduled quarterly Zoom sessions. Keep this handy for quick access.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-[#C9A227]/20 text-[#C9A227] font-semibold px-6 py-3.5 rounded-xl transition-colors border border-[#C9A227]/30"
                                >
                                    {copied
                                        ? <><Check className="w-5 h-5" /> ID Copied</>
                                        : <><Copy className="w-5 h-5" /> Copy ID</>}
                                </button>
                                <a
                                    href={ZOOM_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#d4b03a] text-[#0B214A] font-bold px-6 py-3.5 rounded-xl transition-colors shadow-md"
                                >
                                    <Video className="w-5 h-5" />
                                    Launch Zoom
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-8">
                        <Link
                            href="/events"
                            className="inline-flex items-center gap-2 text-[#C9A227] font-semibold hover:text-white transition-colors text-sm"
                        >
                            View All Events & Schedule <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="bg-[#F5F5F5] py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-serif text-[#0B214A] mb-3">Upcoming Events</h2>
                        <p className="text-gray-600 text-lg">Conferences, gatherings, and community initiatives</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {activeEvents.map((event, idx) =>
                            event.featured ? (
                                <div
                                    key={idx}
                                    className="md:col-span-2 bg-gradient-to-br from-[#0B214A] to-[#123167] rounded-2xl p-8 md:p-10 relative overflow-hidden border-2 border-[#C9A227]"
                                >
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A227]/10 rounded-full -mr-32 -mt-32" />
                                    <div className="relative">
                                        <div className="inline-flex items-center gap-2 bg-[#C9A227] text-[#0B214A] text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full mb-4">
                                            <Calendar className="w-3.5 h-3.5" />
                                            Featured Event
                                        </div>
                                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                                            {event.title}
                                        </h3>
                                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-[#C9A227] font-semibold text-lg mb-6">
                                            <span className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4" /> {event.date}
                                            </span>
                                            {event.location && (
                                                <span className="flex items-center gap-2">
                                                    <MapPin className="w-4 h-4" /> {event.location}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-gray-200 leading-relaxed mb-6 max-w-3xl">
                                            {event.description}
                                        </p>
                                        {event.href && (
                                            <Link
                                                href={event.href}
                                                className="inline-flex items-center gap-2 bg-[#C9A227] text-[#0B214A] px-6 py-3 rounded-lg font-semibold hover:bg-[#D4AF37] transition-colors"
                                            >
                                                View Full Details <ChevronRight className="w-4 h-4" />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div
                                    key={idx}
                                    className="bg-white rounded-2xl p-6 border border-gray-200 shadow-md hover:shadow-lg transition-all"
                                >
                                    <span className="inline-flex rounded-full bg-[#C9A227]/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0B214A] mb-3">
                                        {event.label}
                                    </span>
                                    <h3 className="text-xl font-bold text-[#0B214A] mb-2">{event.title}</h3>
                                    <div className="flex flex-col gap-1 text-sm text-gray-600 mb-4">
                                        <span className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-[#C9A227]" /> {event.date}
                                        </span>
                                        {event.time && (
                                            <span className="flex items-center gap-2">
                                                <Clock className="w-4 h-4 text-[#C9A227]" /> {event.time}
                                            </span>
                                        )}
                                        {event.location && (
                                            <span className="flex items-center gap-2">
                                                <MapPin className="w-4 h-4 text-[#C9A227]" /> {event.location}
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{event.description}</p>
                                    {event.href && (
                                        <Link
                                            href={event.href}
                                            className="inline-flex items-center gap-1 text-[#0B214A] text-sm font-semibold hover:gap-2 transition-all"
                                        >
                                            Learn More <ChevronRight className="w-4 h-4" />
                                        </Link>
                                    )}
                                </div>
                            )
                        )}

                        {activeEvents.length === 0 && (
                            <div className="md:col-span-2 lg:col-span-3 bg-white rounded-2xl p-10 border border-dashed border-gray-300 text-center">
                                <Calendar className="w-10 h-10 text-[#C9A227] mx-auto mb-3 opacity-50" />
                                <p className="text-gray-500 text-sm">
                                    More events will be added here as they're scheduled — check back soon.
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            href="/events"
                            className="inline-flex items-center gap-2 bg-[#0B214A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1a3a6b] transition-colors"
                        >
                            View All Events <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            <GalleryCarousel />

            {/* Regional Presence - Our Churches */}
            <PanhandleMap />

            {/* Call to Action */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="bg-[#0B214A] rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-900 rounded-full opacity-20 blur-3xl"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl font-serif mb-4">Join the Work of the Lay Organization</h2>
                        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                            The Florida Conference Lay Organization is active, growing, and making a real difference. Join us in advancing the mission of the African Methodist Episcopal Church.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/donate"
                                className="inline-block bg-[#C9A227] text-[#0B214A] px-10 py-4 rounded-xl font-bold hover:bg-[#D4AF37] shadow-md transition-colors text-lg"
                            >
                                Make a Donation
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/3 flex-shrink-0">
                            <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-[#C9A227]/20 to-transparent flex items-center justify-center">
                                <Church className="w-32 h-32 text-[#C9A227] opacity-50" />
                            </div>
                        </div>
                        <div className="md:w-2/3">
                            <p className="text-3xl italic font-serif leading-relaxed mb-6">
                                "God our Father, Christ our Redeemer, the Holy Spirit our Comforter, Humankind our Family."
                            </p>
                            <p className="text-[#C9A227] font-semibold text-lg">— Richard Allen</p>
                            <p className="text-gray-300 text-sm mt-4">
                                Founder of the African Methodist Episcopal Church, 1816
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Resource Links */}
            <section className="bg-[#F5F5F5] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-serif text-[#0B214A] mb-3">Explore What We Offer</h2>
                        <p className="text-gray-600">Discover resources, ways to get involved, and more.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        <Link
                            href="/churches"
                            className="group bg-white rounded-2xl p-7 border border-gray-200 hover:shadow-lg hover:border-[#0B214A] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0B214A]/5 flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                                <Church className="w-6 h-6 text-[#0B214A] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-[#0B214A] mb-2">Find a Church</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                Discover churches across our four districts, view locations, and connect with congregations near you.
                            </p>
                            <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                Browse Churches <ChevronRight className="w-4 h-4" />
                            </span>
                        </Link>
                        <Link
                            href="/events"
                            className="group bg-white rounded-2xl p-7 border border-gray-200 hover:shadow-lg hover:border-[#0B214A] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0B214A]/5 flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                                <Calendar className="w-6 h-6 text-[#0B214A] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-[#0B214A] mb-2">Events & Conferences</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                Conference sessions, annual gatherings, leadership meetings, and community initiatives.
                            </p>
                            <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                View Events <ChevronRight className="w-4 h-4" />
                            </span>
                        </Link>
                        <Link
                            href="/documentation"
                            className="group bg-white rounded-2xl p-7 border border-gray-200 hover:shadow-lg hover:border-[#0B214A] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0B214A]/5 flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                                <BookOpen className="w-6 h-6 text-[#0B214A] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-[#0B214A] mb-2">Lay Resources</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                Constitution, bylaws, reports, forms, training materials, and governance documents.
                            </p>
                            <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                Explore Resources <ChevronRight className="w-4 h-4" />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}