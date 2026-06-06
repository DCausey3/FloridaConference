"use client";
import Link from 'next/link';
import {
    Users,
    BookOpen,
    HandHeart,
    Award,
    Church,
    ChevronRight,
    Target,
    Lightbulb,
    History,
    MapPin,
} from 'lucide-react';

const missionObjectives = [
    "Create a love and appreciation for the History and Principles of African Methodism.",
    "Keep the memory and legacy of Richard Allen alive.",
    "Respect constituted authority within the Churches.",
    "Stimulate and educate the laity in the total program of the Churches.",
    "Study the Discipline and learn the laws of the Churches.",
    "Encourage financial support of the Churches's program.",
    "Teach and practice stewardship while working with youth to teach Methodism.",
    "Promote social action and community engagement as an extension of the Churches's mission."
];

const officers = [
    { title: 'President', responsibility: 'Leads the organization, presides at meetings, and serves as primary spokesperson.' },
    { title: 'Vice President', responsibility: 'Supports the President and assumes duties in their absence.' },
    { title: 'Secretary', responsibility: 'Maintains official records, minutes, and correspondence.' },
    { title: 'Treasurer', responsibility: 'Manages finances, prepares budget reports, and ensures fiscal accountability.' },
    { title: 'Chaplain', responsibility: 'Provides spiritual leadership and opens sessions with prayer and devotion.' },
    { title: 'Director of Christian Education', responsibility: 'Oversees educational programs and spiritual development initiatives.' },
];

// Historical presidents from the PDF
const historicalPresidents = [
    "Bro. Sim Wilson (1956 – first elected president)",
    "Bro. Russell Stevens",
    "Bro. Selmo Bradley",
    "Bro. Fred Armstead",
    "Bro. Alton Lee",
    "Sis. Beulah B. Gregory",
    "Bro. Harry K. Holt",
    "Bro. John W. Love",
    "Bro. Johnny Hill",
    "Bro. Shepherd Myrick",
];

// Post-merger presidents (2004+)
const postMergerPresidents = [
    "Bro. James Robbins",
    "Bro. Johnny Hill, Jr.",
    "Bro. Shepherd Myrick",
];

// Leadership table data from PDF - TABLE VI
const leadershipHistory = [
    {
        year: "2002",
        president: "John Love",
        firstVP: "Jesse Hughes",
        secondVP: "Bernard Anderson",
        thirdVP: "Florence Pierce",
        recordingSecretary: "Hazel Hayes",
        treasurer: "Priscilla Salter",
        chaplain: "China Evans",
    },
    {
        year: "2007",
        president: "James Robbins, Sr.",
        firstVP: "Shepherd Myrick",
        secondVP: "Johnnie Hill",
        thirdVP: "Jessie Hughes",
        recordingSecretary: "Mary Silva",
        treasurer: "Estelle Hogans",
        chaplain: "George Stakley, Sr.",
    },
    {
        year: "2012",
        president: "Johnnie Hill, Jr.",
        firstVP: "Shepherd Myrick",
        secondVP: "Joseph Johnson",
        thirdVP: "Eileen Warner",
        recordingSecretary: "Ethel Wooten",
        treasurer: "Estelle Hogan",
        chaplain: "Norma Merritt",
    },
    {
        year: "2017",
        president: "Shepherd Myrick",
        firstVP: "Dorothy Harley",
        secondVP: "Robert Jackson",
        thirdVP: "Carolyn Hill",
        recordingSecretary: "Debra McGriff",
        treasurer: "LaDonna Hogue",
        chaplain: "D. Barbara Patterson",
    },
];

