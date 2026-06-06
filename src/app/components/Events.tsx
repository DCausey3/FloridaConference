
'use client';
import React, { useState } from 'react';
import { Calendar, MapPin, Clock, ChevronLeft, ChevronRight, Video, Copy, Check } from 'lucide-react';

const ZOOM_MEETING_ID = '744 813 9338';
const ZOOM_LINK = `https://us05web.zoom.us/j/${ZOOM_MEETING_ID.replace(/\s/g, '')}`;

interface Event {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    category: 'Conference' | 'Workshop' | 'Service' | 'Social' | 'Quarterly Meeting';
    isZoom?: boolean;
    zoomId?: string;
}

// ─── REAL EVENTS ──────────────────────────────────────────────────────────────
// Quarterly meetings are fixed. Replace placeholder events below with real ones
// once the schedule is confirmed.
const events: Event[] = [
    // Quarterly Zoom Meetings
    {
        id: 101,
        title: '1st Quarter Business Meeting',
        date: 'March 2026',
        time: 'TBD',
        location: 'Zoom — Virtual',
        description: 'First quarter business meeting for all Florida Conference Lay Organization members. Join via Zoom using the meeting ID.',
        category: 'Quarterly Meeting',
        isZoom: true,
        zoomId: ZOOM_MEETING_ID,
    },
    {
        id: 102,
        title: '2nd Quarter Business Meeting',
        date: 'June 2026',
        time: 'TBD',
        location: 'Zoom — Virtual',
        description: 'Second quarter business meeting for all Florida Conference Lay Organization members. Join via Zoom using the meeting ID.',
        category: 'Quarterly Meeting',
        isZoom: true,
        zoomId: ZOOM_MEETING_ID,
    },
    {
        id: 103,
        title: '3rd Quarter Business Meeting',
        date: 'September 2026',
        time: 'TBD',
        location: 'Zoom — Virtual',
        description: 'Third quarter business meeting for all Florida Conference Lay Organization members. Join via Zoom using the meeting ID.',
        category: 'Quarterly Meeting',
        isZoom: true,
        zoomId: ZOOM_MEETING_ID,
    },
    {
        id: 104,
        title: '4th Quarter Business Meeting',
        date: 'December 2026',
        time: 'TBD',
        location: 'Zoom — Virtual',
        description: 'Fourth quarter business meeting for all Florida Conference Lay Organization members. Join via Zoom using the meeting ID.',
        category: 'Quarterly Meeting',
        isZoom: true,
        zoomId: ZOOM_MEETING_ID,
    },
    // ── Placeholder events — replace with real schedule when available ──
    {
        id: 1,
        title: 'Annual Lay Conference',
        date: 'Coming Soon',
        time: 'TBD',
        location: 'TBD',
        description: 'Our annual conference for all lay members across the Florida Conference. Details to be announced.',
        category: 'Conference',
    },
    {
        id: 2,
        title: 'Leadership Training Workshop',
        date: 'Coming Soon',
        time: 'TBD',
        location: 'TBD',
        description: 'Develop your leadership skills and learn best practices for lay ministry.',
        category: 'Workshop',
    },
];

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
];

const categoryColors: Record<string, string> = {
    'Quarterly Meeting': 'bg-[#C9A227] text-[#0B214A]',
    Conference: 'bg-[#0B214A] text-white',
    Workshop: 'bg-[#4B2E83] text-white',
    Service: 'bg-gray-600 text-white',
    Social: 'bg-[#F5F5F5] text-[#0B214A]',
};

