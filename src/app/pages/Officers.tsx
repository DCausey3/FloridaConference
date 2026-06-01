'use client';
import { Award, ShieldCheck } from 'lucide-react';

interface Officer {
    id: number;
    name: string;
    title: string;
    image: string;
    email: string;
    phone: string;
    bio: string;
    isVacant?: boolean;
}

interface Committee {
    name: string;
    chair: string;
    members: string[];
}


interface Officer {
    id: number;
    name: string;
    title: string;
    image: string;
    email: string;
    phone: string;
    bio: string;
    category: 'Conference' | 'District' | 'Connectional';
}

const officers: Officer[] = [
    // Connectional Leadership
    {
        id: 1,
        name: 'Brother Charlie Nichols',
        title: 'Chaplain (Connectional Lay Organization)',
        image: 'https://images.unsplash.com/photo-1686354714854-88af03979e2f?q=80&w=1080',
        email: 'connectional_chaplain@floridaconferencelay.org',
        phone: '(555) 000-1111',
        bio: 'Serves as Chaplain at the Connectional level of the African Methodist Episcopal Churches Lay Organization[cite: 3].',
        category: 'Connectional'
    },
    // 11th Episcopal District Leadership
    {
        id: 2,
        name: 'Brother John W. Love',
        title: 'President (EEDLO)',
        image: 'https://images.unsplash.com/photo-1586232903296-47592d0438af?q=80&w=1080',
        email: 'eedlo_president@floridaconferencelay.org',
        phone: '(555) 000-2222',
        bio: 'President of the Eleventh Episcopal District Lay Organization (EEDLO)[cite: 57].',
        category: 'District'
    },
    // Florida Conference Officers
    {
        id: 3,
        name: 'Brother Donald L. Russell',
        title: 'President (FCLO)',
        image: 'https://images.unsplash.com/photo-1586232903296-47592d0438af?q=80&w=1080',
        email: 'president@floridaconferencelay.org',
        phone: '(555) 123-4567',
        bio: 'President of the Florida Conference Lay Organization[cite: 42, 45].',
        category: 'Conference'
    },
    {
        id: 4,
        name: 'Sister Carolyn Hill',
        title: '1st Vice President',
        image: 'https://images.unsplash.com/photo-1770363757711-aa4db84d308d?q=80&w=1080',
        email: 'vp1@floridaconferencelay.org',
        phone: '(555) 234-5678',
        bio: '1st Vice President of the Florida Conference Lay Organization[cite: 48, 66].',
        category: 'Conference'
    },
    {
        id: 5,
        name: 'Sister Yolanda Foxx-Palmer',
        title: '2nd Vice President',
        image: 'https://images.unsplash.com/photo-1769636930016-5d9f0ca653aa?q=80&w=1080',
        email: 'vp2@floridaconferencelay.org',
        phone: '(555) 345-6789',
        bio: '2nd Vice President and Chair of Legislation[cite: 18, 21, 65].',
        category: 'Conference'
    },
    {
        id: 6,
        name: 'Sister Jennifer Lawson',
        title: '3rd Vice President',
        image: 'https://images.unsplash.com/photo-1649029569294-6b7e6773c119?q=80&w=1080',
        email: 'vp3@floridaconferencelay.org',
        phone: '(555) 456-7890',
        bio: '3rd Vice President and Chair of Benevolence[cite: 25, 67].',
        category: 'Conference'
    },
    {
        id: 7,
        name: 'Sister La ’Tasha Jones',
        title: 'Treasurer',
        image: 'https://images.unsplash.com/photo-1770784829203-60c3316edb69?q=80&w=1080',
        email: 'treasurer@floridaconferencelay.org',
        phone: '(555) 678-9012',
        bio: 'Treasurer for the Florida Conference Lay Organization[cite: 14, 53, 59].',
        category: 'Conference'
    },
    {
        id: 8,
        name: 'Sister Marrie W. McQueen',
        title: 'Financial Secretary',
        image: 'https://images.unsplash.com/photo-1762505464553-1f4eb1578f23?q=80&w=1080',
        email: 'financial_sec@floridaconferencelay.org',
        phone: '(555) 789-0123',
        bio: 'Financial Secretary and member of the Stewardship & Finance committee[cite: 15, 27, 54].',
        category: 'Conference'
    },
    {
        id: 9,
        name: 'Sister Rebecca Pittman',
        title: 'Director of Lay Activities (DOLA)',
        image: 'https://images.unsplash.com/photo-1604783020105-a1c1a856a55d?q=80&w=1080',
        email: 'dola@floridaconferencelay.org',
        phone: '(555) 890-1234',
        bio: 'Directs lay activities and member of the Scholarship/Awards committee[cite: 14, 55].',
        category: 'Conference'
    }
];

