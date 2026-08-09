'use client';
import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Video, Copy, Check, Users } from 'lucide-react';

const ZOOM_MEETING_ID = '744 813 9338';
const ZOOM_LINK = `https://us05web.zoom.us/j/${ZOOM_MEETING_ID.replace(/\s/g, '')}`;

interface Event {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    category: 'Quarterly Meeting';
    isZoom: true;
    zoomId: string;
}

const events: Event[] = [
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
        date: 'October 31, 2026',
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
];

// Parses date strings like "March 2026" or "October 31, 2026" into a Date
// representing the END of that meeting's day/month, so a meeting still
// counts as "upcoming" for its entire scheduled day/month.
function parseEventEndDate(dateStr: string): Date {
    const withDay = dateStr.match(/^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/);
    if (withDay) {
        const [, month, day, year] = withDay;
        return new Date(`${month} ${day}, ${year} 23:59:59`);
    }
    const monthYear = dateStr.match(/^([A-Za-z]+)\s+(\d{4})$/);
    if (monthYear) {
        const [, month, year] = monthYear;
        const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
        return new Date(Number(year), monthIndex + 1, 0, 23, 59, 59);
    }
    // Fallback: unparseable dates (e.g. "TBD") are treated as upcoming
    return new Date(8640000000000000);
}

export default function Events() {
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const now = new Date();
    const upcomingEvents = events.filter((event) => parseEventEndDate(event.date) >= now);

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

                {/* 161st Annual Conference — Featured */}
                <div className="bg-gradient-to-br from-[#0B214A] to-[#123167] rounded-2xl p-8 md:p-10 mb-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A227]/10 rounded-full -mr-32 -mt-32" />
                    <div className="relative">
                        <div className="inline-flex items-center gap-2 bg-[#C9A227]/20 text-[#C9A227] text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full mb-4">
                            <Calendar className="w-3.5 h-3.5" />
                            Annual Conference
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            161st Session Florida Annual Conference
                        </h2>
                        <p className="text-[#C9A227] font-semibold text-lg mb-6">
                            August 26–28, 2026 · Gregg Chapel AMEC — Host Church
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div className="space-y-2 text-gray-200 text-sm">
                                <p>Bishop Marvin C. Zanders, II, Presiding Prelate</p>
                                <p>The Reverend Cecil Williams, Host Pastor</p>
                            </div>
                            <div className="bg-white/5 border border-[#C9A227]/30 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-[#C9A227] font-bold text-sm mb-1">
                                    <Users className="w-4 h-4" />
                                    Lay Night at Annual Conference
                                </div>
                                <p className="text-gray-200 text-sm">Thursday, August 27, 2026 @ 7:00 PM</p>
                                <p className="text-gray-300 text-xs mt-1">
                                    Preacher: The Rev. Dr. Nikki Henry Clemons
                                </p>
                                <p className="text-gray-300 text-xs">
                                    Conference President: Brother Donald Russell
                                </p>
                            </div>
                        </div>
                    </div>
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

                {/* Quarterly Meetings Grid */}
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-[#0B214A] mb-6">
                        2026 Quarterly Business Meetings
                    </h2>
                    {upcomingEvents.length === 0 ? (
                        <p className="text-gray-500 text-sm">
                            No upcoming quarterly meetings are scheduled right now. Check back soon.
                        </p>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {upcomingEvents.map((event) => (
                                <div
                                    key={event.id}
                                    className="bg-white rounded-xl overflow-hidden border border-[#C9A227]/40 hover:border-[#C9A227] hover:shadow-lg transition-all group"
                                >
                                    {/* Card header */}
                                    <div className="p-4 bg-[#0B214A] text-white relative overflow-hidden">
                                        <Video className="w-5 h-5 text-[#C9A227] absolute top-2 right-2 opacity-80" />
                                        <div className="text-xs font-semibold opacity-75 uppercase tracking-wide mb-1">
                                            Quarterly Meeting
                                        </div>
                                        <div className="text-lg font-bold">{event.date}</div>
                                    </div>

                                    <div className="p-4">
                                        <h3 className="text-base font-bold text-[#0B214A] mb-2 group-hover:text-[#C9A227] transition-colors">
                                            {event.title}
                                        </h3>
                                        <p className="text-gray-600 text-xs mb-4 leading-relaxed">
                                            {event.description}
                                        </p>

                                        <div className="space-y-1 text-xs text-gray-500 mb-4">
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-3 h-3 text-[#C9A227] flex-shrink-0" />
                                                <span>{event.time}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <MapPin className="w-3 h-3 text-[#C9A227] flex-shrink-0" />
                                                <span>{event.location}</span>
                                            </div>
                                        </div>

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
                    )}
                </div>

                {/* Coming Soon */}
                <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center mb-10">
                    <Calendar className="w-10 h-10 text-[#C9A227] mx-auto mb-4 opacity-60" />
                    <h3 className="text-lg font-bold text-[#0B214A] mb-2">
                        More Events Coming Soon
                    </h3>
                    <p className="text-gray-500 text-sm max-w-md mx-auto">
                        The 2025–2027 conference calendar is being finalized. Check back soon
                        or join our mailing list below to be notified when new events are added.
                    </p>
                </div>

                {/* Stay in the Loop */}
                <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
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