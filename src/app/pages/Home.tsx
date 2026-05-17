"use client";

import Link from 'next/link';
import { Calendar, Users, Church, Heart, ChevronRight, BookOpen, Vote, HandHeart } from 'lucide-react';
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

            {/* Mission Section */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-serif text-[#0B214A] mb-6">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        To unite, educate, and mobilize lay members of the AME Church in Florida, fostering spiritual growth, community service, and leadership development in alignment with our Christian faith and values.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: 'Education',
                            description: 'Providing resources and training for lay members to grow in faith and leadership.',
                            color: 'bg-[#0B214A]',
                        },
                        {
                            title: 'Service',
                            description: 'Serving our communities through outreach, missions, and charitable initiatives.',
                            color: 'bg-[#1E3A8A]', // Shifted away from purple to match your clean blue layout
                        },
                        {
                            title: 'Fellowship',
                            description: 'Building connections among lay members across Florida for mutual support and encouragement.',
                            color: 'bg-slate-800', // Adjusted layout palette to align perfectly with white & blue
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
                        <h2 className="text-4xl font-serif mb-4">Support Our Mission</h2>
                        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                            Your generous contributions help us continue our work of service, education, and fellowship throughout Florida.
                        </p>
                        <Link
                            href="/donate"
                            className="inline-block bg-[#D4AF37] text-[#0B214A] px-10 py-4 rounded-xl font-bold hover:bg-[#D4AF37]/90 shadow-md transition-colors text-lg"
                        >
                            Make a Donation
                        </Link>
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
                            href="/resources"
                            className="group bg-white rounded-2xl p-7 border border-gray-200 hover:shadow-lg hover:border-[#0B214A] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0B214A]/5 flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                                <Vote className="w-6 h-6 text-[#0B214A] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-[#0B214A] mb-2">Community Resources</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                Civic engagement, voter registration, scholarships, and community support resources.
                            </p>
                            <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                Browse Resources <ChevronRight className="w-4 h-4" />
                            </span>
                        </Link>
                        <Link
                            href="/documentation"
                            className="group bg-white rounded-2xl p-7 border border-gray-200 hover:shadow-lg hover:border-[#0B214A] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0B214A]/5 flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                                <BookOpen className="w-6 h-6 text-[#0B214A] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-[#0B214A] mb-2">Documentation</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                Official policies, meeting minutes, governance documents, and conference reports.
                            </p>
                            <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                View Documents <ChevronRight className="w-4 h-4" />
                              </span>
                        </Link>
                        <Link
                            href="/get-involved"
                            className="group bg-white rounded-2xl p-7 border border-gray-200 hover:shadow-lg hover:border-[#0B214A] transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0B214A]/5 flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                                <HandHeart className="w-6 h-6 text-[#0B214A] group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="font-bold text-[#0B214A] mb-2">Get Involved</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-3">
                                Volunteer, join a committee, attend events, and make a meaningful difference.
                            </p>
                            <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                Get Involved <ChevronRight className="w-4 h-4" />
                            </span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}