"use client";
import { useState } from 'react';
import { Download, FileText, ChevronRight } from 'lucide-react';

const tableOfContents = [
    { id: 'article1',  title: 'Article I – Name' },
    { id: 'article2',  title: 'Article II – Mission, Purpose & Objectives' },
    { id: 'article3',  title: 'Article III – Divisions' },
    { id: 'article4',  title: 'Article IV – Membership' },
    { id: 'article5',  title: 'Article V – Officers, Duties & Responsibilities' },
    { id: 'article6',  title: 'Article VI – Nomination & Election Procedures' },
    { id: 'article7',  title: 'Article VII – Election of Officers' },
    { id: 'article8',  title: 'Article VIII – Qualifications' },
    { id: 'article9',  title: 'Article IX – Executive Board' },
    { id: 'article10', title: 'Article X – Meetings' },
    { id: 'article11', title: 'Article XI – Voting Privileges' },
    { id: 'article12', title: 'Article XII – Powers & Jurisdictions' },
    { id: 'article13', title: 'Article XIII – Reserved & Implied Powers' },
    { id: 'article14', title: 'Article XIV – Committees' },
    { id: 'article15', title: 'Article XV – Subordinate Bodies' },
    { id: 'article16', title: 'Article XVI – Amendments' },
    { id: 'bylaws',    title: 'By-Laws' },
    { id: 'colors',    title: 'Colors, Hymn & Benediction' },
];

