import React, { useState } from 'react';
import { Download, FileText, ChevronRight } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  content: string;
}

const sections: Section[] = [
  {
    id: 'article-1',
    title: 'Article I - Name and Purpose',
    content: 'The name of this organization shall be the Florida Conference Lay Organization of the African Methodist Episcopal Churches. The purpose shall be to provide a vehicle through which the laity can participate more fully in the total program of the Churches.',
  },
  {
    id: 'article-2',
    title: 'Article II - Membership',
    content: 'Membership in this organization shall be open to all lay members of the African Methodist Episcopal Churches within the Florida Conference. Each local church shall be entitled to representation based on their membership size.',
  },
  {
    id: 'article-3',
    title: 'Article III - Officers',
    content: 'The officers of this organization shall consist of President, Vice President, Secretary, Assistant Secretary, Treasurer, Assistant Treasurer, Chaplain, and such other officers as may be deemed necessary.',
  },
  {
    id: 'article-4',
    title: 'Article IV - Duties of Officers',
    content: 'Each officer shall perform duties as prescribed by this constitution and the parliamentary authority adopted by the organization. Officers shall serve with dedication and commitment to the mission of the lay organization.',
  },
  {
    id: 'article-5',
    title: 'Article V - Meetings',
    content: 'Regular meetings shall be held quarterly or as determined by the Executive Board. The Annual Conference shall be held in conjunction with the Florida Annual Conference of the AME Churches.',
  },
  {
    id: 'article-6',
    title: 'Article VI - Amendments',
    content: 'This constitution may be amended at any annual meeting by a two-thirds vote of the delegates present and voting, provided that the proposed amendment has been submitted in writing at the previous annual meeting.',
  },
];

export function Constitution() {
  const [activeSection, setActiveSection] = useState<string>(sections[0].id);

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl text-[#0B214A] mb-4">Lay Constitution</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Our governing document outlining the structure and principles of the Florida Conference Lay Organization
          </p>
          <button className="bg-[#D4AF37] text-[#0B214A] px-8 py-4 rounded-full font-semibold hover:bg-[#C4A137] transition-colors inline-flex items-center gap-2">
            <Download className="w-5 h-5" />
            Download Full PDF
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 sticky top-24">
              <h3 className="text-[#0B214A] font-bold mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#D4AF37]" />
                Contents
              </h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between gap-2 ${
                      activeSection === section.id
                        ? 'bg-[#0B214A] text-white font-semibold'
                        : 'text-gray-600 hover:bg-[#F5F5F5]'
                    }`}
                  >
                    <span className="flex-1">{section.title.split(' - ')[0]}</span>
                    {activeSection === section.id && (
                      <ChevronRight className="w-4 h-4 flex-shrink-0" />
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Document Viewer */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              {sections.map((section) => (
                <div
                  key={section.id}
                  className={`transition-all ${
                    activeSection === section.id ? 'block' : 'hidden'
                  }`}
                >
                  <div className="bg-gradient-to-r from-[#0B214A] to-[#4B2E83] p-8 text-white">
                    <h2 className="text-3xl font-bold">{section.title}</h2>
                  </div>
                  <div className="p-8">
                    <div className="prose prose-lg max-w-none">
                      <p className="text-gray-700 leading-relaxed text-lg">
                        {section.content}
                      </p>
                    </div>

                    {/* Navigation buttons */}
                    <div className="flex justify-between mt-12 pt-8 border-t border-gray-200">
                      <button
                        onClick={() => {
                          const currentIndex = sections.findIndex(s => s.id === activeSection);
                          if (currentIndex > 0) {
                            setActiveSection(sections[currentIndex - 1].id);
                          }
                        }}
                        disabled={sections.findIndex(s => s.id === activeSection) === 0}
                        className="px-6 py-3 rounded-xl font-semibold text-[#0B214A] hover:bg-[#F5F5F5] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => {
                          const currentIndex = sections.findIndex(s => s.id === activeSection);
                          if (currentIndex < sections.length - 1) {
                            setActiveSection(sections[currentIndex + 1].id);
                          }
                        }}
                        disabled={sections.findIndex(s => s.id === activeSection) === sections.length - 1}
                        className="px-6 py-3 rounded-xl font-semibold bg-[#0B214A] text-white hover:bg-[#0B214A]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