const districtPresidents = [
    { name: 'Sister Patricia McCallister', district: 'Marianna' },
    { name: 'Brother Henry L. Love', district: 'Quincy-Monticello' },
    { name: 'Sister Mary B. Silva', district: 'Tallahassee' },
    { name: 'Brother Charlie Nichols', district: 'Pensacola-Panama City' }
];

const committees: Committee[] = [
    {
        name: "Stewardship & Finance",
        chair: "LaDonna Hogue",
        members: ["Patricia McCallister", "Henry Love", "Mary Silva", "Charlie Nichols", "La’ Tasha Jones", "Marrie McQueen"]
    },
    {
        name: "Scholarship/Awards",
        chair: "Carloyn Hill",
        members: ["Dorothy Barbara Patterson", "La ‘Tasha Jones", "Ashley Blakely", "Annie McCelvy", "Rebecca Pittman"]
    },
    {
        name: "Constitution & Bylaws",
        chair: "Cassandra Jenkins",
        members: ["Shephard Myrick", "Catherine Johnson", "Yolanda Foxx-Palmer", "Connie Jenkins-Pye"]
    },
    {
        name: "Legislation",
        chair: "Yolanda Foxx-Palmer",
        members: ["Harriet Blank", "Raymond Jackson", "Cassandra Jenkins"]
    },
    {
        name: "AMEV-Alert",
        chair: "Dorothy Barbara Patterson",
        members: ["Allen Owens", "Sharon Russell", "Cassandra McAway"]
    },
    {
        name: "Lay Benevolence",
        chair: "Jennifer Lawson",
        members: ["Rosa Robinson", "Marrie McQueen", "Dorise Griffin", "Tina Toombs"]
    }
];

