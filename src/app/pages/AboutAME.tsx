"use client";
import Link from 'next/link';
import { BookOpen, Globe, Users, Shield, Star, ChevronRight } from 'lucide-react';

const history = [
    {
        year: '1787',
        title: 'Seeds of Freedom',
        description:
            'Richard Allen and Absalom Jones lead the walkout from St. George\'s Methodist Episcopal Churches in Philadelphia, protesting racial segregation during worship.',
    },
    {
        year: '1794',
        title: 'Bethel Churches Established',
        description:
            'Richard Allen founds Bethel African Methodist Episcopal Churches in Philadelphia — the mother church of the entire AME denomination.',
    },
    {
        year: '1816',
        title: 'First General Conference',
        description:
            'The AME Churches holds its first General Conference, officially organizing the denomination with Richard Allen as the first bishop.',
    },
    {
        year: '1865',
        title: 'Post-Civil War Expansion',
        description:
            'Following emancipation, the AME Churches expands rapidly throughout the South, planting churches and founding schools and universities.',
    },
    {
        year: '1900s',
        title: 'Social Justice Leadership',
        description:
            'The AME Churches becomes a cornerstone institution of the Civil Rights Movement, advocating for equality and dignity through legislation and protest.',
    },
    {
        year: 'Today',
        title: 'Global Witness',
        description:
            'With over 2.5 million members in 20 districts across the globe, the AME Churches continues its mission of liberation and justice.',
    },
];

const beliefs = [
    {
        icon: BookOpen,
        title: 'Scripture',
        description:
            'We hold the Holy Bible as the inspired word of God and the primary authority for faith and practice.',
    },
    {
        icon: Shield,
        title: 'Salvation by Grace',
        description:
            'We affirm salvation through faith in Jesus Christ, offered freely to all people through God\'s grace.',
    },
    {
        icon: Globe,
        title: 'Social Justice',
        description:
            'We believe the gospel compels engagement with systemic injustice, poverty, and oppression in the world.',
    },
    {
        icon: Users,
        title: 'Community',
        description:
            'We affirm the worth and dignity of every person and the call to love our neighbors as ourselves.',
    },
];

const structure = [
    {
        level: 'General Conference',
        description: 'The supreme governing body meeting every four years, representing all AME churches globally.',
    },
    {
        level: 'Annual Conference',
        description: 'Each district holds Annual Conferences that oversee local churches, clergy, and district programs.',
    },
    {
        level: 'District Conference',
        description: 'The District Conference provides opportunities for pastors, local preachers and lay workers to evaluate the work of the local churches.',
    },
    {
        level: 'Quarterly Conference',
        description: 'Held every 3 months is designed to keep the Presiding Elder abreast of the operations of the local church',
    },
    {
        level: 'Church Conference',
        description: 'The foundation of the AME Churches — each congregation is led by a pastor appointed by the presiding bishop.  A meeting of members and ministers of the local church to conduct the business of that local church',
    },
];

