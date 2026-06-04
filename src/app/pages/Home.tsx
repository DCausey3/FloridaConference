"use client";

import Link from 'next/link';
import { ChevronRight, BookOpen, Church, Calendar } from 'lucide-react';
import PanhandleMap from '../components/PanhandleMap';
import { Hero } from '../components/Hero';

export default function Home() {
    const handleNavigate = (page: string) => {
        window.location.href = `/${page}`;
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
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">
                        <p className="text-5xl font-bold text-[#C9A227] mb-2">20+</p>
                        <p className="text-lg font-semibold text-[#0B214A]">Churches</p>
                        <p className="text-sm text-gray-600 mt-2">Active congregations</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">
                        <p className="text-5xl font-bold text-[#C9A227] mb-2">4</p>
                        <p className="text-lg font-semibold text-[#0B214A]">Districts</p>
                        <p className="text-sm text-gray-600 mt-2">Across North Florida</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">
                        <p className="text-5xl font-bold text-[#C9A227] mb-2">500+</p>
                        <p className="text-lg font-semibold text-[#0B214A]">Lay Members</p>
                        <p className="text-sm text-gray-600 mt-2">Serving in ministry</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-md p-8 text-center border border-gray-100">
                        <p className="text-5xl font-bold text-[#C9A227] mb-2">11th</p>
                        <p className="text-lg font-semibold text-[#0B214A]">Episcopal District</p>
                        <p className="text-sm text-gray-600 mt-2">AME Church</p>
                    </div>
                </div>
            </section>
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h2 className="text-4xl font-serif text-[#0B214A] mb-6">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        To create a love and appreciation for the History and Principles of African Methodism, preserve the legacy of Richard Allen, educate and empower the laity, strengthen stewardship, support the total program of the Church, and engage our communities through Christian service and social action.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: 'History & Heritage',
                            description: 'Keep the memory of Richard Allen alive and deepen appreciation for African Methodism and our Methodist heritage.',
                            color: 'bg-[#0B214A]',
                        },
                        {
                            title: 'Christian Education',
                            description: 'Study the Discipline, strengthen leadership, and equip lay members for effective ministry and service.',
                            color: 'bg-[#1E3A8A]',
                        },
                        {
                            title: 'Stewardship & Service',
                            description: 'Support the Church\'s mission through faithful stewardship, community outreach, and social action.',
                            color: 'bg-slate-800',
                        },
                    ].map((pillar, index) => (
                        <div
                            key={index}
                            className={`${pillar.color} text-white rounded-2xl p-8 hover:scale-105 transition-transform shadow-md`}
                        >
                            <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                            <p className="text-gray-100 leading-relaxed">{pillar.description}</p>
                        </div>
                    ))}
                </div>
            </section>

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

            {/* Upcoming Events Preview */}
            <section className="bg-[#F5F5F5] py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl font-serif text-[#0B214A] mb-3">Upcoming Events</h2>
                            <p className="text-gray-600">Join us for fellowship and spiritual growth</p>
                        </div>
                        <Link
                            href="/events"
                            className="text-[#0B214A] font-medium hover:underline"
                        >
                            View All Events →
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                date: 'Feb 15, 2026',
                                title: 'Quarterly Leadership Meeting',
                                location: 'Miami, FL',
                            },
                            {
                                date: 'Mar 8, 2026',
                                title: 'Annual Lay Conference',
                                location: 'Orlando, FL',
                            },
                            {
                                date: 'Apr 20, 2026',
                                title: 'Community Outreach Day',
                                location: 'Jacksonville, FL',
                            },
                        ].map((event, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-200"
                            >
                                <div className="text-[#0B214A] font-semibold mb-3">{event.date}</div>
                                <h3 className="text-xl text-[#0B214A] font-bold mb-2">{event.title}</h3>
                                <p className="text-gray-600 text-sm mb-4">{event.location}</p>
                                <Link
                                    href="/events"
                                    className="text-[#0B214A] text-sm font-medium hover:underline"
                                >
                                    Learn More →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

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

            {/* Richard Allen Heritage Section */}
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