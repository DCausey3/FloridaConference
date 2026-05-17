"use client";
import { useState } from 'react';
import { Download, FileText, ChevronRight } from 'lucide-react';

const tableOfContents = [
  { id: 'preamble', title: 'Preamble' },
  { id: 'article1', title: 'Article I - Name and Purpose' },
  { id: 'article2', title: 'Article II - Membership' },
  { id: 'article3', title: 'Article III - Officers and Duties' },
  { id: 'article4', title: 'Article IV - Meetings' },
  { id: 'article5', title: 'Article V - Committees' },
  { id: 'article6', title: 'Article VI - Finances' },
  { id: 'article7', title: 'Article VII - Amendments' },
];

export default function Constitution() {
  const [activeSection, setActiveSection] = useState('preamble');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Header */}
      <section className="bg-[#0B214A] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <FileText className="w-12 h-12" />
            <h1 className="text-5xl font-bold">Lay Organization Constitution</h1>
          </div>
          <p className="text-xl text-gray-200 max-w-3xl">
            The governing document for the Florida Conference Lay Organization
          </p>
          <button className="mt-6 bg-white text-[#0B214A] px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-colors flex items-center gap-2">
            <Download className="w-5 h-5" />
            Download PDF
          </button>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-[300px_1fr] gap-8">
          {/* Table of Contents Sidebar */}
          <div className="md:sticky md:top-24 h-fit">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="font-bold text-lg text-[#0B214A] mb-4">Table of Contents</h3>
              <nav className="space-y-1">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg transition-colors flex items-center justify-between group ${
                      activeSection === item.id
                        ? 'bg-[#0B214A] text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-sm">{item.title}</span>
                    <ChevronRight className={`w-4 h-4 ${activeSection === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Document Content */}
          <div className="bg-white rounded-2xl shadow-md p-12">
            <div className="prose prose-lg max-w-none">
              <section id="preamble" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Preamble</h2>
                <p className="text-gray-700 leading-relaxed">
                  We, the Lay Members of the African Methodist Episcopal Church in the Florida Conference, recognizing our responsibility to God and to our Church, do hereby establish this Constitution to govern the Florida Conference Lay Organization. We are united in our commitment to serve, support, and strengthen the mission of the AME Church throughout the 11th Episcopal District.
                </p>
              </section>

              <section id="article1" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article I - Name and Purpose</h2>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Name</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  This organization shall be known as the Florida Conference Lay Organization of the African Methodist Episcopal Church.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Purpose</h3>
                <p className="text-gray-700 leading-relaxed mb-2">The purpose of this organization shall be to:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>Unite lay members in Christian service and fellowship</li>
                  <li>Promote spiritual growth and leadership development</li>
                  <li>Support the mission and ministry of the AME Church</li>
                  <li>Foster stewardship and financial responsibility</li>
                  <li>Engage in community outreach and social justice initiatives</li>
                </ul>
              </section>

              <section id="article2" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article II - Membership</h2>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Eligibility</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All lay members in good standing of AME Churches within the Florida Conference are eligible for membership in this organization.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Rights and Privileges</h3>
                <p className="text-gray-700 leading-relaxed">
                  Members shall have the right to participate in all meetings, serve on committees, vote on organizational matters, and hold office as provided in this Constitution.
                </p>
              </section>

              <section id="article3" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article III - Officers and Duties</h2>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Officers</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The officers of this organization shall be: President, Vice President, Secretary, Assistant Secretary, Treasurer, Assistant Treasurer, Chaplain, and Director of Christian Education.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Term of Office</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Officers shall be elected for a term of four (4) years and may serve consecutive terms as determined by the membership.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3: Duties</h3>
                <p className="text-gray-700 leading-relaxed">
                  Each officer shall perform the duties prescribed by this Constitution and by the parliamentary authority adopted by the organization.
                </p>
              </section>

              <section id="article4" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article IV - Meetings</h2>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Regular Meetings</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The organization shall meet quarterly at times and places determined by the Executive Board.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Annual Conference</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  An annual conference shall be held during the Florida Annual Conference session for the purpose of conducting business, receiving reports, and electing officers.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3: Special Meetings</h3>
                <p className="text-gray-700 leading-relaxed">
                  Special meetings may be called by the President or upon written request of at least one-third of the membership.
                </p>
              </section>

              <section id="article5" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article V - Committees</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The President shall appoint standing and special committees as necessary to carry out the work of the organization. Standing committees may include: Finance, Christian Education, Outreach and Missions, Membership, and such others as deemed necessary.
                </p>
              </section>

              <section id="article6" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article VI - Finances</h2>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Fiscal Year</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The fiscal year shall begin on January 1st and end on December 31st.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Budget</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  An annual budget shall be prepared by the Finance Committee and approved by the membership at the annual conference.
                </p>
                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3: Disbursements</h3>
                <p className="text-gray-700 leading-relaxed">
                  All disbursements shall be made by the Treasurer upon authorization of the Executive Board or membership.
                </p>
              </section>

              <section id="article7" className="mb-12">
                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article VII - Amendments</h2>
                <p className="text-gray-700 leading-relaxed">
                  This Constitution may be amended at any annual conference by a two-thirds vote of the members present and voting, provided that the proposed amendment has been submitted in writing at the previous regular meeting or at least thirty (30) days prior to the annual conference.
                </p>
              </section>

              <div className="border-t border-gray-200 pt-8 mt-12">
                <p className="text-sm text-gray-600 italic">
                  Adopted: March 15, 1975<br />
                  Last Amended: March 10, 2022<br />
                  Florida Conference Lay Organization - African Methodist Episcopal Church
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}