export default function OfficersAndCommittees() {
    const featuredLeaders = officers.filter(
        officer =>
            officer.name === 'Brother Donald L. Russell' ||
            officer.name === 'Brother John W. Love' ||
            officer.name === 'Brother Charlie Nichols'
    );

    const executiveOfficers = officers.filter(
        officer =>
            officer.name !== 'Brother Donald L. Russell' &&
            officer.name !== 'Brother John W. Love' &&
            officer.name !== 'Brother Charlie Nichols'
    );
    return (
        <div className="min-h-screen bg-[#F5F5F5] pb-20">
            {/* Header */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6"><h1 className="text-5xl md:text-6xl font-bold mb-4">
                    Conference Leadership
                </h1>

                    <div className="w-24 h-1 bg-[#C9A227] mb-6" />

                    <p className="text-2xl text-white font-medium mb-3">
                        Florida Conference Lay Organization
                    </p>

                    <p className="text-gray-300 text-lg max-w-3xl">
                        Serving the Kingdom Through Leadership,
                        Stewardship, and Christian Service
                    </p>

                    <p className="mt-6 text-sm uppercase tracking-[0.3em] text-[#C9A227]">
                        2025–2027 Administration
                    </p>
                </div>
            </section>
            <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-10">
                {/* Conference President Featured Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-t-4 border-[#C9A227] relative mb-10">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#C9A227] via-[#E4C86D] to-[#C9A227]" />
                    <div className="grid lg:grid-cols-2 gap-10 items-center p-10">
                        <img
                            src={featuredLeaders[2].image}
                            alt={featuredLeaders[2].name}
                            className="rounded-2xl h-[450px] w-full object-cover"
                        />

                        <div>
                            <span className="inline-flex items-center gap-2 bg-[#FFF8E6] text-[#8A6A00] px-4 py-2 rounded-full text-sm font-semibold">
                                <Award className="w-4 h-4" />
                                Conference President
                            </span>

                            <h2 className="mt-5 text-4xl font-bold text-[#0B214A]">
                                Brother Donald L. Russell
                            </h2>

                            <p className="mt-3 text-xl text-gray-600 font-medium">
                                President
                            </p>

                            <p className="text-gray-600">
                                Florida Conference Lay Organization
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
                                2025–2027 Administration
                            </p>

                            <div className="mt-6 h-px bg-gray-200" />

                            <p className="mt-6 text-gray-600 leading-relaxed">
                                Providing leadership and vision for the Florida Conference
                                Lay Organization while advancing the mission of Christian
                                service, stewardship, and lay engagement.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Section Heading */}
                <div className="text-center mb-10">
                    <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">
                        Honored Leadership
                    </p>

                    <h2 className="text-3xl font-bold text-[#0B214A] mt-3">
                        Serving Across Conference, District & Connectional Levels
                    </h2>
                </div>

                {/* EEDLO and Connectional Leadership Cards */}
                <div className="grid md:grid-cols-2 gap-8">

                    {/* Eleventh Episcopal District President */}
                    <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
                        <span className="inline-flex items-center gap-2 bg-blue-50 text-[#0B214A] px-3 py-2 rounded-full text-sm font-semibold mb-6">
                            <ShieldCheck className="w-4 h-4" />
                            Eleventh Episcopal District
                        </span>

                        <div className="flex items-center gap-5">
                            <img
                                src={featuredLeaders[0].image}
                                alt={featuredLeaders[0].name}
                                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                            />

                            <div>
                                <h3 className="text-xl font-bold text-[#0B214A]">
                                    Brother John W. Love
                                </h3>

                                <p className="text-gray-600 font-medium">
                                    Eleventh Episcopal District President
                                </p>

                                <p className="text-sm text-gray-500 mt-1">
                                    2025–2027 Administration
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Connectional Chaplain */}
                    <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
                        <span className="inline-flex items-center gap-2 bg-purple-50 text-purple-800 px-3 py-2 rounded-full text-sm font-semibold mb-6">
                            <Award className="w-4 h-4" />
                            Connectional Leadership
                        </span>

                        <div className="flex items-center gap-5">
                            <img
                                src={featuredLeaders[1].image}
                                alt={featuredLeaders[1].name}
                                className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                            />

                            <div>
                                <h3 className="text-xl font-bold text-[#0B214A]">
                                    Brother Charlie Nichols
                                </h3>

                                <p className="text-gray-600 font-medium">
                                    Connectional Lay Chaplain
                                </p>

                                <p className="text-sm text-gray-500 mt-1">
                                    2025–2027 Administration
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </section>

            {/* Officers Section */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <div className="mb-12 text-center">
                    <p className="text-[#C9A227] uppercase tracking-[0.25em] font-semibold">
                        Executive Leadership Team
                    </p>

                    <h2 className="text-4xl font-bold text-[#0B214A] mt-3">
                        Conference Officers
                    </h2>

                    <p className="text-gray-600 mt-3">
                        Dedicated leaders serving the Florida Conference Lay Organization.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {executiveOfficers.map((officer) => (
                        <div
                            key={officer.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
                        >
                            <div className="aspect-square overflow-hidden bg-gray-200">
                                <img src={officer.image} alt={officer.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                            </div>
                            <div className="p-6">
                                <div className="mb-3">
                                    <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">
                                        Executive Officer
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-[#0B214A] mb-2">
                                    {officer.name}
                                </h3>

                                <p className="text-gray-600 font-medium">
                                    {officer.title}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* District Presidents Section */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-10">
                    District Lay Presidents
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {districtPresidents.map((district) => (
                        <div
                            key={district.district}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                        >
                            <p className="text-sm uppercase tracking-wider text-[#C9A227] font-semibold">
                                {district.district} District
                            </p>

                            <h3 className="mt-3 text-lg font-bold text-[#0B214A]">
                                {district.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Scripture Banner */}
            <section className="bg-[#0B214A] text-white py-16 my-16">
                <div className="max-w-4xl mx-auto text-center px-6">
                    <p className="text-2xl italic leading-relaxed">
                        "Let all things be done decently and in order."
                    </p>

                    <p className="mt-4 text-[#C9A227]">
                        1 Corinthians 14:40
                    </p>
                </div>
            </section>

            {/* Committees Section */}
            <section className="bg-[#FAF7F0] py-24">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">
                            Conference Committees
                        </p>

                        <h2 className="text-4xl font-bold text-[#0B214A] mt-3">
                            Serving Through Ministry & Administration
                        </h2>

                        <p className="max-w-3xl mx-auto mt-4 text-gray-600">
                            The work of the Florida Conference Lay Organization is carried
                            forward through dedicated committees that support stewardship,
                            legislation, education, benevolence, and organizational excellence.
                        </p>
                    </div>

                    {/* Committee Cards Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {committees.map((committee, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-3xl shadow-lg overflow-hidden border-t-4 border-[#C9A227] hover:-translate-y-1 hover:shadow-xl transition-all"
                            >
                                {/* Committee Header */}
                                <div className="bg-[#0B214A] text-white p-6">
                                    <h3 className="text-xl font-bold">
                                        {committee.name}
                                    </h3>
                                </div>

                                {/* Committee Content */}
                                <div className="p-6">
                                    {/* Chairperson */}
                                    <div className="mb-6">
                                        <p className="text-xs uppercase tracking-widest text-[#C9A227] font-bold mb-2">
                                            Committee Chair
                                        </p>

                                        <p className="font-semibold text-[#0B214A] text-lg">
                                            {committee.chair}
                                        </p>
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px bg-gray-200 my-6" />

                                    {/* Purpose Description */}
                                    <div>
                                        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">
                                            Purpose
                                        </p>

                                        {committee.name === "Stewardship & Finance" && (
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                Supports financial planning, stewardship initiatives, and fiscal accountability throughout the conference.
                                            </p>
                                        )}
                                        {committee.name === "Scholarship/Awards" && (
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                Administers scholarship programs and recognizes distinguished service to the lay organization.
                                            </p>
                                        )}
                                        {committee.name === "Constitution & Bylaws" && (
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                Ensures organizational governance aligns with constitutional standards and bylaws.
                                            </p>
                                        )}
                                        {committee.name === "Legislation" && (
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                Drafts and reviews legislation for conference consideration and denominational advocacy.
                                            </p>
                                        )}
                                        {committee.name === "AMEV-Alert" && (
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                Mobilizes prayer, advocacy, and support for critical national and international concerns.
                                            </p>
                                        )}
                                        {committee.name === "Lay Benevolence" && (
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                Demonstrates Christian compassion through charitable giving and community outreach.
                                            </p>
                                        )}
                                    </div>

                                    {/* Members */}
                                    <div className="mt-6 pt-6 border-t border-gray-100">
                                        <p className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">
                                            Members
                                        </p>

                                        <ul className="text-sm text-gray-600 space-y-2">
                                            {committee.members.map((member, i) => (
                                                <li key={i} className="flex items-start">
                                                    <span className="text-[#C9A227] mr-2">•</span>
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

      {/*/!* Modal *!/*/}
      {/*{selectedOfficer && (*/}
      {/*  <div*/}
      {/*    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"*/}
      {/*    onClick={() => setSelectedOfficer(null)}*/}
      {/*  >*/}
      {/*    <div*/}
      {/*      className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"*/}
      {/*      onClick={(e) => e.stopPropagation()}*/}
      {/*    >*/}
      {/*      <div className="relative">*/}
      {/*        <button*/}
      {/*          onClick={() => setSelectedOfficer(null)}*/}
      {/*          className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"*/}
      {/*        >*/}
      {/*          <X className="w-6 h-6 text-gray-600" />*/}
      {/*        </button>*/}
      {/*        <div className="aspect-[2/1] bg-gray-200 overflow-hidden">*/}
      {/*          <img*/}
      {/*            src={selectedOfficer.image}*/}
      {/*            alt={selectedOfficer.name}*/}
      {/*            className="w-full h-full object-cover"*/}
      {/*          />*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*      <div className="p-8">*/}
      {/*        <h2 className="text-3xl font-bold text-[#0B214A] mb-2">*/}
      {/*          {selectedOfficer.name}*/}
      {/*        </h2>*/}
      {/*        <p className="text-xl text-gray-600 font-medium mb-6">*/}
      {/*          {selectedOfficer.title}*/}
      {/*        </p>*/}
      {/*        <p className="text-gray-700 leading-relaxed mb-8">*/}
      {/*          {selectedOfficer.bio}*/}
      {/*        </p>*/}
      {/*        <div className="space-y-3 border-t border-gray-200 pt-6">*/}
      {/*          <div className="flex items-center gap-3 text-gray-700">*/}
      {/*            <Mail className="w-5 h-5 text-[#0B214A]" />*/}
      {/*            <a*/}
      {/*              href={`mailto:${selectedOfficer.email}`}*/}
      {/*              className="hover:text-[#0B214A] transition-colors"*/}
      {/*            >*/}
      {/*              {selectedOfficer.email}*/}
      {/*            </a>*/}
      {/*          </div>*/}
      {/*          <div className="flex items-center gap-3 text-gray-700">*/}
      {/*            <Phone className="w-5 h-5 text-[#0B214A]" />*/}
      {/*            <a*/}
      {/*              href={`tel:${selectedOfficer.phone}`}*/}
      {/*              className="hover:text-[#0B214A] transition-colors"*/}
      {/*            >*/}
      {/*              {selectedOfficer.phone}*/}
      {/*            </a>*/}
      {/*          </div>*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*)}*/}
    </div>
  );
}