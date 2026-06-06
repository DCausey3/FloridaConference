'use client';
import { useState } from 'react';
import { Download, FileText, Search, Calendar, Tag, ChevronRight, Filter, AlertCircle } from 'lucide-react';

interface Document {
    id: number;
    title: string;
    category: string;
    date: string;
    description: string;
    fileSize: string;
    type: 'PDF' | 'DOC';
    available: boolean;
    filename?: string;
}

const documents: Document[] = [
    // ── REAL DOCUMENTS (available now) ──
    {
        id: 1,
        title: "Officer's Reports – Annual Convention 2026",
        category: 'Convention Reports',
        date: 'April 17–18, 2026',
        description:
            'Official officer stewardship reports from the Day and ½ Annual Convention, including reports from the President, all Vice Presidents, Recording Secretary, Treasurer, Financial Secretary, Chaplain, Parliamentarian, Historiographer, Director of Lay Activities, and all four District Presidents.',
        fileSize: '2.1 MB',
        type: 'PDF',
        available: true,
        filename: 'OFFICERS REPORTS 2026.pdf',
    },
    {
        id: 2,
        title: 'Convention Committee Reports – Annual Convention 2026',
        category: 'Convention Reports',
        date: 'April 17–18, 2026',
        description:
            'Full committee reports from the 2026 Annual Convention including Standing Rules, Convention Minutes, Treasurer\'s Report, Registration & Credential Reports, AME V-Alert/GOTV Report, Audit Report, Budget & Stewardship Report (2026–2028), Constitution & Bylaws, Legislation, Lay Benevolence Guidelines, Organizational Effectiveness, and Scholarship/Awards.',
        fileSize: '3.4 MB',
        type: 'PDF',
        available: true,
        filename: 'Convention Committee Reports.pdf',
    },

    // ── COMING SOON (placeholders for real docs to be uploaded) ──
    {
        id: 3,
        title: 'FCLO Constitution & Bylaws',
        category: 'Governance',
        date: 'April 29, 2023',
        description:
            'Detailed bylaws and standing rules that supplement the Constitution in guiding organizational procedures. Updated standing rules were adopted at the April 2026 Annual Convention.',
        fileSize: '411 KB',
        type: 'PDF',
        available: true,
        filename: 'FCLO_Constitution_Bylaws_2023.pdf',
    },
    {
        id: 4,
        title: 'Conference Lay Organization Benevolent Fund',
        category: 'Policies',
        date: 'Ongoing',
        description:
            'Information and guidelines regarding the Conference Lay Organization\'s benevolent fund and charitable giving programs.',
        fileSize: '—',
        type: 'PDF',
        available: true,
        filename: 'CONFERENCE_LAY _ORGANIZATION_BENEVOLENT.pdf',
    },
    {
        id: 5,
        title: 'Patterson V-Alert Campaign Statement',
        category: 'Official Statements',
        date: 'April 2026',
        description:
            'Official V-Alert statement from the Florida Conference Lay Organization regarding voter mobilization and civic engagement efforts.',
        fileSize: '—',
        type: 'PDF',
        available: true,
        filename: 'Patterson_V_Alert.pdf',
    },

    // ...existing code...
    // {
    //     id: 6,
    //     title: 'Scholarship Award Policy – Selmo Bradley / Willie J. Williams',
    //     category: 'Policies',
    //     date: 'March 1, 2024',
    //     description:
    //         'Criteria, application requirements, and selection process for the annual Selmo Bradley and Willie J. Williams Scholarship program. Applications are distributed through District Lay Organizations.',
    //     fileSize: '—',
    //     type: 'PDF',
    //     available: false,
    // },
    // {
    //     id: 7,
    //     title: 'Lay Benevolence Guidelines',
    //     category: 'Policies',
    //     date: 'April 20, 2024',
    //     description:
    //         'Official benevolence policy covering eligibility, acts of kindness for illness and bereavement, monetary gift amounts, and the resolution process for deceased members and their families.',
    //     fileSize: '—',
    //     type: 'PDF',
    //     available: false,
    // },
    // {
    //     id: 8,
    //     title: 'Quarterly Meeting Minutes – Q1 2026',
    //     category: 'Meeting Minutes',
    //     date: 'January 31, 2026',
    //     description:
    //         'Minutes from the first quarter meeting of 2026, recorded by Recording Secretary Annie McCelvy.',
    //     fileSize: '—',
    //     type: 'PDF',
    //     available: false,
    // },
    // {
    //     id: 9,
    //     title: 'Quarterly Meeting Minutes – Q3 2025',
    //     category: 'Meeting Minutes',
    //     date: 'August 30, 2025',
    //     description:
    //         'Minutes from the third quarter meeting of 2025. Assistant Recording Secretary Vera Gibbs recorded minutes for this session.',
    //     fileSize: '—',
    //     type: 'PDF',
    //     available: false,
    // },
    // {
    //     id: 10,
    //     title: 'Quarterly Meeting Minutes – Q2 2025',
    //     category: 'Meeting Minutes',
    //     date: 'May 31, 2025',
    //     description:
    //         'Minutes from the second quarter meeting of 2025, including adoption of the 2025 Annual Convention minutes.',
    //     fileSize: '—',
    //     type: 'PDF',
    //     available: false,
    // },
    // {
    //     id: 11,
    //     title: 'Annual Convention Minutes – 2025',
    //     category: 'Meeting Minutes',
    //     date: 'April 11–12, 2025',
    //     description:
    //         'Official minutes from the 2025 FCLO Annual Convention. Adopted May 31, 2025. Signed by Recording Secretary Annie G. McCelvy and President Donald L. Russell.',
    //     fileSize: '—',
    //     type: 'PDF',
    //     available: false,
    // },
    // {
    //     id: 12,
    //     title: "Statement on Voting Rights & HB 991",
    //     category: 'Official Statements',
    //     date: 'April 10, 2026',
    //     description:
    //         'Official organizational statement affirming the importance of voting rights, addressing HB 991 (Florida SAVE Act), and calling on members to mobilize voters for the 2026 gubernatorial election.',
    //     fileSize: '—',
    //     type: 'PDF',
    //     available: false,
    // },
];

