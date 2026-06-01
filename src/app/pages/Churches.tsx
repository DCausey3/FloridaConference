'use client';
import { useState } from 'react';
import {
    MapPin, Phone, Mail, Search, ExternalLink,
    Users, Heart, BookOpen, Zap,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type DistrictKey = 'Tallahassee' | 'Marianna' | 'Pensacola-Panama City' | 'Quincy-Monticello';

interface Church {
    id: number;
    slug: string;
    name: string;
    district: DistrictKey;
    city: string;
    address: string;
    phone?: string;
    email?: string;
}

interface District {
    key: DistrictKey;
    label: string;
    president: string;
    description: string;
}

import { churches } from '@/data/churches';

const districts: District[] = [
    {
        key: 'Tallahassee',
        label: 'Tallahassee District',
        president: 'Sister Mary B. Silva',
        description: 'Serving Leon, Madison, Jefferson, Taylor, and surrounding counties in North Central Florida.',
    },
    {
        key: 'Marianna',
        label: 'Marianna District',
        president: 'Sister Patricia McCallister',
        description: 'Serving Jackson, Holmes, Washington, Franklin, Gadsden, and surrounding counties in the Florida Panhandle.',
    },
    {
        key: 'Quincy-Monticello',
        label: 'Quincy-Monticello District',
        president: 'Brother Henry L. Love',
        description: 'Serving Gadsden, Jefferson, Leon, and surrounding counties in North Florida.',
    },
    {
        key: 'Pensacola-Panama City',
        label: 'Pensacola-Panama City District',
        president: 'Brother Charlie Nichols',
        description: 'Serving Escambia, Santa Rosa, Okaloosa, Walton, Bay, and surrounding counties in the Florida Panhandle.',
    },
];

const ministryAreas = [
    { icon: Heart,    title: 'Lay Benevolence',    description: 'Community outreach and charitable service' },
    { icon: BookOpen, title: 'Christian Education', description: 'Adult and youth spiritual development' },
    { icon: Users,    title: 'Lay Organization',    description: 'Fellowship and organizational leadership' },
    { icon: Zap,      title: 'Community Service',   description: 'Social action and community engagement' },
];

const districtColors: Record<DistrictKey, string> = {
    'Tallahassee': 'border-[#0B214A]',
    'Marianna': 'border-[#C9A227]',
    'Quincy-Monticello': 'border-[#5B3A29]',
    'Pensacola-Panama City': 'border-[#1A5D1A]',
};

const districtBadgeColors: Record<DistrictKey, string> = {
    'Tallahassee': 'bg-[#0B214A] text-white',
    'Marianna': 'bg-[#C9A227] text-[#0B214A]',
    'Quincy-Monticello': 'bg-[#5B3A29] text-white',
    'Pensacola-Panama City': 'bg-[#1A5D1A] text-white',
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function Churches() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState<DistrictKey | 'All'>('All');

    // All churches filtered by search + district tab
    const filteredChurches = churches.filter((church) => {
        const q = searchTerm.toLowerCase();
        const matchesSearch =
            !q ||
            church.name.toLowerCase().includes(q) ||
            church.city.toLowerCase().includes(q) ||
            church.district.toLowerCase().includes(q) ||
            church.address.toLowerCase().includes(q);
        const matchesDistrict = selectedDistrict === 'All' || church.district === selectedDistrict;
        return matchesSearch && matchesDistrict;
    });

    // Group filtered churches by district for the tile view
    const grouped = districts.map((d) => ({
        district: d,
        churches: filteredChurches.filter((c) => c.district === d.key),
    })).filter((g) => g.churches.length > 0);

    const churchesByDistrict = districts.reduce<Record<DistrictKey, number>>(
        (acc, d) => { acc[d.key] = churches.filter((c) => c.district === d.key).length; return acc; },
        {} as Record<DistrictKey, number>,
    );

    return (
        <div className="min-h-screen bg-[#F5F5F5]">

            {/* ── Hero ─────────────────────────────────────────────────────────── */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">
                        AME Churches of the Florida Conference
                    </h1>
                    <p className="text-xl text-gray-200 max-w-3xl">
                        Connecting communities across North Florida through faith and fellowship
                    </p>
                </div>
            </section>

            {/* ── Stats ────────────────────────────────────────────────────────── */}
            <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-10 mb-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { value: `${churches.length}+`, label: 'Churches' },
                        { value: districts.length,      label: 'Districts' },
                        { value: '20+',                 label: 'Counties Served' },
                        { value: '11th',                label: 'Episcopal District' },
                    ].map(({ value, label }) => (
                        <div key={label} className="bg-white rounded-2xl shadow-lg p-8 text-center">
                            <p className="text-5xl font-bold text-[#C9A227] mb-2">{value}</p>
                            <p className="text-lg font-semibold text-[#0B214A]">{label}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">

                {/* ── District Leadership ──────────────────────────────────────── */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">District Leadership</p>
                        <h2 className="text-4xl font-bold text-[#0B214A] mt-3">Our District Presidents</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {districts.map((d) => (
                            <div key={d.key} className="bg-white rounded-2xl shadow-lg overflow-hidden border-t-4 border-[#C9A227] hover:shadow-xl transition-all">
                                <div className="bg-[#0B214A] text-white p-6">
                                    <h3 className="text-lg font-bold">{d.label}</h3>
                                </div>
                                <div className="p-6">
                                    <p className="text-xs uppercase tracking-widest text-[#C9A227] font-bold mb-2">District President</p>
                                    <p className="font-semibold text-[#0B214A] text-lg mb-4">{d.president}</p>
                                    <p className="text-sm text-gray-600">{churchesByDistrict[d.key]} churches</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── District Overview Cards ──────────────────────────────────── */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Explore Districts</p>
                        <h2 className="text-4xl font-bold text-[#0B214A] mt-3">Find Your District</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {districts.map((d) => (
                            <div key={d.key} className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-all">
                                <h3 className="text-2xl font-bold text-[#0B214A] mb-2">{d.label}</h3>
                                <p className="text-sm text-[#C9A227] font-semibold mb-4 uppercase tracking-widest">
                                    President: {d.president}
                                </p>
                                <p className="text-4xl font-bold text-[#C9A227] mb-4">{churchesByDistrict[d.key]}</p>
                                <p className="text-gray-600 mb-6">{d.description}</p>
                                <button
                                    onClick={() => {
                                        setSelectedDistrict(d.key);
                                        document.getElementById('church-list')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="w-full bg-[#0B214A] text-white py-3 rounded-xl font-medium hover:bg-[#1a3a6b] transition-colors"
                                >
                                    View Churches
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Search ──────────────────────────────────────────────────────── */}
                <div id="church-list" className="mb-10">
                    <div className="bg-gradient-to-r from-[#0B214A] to-[#1a3a6b] rounded-3xl p-12 text-white text-center">
                        <h2 className="text-3xl font-bold mb-4">Find Your Church Home</h2>
                        <p className="text-gray-200 mb-8 text-lg">Search by church name, city, district, or address</p>
                        <div className="relative max-w-2xl mx-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
                            <input
                                type="text"
                                placeholder="Search churches..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white/10 border-2 border-white/40 rounded-xl focus:border-[#C9A227] focus:outline-none text-white placeholder-white/50"
                            />
                        </div>
                    </div>
                </div>

                {/* ── District Filter Tabs ─────────────────────────────────────────── */}
                <div className="mb-8 flex flex-wrap gap-2">
                    <button
                        onClick={() => setSelectedDistrict('All')}
                        className={`px-4 py-2 rounded-xl font-medium transition-colors text-sm ${
                            selectedDistrict === 'All'
                                ? 'bg-[#0B214A] text-white'
                                : 'bg-white text-gray-700 border border-gray-200 hover:border-[#0B214A]'
                        }`}
                    >
                        All Districts
                    </button>
                    {districts.map((d) => (
                        <button
                            key={d.key}
                            onClick={() => setSelectedDistrict(d.key)}
                            className={`px-4 py-2 rounded-xl font-medium transition-colors text-sm ${
                                selectedDistrict === d.key
                                    ? 'bg-[#0B214A] text-white'
                                    : 'bg-white text-gray-700 border border-gray-200 hover:border-[#0B214A]'
                            }`}
                        >
                            {d.label}
                        </button>
                    ))}
                </div>

                {/* ── Results Count ────────────────────────────────────────────────── */}
                <p className="text-gray-700 text-lg mb-10">
                    Showing{' '}
                    <span className="font-bold text-[#0B214A]">{filteredChurches.length}</span>
                    {' '}of{' '}
                    <span className="font-bold text-[#0B214A]">{churches.length}</span>{' '}
                    churches
                </p>

                {/* ── Church Tiles (grouped by district with label) ─────────────────── */}
                {grouped.length > 0 ? (
                    <div className="space-y-14">
                        {grouped.map(({ district: d, churches: dChurches }) => (
                            <div key={d.key}>
                                {/* District section label */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`h-1 w-8 rounded-full ${districtColors[d.key].replace('border-', 'bg-')}`} />
                                    <h2 className="text-2xl font-bold text-[#0B214A]">{d.label}</h2>
                                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${districtBadgeColors[d.key]}`}>
                    {dChurches.length} {dChurches.length === 1 ? 'church' : 'churches'}
                  </span>
                                    <div className="flex-1 h-px bg-gray-200" />
                                </div>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {dChurches.map((church) => (
                                        <ChurchCard key={church.id} church={church} districtKey={d.key} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-md p-12 text-center">
                        <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-xl text-gray-600">No churches found matching your search</p>
                        <p className="text-sm text-gray-500 mt-2">Try adjusting your filters or search terms</p>
                    </div>
                )}
            </section>

            {/* ── Ministry Opportunities ───────────────────────────────────────── */}
            <section className="bg-white py-24 mt-16">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Get Involved</p>
                        <h2 className="text-4xl font-bold text-[#0B214A] mt-3">Ministry Opportunities</h2>
                        <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                            Connect with a local congregation and discover ways to serve through our ministry areas.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {ministryAreas.map((area) => (
                            <div
                                key={area.title}
                                className="bg-[#F5F5F5] rounded-2xl p-8 hover:bg-white hover:shadow-lg hover:border hover:border-gray-100 transition-all text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-[#0B214A] flex items-center justify-center mx-auto mb-6">
                                    <area.icon className="w-8 h-8 text-[#C9A227]" />
                                </div>
                                <h3 className="text-xl font-bold text-[#0B214A] mb-3">{area.title}</h3>
                                <p className="text-gray-600">{area.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ─────────────────────────────────────────────────────────── */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <h2 className="text-4xl font-bold mb-4">Looking for a Church Home?</h2>
                    <p className="text-xl text-gray-300 mb-8">
                        The Florida Conference AME Church welcomes you. Find a congregation near you and become
                        part of a community of faith, service, and Christian fellowship.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => {
                                setSelectedDistrict('All');
                                document.getElementById('church-list')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="px-8 py-3 bg-[#C9A227] text-[#0B214A] font-bold rounded-xl hover:bg-white transition-colors"
                        >
                            Find a Church
                        </button>
                        <a
                            href="/contact"
                            className="px-8 py-3 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-[#0B214A] transition-colors"
                        >
                            Contact Conference Office
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function ChurchCard({ church, districtKey }: { church: Church; districtKey: DistrictKey }) {
    const borderColor = districtColors[districtKey];
    return (
        <div className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 border-t-4 ${borderColor}`}>
            <h3 className="text-lg font-bold text-[#0B214A] mb-1 leading-snug">{church.name}</h3>
            <p className="text-sm text-gray-500 mb-4">{church.city}, FL</p>

            <div className="space-y-2.5 mb-5">
                <InfoRow icon={<MapPin className="w-4 h-4" />}>{church.address}</InfoRow>
                {church.phone && (
                    <InfoRow icon={<Phone className="w-4 h-4" />}>
                        <a href={`tel:${church.phone}`} className="hover:text-[#0B214A] transition-colors">
                            {church.phone}
                        </a>
                    </InfoRow>
                )}
                {church.email && (
                    <InfoRow icon={<Mail className="w-4 h-4" />}>
                        <a href={`mailto:${church.email}`} className="hover:text-[#0B214A] transition-colors break-all">
                            {church.email}
                        </a>
                    </InfoRow>
                )}
            </div>

            <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#F5F5F5] text-[#0B214A] py-2.5 rounded-xl font-medium hover:bg-[#0B214A] hover:text-white transition-colors flex items-center justify-center gap-2 text-sm"
            >
                Get Directions
                <ExternalLink className="w-4 h-4" />
            </a>
        </div>
    );
}

function InfoRow({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <div className="flex items-start gap-2.5 text-gray-600">
            <span className="text-[#0B214A] flex-shrink-0 mt-0.5">{icon}</span>
            <span className="text-sm leading-snug">{children}</span>
        </div>
    );
}