export default function Events() {
    const currentDate = new Date();
    const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [copiedId, setCopiedId] = useState<number | null>(null);

    const categories = ['All', 'Quarterly Meeting', 'Conference', 'Workshop', 'Service', 'Social'];

    const filteredEvents = events.filter(
        (e) => selectedCategory === 'All' || e.category === selectedCategory || e.isZoom
    );

    const handleCopy = (id: number) => {
        navigator.clipboard.writeText(ZOOM_MEETING_ID);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2500);
    };

    return (
        <section className="bg-gray-50 min-h-screen py-20">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl text-[#0B214A] mb-4">Upcoming Events</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Join us for quarterly meetings, conferences, and community gatherings throughout the year.
                    </p>
                </div>

                {/* Zoom Quarterly Banner */}
                <div className="bg-[#0B214A] rounded-2xl p-6 mb-10 flex flex-col md:flex-row items-start md:items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-[#C9A227]/20 flex items-center justify-center flex-shrink-0">
                        <Video className="w-6 h-6 text-[#C9A227]" />
                    </div>
                    <div className="flex-1">
                        <p className="font-bold text-white text-lg">Quarterly Zoom Meetings</p>
                        <p className="text-gray-300 text-sm mt-1">
                            All lay members are invited to attend our quarterly business meetings held virtually
                            on Zoom. Meeting dates are announced via email. Meeting ID:{' '}
                            <span className="font-mono font-bold text-[#C9A227]">{ZOOM_MEETING_ID}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                        <button
                            onClick={() => handleCopy(0)}
                            className="flex items-center gap-1.5 text-sm font-medium text-[#C9A227] hover:text-white transition-colors"
                        >
                            {copiedId === 0
                                ? <><Check className="w-4 h-4" /> Copied</>
                                : <><Copy className="w-4 h-4" /> Copy ID</>}
                        </button>
                        <a
                            href={ZOOM_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#C9A227] text-[#0B214A] font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-[#d4b03a] transition-colors"
                        >
                            Join Zoom
                        </a>
                    </div>
                </div>

                {/* Dedicated Zoom Meetings Grid */}
                <div className="mb-14">
                    <h2 className="text-2xl font-bold text-[#0B214A] mb-6">2026 Quarterly Business Meetings</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {events.filter(e => e.isZoom).map((event) => (
                            <div
                                key={event.id}
                                className="bg-white rounded-xl overflow-hidden border border-[#C9A227]/40 hover:border-[#C9A227] transition-all group hover:shadow-lg"
                            >
                                {/* Card Header */}
                                <div className="p-4 bg-[#0B214A] text-white relative overflow-hidden">
                                    <Video className="w-5 h-5 text-[#C9A227] absolute top-2 right-2 opacity-80" />
                                    <div className="text-xs font-semibold opacity-75 uppercase tracking-wide">Quarterly Meeting</div>
                                    <div className="text-lg font-bold">{event.date}</div>
                                </div>

                                <div className="p-4">
                                    <h3 className="text-base font-bold text-[#0B214A] mb-2 group-hover:text-[#C9A227] transition-colors">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                                        {event.description}
                                    </p>

                                    <div className="space-y-1 text-xs text-gray-600 mb-4">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-3 h-3 text-[#C9A227] flex-shrink-0" />
                                            <span>{event.time}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-3 h-3 text-[#C9A227] flex-shrink-0" />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>

                                    {/* Zoom card actions */}
                                    <div className="space-y-2">
                                        <a
                                            href={ZOOM_LINK}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full bg-[#0B214A] text-white py-2 rounded-lg font-semibold text-xs hover:bg-[#1a3a6b] transition-colors"
                                        >
                                            <Video className="w-3 h-3" />
                                            Join Zoom
                                        </a>
                                        <button
                                            onClick={() => handleCopy(event.id)}
                                            className="flex items-center justify-center gap-2 w-full bg-[#F5F5F5] text-[#0B214A] py-1.5 rounded-lg text-xs font-medium hover:bg-[#C9A227]/10 transition-colors"
                                        >
                                            {copiedId === event.id
                                                ? <><Check className="w-3 h-3" /> Copied</>
                                                : <><Copy className="w-3 h-3" /> Copy ID</>}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Month Navigator */}
                <div className="bg-white rounded-2xl p-5 mb-8 border border-gray-200 flex items-center justify-between">
                    <button
                        onClick={() => setCurrentMonth((p) => (p > 0 ? p - 1 : 11))}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Previous month"
                    >
                        <ChevronLeft className="w-6 h-6 text-[#0B214A]" />
                    </button>
                    <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-[#C9A227]" />
                        <h2 className="text-xl font-bold text-[#0B214A]">{months[currentMonth]} 2026</h2>
                    </div>
                    <button
                        onClick={() => setCurrentMonth((p) => (p < 11 ? p + 1 : 0))}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Next month"
                    >
                        <ChevronRight className="w-6 h-6 text-[#0B214A]" />
                    </button>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-3 mb-10 justify-center">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${
                                selectedCategory === cat
                                    ? 'bg-[#0B214A] text-white'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-[#C9A227]'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Events Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredEvents.map((event) => (
                        <div
                            key={event.id}
                            className={`bg-white rounded-2xl overflow-hidden border transition-all group hover:shadow-xl ${
                                event.isZoom
                                    ? 'border-[#C9A227]/40 hover:border-[#C9A227]'
                                    : 'border-gray-200 hover:border-[#C9A227]'
                            }`}
                        >
                            {/* Card Header */}
                            <div
                                className={`p-6 text-white relative overflow-hidden ${
                                    event.isZoom
                                        ? 'bg-[#0B214A]'
                                        : 'bg-gradient-to-br from-[#0B214A] to-[#1a3a6b]'
                                }`}
                            >
                                {event.isZoom && (
                                    <div className="absolute top-3 right-3">
                                        <Video className="w-5 h-5 text-[#C9A227] opacity-80" />
                                    </div>
                                )}
                                <div className="text-sm font-semibold opacity-75 mb-1 uppercase tracking-wide">
                                    {event.category}
                                </div>
                                <div className="text-xl font-bold">{event.date}</div>
                            </div>

                            <div className="p-6">
                <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${categoryColors[event.category]}`}
                >
                  {event.category}
                </span>

                                <h3 className="text-lg font-bold text-[#0B214A] mb-2 group-hover:text-[#C9A227] transition-colors">
                                    {event.title}
                                </h3>

                                <p className="text-gray-600 text-sm mb-5 leading-relaxed">
                                    {event.description}
                                </p>

                                <div className="space-y-2 text-sm text-gray-600 mb-5">
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-[#C9A227] flex-shrink-0" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>

                                {/* Zoom card actions */}
                                {event.isZoom ? (
                                    <div className="space-y-2">
                                        <a
                                            href={ZOOM_LINK}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 w-full bg-[#0B214A] text-white py-3 rounded-xl font-semibold text-sm hover:bg-[#1a3a6b] transition-colors"
                                        >
                                            <Video className="w-4 h-4" />
                                            Join Zoom Meeting
                                        </a>
                                        <button
                                            onClick={() => handleCopy(event.id)}
                                            className="flex items-center justify-center gap-2 w-full bg-[#F5F5F5] text-[#0B214A] py-2.5 rounded-xl text-sm font-medium hover:bg-[#C9A227]/10 transition-colors"
                                        >
                                            {copiedId === event.id
                                                ? <><Check className="w-4 h-4" /> ID Copied</>
                                                : <><Copy className="w-4 h-4" /> Copy Meeting ID</>}
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        disabled
                                        className="w-full bg-[#F5F5F5] text-gray-400 py-3 rounded-xl font-semibold text-sm cursor-not-allowed"
                                    >
                                        Details Coming Soon
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Email signup nudge */}
                <div className="mt-14 bg-white rounded-2xl border border-gray-200 p-8 text-center">
                    <Calendar className="w-10 h-10 text-[#C9A227] mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-[#0B214A] mb-2">Stay in the Loop</h3>
                    <p className="text-gray-600 text-sm max-w-xl mx-auto mb-5">
                        Event dates and registration details are announced by email. Contact us to make sure
                        you're on our mailing list and never miss a meeting or conference.
                    </p>
                    <a
                        href="mailto:Floridaconferencelayorg@gmail.com?subject=Please add me to the mailing list"
                        className="inline-flex items-center gap-2 bg-[#0B214A] text-white px-7 py-3 rounded-full font-semibold text-sm hover:bg-[#1a3a6b] transition-colors"
                    >
                        Request to Join Mailing List
                    </a>
                </div>

            </div>
        </section>
    );
}