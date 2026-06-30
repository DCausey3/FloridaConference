'use client';
import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Video, Copy, Check } from 'lucide-react';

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
];

export default function Events() {
    const [copiedId, setCopiedId] = useState<number | null>(null);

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

                {/* Quarterly Meetings Grid */}
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-[#0B214A] mb-6">
                        2026 Quarterly Business Meetings
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {events.map((event) => (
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