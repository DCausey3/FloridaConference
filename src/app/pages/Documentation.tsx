'use client';
import { useState } from 'react';
import { Download, FileText, Search, Calendar, Tag, ChevronRight, Filter } from 'lucide-react';

interface Document {
  id: number;

  title: string;
  category: string;
  date: string;
  description: string;
  fileSize: string;
  type: 'PDF' | 'DOC';
}

const documents: Document[] = [
  // Governance
  {
    id: 1,
    title: 'Florida Conference Lay Organization Constitution',
    category: 'Governance',
    date: 'March 10, 2022',
    description: 'The governing constitution of the Florida Conference Lay Organization, including all articles and most recent amendments.',
    fileSize: '245 KB',
    type: 'PDF',
  },
  {
    id: 2,
    title: 'Bylaws & Standing Rules',
    category: 'Governance',
    date: 'January 15, 2023',
    description: 'Detailed bylaws and standing rules that supplement the Constitution in guiding organizational procedures.',
    fileSize: '189 KB',
    type: 'PDF',
  },
  {
    id: 3,
    title: 'Code of Ethics & Conduct',
    category: 'Governance',
    date: 'November 5, 2021',
    description: 'Standards of ethical conduct and professional behavior for all officers and committee members.',
    fileSize: '122 KB',
    type: 'PDF',
  },

  // Policies
  {
    id: 4,
    title: 'Financial Management Policy',
    category: 'Policies',
    date: 'February 20, 2024',
    description: 'Policies governing the management, disbursement, and auditing of organizational finances.',
    fileSize: '178 KB',
    type: 'PDF',
  },
  {
    id: 5,
    title: 'Event Planning & Approval Policy',
    category: 'Policies',
    date: 'August 12, 2023',
    description: 'Guidelines for planning, approving, and executing events hosted by or affiliated with the organization.',
    fileSize: '95 KB',
    type: 'PDF',
  },
  {
    id: 6,
    title: 'Scholarship Award Policy',
    category: 'Policies',
    date: 'March 1, 2024',
    description: 'Criteria, application requirements, and selection process for the annual scholarship program.',
    fileSize: '140 KB',
    type: 'PDF',
  },

  // Meeting Minutes
  {
    id: 7,
    title: 'Annual Conference Minutes – 2025',
    category: 'Meeting Minutes',
    date: 'November 10, 2025',
    description: 'Official minutes from the 2025 Annual Conference including motions, votes, and resolutions.',
    fileSize: '312 KB',
    type: 'PDF',
  },
  {
    id: 8,
    title: 'Quarterly Meeting Minutes – Q3 2025',
    category: 'Meeting Minutes',
    date: 'September 18, 2025',
    description: 'Minutes from the third quarter meeting of the Executive Board, held in Tallahassee, FL.',
    fileSize: '205 KB',
    type: 'PDF',
  },
  {
    id: 9,
    title: 'Quarterly Meeting Minutes – Q2 2025',
    category: 'Meeting Minutes',
    date: 'June 22, 2025',
    description: 'Minutes from the second quarter meeting including financial reports and committee updates.',
    fileSize: '198 KB',
    type: 'PDF',
  },
  {
    id: 10,
    title: 'Quarterly Meeting Minutes – Q1 2025',
    category: 'Meeting Minutes',
    date: 'March 15, 2025',
    description: 'Minutes from the first quarter meeting, including election results and budget approval.',
    fileSize: '220 KB',
    type: 'PDF',
  },

  // Conference Reports
  {
    id: 11,
    title: 'Annual Report 2025',
    category: 'Conference Reports',
    date: 'December 1, 2025',
    description: 'Comprehensive annual report covering membership, finances, programs, and accomplishments for 2025.',
    fileSize: '1.2 MB',
    type: 'PDF',
  },
  {
    id: 12,
    title: 'Treasurer\'s Report – Fiscal Year 2025',
    category: 'Conference Reports',
    date: 'November 10, 2025',
    description: 'Full financial report including income, expenditures, and audit findings for fiscal year 2025.',
    fileSize: '445 KB',
    type: 'PDF',
  },
  {
    id: 13,
    title: 'Community Outreach Impact Report 2025',
    category: 'Conference Reports',
    date: 'October 30, 2025',
    description: 'Summary of all community outreach initiatives, volunteer hours, and community impact for 2025.',
    fileSize: '780 KB',
    type: 'PDF',
  },

  // Official Statements
  {
    id: 14,
    title: 'Statement on Voting Rights',
    category: 'Official Statements',
    date: 'August 5, 2024',
    description: 'Official organizational statement affirming the importance of voting rights and civic participation.',
    fileSize: '68 KB',
    type: 'PDF',
  },
  {
    id: 15,
    title: 'Statement on Community Safety',
    category: 'Official Statements',
    date: 'May 20, 2023',
    description: 'Statement addressing community safety concerns and the organization\'s commitment to justice.',
    fileSize: '72 KB',
    type: 'PDF',
  },
];

const categories = ['All', 'Governance', 'Policies', 'Meeting Minutes', 'Conference Reports', 'Official Statements'];

const categoryColors: Record<string, string> = {
  Governance: 'bg-blue-100 text-blue-800',
  Policies: 'bg-purple-100 text-purple-800',
  'Meeting Minutes': 'bg-green-100 text-green-800',
  'Conference Reports': 'bg-orange-100 text-orange-800',
  'Official Statements': 'bg-red-100 text-red-800',
};

export default function Documentation() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = documents.filter((doc) => {
    const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const grouped: Record<string, Document[]> = {};
  filtered.forEach((doc) => {
    if (!grouped[doc.category]) grouped[doc.category] = [];
    grouped[doc.category].push(doc);
  });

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
        </div>
      </section>

      {/* Search & Filter Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-[73px] z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            {/* Search */}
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

            {/* Category Filter */}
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
            </div>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="max-w-7xl mx-auto px-6 py-12">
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
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {docs.map((doc) => (
                    <div
                      key={doc.id}
                      className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md hover:border-[#0B214A]/20 transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-[#F5F5F5] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#0B214A]/10 transition-colors">
                          <FileText className="w-6 h-6 text-[#0B214A]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5">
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
                          </div>
                          <h3 className="font-semibold text-[#0B214A] mb-2 leading-snug">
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
                              <span>{doc.fileSize}</span>
                            </div>
                            <button className="flex items-center gap-1.5 text-[#0B214A] text-sm font-medium hover:underline group-hover:gap-2 transition-all">
                              <Download className="w-4 h-4" />
                              Download
                            </button>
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

      {/* Request Documents CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-[#F5F5F5] rounded-3xl p-10 text-center">
          <FileText className="w-10 h-10 text-[#0B214A] mx-auto mb-4" />
          <h3 className="text-2xl text-[#0B214A] font-semibold mb-2">
            Can't find what you're looking for?
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Contact us to request specific documents or additional conference records not listed here.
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