// District presidents from the PDF
const districtPresidents = [
    {
        district: "Pensacola–Panama City",
        history: [
            { year: "2002", name: "Mae Devoe Fields" },
            { year: "2007", name: "Judith Hollinhead" },
            { year: "2016", name: "Joseph Johnson" },
            { year: "2017", name: "Joseph Johnson" },
        ]
    },
    {
        district: "Quincy–Monticello",
        history: [
            { year: "2002", name: "Edna Henry" },
            { year: "2007", name: "Henry McGill" },
            { year: "2016", name: "Sharolyn Wood" },
            { year: "2017", name: "Sharolyn Wood" },
        ]
    },
    {
        district: "Tallahassee",
        history: [
            { year: "2002", name: "Donald Russell" },
            { year: "2007", name: "Eileen S. Warner" },
            { year: "2016", name: "Beulah Gregory" },
            { year: "2017", name: "Donald Russell" },
        ]
    },
    {
        district: "Marianna",
        history: [
            { year: "2002", name: "Henry McGill" },
            { year: "2007", name: "Shepherd Myrick" },
            { year: "2016", name: "Dorise Griffin" },
            { year: "2017", name: "Patricia McCallister" },
        ]
    },
];

// Connectional/Episcopal District Leaders from PDF
const connectionalLeaders = [
    {
        name: "Bro. Selmo Bradley",
        role: "Episcopal President of the Lay Organization (1971–1984); Vice President of the Connectional Lay Organization for twelve years."
    },
    {
        name: "Sis. Eileen Shaw Warner",
        role: "Elected Director of Public Relations for the Connectional Lay Organization (2001); Corresponding Secretary (2009); Third Vice President of the Connectional Lay Organization (2013 Biennial Session, Atlanta)."
    },
    {
        name: "Bro. George Stakley, Jr.",
        role: "1st Vice President of the West Florida Conference (1976–1980); Lay President (1980–1984); Parliamentarian (1985–1998). First Vice President at the Episcopal District level (2000–2008)."
    },
    {
        name: "Bro. Charlie Nichols",
        role: "Elected President of the Episcopal Lay Organization in 2008."
    },
];

// Milestones timeline from PDF
const milestones = [
    { year: "1956", event: "Florida Conference Lay Organization founded under Bishop Decatur Ward Nichols. Bro. Sim Wilson elected as first president." },
    { year: "1956", event: "West Florida Conference Lay Organization also established. First officers: Bro. Oscar Long (president), Sis. Celia Woods (1st VP), Sis. Edna DeVaughn (treasurer)." },
    { year: "1959", event: "At the Electoral College, delegates displayed a new attitude and understanding of the lay organization's role and objectives — a turning point for the organized laity." },
    { year: "1960", event: "General Conference. Rev. Ralph L. Wilson given the charge to identify ineligible delegates and encourage lay members to get elected from their home church." },
    { year: "1965", event: "Sis. Lillie J. Frazier elected president of the West Florida Conference Lay League." },
    { year: "1971–1984", event: "Bro. Selmo Bradley serves as Episcopal President of the Lay Organization." },
    { year: "2001", event: "Sis. Eileen Shaw Warner elected Director of Public Relations for the Connectional Lay Organization at the 27th Biennial Session in Jacksonville, FL." },
    { year: "2004", event: "Florida Annual Conference and West Florida Annual Conference merge into a single Florida Annual Conference." },
    { year: "2008", event: "Bro. Charlie Nichols elected President of the Episcopal Lay Organization." },
    { year: "2017", event: "Florida Conference Lay Organization hosted Annual Convention at St. James AMEC in Marianna; participated in the 35th Session of the Connectional Lay Biennial Convention in Columbus, Ohio." },
    { year: "2018", event: "Florida Conference Lay Organization hosted the Episcopal District Lay Convention." },
];