export default function Constitution() {
    const [activeSection, setActiveSection] = useState('article1');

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
                        <h1 className="text-5xl font-bold">Constitution & By-Laws</h1>
                    </div>
                    <p className="text-xl text-gray-200 max-w-3xl">
                        The Florida Conference Lay Organization · African Methodist Episcopal Church
                    </p>
                    <p className="text-sm text-gray-400 mt-2">Amended April 29, 2023 · Sister Cassandra Jenkins, Committee Chair · Brother Donald L. Russell, Conference President</p>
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
                                        <ChevronRight className={`w-4 h-4 flex-shrink-0 ${activeSection === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Document Content */}
                    <div className="bg-white rounded-2xl shadow-md p-12">
                        <div className="prose prose-lg max-w-none">

                            {/* ARTICLE I */}
                            <section id="article1" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article I – Name</h2>
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    The name of this organization shall be <strong>The Florida Conference Lay Organization of the African Methodist Episcopal Church</strong>.
                                </p>
                            </section>

                            {/* ARTICLE II */}
                            <section id="article2" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article II – Mission Statement, Purpose and Objectives</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Mission Statement</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The Lay Organization of the African Methodist Episcopal Church is commissioned to teach, train and empower its members for lay ministry, global leadership and service following the tenets of Jesus Christ.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Purpose</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The purpose of this organization shall be to organize and train the laity of the African Methodist Episcopal Church so that lay persons may maximally utilize their God-given abilities and skills to improve and extend the kingdom to create happiness, peace, and harmony among its members.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3: Objectives</h3>
                                <p className="text-gray-700 leading-relaxed mb-3">To accomplish this purpose, the following objectives are adopted:</p>
                                <ol className="list-[lower-alpha] list-outside ml-6 space-y-3 text-gray-700">
                                    <li className="leading-relaxed">To instill in the membership of the church a love for, and an appreciation of the history, traditions, principles and development of African Methodism by encouraging, motivating, and educating all lay persons.</li>
                                    <li className="leading-relaxed">To keep forever alive the sacred memory of Richard Allen, the illustrious founder of the AMEC.</li>
                                    <li className="leading-relaxed">To advocate respect and loyalty at all times to constituted authority and leadership.</li>
                                    <li className="leading-relaxed">To encourage the laity to support the total program of the church in the local congregation, in the community, and throughout the Connection.</li>
                                    <li className="leading-relaxed">To foster a systematic and regular study of the Book of Discipline of the African Methodist Episcopal Church and parliamentary procedure, to the end that greater knowledge and information may be disseminated among the laity, and with the further purpose of encouraging lay members to participate more largely in the general functioning and supervision of the African Methodist Episcopal Church.</li>
                                    <li className="leading-relaxed">To foster, influence, and support all constructive and progressive legislation for the church that promotes the teachings of Jesus Christ.</li>
                                    <li className="leading-relaxed">To encourage development, recognition, and utilization of the most appropriate operational practices and modern technology in conducting the activities of the African Methodist Episcopal Church.</li>
                                    <li className="leading-relaxed">To promote the spread of personal evangelism through activities designed to prepare lay members for appropriately conveying God's Word.</li>
                                    <li className="leading-relaxed">To provide training in Christian Stewardship, which causes lay members to recognize that the connotation of stewardship addresses more than giving money.</li>
                                    <li className="leading-relaxed">To increase the circulation of church periodicals.</li>
                                    <li className="leading-relaxed">To provide for the orderly and systematic training of lay persons, especially officers, in order that they might more effectively perform their service responsibilities.</li>
                                    <li className="leading-relaxed">To promote activities that will result in harmonious fellowship for lay persons throughout the Connection.</li>
                                    <li className="leading-relaxed">To help in the support of the AME educational institutions.</li>
                                    <li className="leading-relaxed">To give financial assistance to the Connectional Lay Economic Development Corporation (CLEDC) in support of Connectional programs.</li>
                                </ol>
                            </section>

                            {/* ARTICLE III */}
                            <section id="article3" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article III – Divisions</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The Florida Conference Lay Organization shall be composed of the Districts of the Annual Conference Lay Organizations, and Organizations of a Station or Circuit. The divisions shall mirror the responsibilities of the Conference Organization.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    "Each level of the Connectional Lay Organization shall operate within the framework of the Executive Board and Constitution and Bylaws as approved by the Connectional Lay Organization Biennial Convention and ratified by the General Conference."
                                </p>
                            </section>

                            {/* ARTICLE IV */}
                            <section id="article4" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article IV – Membership</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Membership in this organization is open to all Lay (un-ordained) members of the African Methodist Episcopal Church, in good and regular standing, in their Local, District of the Annual Conference and Conference Lay Organizations. Good and regular standing is defined as every member being governed by the Constitution of the Lay Organization who pays required dues as set by his/her local organization, attends fifty percent (50%) of the local lay organization meetings and participates at the District of the Annual Conference and Conference Lay Organization levels.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Membership to the Annual Convention</h3>
                                <p className="text-gray-700 leading-relaxed mb-3">Membership to the Florida Conference Lay Organization's Annual Convention shall be as follows:</p>
                                <ol className="list-[lower-alpha] list-outside ml-6 space-y-3 text-gray-700">
                                    <li className="leading-relaxed">All elected officers of the Florida Conference Lay Organization, as well as any elected Officers of the Episcopal District and Connectional Lay Organizations who are a member of a local Church in the Florida Annual Conference.</li>
                                    <li className="leading-relaxed">All persons holding the designation and/or office of President Emeritus.</li>
                                    <li className="leading-relaxed">All District of the Annual Conference Lay Organization Presidents, Director of Lay Activities (DOLAs) and Young Adult Representatives (YARs).</li>
                                    <li className="leading-relaxed">Six (6) elected delegates from each District of the Annual Conference Lay Organization, of whom at least one (1) shall be a young adult, age 18–35.</li>
                                    <li className="leading-relaxed">Each President or an elected representative of each organized Station or Circuit Organization.</li>
                                    <li className="leading-relaxed">Six (6) elected delegates from each organized Station or Circuit Organization.</li>
                                </ol>
                            </section>

                            {/* ARTICLE V */}
                            <section id="article5" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article V – Officers, Duties and Responsibilities</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Elected Officers</h3>
                                <p className="text-gray-700 leading-relaxed mb-3">The elected Officers of the Florida Conference Lay Organization and its Divisions shall be:</p>
                                <ol className="list-[lower-alpha] list-outside ml-6 space-y-1 text-gray-700 mb-6">
                                    <li>President</li>
                                    <li>First Vice President</li>
                                    <li>Second Vice President*</li>
                                    <li>Third Vice President*</li>
                                    <li>Recording Secretary</li>
                                    <li>Assistant Recording Secretary*</li>
                                    <li>Corresponding Secretary*</li>
                                    <li>Treasurer</li>
                                    <li>Financial Secretary*</li>
                                    <li>Chaplain</li>
                                    <li>Historiographer*</li>
                                    <li>Parliamentarian*</li>
                                    <li>Director of Lay Activities</li>
                                    <li>Director of Public Relations*</li>
                                    <li>Young Adult Representative</li>
                                </ol>
                                <p className="text-sm text-gray-500 italic mb-8">* Elected at discretion of Divisions, see Article III of this Constitution.</p>

                                {/* President */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">a. President</h3>
                                <p className="text-gray-700 mb-2">The President of the Florida Conference Lay Organization shall:</p>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Lead with vision and integrity, serving as spokesperson for laity in the Church, a representative for lay ministry in ecumenical and interfaith gatherings, or an advocate in public policy arenas.</li>
                                    <li className="leading-relaxed">Preside over its Conference Convention and Quarterly Meeting during regular, special, or emergency meetings, the Executive Board, and all other official meetings of the Organization.</li>
                                    <li className="leading-relaxed">Be the active head of said organization, and shall be responsible for seeing that the Constitution and By-Laws, as well as the orders and policies of the Executive Board, are fully carried out.</li>
                                    <li className="leading-relaxed">Be responsible for expanding and developing lay work throughout the Florida Conference through channels of the Districts of the Annual Conference Lay Organizations.</li>
                                    <li className="leading-relaxed">Be responsible for such other duties as may be usual and customary to the position, and which may be assigned from time to time by the Executive Board and the directives approved by the Conference Convention.</li>
                                    <li className="leading-relaxed">Appoint chairpersons of all Standing, Special, Convention and Ad Hoc Committees.</li>
                                    <li className="leading-relaxed">The Conference President or designee shall preside over all elections of officers on the Districts of the Annual Conference Lay Organizations Level.</li>
                                </ol>

                                {/* First VP */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">b. First Vice President</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Be responsible for Membership Recruitment, Retention, and coordinate such duties as assigned by the President.</li>
                                    <li className="leading-relaxed">Assume the complete duties of the President during an absence or when it has been determined by the Executive Board that the President can no longer perform the duties.</li>
                                </ol>

                                {/* Second VP */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">c. Second Vice President</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Be responsible for Strategic Planning and coordinate such duties as assigned by the President and the Executive Board.</li>
                                    <li className="leading-relaxed">Serve in the absence of the President and First Vice President, preside at the meetings and assume all duties of the President.</li>
                                </ol>

                                {/* Third VP */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">d. Third Vice President</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Coordinate such duties as Personal Evangelism and coordinating those efforts with the appropriate departments within the church.</li>
                                    <li className="leading-relaxed">In the absence of the President, First Vice President, and Second Vice President, preside at the meetings and assume all the duties of the office of President.</li>
                                </ol>

                                {/* Recording Secretary */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">e. Recording Secretary</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Serve as Secretary of the Florida Conference Lay Organization's Convention, Quarterly Meetings and Executive Board Meetings.</li>
                                    <li className="leading-relaxed">Be responsible for recording attendance, accurate minutes of all business transacted during meetings, and for reading and distributing minutes of any previous meetings ensuring widespread dissemination of pertinent information.</li>
                                    <li className="leading-relaxed">In the absence of the President and Vice Presidents, the Recording Secretary shall preside until a chairperson pro-tempore is elected.</li>
                                    <li className="leading-relaxed">Prepare, for the presiding officer, a statement of unfinished business to come before the meeting and a report to the Executive Board meetings to be presented at the Conference Convention.</li>
                                    <li className="leading-relaxed">Hold the bonds of the Treasurer and Financial Secretary.</li>
                                </ol>

                                {/* Assistant Recording Secretary */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">f. Assistant Recording Secretary</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Assist the Recording Secretary in all duties as outlined above.</li>
                                    <li className="leading-relaxed">In the absence of the Recording Secretary, shall perform the duties of the Recording Secretary.</li>
                                </ol>

                                {/* Corresponding Secretary */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">g. Corresponding Secretary</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Ensure lay ministry focus through effective communications, including sharing congratulations, well wishes, condolences, and other news about laity.</li>
                                    <li className="leading-relaxed">Report pertinent information to the Executive Board, and reply to correspondence as directed by the President and/or the Executive Board.</li>
                                    <li className="leading-relaxed">Maintain a network of internal communications between the Florida Conference Lay Organization and its subordinate bodies.</li>
                                    <li className="leading-relaxed">Compose communication as needed and/or directed by the President. Maintain liaison with the Director of Public Relations to ensure publication of pertinent information.</li>
                                </ol>

                                {/* Treasurer */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">h. Treasurer</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Serve as a member of the Budget and Stewardship Committee responsible for preparation of the organization's budget for the fiscal year.</li>
                                    <li className="leading-relaxed">Distribute all funds in accordance with the line-item budget approved by the Annual Convention. Expenditures not reflected in the budget must be approved by the President and the Executive Board with appropriate justification.</li>
                                    <li className="leading-relaxed">Keep accurate records and give an itemized report at each Executive Board meeting, Quarterly meeting and the Annual Convention.</li>
                                    <li className="leading-relaxed">Be bonded; said bond shall be held by the Recording Secretary.</li>
                                    <li className="leading-relaxed">Have the accounts audited annually by an internal audit committee, and prior to change in office, have an external audit performed by an accounting firm approved by the Executive Board.</li>
                                </ol>

                                {/* Financial Secretary */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">i. Financial Secretary</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Maintain an independent set of records of all financial transactions and assist and work in concert with the Treasurer.</li>
                                    <li className="leading-relaxed">Serve as a member of the Budget and Stewardship Committee.</li>
                                    <li className="leading-relaxed">Receive and record all funds. All funds shall be turned over to the Treasurer within a period not to exceed ten (10) days.</li>
                                    <li className="leading-relaxed">Write vouchers countersigned by the President that authorize expenditures, pursuant to the approved budget, which are to be paid by the Treasurer.</li>
                                    <li className="leading-relaxed">Be bonded; said bond shall be held by the Recording Secretary.</li>
                                </ol>

                                {/* Chaplain */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">j. Chaplain</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Make adequate preparation for each Bible Study and Devotional Service, utilizing creative styles that motivate and draw participants into the worship experience.</li>
                                    <li className="leading-relaxed">Provide spiritual leadership to this organization.</li>
                                    <li className="leading-relaxed">Maintain effective communication with the Chaplains on the Districts of the Annual Conference Organizations.</li>
                                </ol>

                                {/* Historiographer */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">k. Historiographer</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Be responsible for gathering, assembling and maintaining a written and pictorial record of the activities and achievements of this organization.</li>
                                    <li className="leading-relaxed">Act as custodian for all photographs, citations, awards, trophies and other mementos of the Florida Conference Lay Organization.</li>
                                    <li className="leading-relaxed">Compile/maintain a written history of this organization and submit it as a report to the Executive Board and the Annual Convention.</li>
                                    <li className="leading-relaxed">Maintain an archive of the historical records and other documents of the organization.</li>
                                </ol>

                                {/* Parliamentarian */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">l. Parliamentarian</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Advise the President or presiding officer concerning questions of parliamentary procedure.</li>
                                    <li className="leading-relaxed">Be seated next to the President at all meetings.</li>
                                    <li className="leading-relaxed">Follow the Constitution and By-Laws of this Organization, the Book of Discipline of the African Methodist Episcopal Church and Robert's Rules of Order (newly revised, latest edition) at all meetings.</li>
                                    <li className="leading-relaxed">Serve as consultant to the Constitution and By-Laws, Rules and other Committees as needed.</li>
                                </ol>

                                {/* DOLA */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">m. Director of Lay Activities</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Maintain a close working relationship with the President and the Young Adult Representative in the planning, developing and implementation of the complete programmatic thrust of this organization.</li>
                                    <li className="leading-relaxed">Plan, design, and direct all educational programs and other activities of this organization at the Quarterly Meetings and the Annual Convention, including but not limited to training institute, banquets, luncheons, scholarships, awards and speakers in consultation with the President and approval of the Executive Board.</li>
                                    <li className="leading-relaxed">Maintain a working relationship with all Districts of the Annual Conference Directors.</li>
                                    <li className="leading-relaxed">Be responsible for implementing the training program and course of study received from the Eleventh Episcopal District Lay Organization's Director of Lay Activities.</li>
                                    <li className="leading-relaxed">Upon receiving the course of study from the Episcopal District Lay Organization Director of Lay Activities, shall forward immediately the course of study to the Districts of the Annual Conference Directors.</li>
                                    <li className="leading-relaxed">The Districts of the Annual Conference Directors of Lay Activities shall forward the course of study to each Local Station or Circuit Directors of Lay Activities within thirty (30) days after receiving from the Conference Director of Lay Activities.</li>
                                    <li className="leading-relaxed">All full reports of progress made in the implementation of the course of study and the work of the Director shall be given at the Annual Convention and Executive Board meetings as outlined in this constitution.</li>
                                </ol>

                                {/* Director of Public Relations */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">n. Director of Public Relations</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Oversee all official publications of the organization.</li>
                                    <li className="leading-relaxed">Publish quarterly periodicals containing news of general interest to the laity and news regarding the organization. Solicit and edit articles on topics that will appeal to, inspire and motivate subscribers.</li>
                                    <li className="leading-relaxed">Oversee the entire publication process, including seeking bids from publishers.</li>
                                    <li className="leading-relaxed">Provide for promotion, circulation, subscription fulfillment, and advertising solicitation.</li>
                                    <li className="leading-relaxed">Prepare a line-item budget for the online publication for submission to the Budget and Stewardship Committee and included in the Organization's Budget.</li>
                                    <li className="leading-relaxed">Seek to bring about harmony of understanding between the church and public through the channeling of information to various media.</li>
                                    <li className="leading-relaxed">Be responsible for all press releases and public relations for and during any Lay Organization Meeting.</li>
                                    <li className="leading-relaxed">Disseminate news items of interest received from the Districts of the Annual Conference Lay Organizations through online and/or multi-media processes.</li>
                                    <li className="leading-relaxed">Oversee the FCLO Website and any internal or external documents, including all social media networking (if applicable).</li>
                                    <li className="leading-relaxed">Oversee the Business Center at the Florida Conference Annual Convention.</li>
                                </ol>

                                {/* Young Adult Representative */}
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-2">o. Young Adult Representative</h3>
                                <ol className="list-decimal list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">Be responsible for implementing teaching and training opportunities for Young Adults in conjunction with the Director of Lay Activities, and establishing working relationships with other relevant Young Adult Auxiliaries and Ministries within, and outside the AME Church.</li>
                                    <li className="leading-relaxed">Prepare a line-item budget to reflect the work of this office for submission to the Budget and Stewardship Committee and included in the Organization's Budget.</li>
                                    <li className="leading-relaxed">Advocate for Young Adults' concerns to the Florida Conference Lay Organization Executive Board and beyond.</li>
                                    <li className="leading-relaxed">Facilitate Lay Organization Young Adult events with approval of the President.</li>
                                    <li className="leading-relaxed">Voice the concerns and visions of a new generation of laity, and serve as a Christian Mentor to a younger generation of African Methodists.</li>
                                </ol>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Annual Audit</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    The Annual Audit shall include the records of all officers handling finances of the Florida Conference Lay Organization and shall be conducted by an internal auditing committee. The Committee shall report its findings at the Annual Convention. The findings of this audit are reported to the Annual Convention, which will include an annual programmatic report from each office with an operational budget.
                                </p>
                            </section>

                            {/* ARTICLE VI */}
                            <section id="article6" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article VI – Nomination and Election Procedures</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    All Officers and Members of the Florida Conference Lay Organization and its Divisions shall be members in good and regular standing in the station or circuit organization to participate in elections and voting.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Any person seeking an elected office in the Florida Conference Lay Organization must be a member in "good and regular standing" in the organization and must possess the qualifications required for the position being sought. Any candidate for elected office must have registered and attended at least one (1) FCLO Annual Convention as a delegate, alternate, or observer within the two (2) year period immediately preceding the election year. Registration shall be confirmed from the official registration records to be provided to the nominating committee upon its request.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    All persons seeking an elected office must submit a "letter of intent" with qualifications signed by their District of the Annual Conference President and Local Church President or Designee, to the Chairperson of the nominating committee. The format for the letter of intent will be provided by the Nominating Committee and must be returned by certified mail, its international equivalent and/or electronic communications postmarked on or before <strong>February 1st</strong> of the election year. This deadline date will constitute the close of all nominations submitted to the Nominating Committee. There shall be no nominations from the floor of the Annual Convention.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 4</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    All candidates seeking an elected office must have demonstrated active participation in the Annual Conference, District of the Annual Conference and Local Church Lay Organization levels within one (1) year period preceding the election year.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 5</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    No elected officers shall hold more than two (2) offices beyond the Local Organization.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 6</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Members of the Nominating Committee shall be ineligible for nomination by the committee for any elected position to be filled.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 7: Nominating Committee</h3>
                                <p className="text-gray-700 leading-relaxed mb-3">
                                    The Nominating Committee shall consist of four (4) persons appointed by the President with nominees to be confirmed by the Executive Board. The President in selecting committee members shall follow these guidelines:
                                </p>
                                <ol className="list-[lower-alpha] list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">There shall be no more than one person appointed from each District of the Annual Conference.</li>
                                    <li className="leading-relaxed">Appointments shall be sensitive to age diversity, at least one (1) person between the ages of 18–35, and all persons must have demonstrated experience with the nominating process as outlined in Article VI.</li>
                                </ol>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 8: Duties of the Committee</h3>
                                <p className="text-gray-700 leading-relaxed mb-4">
                                    At least four (4) months prior to the Annual Convention, the committee shall call for nominations through announcements during the quarterly meeting preceding the election, a notice submitted for publication on the Florida Conference Lay Organization's website (if applicable), and any other appropriate printed or online communications. Nomination forms shall also be sent to District of the Annual Conference Presidents for distribution to interested persons and must be returned to the chair no later than <strong>February 1st</strong> of the election year.
                                </p>
                                <ol className="list-[lower-alpha] list-outside ml-6 space-y-3 text-gray-700">
                                    <li className="leading-relaxed">The Committee shall thoroughly examine any and all necessary information regarding nominees for elected offices. Each nominee must be notified of his/her eligibility. On or before the <strong>15th of March</strong>, the slate will be distributed to the Executive Board for approval prior to being provided to each District of the Annual Conference.</li>
                                    <li className="leading-relaxed">No political campaigning for office shall take place before candidates are qualified as nominees by the Nominating Committee. Campaigning is defined as placing ads in Souvenir Journals or any AME Church Publication, distributing campaign literature/paraphernalia, or visits to formal functions with the express purpose of campaigning. Participants in campaign activities prior to being qualified as a nominee will result in valid disqualification if confirmed by the Nominating Committee and the Executive Board.</li>
                                </ol>
                            </section>

                            {/* ARTICLE VII */}
                            <section id="article7" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article VII – Election of Officers</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Officers shall be elected at the Florida Conference Lay Organization's Annual Convention, unless otherwise provided for herein. All elections shall be by secret ballot, electronic or paper, except in the case where the office is not contested. When there is only one candidate for office, the Chair can take a voice vote or declare the nominee elected by unanimous consent or acclamation. A majority vote shall be necessary to elect. Elected officers shall assume office immediately upon installation, which shall be the final order of business at the closing FCLO Annual Convention. The candidate seeking elected office does not have to be present to be voted upon. Any method of election in any division other than by secret ballot, except in the case of uncontested offices, shall be declared null and void.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The Florida Conference Lay Organization's Officers shall be elected to a <strong>two (2) year term</strong> at the Conference Lay Convention.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3: Term Limitation</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The elected officers of the Florida Conference Lay Organization and its Divisions shall serve no more than <strong>eight (8) consecutive years</strong> in the same office.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 4</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    If an officer completes a term of office which was vacated by the incumbent due to death, illness, resignation and/or other conditions approved by the Executive Board, the unexpired portion of the term will not be counted as a full term for the purpose of term limitation.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 5: Transition Period</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    A transitional period of thirty (30) days beginning at the close of the Annual Convention is provided for outgoing officers to reconcile files, records, and make inventories before transferring them to the incoming officers. Outgoing officers shall complete the transfer of all files, records, books, papers and property belonging to the organization to the incoming officers on or before the end of the thirty (30) day period.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 6: Vacancy in the Office of President and/or Vice Presidents</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    If a vacancy occurs in the office of President due to death, resignation, disability or temporary inability or other causes, the First Vice President shall immediately assume the Office of President for the unexpired term; the Second Vice President shall ascend to First Vice President, and the Third Vice President becomes Second Vice President, leaving the vacancy in the office of the lowest ranking vice president. If the remainder of the term is less than one (1) year, the President shall appoint an active member to fill the vacancy, confirmed by the Executive Board. If the remainder is greater than one (1) year, a special election shall be held by the Executive Board within twenty (20) days of the vacancy date. All voting shall be by secret ballot (electronic or paper). Any person appointed and/or elected to fill an unexpired term of President shall subsequently be eligible to be elected to four (4) full two (2) year terms in accordance with this constitution and by-laws.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 7: Vacancy of Other Elected Officers</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    If a vacancy occurs in any other elected officer's position due to death, resignation, disability or inability to serve, the President shall, with the confirmation of the Executive Board, appoint an active member to fill the vacancy if the remainder of the term is less than one (1) year. If greater than one (1) year, a special election shall be held within twenty (20) days. Any person appointed and/or elected to fill an unexpired term shall subsequently be eligible to be elected to four (4) full two (2) year terms in accordance with this Constitution and By-Laws.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 8: Removal of Elected Officer</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The Organizational and Officers Effectiveness Committee shall give its findings annually. Any elected officer not performing his/her duties as outlined in this Constitution and By-Laws shall be notified in writing by the President, with a copy forwarded to the Chair of the Organizational and Officers Effectiveness Committee and the Executive Board. If failure to perform continues for a period of thirty (30) days after notification, the matter will be referred to the Executive Board for action. The final decision to expel or reinstate shall rest exclusively with The Florida Conference Lay Organization in its Quarterly Meeting or Annual Convention.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 9</h3>
                                <p className="text-gray-700 leading-relaxed mb-4">Conference Lay Organization Officers shall be elected <strong>biennially</strong>.</p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 10</h3>
                                <p className="text-gray-700 leading-relaxed mb-4">Districts of the Annual Conference Lay Organization Officers shall be elected <strong>biennially</strong>.</p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 11</h3>
                                <p className="text-gray-700 leading-relaxed">Station or Circuit Lay Organization Officers shall be elected <strong>annually</strong>.</p>
                            </section>

                            {/* ARTICLE VIII */}
                            <section id="article8" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article VIII – Qualifications</h2>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Each officer shall be responsible for understanding and fulfilling his/her duties and those officers with a budget shall prepare and submit an annual line-item budget to the Budget and Stewardship Committee, to be included in the Annual Budget for approval by the Conference Convention.
                                </p>

                                {[
                                    { sec: '1', title: 'President', body: 'The President shall have a commitment to lay ministry as demonstrated by: (1) prior management experience, preferably in a non-profit organization; (2) prior service as either an elected officer of the Episcopal District, Conference, Districts of the Annual Conference or local church Organization; and (3) five years of administrative, supervisory, or fiscal management experience.' },
                                    { sec: '2', title: 'First Vice President', body: 'Any candidate seeking the position of First Vice President must possess the same qualifications as provided for the President.' },
                                    { sec: '3', title: 'Second Vice President', body: 'Any candidate seeking the position of Second Vice President must possess the same qualifications as provided for the President.' },
                                    { sec: '4', title: 'Third Vice President', body: 'Any candidate seeking the position of Third Vice President must possess the same qualifications as provided for the President.' },
                                    { sec: '5', title: 'Recording Secretary', body: 'Any candidate seeking the office of Recording Secretary must possess: (1) proficiency in writing, composition, basic reading competency, editing and record keeping skills; (2) experience in word processing or other technology for recording, storing, and retrieving information; (3) prior secretarial experience or training; and (4) ability to prepare and present minutes and reports.' },
                                    { sec: '6', title: 'Assistant Recording Secretary', body: 'Any candidate seeking the position of Assistant Recording Secretary must possess the same qualifications as required for the Recording Secretary.' },
                                    { sec: '7', title: 'Corresponding Secretary', body: 'Any candidate seeking the position of Corresponding Secretary must possess the same qualifications as required for the Recording Secretary and have experience in database management.' },
                                    { sec: '8', title: 'Treasurer', body: 'Any candidate seeking the office of Treasurer must demonstrate: (1) experience in financial management including accounting, bookkeeping, and finance, preferably in non-profit organizations; (2) five years\' experience working with non-profit accounting, finance, and budgeting; (3) ability to be bonded; and (4) experience and knowledge with computerized financial or accounting software and financial accounting/reporting.' },
                                    { sec: '9', title: 'Financial Secretary', body: 'Any candidate seeking the office of Financial Secretary must possess the same qualifications as those of the Treasurer.' },
                                    { sec: '10', title: 'Chaplain', body: 'Any candidate seeking the position of Chaplain must demonstrate: (1) a Christian commitment, high level of spiritual maturity, effective interpersonal and communication skills; (2) training and experience in Christian Education; (3) knowledge of the Bible and the AMEC Hymnal; and (4) experience in preparing and conducting Bible study and worship.' },
                                    { sec: '11', title: 'Historiographer', body: 'Any candidate seeking the office of Historiographer must demonstrate: (1) prior experience with emphasis in research, writing, and publishing historical information; (2) proficiency in English; (3) ability to use technology (electronic media, including video, photos, and other graphics) for data gathering, organizing, record keeping and writing; and (4) knowledge of record and artifact preservation specific to an organization\'s founding, operations, projects, and other activities.' },
                                    { sec: '12', title: 'Parliamentarian', body: 'Any candidate seeking the office of Parliamentarian must be a registered Parliamentarian in good and regular standing of the National Association of Parliamentarians or an equivalent certification where one exists. If a registered Parliamentarian is not available, the candidate must demonstrate a working knowledge of Parliamentary Law and have served on other levels of the church for two or more years in that capacity.' },
                                    { sec: '13', title: 'Director of Lay Activities', body: 'Any candidate seeking the office of Director of Lay Activities must demonstrate extensive experience in research, speech, writing and proficiency in the English language, program planning, development, designing, implementation, teaching, training, adult learning, and/or administration, and technology for data gathering, organizing, record keeping and writing.' },
                                    { sec: '14', title: 'Director of Public Relations', body: 'Any candidate seeking the office of Director of Public Relations must demonstrate: (1) a working knowledge of media relations, marketing, sales, prior experience in preparing and distributing press releases; and (2) strong communication skills and extensive experience in English, speech, and journalism.' },
                                    { sec: '15', title: 'Young Adult Representative', body: 'Any candidate seeking the office of Young Adult Representative shall: (1) be between the ages of 18–35 at the time of election and pursuing and/or have attained a post-secondary degree; (2) demonstrate visionary leadership skills through work experience or volunteer opportunities, especially with Youth and Young Adults within the church or other organizations; (3) possess strong abilities to provide training and demonstrate effective communication skills; and (4) maintain a working relationship with the Director of Lay Activities.' },
                                ].map(({ sec, title, body }) => (
                                    <div key={sec} className="mb-6">
                                        <h3 className="text-xl font-semibold text-[#0B214A] mb-2">Section {sec}: {title}</h3>
                                        <p className="text-gray-700 leading-relaxed">{body}</p>
                                    </div>
                                ))}
                            </section>

                            {/* ARTICLE IX */}
                            <section id="article9" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article IX – Executive Board</h2>
                                {[
                                    { sec: '1', text: 'There shall be an Executive Board of The Florida Conference Lay Organization, composed of the elected officers of the organization, the President of each District of the Annual Conference Lay Organizations, President Emeriti, and chairpersons of standing committees.' },
                                    { sec: '2', text: 'The Executive Board shall meet at least twice, annually, at the time and place designated by the President and members of the Executive Board.' },
                                    { sec: '3', text: 'Teleconference Meetings may be held to address specific matters of concern. Notice of the call with a proposed agenda must be issued to members of the Executive Board no later than three (3) days prior to the call. Vacancies of officers may not be filled via teleconference call.' },
                                    { sec: '4', text: 'The President of The Florida Conference Lay Organization shall preside over the meetings of the Executive Board, and the Recording Secretary shall serve as secretary of the Executive Board.' },
                                    { sec: '5', text: 'The Executive Board shall have the authority to carry on the work of The Florida Conference Lay Organization during the interim of the Conference Quarterly Meeting or the Annual Convention.' },
                                    { sec: '6', text: 'The Executive Board shall establish the rules and regulations by which it shall be governed, and shall have power over the supervision and direction of all affairs of the Organization during the interim of the Conference Quarterly Meeting or the Annual Convention, except that it shall not infringe upon any of the expressed constitutional provisions herein set forth. Further, The Florida Conference Lay Organization, in its Quarterly Meeting or Annual Convention, may nullify, abrogate, or rescind any action of the Executive Board.' },
                                    { sec: '7', text: 'The Executive Board shall have such other authority as may be necessary to carry out the general purposes and intent of this Constitution.' },
                                    { sec: '8', text: 'The Executive Board may establish an Advisory Council to act in a purely advisory capacity. The Advisory Council may consist of past presidents of The Florida Conference Lay Organization and such other distinguished lay members as the President may designate. The Advisory Council shall not exceed five (5) persons.' },
                                ].map(({ sec, text }) => (
                                    <div key={sec} className="mb-6">
                                        <h3 className="text-xl font-semibold text-[#0B214A] mb-2">Section {sec}</h3>
                                        <p className="text-gray-700 leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </section>

                            {/* ARTICLE X */}
                            <section id="article10" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article X – Meetings</h2>
                                {[
                                    { sec: '1', text: 'The Florida Conference Lay Organization shall meet quarterly in its regular session.' },
                                    { sec: '2', text: 'The 1½ day Annual Session of The Florida Conference Lay Organization shall be held within the period of the months of March, April or May, with the Opening Worship Service being held on a Friday. The first business session shall be held on Friday evening, prior to the Opening Worship. The site of the Annual meeting shall be rotated between the Districts of the Annual Conference.' },
                                    { sec: '3', text: 'The Conference President and/or a majority of the voting members of the Executive Board may call an emergency meeting of The Florida Conference Lay Organization when such a meeting is deemed necessary. The time, place, and object of such Special or Emergency Meeting shall be clearly set forth in the official call or notice. Only those matters expressly set out in the notice or call shall be deliberated upon; provided however, that no election of officers shall take place at a special or emergency meeting.' },
                                    { sec: '4', text: 'All delegates to the Conference Annual Convention must be elected at a regular or properly convened meeting. The names and addresses of all delegates must be submitted to the Conference Registrar on or before the opening worship service at the Annual Convention.' },
                                ].map(({ sec, text }) => (
                                    <div key={sec} className="mb-6">
                                        <h3 className="text-xl font-semibold text-[#0B214A] mb-2">Section {sec}</h3>
                                        <p className="text-gray-700 leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </section>

                            {/* ARTICLE XI */}
                            <section id="article11" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article XI – Voting Privileges</h2>
                                {[
                                    { sec: '1', text: 'Voting privileges in The Florida Conference Lay Organization shall be confined and restricted to persons set out under Article IV of this Constitution.' },
                                    { sec: '2', text: 'No person shall be entitled to more than one (1) vote on an issue or matter in The Florida Conference Lay Organization, and must be personally present to exercise such privilege. No proxy or absentee voting shall be permitted.' },
                                    { sec: '3', text: 'Unless otherwise indicated, the majority vote shall prevail in determining all matters.' },
                                ].map(({ sec, text }) => (
                                    <div key={sec} className="mb-6">
                                        <h3 className="text-xl font-semibold text-[#0B214A] mb-2">Section {sec}</h3>
                                        <p className="text-gray-700 leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </section>

                            {/* ARTICLE XII */}
                            <section id="article12" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article XII – Powers and Jurisdictions</h2>
                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    The Florida Conference Lay Organization shall exercise prudent and appropriate authority, power, and supervision over all Districts of the Annual Conference Lay Organizations established under the provisions of this Constitution.
                                </p>
                            </section>

                            {/* ARTICLE XIII */}
                            <section id="article13" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article XIII – Reserved and Implied Powers</h2>
                                {[
                                    { sec: '1', text: 'Each District of the Annual Conference and Station or Circuit Lay Organizations shall be vested with the full authority to make its own Constitution and By-Laws, Rules and Regulations, as may be deemed necessary for proper and orderly conduct of its affairs and for the governing of its officers and members. Each Division\'s Constitution shall conform to and harmonize with the Connectional Constitution and By-Laws. Said organizations shall not make Constitutions and By-Laws or Rules and Regulations which are in conflict with, or abridge any part of the Constitution and By-Laws of The Florida Conference Lay Organization or the template for subordinate divisions.' },
                                    { sec: '2', text: 'A copy of the Constitution and By-Laws of each District of the Annual Conference Lay Organizations must be filed with the Constitution and By-Laws Committee of The Florida Conference Lay Organization for examination and response.' },
                                    { sec: '3', text: 'Each District of the Annual Conference, Station or Circuit Lay Organizations shall have the following inserted in its Constitution and By-Laws: "This Organization shall be subject to and governed by the Constitution and By-Laws of The Florida Conference Lay Organization of the African Methodist Episcopal Church."' },
                                    { sec: '4', text: 'This organization and each of its Divisions shall at all times be governed by the Constitution and By-Laws of Connectional Lay Organization of the African Methodist Episcopal Church, The Eleventh Episcopal District Lay Organization of the African Methodist Episcopal Church, The Current Book of Discipline, Laws, Doctrines, and Tenets of the African Methodist Episcopal Church and Robert\'s Rules of Order, Newly Revised edition.' },
                                ].map(({ sec, text }) => (
                                    <div key={sec} className="mb-6">
                                        <h3 className="text-xl font-semibold text-[#0B214A] mb-2">Section {sec}</h3>
                                        <p className="text-gray-700 leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </section>

                            {/* ARTICLE XIV */}
                            <section id="article14" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article XIV – Committees</h2>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    To ensure successful and effective implementation of programs and projects of The Florida Conference Lay Organization, all Chairpersons shall be appointed by the President.
                                </p>
                                {[
                                    { sec: '1', text: 'Four (4) types of Committees shall exist in the Florida Conference Lay Organization: Standing, Special, Convention, and Ad Hoc Committees.' },
                                    { sec: '2', text: 'Standing Committees are appointed to implement specific goals, objectives, and programs vital to the functioning of the Florida Conference Lay Organization. Each standing committee shall have not fewer than four (4) nor more than eight (8) members appointed by the President and approved by the Executive Board, with at least one person from each Annual Conference Lay Organization and at least one (1) person between the ages of 18–35. The Standing Committees shall be: Budget and Stewardship, Constitution and By-Laws, Organizational and Officers Effectiveness, Scholarship and Awards, Legislation, AMEV-Alert, and other committees deemed necessary by the President and Executive Board.' },
                                    { sec: '3', text: 'Special Committees shall be: Nominating, Elections, Auditing, and other such committees appointed to perform a task that does not fall within the assigned function of a Standing Committee.' },
                                    { sec: '4', text: 'Convention Committees of the Florida Conference Lay Organization shall be assigned under the following Commissions: Statistics and Finance, Organization and Structure, Personnel and Procedure, and Program and Activities. The duties and responsibilities of the Commissions shall be included in the Convention guide.' },
                                    { sec: '5', text: 'The Credential Committee prepares and presents to the Florida Conference Lay Convention a certified list of registered officers and delegates that make up the voting strength of the convention.' },
                                    { sec: '6', text: 'The Rules Committee provides official guidelines of operating procedures specially required for operation of the convening Annual Convention.' },
                                    { sec: '7', text: 'The Budget and Stewardship Committee of the Florida Conference Lay Organization shall submit its final report to the regular session of the organization at the last business session of the Annual Convention.' },
                                    { sec: '8', text: 'The Budget and Stewardship Committee is composed of the Treasurer, Financial Secretary, and other members for a total of no more than six (6), appointed by the President. It shall be the duty of this committee to prepare a two (2) year budget, for approval and adoption by a majority vote at the 1½ day Annual Convention.' },
                                    { sec: '9', text: 'The Constitution and By-Laws Committee defines the primary characteristics of the organization and prescribes how the organization functions, including all rules that the organization considers so important that they cannot be changed without previous notice to the membership and a two-thirds (2/3) majority vote of the 1½ day Annual Convention.' },
                                    { sec: '10', text: 'The Organizational and Officers Effectiveness Committee shall report annually to the Executive Board. The committee will propose and present for the Executive Board the process and tools for the officer\'s evaluation and implement the process. The President has thirty (30) days after the close of the Annual Convention to appoint the Committee Members.' },
                                    { sec: '11', text: 'An Ad Hoc Committee is appointed as the need arises to carry out a specific task. It automatically ceases to exist on presentation of its final report to the body.' },
                                ].map(({ sec, text }) => (
                                    <div key={sec} className="mb-6">
                                        <h3 className="text-xl font-semibold text-[#0B214A] mb-2">Section {sec}</h3>
                                        <p className="text-gray-700 leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </section>

                            {/* ARTICLE XV */}
                            <section id="article15" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article XV – Subordinate Bodies</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Districts of the Annual Conference Lay Organizations</h3>
                                <p className="text-gray-700 leading-relaxed mb-3">The Districts of the Annual Conference Lay Organizations shall be composed of:</p>
                                <ol className="list-[lower-alpha] list-outside ml-6 space-y-2 text-gray-700 mb-6">
                                    <li className="leading-relaxed">All elected officers.</li>
                                    <li className="leading-relaxed">The President and six (6) elected delegates from each organized Station or Circuit Lay Organization, at least one of whom shall be a young adult, ages 18–35.</li>
                                    <li className="leading-relaxed">Any elected officers of The Connectional Lay Organization, the Eleventh Episcopal District Lay Organization, or the Florida Conference Lay Organization who are members of an organized Station or Circuit Lay Organization in the District of the Annual Conference.</li>
                                    <li className="leading-relaxed">This organization is amenable to the Annual Conference Lay Organization and must report to the Annual Conference Lay Organization at least quarterly.</li>
                                </ol>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Station or Circuit Lay Organization</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The pastor of each Station or Circuit shall, within thirty (30) days after the Annual Conference, call a meeting of the members of the Charge for the purpose of organizing a Lay Organization where none exists. The Station or Circuit Lay Organization shall be composed of all members of said Station or Circuit who desire to join. The President of the Lay Organization, or a duly elected representative of the local church, becomes a member of the Official Board by virtue of his/her office.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    The officers of a Station or Circuit Lay Organization shall be those specified in Article V, Section 1 of this Constitution. The Station or Circuit Lay Organization shall fix the time for regular meetings, which should not be fewer than <strong>eleven (11) times per year</strong>.
                                </p>
                            </section>

                            {/* ARTICLE XVI */}
                            <section id="article16" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Article XVI – Amendments</h2>
                                <p className="text-gray-700 leading-relaxed">
                                    Amendments to the Constitution and By-Laws of The Florida Conference Lay Organization may be made by filing a copy of the proposed amendment with the President, Secretary and Constitution and By-Laws Committee Chair. The Constitution and By-Laws Committee shall ensure that copies of the proposed changes are sent to each District of the Annual Conference President at least <strong>thirty (30) days</strong> prior to the meeting of the 1½ day Annual Convention. A <strong>two-thirds (2/3) vote</strong> of the members present and eligible to vote at the Conference Convention shall be required to effect an amendment. Amendments will take effect at the close of the Conference Convention ratifying the Amendments.
                                </p>
                            </section>

                            {/* BY-LAWS */}
                            <section id="bylaws" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">By-Laws of The Florida Conference Lay Organization</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 1: Order of Business</h3>
                                <ol className="list-[lower-alpha] list-outside ml-6 space-y-1 text-gray-700 mb-6">
                                    <li>Devotion</li>
                                    <li>Bible Study</li>
                                    <li>Roll Call of Officers</li>
                                    <li>Report of Credentials Committee</li>
                                    <li>Registration of Delegates</li>
                                    <li>Reading of Minutes of the Executive Board</li>
                                    <li>President's Message</li>
                                    <li>Reports of Officers</li>
                                    <li>Reports of District Presidents</li>
                                    <li>Reading of Committee Reports</li>
                                    <li>Unfinished Business</li>
                                    <li>New Business</li>
                                    <li>Report of Committees</li>
                                    <li>Correspondence</li>
                                    <li>Memorial Service</li>
                                    <li>Installation of Officers</li>
                                    <li>Adjournment</li>
                                </ol>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 2: Quorum</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    A majority of delegates present from each District of the Annual Conference Lay Organization with voting delegations at the Conference Convention shall constitute a quorum for the transaction of all business.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 3</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The members shall conform to all the rules and regulations of this organization; any member(s) guilty of an infraction or violation of the rules, or for conduct or decorum unbecoming a member, may be removed from membership herein.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 4</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The order of business herein before outlined may be changed by a two-thirds (2/3) majority vote of the delegates present at the Quarterly Meeting or the Annual Convention.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 5</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    All reports of the Districts of the Annual Conference Presidents and other officers shall be in writing and submitted in triplicate copies — one to be left with the President of the organization, one to be left with the Secretary of the organization, and one to be retained by the officer making the report.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 6</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Any officer failing to perform his or her official duties shall be accountable to the Executive Board.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 7</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    No officer or any committee shall incur any obligation which shall be binding, unless such action was authorized in its inception, or subsequently ratified and approved by the organization.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 8</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    The President shall be authorized to appoint and deputize, with sufficient power and authority, as many Marshals as may be deemed necessary to maintain order and decorum in the meeting. It shall be the duty of the Marshals to maintain strict order, see that only members are seated within established bounds of the meeting, and perform such other duties as may be assigned to them by the President.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 9</h3>
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    Any provision or condition not expressly covered in the Constitution and By-Laws of this Organization shall be interpreted and construed in keeping with the long established policy, customs, tenets, and traditions of the African Methodist Episcopal Church, The Book of Discipline of the African Methodist Episcopal Church, and Roberts Rules of Order Newly Revised edition.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Section 10</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Upon being identified and honored as an Emeritus President, all persons holding the designation shall be a perpetual member of the Lay Organization he/she has served honorably.
                                </p>
                            </section>

                            {/* COLORS, HYMN, BENEDICTION */}
                            <section id="colors" className="mb-12">
                                <h2 className="text-3xl font-bold text-[#0B214A] mb-4">Colors, Hymn & Benediction</h2>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">Official Colors</h3>
                                <p className="text-gray-700 leading-relaxed mb-8">
                                    The official colors of The Florida Conference Lay Organization are: <strong>Royal Blue and White</strong> or <strong>Navy Blue and White</strong>.
                                </p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">The Lay Hymn</h3>
                                <div className="text-gray-700 leading-relaxed italic space-y-4 mb-2 pl-4 border-l-4 border-[#0B214A]/20">
                                    <p>Laymen now have thus assembled, In Thy blessed name O God.<br />Guide us in our true endeavor light the pathway that we trod;<br />Give us strength to ever labor for Thy cause,<br />Give us strength to ever labor for Thy cause.</p>
                                    <p>We are banded one in union, To fulfill Thy just command.<br />May we be Thy true disciples, Holding to Thy mighty hand;<br />Give us blessings from the fountain of Thy love,<br />Give us blessings from the fountain of Thy love.</p>
                                    <p>As we walk this Christian journey, Let us keep our armor bright.<br />Let our works be pure and holy That we stand within Thy sight;<br />Laymen soldiers, strong in unity and love,<br />Laymen soldiers, strong in unity and love.</p>
                                    <p>May we stand before Thine altar, pledging Lord to work for Thee.<br />In the vineyard, in the pastures Let us Lord Thy pilgrims be;<br />Let us lift the cross forever to the skies,<br />Let us lift the cross forever to the skies.</p>
                                </div>
                                <p className="text-sm text-gray-500 italic mb-8">Written by Frances A. Walston · Tune: (Zion) "Guide Me O Thou Great Jehovah"</p>

                                <h3 className="text-xl font-semibold text-[#0B214A] mb-3">The Lay Benediction</h3>
                                <p className="text-gray-700 leading-relaxed italic pl-4 border-l-4 border-[#0B214A]/20">
                                    "May God bless us with the true spirit of Christianity. That we may live together, not as man over man, but as lay persons working with God. Amen."
                                </p>
                            </section>

                            {/* Footer */}
                            <div className="border-t border-gray-200 pt-8 mt-12">
                                <p className="text-sm text-gray-600 italic">
                                    Amended: April 29, 2023<br />
                                    Committee Chair: Sister Cassandra Jenkins<br />
                                    Conference President: Brother Donald L. Russell<br />
                                    Florida Conference Lay Organization · African Methodist Episcopal Church
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}