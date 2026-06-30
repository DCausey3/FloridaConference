'use client';
import { useState } from 'react';
import {
    Vote,
    GraduationCap,
    Users,
    Heart,
    ExternalLink,
    ChevronRight,
    BookOpen,
    Lightbulb,
    HandHeart,
    Search,
    AlertTriangle,
    ShieldAlert,
} from 'lucide-react';

interface Resource {
    title: string;
    description: string;
    url: string;
    tags: string[];
}

interface ResourceCategory {
    id: string;
    icon: React.ElementType;
    title: string;
    subtitle: string;
    color: string;
    resources: Resource[];
}

const resourceCategories: ResourceCategory[] = [
    {
        id: 'voting',
        icon: Vote,
        title: 'Voting in Florida',
        subtitle: 'Register, check your status, and find your polling location',
        color: 'bg-blue-50 border-blue-200 text-blue-800',
        resources: [
            {
                title: 'Florida Voter Registration',
                description:
                    'Register to vote online, check your registration status, or update your address through the Florida Division of Elections.',
                url: 'https://registertovoteflorida.gov',
                tags: ['Registration', 'Online'],
            },
            {
                title: 'Florida Division of Elections',
                description:
                    'Official state resource for election information, candidate filings, campaign finance, and election results.',
                url: 'https://dos.fl.gov/elections',
                tags: ['Official', 'Elections'],
            },
            {
                title: 'Find Your Polling Location',
                description:
                    'Use the Florida Division of Elections portal to find your polling place for upcoming elections.',
                url: 'https://dos.fl.gov/elections/for-voters/voting/find-your-polling-place',
                tags: ['Polling', 'Location'],
            },
            {
                title: 'Vote by Mail in Florida',
                description:
                    'Learn how to request, complete, and return a vote-by-mail ballot in Florida.',
                url: 'https://dos.fl.gov/elections/for-voters/voting/vote-by-mail',
                tags: ['Absentee', 'Mail-in'],
            },
            {
                title: 'NAACP Voter Information',
                description:
                    'Voter rights resources, state-by-state guides, and information on protecting your right to vote.',
                url: 'https://naacp.org/vote',
                tags: ['Voting Rights', 'NAACP'],
            },
        ],
    },
    {
        id: 'voting-rights',
        icon: ShieldAlert,
        title: 'Voter Rights & HB 991',
        subtitle: "Know your rights under Florida's new voter laws and how to protect your vote",
        color: 'bg-amber-50 border-amber-200 text-amber-800',
        resources: [
            {
                title: 'Check Your Voter Registration Status — Act Now',
                description:
                    "Florida's HB 991 (SAVE Act) introduced new citizenship verification requirements. Verify your registration is active and your documents are in order before the next election.",
                url: 'https://bit.ly/4c27Ov2',
                tags: ['Check Status', 'Registration', 'Urgent'],
            },
            {
                title: 'What is HB 991 (Florida SAVE Act)?',
                description:
                    "Florida's 2026 election law requires proof of citizenship and database verification for all voter registrations. Voters whose information cannot be verified may have their status changed — check yours now.",
                url: 'https://dos.fl.gov/elections',
                tags: ['HB 991', 'SAVE Act', 'Know Your Rights'],
            },
            {
                title: 'Impact on Black Voters: What You Need to Know',
                description:
                    'Strict ID requirements and automated database matching disproportionately affect Black voters — particularly those with name changes, hyphenated surnames, or inconsistencies in historical vital records.',
                url: 'https://naacp.org/vote',
                tags: ['Voting Rights', 'NAACP', 'Know Your Rights'],
            },
            {
                title: 'Senior Voters & Document Access',
                description:
                    'Many seniors — especially those born at home, in rural areas, or during segregation-era recordkeeping — may have missing or inconsistent birth records. Learn how to obtain and verify your documents.',
                url: 'https://dos.fl.gov/elections/for-voters',
                tags: ['Seniors', 'Documentation', 'Access'],
            },
            {
                title: 'First-Time & College Voters: Be Prepared',
                description:
                    "New voters and college students often don't have a passport or certified birth certificate on hand. Learn which documents you'll need and how to register from campus before the deadline.",
                url: 'https://dos.fl.gov/elections/for-voters/voting',
                tags: ['Youth', 'College', 'First-Time Voters'],
            },
            {
                title: 'Enroll in Vote By Mail',
                description:
                    'Vote by mail is one of the safest ways to ensure your vote counts. Enroll early — especially if you have concerns about polling place access or document issues on Election Day.',
                url: 'https://dos.fl.gov/elections/for-voters/voting/vote-by-mail',
                tags: ['Vote by Mail', 'Absentee', 'Action Step'],
            },
        ],
    },
    {
        id: 'civic',
        icon: Users,
        title: 'Civic Participation',
        subtitle: 'Engage your community and exercise your civic voice',
        color: 'bg-green-50 border-green-200 text-green-800',
        resources: [
            {
                title: 'USA.gov – Participate in Your Government',
                description:
                    'Learn how to participate in government at all levels: local, state, and federal.',
                url: 'https://www.usa.gov/civic-engagement',
                tags: ['Government', 'Civic'],
            },
            {
                title: 'AME Churches Social Justice Ministry',
                description:
                    "The AME Churches's official social action commission working on justice, civic engagement, and legislative advocacy.",
                url: 'https://www.ame-church.com',
                tags: ['AME', 'Social Justice'],
            },
            {
                title: 'Escambia County Board of Commissioners',
                description:
                    'Stay informed on local government decisions, public hearings, and ways to participate in county governance.',
                url: 'https://myescambia.com',
                tags: ['Local Government', 'Escambia'],
            }, {
                title: 'Leon County Board of County Commissioners',
                description:
                    'Stay informed on local government decisions, public hearings, and ways to participate in Leon County governance.',
                url: 'https://www.leoncountyfl.gov/Commissioners',
                tags: ['Local Government', 'Leon'],
            },
            {
                title: 'Jackson County Board of County Commissioners',
                description:
                    'Access local government information, public meeting agendas, and civic participation opportunities in Jackson County.',
                url: 'https://www.jacksoncountyfl.net',
                tags: ['Local Government', 'Jackson'],
            },
            {
                title: 'Bay County Board of County Commissioners',
                description:
                    'Find public hearings, county services, and ways to engage with local government in Bay County.',
                url: 'https://www.baycountyfl.gov',
                tags: ['Local Government', 'Bay'],
            },
            {
                title: 'Walton County Board of County Commissioners',
                description:
                    'Stay connected to local governance, public meetings, and community participation resources in Walton County.',
                url: 'https://www.co.walton.fl.us',
                tags: ['Local Government', 'Walton'],
            },
            {
                title: 'Florida Legislature – Contact Your Representative',
                description:
                    'Find and contact your Florida state senator or representative to make your voice heard on legislation.',
                url: 'https://www.flsenate.gov/senators',
                tags: ['Legislature', 'Advocacy'],
            },
        ],
    },
    {
        id: 'students-hs',
        icon: BookOpen,
        title: 'For High School Students',
        subtitle: 'College prep, career readiness, and civic education',
        color: 'bg-yellow-50 border-yellow-200 text-yellow-800',
        resources: [
            {
                title: 'Florida FAFSA Help – Student Aid',
                description:
                    'Apply for federal financial aid through the Free Application for Federal Student Aid (FAFSA) to fund your education.',
                url: 'https://studentaid.gov/h/apply-for-aid/fafsa',
                tags: ['Financial Aid', 'FAFSA'],
            },
            {
                title: 'College Board – SAT Prep',
                description:
                    'Free SAT practice resources, exam registration, and college planning tools through College Board.',
                url: 'https://www.collegeboard.org',
                tags: ['SAT', 'College Prep'],
            },
            {
                title: 'Khan Academy – Free SAT Practice',
                description:
                    'Personalized SAT practice with Khan Academy and College Board, completely free.',
                url: 'https://www.khanacademy.org/sat',
                tags: ['SAT', 'Free', 'Online'],
            },
            {
                title: 'Florida Pre-Paid College Plans',
                description:
                    "Florida's prepaid college savings plans to help families prepare for higher education expenses.",
                url: 'https://myfloridaprepaid.com',
                tags: ['Savings', 'College Planning'],
            },
            {
                title: 'Youth Civic Engagement – iCivics',
                description:
                    'Free games and resources helping students learn about government, democracy, and civic participation.',
                url: 'https://www.icivics.org',
                tags: ['Civics', 'Education', 'Free'],
            },
        ],
    },
    {
        id: 'students-college',
        icon: GraduationCap,
        title: 'For College Students',
        subtitle: 'Financial aid, internships, career development, and more',
        color: 'bg-purple-50 border-purple-200 text-purple-800',
        resources: [
            {
                title: 'Student Aid – Federal Loans & Grants',
                description:
                    'Apply for and manage federal student loans, grants, and work-study programs through the U.S. Department of Education.',
                url: 'https://studentaid.gov',
                tags: ['Financial Aid', 'Federal'],
            },
            {
                title: 'AME Churches Scholarship Fund',
                description:
                    'The AME Churches provides scholarship funding for eligible members pursuing higher education.',
                url: 'https://www.ame-church.com',
                tags: ['AME', 'Scholarship'],
            },
            {
                title: 'HBCU Connect – Career Resources',
                description:
                    'Career development resources, job listings, and internship opportunities specifically for HBCU students.',
                url: 'https://hbcuconnect.com',
                tags: ['HBCU', 'Career', 'Internships'],
            },
            {
                title: 'Thurgood Marshall College Fund',
                description:
                    'Scholarships, career development, and professional programs for students attending HBCUs.',
                url: 'https://tmcf.org',
                tags: ['Scholarship', 'HBCU'],
            },
            {
                title: 'United Negro College Fund (UNCF)',
                description:
                    'Scholarship and internship opportunities for African American students pursuing higher education.',
                url: 'https://uncf.org',
                tags: ['Scholarship', 'UNCF'],
            },
        ],
    },
    {
        id: 'scholarships',
        icon: Lightbulb,
        title: 'Scholarship Opportunities',
        subtitle: 'Financial awards and grants for students of all ages',
        color: 'bg-orange-50 border-orange-200 text-orange-800',
        resources: [
            {
                title: 'Fastweb – Scholarship Search',
                description:
                    'Free scholarship search engine with thousands of opportunities matched to your profile.',
                url: 'https://www.fastweb.com',
                tags: ['Search Engine', 'Free'],
            },
            {
                title: 'Scholarships.com',
                description:
                    'Search millions of scholarships, fellowships, grants, and other financial aid opportunities.',
                url: 'https://www.scholarships.com',
                tags: ['Search Engine', 'Free'],
            },
            {
                title: 'Gates Scholarship',
                description:
                    'Full scholarships for exceptional, Pell-eligible, minority high school seniors with leadership potential.',
                url: 'https://www.thegatesscholarship.org',
                tags: ['Full Scholarship', 'Minority'],
            },
        ],
    },
    {
        id: 'community',
        icon: Heart,
        title: 'Community Assistance',
        subtitle: 'Food, housing, health, and social services resources',
        color: 'bg-red-50 border-red-200 text-red-800',
        resources: [
            {
                title: '211 Florida – Find Local Help',
                description:
                    'Dial 2-1-1 or visit 211florida.org to find local social services, food, housing, healthcare, and crisis assistance.',
                url: 'https://www.211florida.org',
                tags: ['Crisis', 'Local Services'],
            },
            {
                title: 'Feeding America – Find a Food Bank',
                description:
                    'Find food banks, food pantries, and meal programs near you using the Feeding America locator tool.',
                url: 'https://www.feedingamerica.org/find-your-local-foodbank',
                tags: ['Food', 'Hunger Relief'],
            },
            {
                title: 'Florida Department of Children & Families',
                description:
                    'Access benefits programs including SNAP (food assistance), Medicaid, and temporary cash assistance.',
                url: 'https://myflorida.com/accessflorida',
                tags: ['Benefits', 'State Program'],
            },
            {
                title: 'Legal Aid Service of Broward County (Statewide)',
                description:
                    'Free civil legal services for low-income Floridians on issues including housing, family law, and consumer rights.',
                url: 'https://legalaid.org',
                tags: ['Legal Aid', 'Free'],
            },
            {
                title: 'Crisis Text Line',
                description:
                    'Text HOME to 741741 to connect with a trained crisis counselor for free, 24/7.',
                url: 'https://www.crisistextline.org',
                tags: ['Mental Health', 'Crisis', '24/7'],
            },
        ],
    },
];