export default function AboutLay() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-white">About the Lay Mission</span>
                    </div>
                    <h1 className="text-5xl mb-5 max-w-2xl">The Florida Conference Lay Organization</h1>
                    <p className="text-xl text-gray-200 max-w-3xl leading-relaxed">
                        "The Lay Organization is the right arm of the church" — empowering members to serve,
                        lead, and strengthen the AME Church throughout North Florida since 1956.
                    </p>
                    <p className="mt-4 italic text-[#C9A227] text-lg">
                        "Becoming Lay Happy Serving My God and My Church"
                    </p>
                </div>
            </section>

            {/* Mission & Constitutional Purpose */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-14">
                    <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">
                        Our Mission & Purpose
                    </p>
                    <h2 className="text-4xl font-bold text-[#0B214A] mt-3 mb-4">
                        The Constitutional Objectives of the Lay Organization
                    </h2>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                        The objectives and purpose of the Lay Organization are outlined in its Constitution and
                        guide our work throughout the Florida Conference and the African Methodist Episcopal Church.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <div className="bg-[#0B214A] text-white rounded-3xl p-10">
                        <Church className="w-12 h-12 text-[#C9A227] mb-6" />
                        <h3 className="text-2xl font-bold mb-4">Our Calling</h3>
                        <p className="leading-relaxed text-gray-200">
                            These objectives are best fulfilled when lay members understand the mission of the
                            Church and actively connect that mission to the world around them. Through Christian
                            witness, stewardship, education, and service, we seek to carry the Church into our
                            communities, workplaces, schools, and every place where people gather.
                        </p>
                        <blockquote className="mt-8 border-l-4 border-[#C9A227] pl-4 italic text-gray-300">
                            "The church is our community, our job, our school, and wherever we assemble, we carry
                            the church with us."
                        </blockquote>
                    </div>

                    <div className="space-y-4">
                        {missionObjectives.map((objective, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex gap-4"
                            >
                                <div className="w-10 h-10 rounded-full bg-[#0B214A] text-white flex items-center justify-center font-bold flex-shrink-0">
                                    {index + 1}
                                </div>
                                <p className="text-gray-700 leading-relaxed">{objective}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Lay Overview */}
            <section className="bg-[#F5F5F5] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl text-[#0B214A] mb-6">What is the Lay Organization?</h2>
                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                <p>
                                    The Lay Organization of the AME Church is the official body of all non-ordained
                                    members within the church. It provides a formal structure through which lay
                                    members can participate meaningfully in the life, leadership, and ministry of the
                                    AME Church.
                                </p>
                                <p>
                                    The Florida Conference Lay Organization officially originated in 1956 when Bishop
                                    Decatur Ward Nichols was assigned to Florida. It serves the 11th Episcopal
                                    District, uniting lay members across four districts spanning North Florida —
                                    Tallahassee, Pensacola/Panama City, Quincy/Monticello, and Marianna.
                                </p>
                                <p>
                                    In 2004, the Florida Annual Conference and the West Florida Annual Conference
                                    merged into a single Florida Annual Conference, uniting both lay organizations
                                    under a strengthened, unified structure.
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                            {[
                                { label: 'Founded', value: '1956' },
                                { label: 'Districts', value: '4' },
                                { label: 'Total Membership (2007)', value: '721+' },
                                { label: 'Annual Events', value: '12+' },
                            ].map((stat, i) => (
                                <div
                                    key={i}
                                    className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100"
                                >
                                    <div className="text-3xl font-bold text-[#0B214A] mb-1">{stat.value}</div>
                                    <div className="text-sm text-gray-600">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* History Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-14">
                    <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Our Story</p>
                    <h2 className="text-4xl font-bold text-[#0B214A] mt-3 mb-4">A History of Faithful Service</h2>
                    <p className="text-gray-600 max-w-3xl mx-auto">
                        From its founding in 1956 to the present day, the Florida Conference Lay Organization
                        has been a catalyst for lay empowerment, church strengthening, and community engagement.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-10 mb-16">
                    {/* Florida Conference Origin */}
                    <div className="bg-[#0B214A] text-white rounded-3xl p-10">
                        <History className="w-10 h-10 text-[#C9A227] mb-5" />
                        <h3 className="text-2xl font-bold mb-4">The Florida Conference Origin</h3>
                        <p className="text-gray-200 leading-relaxed mb-4">
                            The Florida Conference Lay Organization officially originated in 1956 when Bishop
                            Decatur Ward Nichols was assigned to Florida. Prior to his appointment, Grand Master
                            C.H. Henry and Brother Miles Groover served as president and vice president for the
                            lay organization, influencing the election of delegates to the General Conference.
                        </p>
                        <p className="text-gray-200 leading-relaxed mb-4">
                            At the time, many believed the primary objective of laymen was to be "watchdogs over
                            preachers." Bishop Nichols corrected this misconception, encouraging lay members of
                            local churches who sincerely wanted to understand what the lay organization was all
                            about to seek election to the Electoral College — a mandate that served as a catalyst
                            for the formal establishment of the organized laity.
                        </p>
                        <blockquote className="border-l-4 border-[#C9A227] pl-4 italic text-gray-300 mt-6">
                            Brother Sim Wilson was the first elected president of the organized Florida Conference
                            Lay Organization in 1956.
                        </blockquote>
                    </div>

                    {/* West Florida Origin */}
                    <div className="rounded-3xl border border-gray-200 p-10">
                        <MapPin className="w-10 h-10 text-[#C9A227] mb-5" />
                        <h3 className="text-2xl font-bold text-[#0B214A] mb-4">The West Florida Lay Organization</h3>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            The West Florida Conference Lay Organization also originated around 1956 under Bishop
                            Nichols. The first officers of record were Brother Oscar Long (president), Sister
                            Celia Woods (first vice president), and Sister Edna DeVaughn (treasurer).
                        </p>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            In 1965, Sister Lillie J. Frazier was elected president of the West Florida
                            Conference Lay League. Sister Frazier also served as a member of the General Board
                            in 1972–1976. Brother George Stakley, Jr. served as 1st vice president of the West
                            Florida Conference (1976–1980), Lay president (1980–1984), and parliamentarian
                            (1985–1998).
                        </p>
                        <div className="bg-[#F5F5F5] rounded-xl p-5 mt-4">
                            <p className="text-sm font-semibold text-[#0B214A] mb-3">West Florida Lay Organization Leadership (1958)</p>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-gray-600">
                                <span className="font-medium text-gray-800">President</span><span>Lillie J. Frazier</span>
                                <span className="font-medium text-gray-800">1st VP</span><span>George Stakley</span>
                                <span className="font-medium text-gray-800">2nd VP</span><span>Harold Jones</span>
                                <span className="font-medium text-gray-800">Treasurer</span><span>Juvelle Payne</span>
                                <span className="font-medium text-gray-800">Chaplain</span><span>Elliott Freeman</span>
                                <span className="font-medium text-gray-800">Historian</span><span>Elliott Freeman</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* The Merger */}
                <div className="bg-[#F5F5F5] rounded-3xl p-10 mb-16">
                    <h3 className="text-2xl font-bold text-[#0B214A] mb-4">The 2004 Conference Merger</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        In 2004, the Florida Annual Conference and the West Florida Annual Conference merged as
                        the Florida Annual Conference. Since then, presidents of the Florida Conference Lay
                        Organization have included Brothers James Robbins, Johnny Hill, Jr., and Shepherd Myrick.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        Brother Shepherd Myrick reported at the 151st Session of the Florida Annual Conference
                        that within the four districts, an average of fifty-three people attended quarterly
                        meetings, and total membership stood at seven hundred twenty-one. He urged the Annual
                        Conference to pray that the AME Church Lay Organization increase in strength, spirituality,
                        and membership.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                        Throughout the years, Florida Conference Laymen fostered innovative ideas including
                        publishing a quarterly newsletter, conducting annual Christmas Socials, organizing a
                        functioning Young Adult Organization, and improving relationships with pastors while
                        increasing their participation in lay activities.
                    </p>
                </div>

                {/* Moving Forward */}
                <div className="grid lg:grid-cols-2 gap-10">
                    <div>
                        <h3 className="text-2xl font-bold text-[#0B214A] mb-4">Moving Forward</h3>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            The Lay Organization's goals for 2016 included: initiating stronger recruitment
                            efforts; placing priority on the recruitment and training of youth and young adults;
                            improving communication mechanisms at the local level; and awarding the Selmo Bradley
                            and Ralph and Joyce Wilson Scholarships to graduating seniors who enroll in college.
                        </p>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            Brother Myrick pledged that while reports showed a 30% increase in membership,
                            growing the membership would continue to be a priority goal. Brother John Love
                            published a manual titled "How to Grow Your Lay Organization," focused on the
                            Three Rs of Membership: Recruitment, Retention, and Reclaiming.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                            The organization continues to operate under its Lay Motto:{" "}
                            <span className="italic font-medium text-[#0B214A]">
                "Building on Our Global Legacy of Christ-Centered Leadership and Training."
              </span>
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-[#0B214A] mb-4">2017 District Report</h3>
                        <div className="overflow-x-auto rounded-2xl border border-gray-200">
                            <table className="w-full text-sm">
                                <thead className="bg-[#0B214A] text-white">
                                <tr>
                                    <th className="text-left px-4 py-3 font-medium">District President</th>
                                    <th className="text-left px-4 py-3 font-medium">District</th>
                                    <th className="text-center px-4 py-3 font-medium">Churches</th>
                                    <th className="text-center px-4 py-3 font-medium">With Lay Org</th>
                                </tr>
                                </thead>
                                <tbody>
                                {[
                                    { name: "Bro. Donald Russell", district: "Tallahassee", total: 29, lay: 23 },
                                    { name: "Bro. Joe Johnson", district: "Pensacola/Panama", total: 32, lay: 29 },
                                    { name: "Sis. Sharolyn Wood", district: "Quincy/Monticello", total: 32, lay: 26 },
                                    { name: "Sis. Patricia McCallister", district: "Marianna", total: 33, lay: 28 },
                                ].map((row, i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                        <td className="px-4 py-3 text-gray-800">{row.name}</td>
                                        <td className="px-4 py-3 text-gray-600">{row.district}</td>
                                        <td className="px-4 py-3 text-center text-gray-800 font-medium">{row.total}</td>
                                        <td className="px-4 py-3 text-center text-gray-800 font-medium">{row.lay}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Historical Timeline */}
            <section className="bg-[#0B214A] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Key Dates</p>
                        <h2 className="text-4xl font-bold text-white mt-3 mb-4">Historical Milestones</h2>
                        <p className="text-gray-300 max-w-2xl mx-auto">
                            Over seven decades of organized lay leadership in the Florida Conference.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="absolute left-1/2 transform -translate-x-px top-0 bottom-0 w-0.5 bg-[#C9A227]/30 hidden lg:block" />
                        <div className="space-y-8">
                            {milestones.map((m, i) => (
                                <div key={i} className={`lg:flex items-start gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                                    <div className={`lg:w-1/2 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                                        <div className="inline-block bg-[#C9A227] text-[#0B214A] font-bold px-4 py-1.5 rounded-full text-sm mb-3">
                                            {m.year}
                                        </div>
                                        <p className="text-gray-200 leading-relaxed">{m.event}</p>
                                    </div>
                                    <div className="hidden lg:flex items-start justify-center w-4">
                                        <div className="w-3 h-3 rounded-full bg-[#C9A227] mt-1.5 flex-shrink-0" />
                                    </div>
                                    <div className="lg:w-1/2" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Historical Presidents */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-14">
                    <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Leadership Legacy</p>
                    <h2 className="text-4xl font-bold text-[#0B214A] mt-3 mb-4">Past Presidents</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Those who have led the Florida Conference Lay Organization since its founding.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                    <div>
                        <h3 className="text-lg font-bold text-[#0B214A] mb-5 pb-2 border-b border-gray-200">
                            Florida Conference Presidents (Pre-Merger)
                        </h3>
                        <div className="space-y-3">
                            {historicalPresidents.map((p, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-8 h-8 rounded-full bg-[#0B214A]/10 text-[#0B214A] flex items-center justify-center font-bold text-sm flex-shrink-0">
                                        {i + 1}
                                    </div>
                                    <p className="text-gray-700">{p}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-[#0B214A] mb-5 pb-2 border-b border-gray-200">
                            Connectional & Episcopal District Leaders
                        </h3>
                        <div className="space-y-5">
                            {connectionalLeaders.map((leader, i) => (
                                <div key={i} className="bg-[#F5F5F5] rounded-2xl p-5">
                                    <p className="font-semibold text-[#0B214A] mb-1">{leader.name}</p>
                                    <p className="text-sm text-gray-600 leading-relaxed">{leader.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership History Table */}
            <section className="bg-[#F5F5F5] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <p className="uppercase tracking-[0.25em] text-[#C9A227] font-semibold">Leadership Records</p>
                        <h2 className="text-4xl font-bold text-[#0B214A] mt-3 mb-4">
                            Florida Conference Lay Organization Leadership
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            A record of elected officers across conference years, drawn from official historical records.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                        <table className="w-full text-sm">
                            <thead className="bg-[#0B214A] text-white">
                            <tr>
                                <th className="text-left px-5 py-4 font-medium">Position</th>
                                {leadershipHistory.map(y => (
                                    <th key={y.year} className="text-left px-5 py-4 font-medium">{y.year}</th>
                                ))}
                            </tr>
                            </thead>
                            <tbody>
                            {[
                                { label: "President", key: "president" },
                                { label: "1st Vice President", key: "firstVP" },
                                { label: "2nd Vice President", key: "secondVP" },
                                { label: "3rd Vice President", key: "thirdVP" },
                                { label: "Recording Secretary", key: "recordingSecretary" },
                                { label: "Treasurer", key: "treasurer" },
                                { label: "Chaplain", key: "chaplain" },
                            ].map((row, i) => (
                                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                    <td className="px-5 py-3 font-medium text-[#0B214A]">{row.label}</td>
                                    {leadershipHistory.map(y => (
                                        <td key={y.year} className="px-5 py-3 text-gray-700">
                                            {(y as any)[row.key] || "—"}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* District Presidents sub-table */}
                    <div className="mt-12">
                        <h3 className="text-2xl font-bold text-[#0B214A] mb-6 text-center">District Presidents</h3>
                        <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
                            <table className="w-full text-sm">
                                <thead className="bg-[#0B214A] text-white">
                                <tr>
                                    <th className="text-left px-5 py-4 font-medium">District</th>
                                    <th className="text-left px-5 py-4 font-medium">2002</th>
                                    <th className="text-left px-5 py-4 font-medium">2007</th>
                                    <th className="text-left px-5 py-4 font-medium">2016</th>
                                    <th className="text-left px-5 py-4 font-medium">2017</th>
                                </tr>
                                </thead>
                                <tbody>
                                {districtPresidents.map((d, i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                                        <td className="px-5 py-3 font-medium text-[#0B214A]">{d.district}</td>
                                        {d.history.map((h, j) => (
                                            <td key={j} className="px-5 py-3 text-gray-700">{h.name}</td>
                                        ))}
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership Structure */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="text-center mb-14">
                    <h2 className="text-4xl text-[#0B214A] mb-4">Leadership Structure</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Elected officers serve the organization and guide its direction in alignment with the
                        AME Church's mission and the Lay Organization's constitution.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {officers.map((officer, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex gap-4"
                        >
                            <div className="w-10 h-10 rounded-full bg-[#0B214A] text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">
                                {i + 1}
                            </div>
                            <div>
                                <h3 className="font-semibold text-[#0B214A] mb-1">{officer.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{officer.responsibility}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <Link
                        href="/officers"
                        className="inline-flex items-center gap-2 bg-[#0B214A] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors"
                    >
                        <Users className="w-4 h-4" />
                        Meet the Current Officers
                    </Link>
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-6 pb-24">
                <div className="bg-[#0B214A] rounded-3xl p-12 text-center text-white">
                    <h2 className="text-4xl mb-4">Be Part of the Mission</h2>
                    <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                        Every lay member has a role to play. Get involved with the Florida Conference Lay
                        Organization today.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/events"
                            className="bg-white/10 border border-white/30 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/20 transition-colors"
                        >
                            View Upcoming Events
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}