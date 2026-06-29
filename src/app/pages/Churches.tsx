'use client';
import {
    MapPin, ExternalLink, Phone, Mail,
} from 'lucide-react';
import Link from 'next/link';
import { churches } from '@/data/churches';

// ─── Types ────────────────────────────────────────────────────────────────────
type DistrictKey = 'Tallahassee' | 'Marianna' | 'Pensacola-Panama City' | 'Quincy-Monticello';

interface District {
    key: DistrictKey;
    label: string;
    president: string;
    description: string;
}

// ─── District config ──────────────────────────────────────────────────────────
const districts: District[] = [
    {
        key:         'Tallahassee',
        label:       'Tallahassee District',
        president:   'Sister Mary B. Silva',
        description: 'Serving Leon, Madison, Jefferson, Taylor, and surrounding counties in North Central Florida.',
    },
    {
        key:         'Marianna',
        label:       'Marianna District',
        president:   'Sister Patricia McCallister',
        description: 'Serving Jackson, Holmes, Washington, Franklin, Gadsden, and surrounding counties in the Florida Panhandle.',
    },
    {
        key:         'Quincy-Monticello',
        label:       'Quincy-Monticello District',
        president:   'Brother Henry L. Love',
        description: 'Serving Gadsden, Jefferson, Leon, and surrounding counties in North Florida.',
    },
    {
        key:         'Pensacola-Panama City',
        label:       'Pensacola-Panama City District',
        president:   'Brother Charlie Nichols',
        description: 'Serving Escambia, Santa Rosa, Okaloosa, Walton, Bay, and surrounding counties in the Florida Panhandle.',
    },
];

const districtColors: Record<DistrictKey, string> = {
    'Tallahassee':         '#0B214A',
    'Marianna':            '#C9A227',
    'Quincy-Monticello':   '#5B3A29',
    'Pensacola-Panama City':'#1A5D1A',
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function FloridaConferenceChurches() {
    const churchesByDistrict = districts.reduce<Record<DistrictKey, number>>(
        (acc, d) => {
            acc[d.key] = churches.filter((c) => c.district === d.key).length;
            return acc;
        },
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
                        Connecting communities across the Florida Panhandle through faith and fellowship
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">

                {/* ── District cards ────────────────────────────────────────────── */}
                <div>
                    <h2 className="text-2xl font-bold text-[#0B214A] mb-8">Our Four Districts</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {districts.map((d) => (
                            <div
                                key={d.key}
                                className="bg-white rounded-2xl shadow-sm p-6 border-t-4 hover:shadow-md transition-all"
                                style={{ borderColor: districtColors[d.key] }}
                            >
                                <h3 className="text-lg font-bold text-[#0B214A] mb-1">{d.label}</h3>
                                <p className="text-xs uppercase tracking-widest font-semibold mb-3"
                                   style={{ color: districtColors[d.key] }}>
                                    {d.president} · {churchesByDistrict[d.key]} churches
                                </p>
                                <p className="text-sm text-gray-600">{d.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Church list grouped by district ──────────────────────────── */}
                <div className="space-y-16">
                    {districts.map((d) => {
                        const dChurches = churches.filter((c) => c.district === d.key);
                        if (!dChurches.length) return null;
                        const color = districtColors[d.key];
                        return (
                            <div key={d.key}>
                                {/* Section header */}
                                <div
                                    className="flex items-end justify-between mb-8 pb-5 border-b"
                                    style={{ borderColor: color + '40' }}
                                >
                                    <div>
                                        <h2 className="text-2xl font-bold text-[#0B214A] mb-1">{d.label}</h2>
                                        <p className="text-sm text-gray-500 italic">
                                            {dChurches.length} congregation{dChurches.length !== 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {dChurches.map((church) => (
                                        <ChurchCard key={church.id} church={church} color={color} />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>

            {/* ── CTA ──────────────────────────────────────────────────────────── */}
            <section className="bg-[#0B214A] text-white py-20 mt-8">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <h2 className="text-4xl font-bold mb-4">Looking for a Church Home?</h2>
                    <p className="text-xl text-gray-300 mb-8">
                        The Florida Conference AME Church welcomes you. Find a congregation near you and become
                        part of a community of faith, service, and Christian fellowship.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/contact"
                            className="px-8 py-3 bg-[#C9A227] text-[#0B214A] font-bold rounded-xl hover:opacity-90 transition-opacity"
                        >
                            Contact Conference Office
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

// ─── Church card ──────────────────────────────────────────────────────────────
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

function ChurchCard({ church, color }: { church: Church; color: string }) {
    return (
        <div
            className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-5 border-t-4"
            style={{ borderColor: color }}
        >
            <h3 className="text-base font-bold text-[#0B214A] mb-1 leading-snug">{church.name}</h3>
            <p className="text-xs text-gray-400 mb-3">{church.city}, FL</p>

            <div className="space-y-2 mb-4">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color }} />
                    <span>{church.address}</span>
                </div>
                {church.phone && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4 flex-shrink-0" style={{ color }} />
                        <a href={`tel:${church.phone}`} className="hover:underline">{church.phone}</a>
                    </div>
                )}
                {church.email && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4 flex-shrink-0" style={{ color }} />
                        <a href={`mailto:${church.email}`} className="hover:underline break-all">{church.email}</a>
                    </div>
                )}
            </div>

            <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold bg-gray-50 text-[#0B214A] hover:bg-[#0B214A] hover:text-white transition-colors"
            >
                Get Directions <ExternalLink className="w-3.5 h-3.5" />
            </a>
        </div>
    );
}