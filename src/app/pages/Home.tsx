"use client";

import Link from 'next/link';
import { ChevronRight, BookOpen, Church, Calendar, Video, Copy, Check } from 'lucide-react';
import PanhandleMap from '../components/PanhandleMap';
import { Hero } from '../components/Hero';
import { useState } from 'react';

const ZOOM_MEETING_ID = '744 813 9338';
const ZOOM_LINK = `https://us05web.zoom.us/j/${ZOOM_MEETING_ID.replace(/\s/g, '')}`;

export default function Home() {
    const [copiedId, setCopiedId] = useState<number | null>(null);

    const handleNavigate = (page: string) => {
        window.location.href = `/${page}`;
    };

    const handleCopy = (id: number) => {
        navigator.clipboard.writeText(ZOOM_MEETING_ID);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2500);
    };

    return (
        <div>
            {/* Background Wrapper for the Hero Section */}
            <div className="relative bg-gradient-to-b from-slate-50 via-white to-white border-b border-gray-100">
                {/* Optional: Subtle architectural grid line pattern overlay to anchor the design */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B214A05_1px,transparent_1px),linear-gradient(to_bottom,#0B214A05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

                {/* The Hero component structure inside */}
                <div className="relative z-10">
                    <Hero onNavigate={handleNavigate} />
                </div>
            </div>

            {/* By The Numbers Section - Moved to right after Hero */}
            {/*<section className="max-w-7xl mx-auto px-6 py-20">*/}
            {/*    <div className="grid md:grid-cols-4 gap-6">*/}
            {/*        <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">*/}
            {/*            <p className="text-5xl font-bold text-[#C9A227] mb-2">20+</p>*/}
            {/*            <p className="text-lg font-semibold text-[#0B214A]">Churches</p>*/}
            {/*            <p className="text-sm text-gray-600 mt-2">Active congregations</p>*/}
            {/*        </div>*/}
            {/*        <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">*/}
            {/*            <p className="text-5xl font-bold text-[#C9A227] mb-2">4</p>*/}
            {/*            <p className="text-lg font-semibold text-[#0B214A]">Districts</p>*/}
            {/*            <p className="text-sm text-gray-600 mt-2">Across North Florida</p>*/}
            {/*        </div>*/}
            {/*        <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">*/}
            {/*            <p className="text-5xl font-bold text-[#C9A227] mb-2">500+</p>*/}
            {/*            <p className="text-lg font-semibold text-[#0B214A]">Lay Members</p>*/}
            {/*            <p className="text-sm text-gray-600 mt-2">Serving in ministry</p>*/}
            {/*        </div>*/}
            {/*        <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">*/}
            {/*            <p className="text-5xl font-bold text-[#C9A227] mb-2">11th</p>*/}
            {/*            <p className="text-lg font-semibold text-[#0B214A]">Episcopal District</p>*/}
            {/*            <p className="text-sm text-gray-600 mt-2">AME Church</p>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</section>*/}
            {/*<section className="max-w-7xl mx-auto px-6 py-24">*/}
            {/*    <div className="text-center max-w-4xl mx-auto mb-16">*/}
            {/*        <h2 className="text-4xl font-serif text-[#0B214A] mb-6">Our Mission</h2>*/}
            {/*        <p className="text-lg text-gray-700 leading-relaxed">*/}
            {/*            To create a love and appreciation for the History and Principles of African Methodism, preserve the legacy of Richard Allen, educate and empower the laity, strengthen stewardship, support the total program of the Church, and engage our communities through Christian service and social action.*/}
            {/*        </p>*/}
            {/*    </div>*/}

            {/*    <div className="grid md:grid-cols-3 gap-8">*/}
            {/*        {[*/}
            {/*            {*/}
            {/*                title: 'History & Heritage',*/}
            {/*                description: 'Keep the memory of Richard Allen alive and deepen appreciation for African Methodism and our Methodist heritage.',*/}
            {/*                color: 'bg-[#0B214A]',*/}
            {/*            },*/}
            {/*            {*/}
            {/*                title: 'Christian Education',*/}
            {/*                description: 'Study the Discipline, strengthen leadership, and equip lay members for effective ministry and service.',*/}
            {/*                color: 'bg-[#1E3A8A]',*/}
            {/*            },*/}
            {/*            {*/}
            {/*                title: 'Stewardship & Service',*/}
            {/*                description: 'Support the Church\'s mission through faithful stewardship, community outreach, and social action.',*/}
            {/*                color: 'bg-slate-800',*/}
            {/*            },*/}
            {/*        ].map((pillar, index) => (*/}
            {/*            <div*/}
            {/*                key={index}*/}
            {/*                className={`${pillar.color} text-white rounded-2xl p-8 hover:scale-105 transition-transform shadow-md`}*/}
            {/*            >*/}
            {/*                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>*/}
            {/*                <p className="text-gray-100 leading-relaxed">{pillar.description}</p>*/}
            {/*            </div>*/}
            {/*        ))}*/}
            {/*    </div>*/}
            {/*</section>*/}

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
            <section className="bg-[#0B214A] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-[#C9A227]/20 px-4 py-2 rounded-full mb-4">
                            <Video className="w-4 h-4 text-[#C9A227]" />
                            <span className="text-sm font-semibold text-[#C9A227]">Virtual Meetings</span>
                        </div>
                        <h2 className="text-4xl font-serif text-white mb-3">Quarterly Zoom Meetings</h2>
                        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                            Join your fellow lay members for quarterly business meetings held virtually on Zoom. All members are welcome.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        {[
                            { date: 'March 2026', title: '1st Quarter Business Meeting' },
                            { date: 'May 2026', title: '2nd Quarter Business Meeting' },
                            { date: 'August 2026', title: '3rd Quarter Business Meeting' },
                            { date: 'November 2026', title: '4th Quarter Business Meeting' },
                        ].map((meeting, idx) => (
                            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-[#C9A227]/30 hover:border-[#C9A227] transition-colors">
                                <div className="text-[#C9A227] font-bold text-lg mb-1">{meeting.date}</div>
                                <div className="text-white text-sm">{meeting.title}</div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white/5 backdrop-blur-sm border border-[#C9A227]/30 rounded-xl p-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <p className="text-gray-300 text-sm mb-2">MEETING ID</p>
                                <p className="text-white font-mono font-bold text-2xl mb-4">{ZOOM_MEETING_ID}</p>
                                <p className="text-gray-400 text-sm">
                                    Use this meeting ID to join any of our quarterly Zoom meetings. Specific dates and times are announced via email.
                                </p>
                            </div>
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => handleCopy(0)}
                                    className="flex items-center justify-center gap-2 bg-white/10 hover:bg-[#C9A227]/20 text-[#C9A227] font-semibold px-6 py-3 rounded-lg transition-colors border border-[#C9A227]/30"
                                >
                                    {copiedId === 0
                                        ? <><Check className="w-5 h-5" /> Meeting ID Copied</>
                                        : <><Copy className="w-5 h-5" /> Copy Meeting ID</>}
                                </button>
                                <a
                                    href={ZOOM_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 bg-[#C9A227] hover:bg-[#d4b03a] text-[#0B214A] font-semibold px-6 py-3 rounded-lg transition-colors"
                                >
                                    <Video className="w-5 h-5" />
                                    Join Zoom Meeting
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-8">
                        <Link
                            href="/events"
                            className="inline-flex items-center gap-2 text-[#C9A227] font-semibold hover:text-white transition-colors"
                        >
                            View All Events <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
            {/* Upcoming Events Preview */}
                  ``  <section className="bg-[#F5F5F5] py-24">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center">
                                <h2 className="text-4xl font-serif text-[#0B214A] mb-3">Upcoming Events</h2>
                                <p className="text-gray-600 text-lg mb-8">Additional event details coming soon</p>
                                <div className="bg-white rounded-2xl p-12 border border-gray-200 shadow-md">
                                    <Calendar className="w-16 h-16 text-[#C9A227] mx-auto mb-4 opacity-50" />
                                    <p className="text-gray-600 text-lg mb-6">
                                        We're planning exciting conferences, workshops, and community events throughout 2026.
                                    </p>
                                    <p className="text-gray-500 text-sm mb-8">
                                        Check back soon for dates and registration information, or contact us to join our mailing list.
                                    </p>
                                    <Link
                                        href="/events"
                                        className="inline-flex items-center gap-2 bg-[#0B214A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1a3a6b] transition-colors"
                                    >
                                        View Events Page <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>``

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
                            {/*<Link*/}
                            {/*    href="/get-involved"*/}
                            {/*    className="inline-block bg-white text-[#0B214A] px-10 py-4 rounded-xl font-bold hover:bg-gray-100 shadow-md transition-colors text-lg"*/}
                            {/*>*/}
                            {/*    Get Involved*/}
                            {/*</Link>*/}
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

            {/* Quarterly Zoom Meetings Featured Section */}

            {/* ...existing code... */}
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