const categories = [
    'All',
    'Convention Reports',
    'Governance',
    'Policies',
    'Meeting Minutes',
    'Official Statements',
];

const categoryColors: Record<string, string> = {
    'Convention Reports': 'bg-blue-100 text-blue-800',
    Governance: 'bg-purple-100 text-purple-800',
    Policies: 'bg-green-100 text-green-800',
    'Meeting Minutes': 'bg-orange-100 text-orange-800',
    'Official Statements': 'bg-red-100 text-red-800',
};

export default function Documentation() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [showAvailableOnly, setShowAvailableOnly] = useState(false);

    const filtered = documents.filter((doc) => {
        const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
        const matchesSearch =
            doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesAvailable = !showAvailableOnly || doc.available;
        return matchesCategory && matchesSearch && matchesAvailable;
    });

    const grouped: Record<string, Document[]> = {};
    filtered.forEach((doc) => {
        if (!grouped[doc.category]) grouped[doc.category] = [];
        grouped[doc.category].push(doc);
    });

    const availableCount = documents.filter((d) => d.available).length;

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                        <span className="hover:text-white cursor-pointer">Home</span>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-white">Documentation</span>
                    </div>
                    <div className="flex items-start gap-5 mb-6">
                        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                            <FileText className="w-7 h-7" />
                        </div>
                        <div>
                            <h1 className="text-5xl mb-3">Documentation</h1>
                            <p className="text-xl text-gray-200 max-w-3xl">
                                Official documents, policies, meeting minutes, and reports from the Florida
                                Conference Lay Organization.
                            </p>
                        </div>
                    </div>
                    {/* Available docs callout */}
                    <div className="mt-4 inline-flex items-center gap-2 bg-white/10 rounded-xl px-4 py-2.5 text-sm">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-white font-medium">{availableCount} documents available now</span>
                        <span className="text-gray-300">· More being added as they are approved</span>
                    </div>
                </div>
            </section>

            {/* Search & Filter Bar */}
            <div className="bg-white border-b border-gray-200 sticky top-[73px] z-40">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search documents..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A]"
                            />
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                        activeCategory === cat
                                            ? 'bg-[#0B214A] text-white'
                                            : 'bg-[#F5F5F5] text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                            <button
                                onClick={() => setShowAvailableOnly(!showAvailableOnly)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                                    showAvailableOnly
                                        ? 'bg-green-600 text-white border-green-600'
                                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                                }`}
                            >
                                Available Only
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Documents */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Info banner */}
                <div className="mb-10 rounded-xl bg-blue-50 border border-blue-200 px-5 py-4 flex gap-3 items-start">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-900 leading-relaxed">
                        <strong>Document library in progress.</strong> Documents marked "Coming Soon" have been
                        approved by the organization and will be uploaded as digital versions are prepared.
                        Contact us if you need a specific document sooner.
                    </p>
                </div>

                {filtered.length === 0 ? (
                    <div className="text-center py-20">
                        <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">No documents found</h3>
                        <p className="text-gray-500 text-sm">Try adjusting your search or filter.</p>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {Object.entries(grouped).map(([category, docs]) => (
                            <div key={category}>
                                <div className="flex items-center gap-3 mb-6">
                                    <Tag className="w-5 h-5 text-[#0B214A]" />
                                    <h2 className="text-xl font-semibold text-[#0B214A]">{category}</h2>
                                    <span className="text-sm text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                    {docs.length} {docs.length === 1 ? 'document' : 'documents'}
                  </span>
                                    {docs.some((d) => d.available) && (
                                        <span className="text-xs bg-green-100 text-green-700 font-semibold px-2.5 py-0.5 rounded-full">
                      {docs.filter((d) => d.available).length} available
                    </span>
                                    )}
                                </div>

                                <div className="grid md:grid-cols-2 gap-5">
                                    {docs.map((doc) => (
                                        <div
                                            key={doc.id}
                                            className={`bg-white rounded-2xl border p-6 transition-all group ${
                                                doc.available
                                                    ? 'border-gray-200 hover:shadow-md hover:border-[#0B214A]/20'
                                                    : 'border-gray-100 opacity-70'
                                            }`}
                                        >
                                            <div className="flex items-start gap-4">
                                                <div
                                                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                                        doc.available
                                                            ? 'bg-[#F5F5F5] group-hover:bg-[#0B214A]/10'
                                                            : 'bg-gray-100'
                                                    }`}
                                                >
                                                    <FileText
                                                        className={`w-6 h-6 ${
                                                            doc.available ? 'text-[#0B214A]' : 'text-gray-400'
                                                        }`}
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <span
                                className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                                    categoryColors[doc.category] || 'bg-gray-100 text-gray-700'
                                }`}
                            >
                              {doc.category}
                            </span>
                                                        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                              {doc.type}
                            </span>
                                                        {doc.available ? (
                                                            <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">
                                Available
                              </span>
                                                        ) : (
                                                            <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">
                                Coming Soon
                              </span>
                                                        )}
                                                    </div>
                                                    <h3
                                                        className={`font-semibold mb-2 leading-snug ${
                                                            doc.available ? 'text-[#0B214A]' : 'text-gray-500'
                                                        }`}
                                                    >
                                                        {doc.title}
                                                    </h3>
                                                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                                        {doc.description}
                                                    </p>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-4 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                  {doc.date}
                              </span>
                                                            {doc.fileSize !== '—' && <span>{doc.fileSize}</span>}
                                                        </div>
                                                        {doc.available && doc.filename ? (
                                                            <a
                                                                href={`/documents/${doc.filename}`}
                                                                download
                                                                className="flex items-center gap-1.5 text-[#0B214A] text-sm font-medium hover:underline group-hover:gap-2 transition-all"
                                                            >
                                                                <Download className="w-4 h-4" />
                                                                Download
                                                            </a>
                                                        ) : (
                                                            <span className="text-xs text-gray-400 italic">Pending upload</span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-6 pb-24">
                <div className="bg-[#F5F5F5] rounded-3xl p-10 text-center">
                    <FileText className="w-10 h-10 text-[#0B214A] mx-auto mb-4" />
                    <h3 className="text-2xl text-[#0B214A] font-semibold mb-2">
                        Can't find what you're looking for?
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                        Contact us to request specific documents or additional conference records not listed
                        here.
                    </p>
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-[#0B214A] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors"
                    >
                        Contact Us
                        <ChevronRight className="w-4 h-4" />
                    </a>
                </div>
            </section>
        </div>
    );
}