export default function Resources() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const filtered = resourceCategories
        .map((cat) => ({
            ...cat,
            resources: cat.resources.filter(
                (r) =>
                    r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    r.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
            ),
        }))
        .filter(
            (cat) =>
                (activeCategory === null || cat.id === activeCategory) &&
                cat.resources.length > 0
        );

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                        <span>Home</span>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-white">Resources</span>
                    </div>
                    <h1 className="text-5xl mb-5">Community Resources</h1>
                    <p className="text-xl text-gray-200 max-w-3xl leading-relaxed">
                        A curated library of civic, educational, and community resources to help members and
                        the broader North Florida community access information and support.
                    </p>
                </div>
            </section>

            {/* ── HB 991 AMBER ALERT BANNER ── */}
            <div className="bg-amber-50 border-b-2 border-amber-300">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <AlertTriangle className="w-5 h-5 text-amber-600" />
                            <span className="font-bold text-amber-800 text-sm uppercase tracking-wide">
                Voter Alert
              </span>
                        </div>
                        <p className="text-amber-900 text-sm leading-snug flex-1">
                            <strong>Florida's HB 991 (SAVE Act) is now in effect.</strong> New citizenship
                            verification requirements may affect your registration status. Check your voter
                            registration before the next election.
                        </p>
                        <a
                            href="https://www.leonvotes.gov/Registration/Check-Your-Info"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-shrink-0 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
                        >
                            Check My Status
                            <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Search + Filter */}
            <div className="bg-white border-b border-gray-200 sticky top-[73px] z-40">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search resources..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A]"
                            />
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <button
                                onClick={() => setActiveCategory(null)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                    activeCategory === null
                                        ? 'bg-[#0B214A] text-white'
                                        : 'bg-[#F5F5F5] text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                All
                            </button>
                            {resourceCategories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                                        activeCategory === cat.id
                                            ? cat.id === 'voting-rights'
                                                ? 'bg-amber-600 text-white'
                                                : 'bg-[#0B214A] text-white'
                                            : cat.id === 'voting-rights'
                                                ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                                                : 'bg-[#F5F5F5] text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    {cat.id === 'voting-rights' ? '⚠️ ' : ''}
                                    {cat.title}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Overview Cards (shown when no filter active + no search) */}
            {activeCategory === null && searchQuery === '' && (
                <section className="max-w-7xl mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {resourceCategories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`text-left rounded-2xl p-6 border transition-all group ${
                                    cat.id === 'voting-rights'
                                        ? 'bg-amber-50 border-amber-300 hover:shadow-md hover:border-amber-400'
                                        : 'bg-white border-gray-200 hover:shadow-md hover:border-[#0B214A]/20'
                                }`}
                            >
                                <div
                                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-105 transition-transform ${
                                        cat.id === 'voting-rights' ? 'bg-amber-500' : 'bg-[#0B214A]'
                                    }`}
                                >
                                    <cat.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3
                                    className={`font-semibold mb-1.5 ${
                                        cat.id === 'voting-rights' ? 'text-amber-900' : 'text-[#0B214A]'
                                    }`}
                                >
                                    {cat.id === 'voting-rights' && (
                                        <span className="inline-block bg-amber-200 text-amber-800 text-xs font-bold px-2 py-0.5 rounded-full mr-2 uppercase tracking-wide">
                      Action Required
                    </span>
                                    )}
                                    {cat.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-3 leading-relaxed">{cat.subtitle}</p>
                                <span
                                    className={`text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all ${
                                        cat.id === 'voting-rights' ? 'text-amber-700' : 'text-[#0B214A]'
                                    }`}
                                >
                  Browse {cat.resources.length} resources
                  <ChevronRight className="w-4 h-4" />
                </span>
                            </button>
                        ))}
                    </div>
                </section>
            )}

            {/* Resource Lists */}
            <section className="max-w-7xl mx-auto px-6 py-12">
                {filtered.length === 0 ? (
                    <div className="text-center py-20">
                        <HandHeart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">No resources found</h3>
                        <p className="text-gray-500 text-sm">Try a different search term or category.</p>
                    </div>
                ) : (
                    <div className="space-y-14">
                        {filtered.map((cat) => (
                            <div key={cat.id}>
                                {/* Section header */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div
                                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                            cat.id === 'voting-rights' ? 'bg-amber-500' : 'bg-[#0B214A]'
                                        }`}
                                    >
                                        <cat.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h2
                                            className={`text-xl font-semibold ${
                                                cat.id === 'voting-rights' ? 'text-amber-800' : 'text-[#0B214A]'
                                            }`}
                                        >
                                            {cat.title}
                                            {cat.id === 'voting-rights' && (
                                                <span className="ml-2 inline-block bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide align-middle">
                          Action Required
                        </span>
                                            )}
                                        </h2>
                                        <p className="text-gray-500 text-sm">{cat.subtitle}</p>
                                    </div>
                                </div>

                                {/* Inline callout for voting-rights section */}
                                {cat.id === 'voting-rights' && (
                                    <div className="mb-6 rounded-xl bg-amber-50 border border-amber-300 px-5 py-4 flex gap-3 items-start">
                                        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-amber-900 leading-relaxed">
                                            <strong>Florida's HB 991 (SAVE Act) is now law.</strong> This legislation
                                            requires citizenship verification for all voter registrations and gives
                                            election officials new authority to flag or remove voters from rolls.
                                            Black voters, seniors, first-time voters, and college students are
                                            disproportionately at risk. Take action now — check your registration,
                                            gather your documents, and enroll in vote by mail.
                                        </div>
                                    </div>
                                )}

                                <div className="grid md:grid-cols-2 gap-4">
                                    {cat.resources.map((resource, i) => (
                                        <a
                                            key={i}
                                            href={resource.url}
                                            target={resource.url.startsWith('http') ? '_blank' : '_self'}
                                            rel="noopener noreferrer"
                                            className={`group flex items-start gap-4 rounded-2xl border p-5 transition-all ${
                                                cat.id === 'voting-rights'
                                                    ? 'bg-white border-amber-200 hover:shadow-md hover:border-amber-400'
                                                    : 'bg-white border-gray-200 hover:shadow-md hover:border-[#0B214A]/20'
                                            }`}
                                        >
                                            <div
                                                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                                    cat.id === 'voting-rights'
                                                        ? 'bg-amber-100 group-hover:bg-amber-200'
                                                        : 'bg-[#F5F5F5] group-hover:bg-[#0B214A]/10'
                                                }`}
                                            >
                                                <ExternalLink
                                                    className={`w-4 h-4 ${
                                                        cat.id === 'voting-rights' ? 'text-amber-700' : 'text-[#0B214A]'
                                                    }`}
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2 mb-1">
                                                    <h3
                                                        className={`font-semibold text-sm leading-snug group-hover:underline ${
                                                            cat.id === 'voting-rights' ? 'text-amber-900' : 'text-[#0B214A]'
                                                        }`}
                                                    >
                                                        {resource.title}
                                                    </h3>
                                                    <ExternalLink className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
                                                </div>
                                                <p className="text-gray-600 text-sm leading-relaxed mb-2.5">
                                                    {resource.description}
                                                </p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {resource.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className={`text-xs px-2 py-0.5 rounded-full ${
                                                                tag === 'Urgent'
                                                                    ? 'bg-red-100 text-red-700 font-semibold'
                                                                    : cat.id === 'voting-rights'
                                                                        ? 'bg-amber-100 text-amber-700'
                                                                        : 'bg-[#F5F5F5] text-gray-600'
                                                            }`}
                                                        >
                              {tag}
                            </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* CTA Banner */}
            <section className="max-w-7xl mx-auto px-6 pb-24">
                <div className="bg-[#F5F5F5] rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-2xl font-semibold text-[#0B214A] mb-2">
                            Know a resource we should add?
                        </h3>
                        <p className="text-gray-600">
                            Help us build this library by suggesting a resource that would benefit our community.
                        </p>
                    </div>
                    <a
                        href="/contact"
                        className="flex-shrink-0 bg-[#0B214A] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors flex items-center gap-2"
                    >
                        Suggest a Resource
                        <ChevronRight className="w-4 h-4" />
                    </a>
                </div>
            </section>
        </div>
    );
}