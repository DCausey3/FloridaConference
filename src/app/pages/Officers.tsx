'use client';
import { Award, ShieldCheck } from 'lucide-react';

interface Officer {
    id: number;
    name: string;
    title: string;
    email: string;
    phone: string;
    image?:string;
    bio: string;
    category: 'Conference' | 'District' | 'Connectional';
}

interface Committee {
    name: string;
    chair: string;
    members: string[];
}

const officers: Officer[] = [
    // Connectional Leadership
    {
        id: 1,
        name: 'Brother Charlie Nichols',
        title: 'Chaplain (Connectional Lay Organization)',
        email: 'connectional_chaplain@floridaconferencelay.org',
        phone: '(555) 000-1111',
        bio: 'Serves as Chaplain at the Connectional level of the African Methodist Episcopal Church Lay Organization.',
        category: 'Connectional',
        image:'/leadership/CharlieNichols.png'
    },
    // 11th Episcopal District Leadership
    {
        id: 2,
        name: 'Brother John W. Love',
        title: 'President (EEDLO)',
        email: 'eedlo_president@floridaconferencelay.org',
        phone: '(555) 000-2222',
        bio: 'President of the Eleventh Episcopal District Lay Organization (EEDLO).',
        category: 'District',
    },
    // Florida Conference Officers
    {
        id: 3,
        name: 'Brother Donald L. Russell',
        title: 'President (FCLO)',
        email: 'president@floridaconferencelay.org',
        phone: '(555) 123-4567',
        bio: 'President of the Florida Conference Lay Organization.',
        category: 'Conference',
        image:'/leadership/Druss.png'
    },
    {
        id: 4,
        name: 'Sister Carolyn Hill',
        title: '1st Vice President',
        email: 'vp1@floridaconferencelay.org',
        phone: '(555) 234-5678',
        bio: '1st Vice President of the Florida Conference Lay Organization.',
        category: 'Conference',
        image:'/leadership/Chill.png'
    },
    {
        id: 5,
        name: 'Sister Yolanda Foxx-Palmer',
        title: '2nd Vice President',
        email: 'vp2@floridaconferencelay.org',
        phone: '(555) 345-6789',
        bio: '2nd Vice President and Chair of Legislation.',
        category: 'Conference',
        image:'/leadership/YolandaFP.png'
    },
    {
        id: 6,
        name: 'Sister Jennifer Lawson',
        title: '3rd Vice President',
        email: 'vp3@floridaconferencelay.org',
        phone: '(555) 456-7890',
        bio: '3rd Vice President and Chair of Benevolence.',
        category: 'Conference',
        image:'/leadership/JenLaw.png'
    },
    {
        id: 10,
        name: ' Annie G.McCelvy',
        title: 'Recording Secretary',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee.',
        category: 'Conference',
        image:'/leadership/AnnieG.png'
    },
    {
        id: 11,
        name: 'Vera Gibbs',
        title: 'Assistant Recording Secretary ',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee.',
        category: 'Conference',
        image:'/leadership/VeraG.png'
    },
    {
        id: 13,
        name: ' Ethel Wooten',
        title: 'Corresponding Secretary ',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee.',
        category: 'Conference',
        image:'/leadership/EthelW.png'
    },
    {
        id: 7,
        name: "Sister La'Tasha Jones",
        title: 'Treasurer',
        email: 'treasurer@floridaconferencelay.org',
        phone: '(555) 678-9012',
        bio: 'Treasurer for the Florida Conference Lay Organization.',
        category: 'Conference',
        image:'/leadership/LaTashaJones.png'
    },
    {
        id: 8,
        name: 'Sister Marrie W. McQueen',
        title: 'Financial Secretary',
        email: 'financial_sec@floridaconferencelay.org',
        phone: '(555) 789-0123',
        bio: 'Financial Secretary and member of the Stewardship & Finance committee.',
        category: 'Conference',
        image:'/leadership/MarrieMcQueen.png'
    },
    {
        id: 14,
        name: 'Dorothy Barbara Patterson',
        title: 'Chaplain  ',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee.',
        category: 'Conference',
        image:'/leadership/DorothyB.png'
    },
    {
        id: 15,
        name: 'Cassandra Jenkins',
        title: 'Parliamentarian  ',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee.',
        category: 'Conference',
        image:'/leadership/CassandraJ.png'
    },
    {
        id: 16,
        name: 'Sharon Russell',
        title: 'Historiographer   ',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee.',
        category: 'Conference',
        image:'/leadership/SharonRuss.png'
    },

    {
        id: 9,
        name: 'Sister Rebecca Pittman',
        title: 'Director of Lay Activities (DOLA)',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee.',
        category: 'Conference',
        image:'/leadership/RebeccaP.png'
    }
];