export default function AboutAME() {
    return (
        <div className="min-h-screen bg-white">
            {/* Page Hero */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-white">About the AME Church</span>
                    </div>
                    <h1 className="text-5xl mb-5 max-w-2xl">
                        The African Methodist Episcopal Church
                    </h1>
                    <p className="text-xl text-gray-200 max-w-3xl leading-relaxed">
                        A faith tradition born from the struggle for dignity and freedom — carrying the gospel
                        of liberation for over two centuries.
                    </p>
                </div>
            </section>

            {/* Motto + Mission */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-4xl text-[#0B214A] mb-6">Our Foundation</h2>
                        <div className="space-y-4 text-gray-700 leading-relaxed">
                            <p>
                                The African Methodist Episcopal Church was born out of protest against racial
                                discrimination in the church. In 1787, Richard Allen and other African Americans
                                walked out of St. George's Methodist Episcopal Church in Philadelphia due to racial
                                segregation during worship.
                            </p>
                            <p>
                                From this act of extraordinary courage, the AME Church emerged as the first
                                independent Protestant denomination founded by African Americans. It stands as a
                                testament to faith, resilience, and the ongoing pursuit of justice and equality.
                            </p>
                            <p>
                                With over 2.5 million members worldwide across 20 Episcopal Districts, the AME
                                Church continues its mission to minister to the spiritual, intellectual, physical,
                                emotional, and environmental needs of all people.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="bg-[#F5F5F5] rounded-2xl p-7 border-l-4 border-[#0B214A]">
                            <p className="text-xs uppercase tracking-widest text-[#0B214A] font-semibold mb-2">Motto</p>
                            <p className="text-gray-800 italic text-lg leading-relaxed">
                                "God Our Father, Christ Our Redeemer, the Holy Spirit Our Comforter, Humankind Our Family"
                            </p>
                        </div>
                        <div className="bg-[#F5F5F5] rounded-2xl p-7 border-l-4 border-[#0B214A]">
                            <p className="text-xs uppercase tracking-widest text-[#0B214A] font-semibold mb-2">Mission</p>
                            <p className="text-gray-700 leading-relaxed">
                                To minister to the spiritual, intellectual, physical, emotional, and environmental
                                needs of all people by spreading Christ's liberating gospel through word and deed.
                            </p>
                        </div>
                        <div className="bg-[#0B214A] rounded-2xl p-7 text-white">
                            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-2">Membership</p>
                            <p className="text-4xl font-bold mb-1">2.5M+</p>
                            <p className="text-gray-300">Members in 20 Episcopal Districts worldwide</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Beliefs */}
            <section className="bg-[#F5F5F5] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl text-[#0B214A] mb-4">Core Beliefs</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            The theological foundations that guide our worship, witness, and work in the world.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {beliefs.map((belief, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                            >
                                <div className="w-12 h-12 rounded-xl bg-[#0B214A] flex items-center justify-center mb-5">
                                    <belief.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-[#0B214A] font-semibold mb-3">{belief.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{belief.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Churches Structure */}
            <section className="bg-[#F5F5F5] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl text-[#0B214A] mb-4">Structure of the Church</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Understanding how the AME Church is organized — from local congregation to global conference.
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {structure.map((item, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-start gap-5"
                            >
                                <div className="w-10 h-10 rounded-full bg-[#0B214A] text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">
                                    {i + 1}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[#0B214A] mb-1">{item.level}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Role of the 11th District */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="bg-[#0B214A] rounded-3xl p-12 md:p-16 text-white">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">Our District</p>
                            <h2 className="text-4xl mb-5">The 11th Episcopal District</h2>
                            <p className="text-gray-200 leading-relaxed mb-5">
                                The 11th Episcopal District of the AME Church encompasses the state of Florida and the common wealth of the Bahamas. Led by the Presiding Bishop, the district oversees all AME churches, clergy assignments, and district-wide ministries throughout Florida.
                                The Florida Conference Lay Organization serves as the official lay body within the 11th District, mobilizing lay members across North Florida for service, fellowship, and spiritual growth.

                            </p>
                        </div>
                        <div className="space-y-4">
                            {[
                                { label: 'Episcopal District', value: '11th' },
                                { label: 'Coverage', value: 'Florida & The Bahamas' },
                                { label: 'AME Churches in Conference', value: '122' },
                                { label: 'Active Lay Members', value: '632' },
                            ].map((stat, i) => (
                                <div key={i} className="flex items-center justify-between bg-white/10 rounded-xl px-6 py-4">
                                    <span className="text-gray-300 text-sm">{stat.label}</span>
                                    <span className="font-bold text-lg">{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row gap-4 mt-10">

                        <a href="https://www.ame-church.com/our-church/our-history/"
                           target="_blank"
                           rel="noopener noreferrer"
                           className="px-6 py-3 bg-[#C9A227] text-[#0B214A] font-semibold rounded-lg hover:opacity-90 transition text-center"
                        >
                            Official AME Church Website
                        </a>


                        <a href="https://www.11thamec.org/"
                           target="_blank"
                           rel="noopener noreferrer"
                           className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#0B214A] transition text-center"
                        >
                            11th Episcopal District Website
                        </a>
                    </div>
                </div>

            </section>

            {/* Navigation to Related Pages */}
            <section className="max-w-7xl mx-auto px-6 pb-24">
                <div className="grid md:grid-cols-3 gap-6">
                    <Link
                        href="/about/lay-mission"
                        className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#0B214A] hover:shadow-lg transition-all"
                    >
                        <Users className="w-8 h-8 text-[#0B214A] mb-4" />
                        <h3 className="font-semibold text-[#0B214A] mb-2 group-hover:underline">About the Lay Mission →</h3>
                        <p className="text-gray-600 text-sm">Learn about the purpose and programs of the Lay Organization.</p>
                    </Link>
                    <Link
                        href="/churches"
                        className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#0B214A] hover:shadow-lg transition-all"
                    >
                        <BookOpen className="w-8 h-8 text-[#0B214A] mb-4" />
                        <h3 className="font-semibold text-[#0B214A] mb-2 group-hover:underline">Churches Directory →</h3>
                        <p className="text-gray-600 text-sm">Find an AME church near you in North Florida.</p>
                    </Link>
                    <Link
                        href="/constitution"
                        className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-[#0B214A] hover:shadow-lg transition-all"
                    >
                        <Shield className="w-8 h-8 text-[#0B214A] mb-4" />
                        <h3 className="font-semibold text-[#0B214A] mb-2 group-hover:underline">Read the Constitution →</h3>
                        <p className="text-gray-600 text-sm">Review the governing document of the Florida Conference Lay Organization.</p>
                    </Link>
                </div>
            </section>
        </div>
    );
}