const districtPresidents = [
    { name: 'Sister Patricia McCallister', district: 'Marianna' ,image:'/leadership/PatriciaMcCall.png'},
    { name: 'Brother Henry L. Love',       district: 'Quincy-Monticello',image:'/leadership/HenryLamar.png' },
    { name: 'Sister Mary B. Silva',        district: 'Tallahassee',image:'/leadership/MarySilva.png' },
    { name: 'Brother Charlie Nichols',     district: 'Pensacola-Panama City',image:'/leadership/CharlieNichols.png' },
];

const committees: Committee[] = [
    {
        name: 'Stewardship & Finance',
        chair: 'LaDonna Hogue',
        members: ["Patricia McCallister", "Henry Love", "Mary Silva", "Charlie Nichols", "La'Tasha Jones", "Marrie McQueen"],
    },
    {
        name: 'Scholarship/Awards',
        chair: 'Carolyn Hill',
        members: ["Dorothy Barbara Patterson", "La'Tasha Jones", "Ashley Blakely", "Annie McCelvy", "Rebecca Pittman"],
    },
    {
        name: 'Constitution & Bylaws',
        chair: 'Cassandra Jenkins',
        members: ['Shephard Myrick', 'Catherine Johnson', 'Yolanda Foxx-Palmer', 'Connie Jenkins-Pye'],
    },
    {
        name: 'Legislation',
        chair: 'Yolanda Foxx-Palmer',
        members: ['Harriet Blank', 'Raymond Jackson', 'Cassandra Jenkins'],
    },
    {
        name: 'AMEV-Alert',
        chair: 'Dorothy Barbara Patterson',
        members: ['Allen Owens', 'Sharon Russell', 'Cassandra McAway'],
    },
    {
        name: 'Lay Benevolence',
        chair: 'Jennifer Lawson',
        members: ['Rosa Robinson', 'Marrie McQueen', 'Dorise Griffin', 'Tina Toombs'],
    },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Extract up to two initials from a display name, skipping honorifics */
function getInitials(fullName: string): string {
    const honorifics = new Set(['brother', 'sister', 'dr', 'rev', 'mr', 'mrs', 'ms']);
    const parts = fullName
        .replace(/['']/g, '')   // strip apostrophes so La'Tasha → LaTasha
        .split(/\s+/)
        .filter((p) => !honorifics.has(p.toLowerCase().replace('.', '')));
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Deterministic hue from a name string */
function nameToHue(name: string): number {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return Math.abs(hash) % 360;
}

interface AvatarProps {
    name: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}

function Avatar({ name, size = 'md', className = '' }: AvatarProps) {
    const hue = nameToHue(name);
    const bg  = `hsl(${hue}, 38%, 28%)`;
    const fg  = `hsl(${hue}, 60%, 88%)`;

    const sizeClasses: Record<string, string> = {
        sm: 'w-12 h-12 text-base',
        md: 'w-20 h-20 text-xl',
        lg: 'w-28 h-28 text-2xl',
        xl: 'w-40 h-40 text-4xl',
    };

    return (
        <div
            className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-bold flex-shrink-0 select-none ${className}`}
            style={{ backgroundColor: bg, color: fg }}
            aria-label={name}
        >
            {getInitials(name)}
        </div>
    );
}

// ─── Committee purpose map ────────────────────────────────────────────────────
const committeePurpose: Record<string, string> = {
    'Stewardship & Finance':
        'Supports financial planning, stewardship initiatives, and fiscal accountability throughout the conference.',
    'Scholarship/Awards':
        'Administers scholarship programs and recognizes distinguished service to the lay organization.',
    'Constitution & Bylaws':
        'Ensures organizational governance aligns with constitutional standards and bylaws.',
    'Legislation':
        'Drafts and reviews legislation for conference consideration and denominational advocacy.',
    'AMEV-Alert':
        'Mobilizes prayer, advocacy, and support for critical national and international concerns.',
    'Lay Benevolence':
        'Demonstrates Christian compassion through charitable giving and community outreach.',
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function OfficersAndCommittees() {
    const president = officers.find((o) => o.name === 'Brother Donald L. Russell')!;
    const eedlo     = officers.find((o) => o.name === 'Brother John W. Love')!;
    const chaplain  = officers.find((o) => o.name === 'Brother Charlie Nichols')!;

    const executiveOfficers = officers.filter(
        (o) => !['Brother Donald L. Russell', 'Brother John W. Love', 'Brother Charlie Nichols'].includes(o.name)
    );

    return (
        <div className="min-h-screen bg-[#F5F5F5] pb-20">

            {/* ── Header ── */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">Conference Leadership</h1>
                    <div className="w-24 h-1 bg-[#C9A227] mb-6" />
                    <p className="text-2xl text-white font-medium mb-3">Florida Conference Lay Organization</p>
                    <p className="text-gray-300 text-lg max-w-3xl">
                        Serving the Kingdom Through Leadership, Stewardship, and Christian Service
                    </p>
                    <p className="mt-6 text-sm uppercase tracking-[0.3em] text-[#C9A227]">
                        2025–2027 Administration
                    </p>
                </div>
            </section>

            {/* ── Conference President Featured Card ── */}
            <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-t-4 border-[#C9A227] mb-10">
                    <div className="flex flex-col items-center text-center px-6 pt-2 pb-4 gap-4">

                        {/* Photo — constrained and centered */}
                        <div className="flex items-end justify-center w-24" style={{ minHeight: '200px' }}>
                            <img
                                src={president.image}
                                alt={president.name}
                                className="w-auto object-contain object-bottom"
                                style={{
                                    maxHeight: '220px',
                                    maxWidth: '260px',
                                    filter: 'drop-shadow(0 12px 24px rgba(11,33,74,0.2)) contrast(0.95) brightness(0.92)',
                                }}
                            />
                        </div>

                        {/* Gold divider */}
                        <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent" />

                        {/* Text — centered */}
                        <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-[#FFF8E6] text-[#8A6A00] px-4 py-2 rounded-full text-sm font-semibold">
                <Award className="w-4 h-4" />
                Conference President
            </span>
                            <h2 className="mt-5 text-4xl font-bold text-[#0B214A]">{president.name}</h2>
                            <p className="mt-3 text-xl text-gray-600 font-medium">President</p>
                            <p className="text-gray-600">Florida Conference Lay Organization</p>
                            <p className="text-sm text-gray-500 mt-1">2025–2027 Administration</p>
                            <div className="mt-6 h-px bg-gray-200" />
                            <p className="mt-6 text-gray-600 leading-relaxed">
                                Providing leadership and vision for the Florida Conference Lay Organization
                                while advancing the mission of Christian service, stewardship, and lay engagement.
                            </p>
                        </div>

                    </div>
                </div>

                {/* ── Section Heading ── */}
                <div className="text-center mb-10">
                    <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Honored Leadership</p>
                    <h2 className="text-3xl font-bold text-[#0B214A] mt-3">
                        Serving Across Conference, District & Connectional Levels
                    </h2>
                </div>

                {/* ── EEDLO + Connectional ── */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
                        <span className="inline-flex items-center gap-2 bg-blue-50 text-[#0B214A] px-3 py-2 rounded-full text-sm font-semibold mb-6">
                            <ShieldCheck className="w-4 h-4" />
                            Eleventh Episcopal District
                        </span>
                        <div className="flex items-center gap-5">
                            <Avatar name={eedlo.name} size="md" />
                            <div>
                                <h3 className="text-xl font-bold text-[#0B214A]">{eedlo.name}</h3>
                                <p className="text-gray-600 font-medium">Eleventh Episcopal District President</p>
                                <p className="text-sm text-gray-500 mt-1">2025–2027 Administration</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
                        <span className="inline-flex items-center gap-2 bg-purple-50 text-purple-800 px-3 py-2 rounded-full text-sm font-semibold mb-6">
                            <Award className="w-4 h-4" />
                            Connectional Leadership
                        </span>
                        <div className="flex items-center gap-5">
                            <Avatar name={chaplain.name} size="md" />
                            <div>
                                <h3 className="text-xl font-bold text-[#0B214A]">{chaplain.name}</h3>
                                <p className="text-gray-600 font-medium">Connectional Lay Chaplain</p>
                                <p className="text-sm text-gray-500 mt-1">2025–2027 Administration</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Executive Officers Grid ── */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="mb-12 text-center">
                    <p className="text-[#C9A227] uppercase tracking-[0.25em] font-semibold">Executive Leadership Team</p>
                    <h2 className="text-4xl font-bold text-[#0B214A] mt-3">Conference Officers</h2>
                    <p className="text-gray-600 mt-3">Dedicated leaders serving the Florida Conference Lay Organization.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {executiveOfficers.map((officer) => {
                        const hue = nameToHue(officer.name);
                        const headerBg = `hsl(${hue}, 38%, 22%)`;

                        return (
                            <div key={officer.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                                <div
                                    className="relative w-full flex items-end justify-center pt-8 px-6"
                                    style={{ minHeight: '220px' }}
                                >
                                    {officer.image ? (
                                        <img
                                            src={officer.image}
                                            alt={officer.name}
                                            loading="lazy"
                                            className="max-h-52 w-auto object-contain object-bottom drop-shadow-md"
                                            style={{ filter: 'drop-shadow(0 8px 16px rgba(11,33,74,0.15))' }}
                                        />
                                    ) : (
                                        <div className="pb-6">
                                            <Avatar name={officer.name} size="lg" />
                                        </div>
                                    )}
                                </div>

                                {/* Gold divider line — visually separates photo from text */}
                                <div className="h-1 bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-6" />

                                <div className="p-6">
        <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">
            Executive Officer
        </span>
                                    <h3 className="text-xl font-bold text-[#0B214A] mt-2 mb-1">{officer.name}</h3>
                                    <p className="text-gray-600 font-medium">{officer.title}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ── District Presidents ── */}
            {/* ── District Presidents ── */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-10">District Lay Presidents</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {districtPresidents.map((dp) => {
                        const hue = nameToHue(dp.name);
                        const dpHeaderBg = `hsl(${hue}, 38%, 22%)`;

                        return (
                            <div
                                key={dp.district}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                            >
                                <div className="flex items-end justify-center pt-6 px-4" style={{ minHeight: '160px' }}>
                                    {dp.image ? (
                                        <img
                                            src={dp.image}
                                            alt={dp.name}
                                            loading="lazy"
                                            className="max-h-36 w-auto object-contain object-bottom"
                                            style={{ filter: 'drop-shadow(0 6px 12px rgba(11,33,74,0.12))' }}
                                        />
                                    ) : (
                                        <div className="pb-4">
                                            <Avatar name={dp.name} size="md" />
                                        </div>
                                    )}
                                </div>
                                <div className="h-px bg-[#C9A227]/30 mx-4" />
                                <div className="p-4">
                                    <p className="text-xs uppercase tracking-wider text-[#C9A227] font-semibold">
                                        {dp.district} District
                                    </p>
                                    <h3 className="mt-1 text-base font-bold text-[#0B214A] leading-tight">{dp.name}</h3>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ── Scripture Banner ── */}
            <section className="bg-[#0B214A] text-white py-16 my-16">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <p className="text-2xl italic leading-relaxed">
                        "Let all things be done decently and in order."
                    </p>
                    <p className="mt-4 text-[#C9A227]">1 Corinthians 14:40</p>
                </div>
            </section>

            {/* ── Committees ── */}
            <section className="bg-[#FAF7F0] py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Conference Committees</p>
                        <h2 className="text-4xl font-bold text-[#0B214A] mt-3">
                            Serving Through Ministry & Administration
                        </h2>
                        <p className="max-w-3xl mx-auto mt-4 text-gray-600">
                            The work of the Florida Conference Lay Organization is carried forward through dedicated
                            committees that support stewardship, legislation, education, benevolence, and organizational
                            excellence.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {committees.map((committee, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-3xl shadow-lg overflow-hidden border-t-4 border-[#C9A227] hover:-translate-y-1 hover:shadow-xl transition-all"
                            >
                                <div className="bg-[#0B214A] text-white p-6">
                                    <h3 className="text-xl font-bold">{committee.name}</h3>
                                </div>

                                <div className="p-6">
                                    {/* Chair with avatar */}
                                    <div className="mb-6 flex items-center gap-3">
                                        <Avatar name={committee.chair} size="sm" />
                                        <div>
                                            <p className="text-xs uppercase tracking-widest text-[#C9A227] font-bold mb-0.5">
                                                Committee Chair
                                            </p>
                                            <p className="font-semibold text-[#0B214A]">{committee.chair}</p>
                                        </div>
                                    </div>

                                    <div className="h-px bg-gray-200 my-5" />

                                    {/* Purpose */}
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">
                                            Purpose
                                        </p>
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {committeePurpose[committee.name]}
                                        </p>
                                    </div>

                                    {/* Members */}
                                    <div className="mt-6 pt-6 border-t border-gray-100">
                                        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">
                                            Members
                                        </p>
                                        <ul className="text-sm text-gray-600 space-y-2">
                                            {committee.members.map((member, i) => (
                                                <li key={i} className="flex items-center gap-2">
                                                    <Avatar name={member} size="sm" className="!w-7 !h-7 !text-xs" />
                                                    <span>{member}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}