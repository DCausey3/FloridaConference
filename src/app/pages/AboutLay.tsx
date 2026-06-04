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

const programs = [
  {
    icon: Target,
    title: 'Annual Lay Conference',
    description:
      'A yearly gathering of lay members from across the Florida Conference for worship, business sessions, and fellowship.',
    category: 'Conference',
  },
  {
    icon: BookOpen,
    title: 'Christian Education Workshops',
    description:
      'Quarterly training sessions covering Bible study leadership, church administration, and discipleship.',
    category: 'Education',
  },
  {
    icon: HandHeart,
    title: 'Community Outreach',
    description:
      'Organized service projects including food drives, health fairs, school supply distributions, and voter registration.',
    category: 'Outreach',
  },
  {
    icon: Award,
    title: 'Youth & Young Adult Ministry',
    description:
      'Programs specifically designed to engage youth and young adults in the life and leadership of the church.',
    category: 'Youth',
  },
  {
    icon: Lightbulb,
    title: 'Lay Leadership Development',
    description:
      'Mentoring and training programs to identify and cultivate the next generation of lay leaders.',
    category: 'Leadership',
  },
  {
    icon: Church,
    title: 'Churches Strengthening Initiative',
    description:
      'Targeted support for smaller congregations through resource sharing, capacity building, and collaborative ministry.',
    category: 'Support',
  },
];

const initiatives = [
  {
    title: 'Voter Registration & Civic Engagement',
    description:
      'Partnering with civic organizations to register voters, educate members on civic issues, and mobilize participation in local elections.',
  },
  {
    title: 'Scholarship Program',
    description:
      'Awarding annual scholarships to high school seniors and college students from AME congregations who demonstrate academic achievement and community service.',
  },
  {
    title: 'Food Security Partnerships',
    description:
      'Collaborating with local food banks and pantries to address food insecurity across our 10-county service area.',
  },
  {
    title: 'Back to School Drives',
    description:
      'Annual school supply collections and distributions benefiting students in under-resourced communities throughout North Florida.',
  },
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
            lead, and strengthen the AME Church throughout North Florida.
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
            The objectives and purpose of the Lay Organization are outlined in
            its Constitution and guide our work throughout the Florida Conference
            and the African Methodist Episcopal Church.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-[#0B214A] text-white rounded-3xl p-10">
            <Church className="w-12 h-12 text-[#C9A227] mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              Our Calling
            </h3>

            <p className="leading-relaxed text-gray-200">
              These objectives are best fulfilled when lay members understand
              the mission of the Church and actively connect that mission to
              the world around them. Through Christian witness, stewardship,
              education, and service, we seek to carry the Church into our
              communities, workplaces, schools, and every place where people gather.
            </p>

            <blockquote className="mt-8 border-l-4 border-[#C9A227] pl-4 italic text-gray-300">
              "The church is our community, our job, our school, and wherever
              we assemble, we carry the church with us."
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

                <p className="text-gray-700 leading-relaxed">
                  {objective}
                </p>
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
                  The Florida Conference Lay Organization specifically serves the 11th Episcopal
                  District, uniting lay members from 10 counties across North Florida — from
                  Escambia County to Madison County.
                </p>
                <p>
                  Through organized meetings, annual conferences, educational programs, and
                  community outreach, the Lay Organization ensures that every member has a voice
                  and a role in the church's mission.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: 'Founded', value: '1975' },
                { label: 'Counties Served', value: '10' },
                { label: 'Active Members', value: '500+' },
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

      {/* Programs & Ministries */}
      {/*<section className="bg-[#F5F5F5] py-20">*/}
      {/*  <div className="max-w-7xl mx-auto px-6">*/}
      {/*    <div className="text-center mb-14">*/}
      {/*      <h2 className="text-4xl text-[#0B214A] mb-4">Programs & Ministries</h2>*/}
      {/*      <p className="text-gray-600 max-w-2xl mx-auto">*/}
      {/*        Our programming reflects a holistic approach to ministry — spiritual formation,*/}
      {/*        education, and community service working together.*/}
      {/*      </p>*/}
      {/*    </div>*/}

      {/*    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">*/}
      {/*      {programs.map((program, i) => (*/}
      {/*        <div*/}
      {/*          key={i}*/}
      {/*          className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow border border-gray-100"*/}
      {/*        >*/}
      {/*          <span className="inline-block text-xs font-semibold text-[#0B214A] bg-[#0B214A]/10 px-3 py-1 rounded-full mb-4">*/}
      {/*            {program.category}*/}
      {/*          </span>*/}
      {/*          <div className="w-10 h-10 rounded-xl bg-[#0B214A]/10 flex items-center justify-center mb-4">*/}
      {/*            <program.icon className="w-5 h-5 text-[#0B214A]" />*/}
      {/*          </div>*/}
      {/*          <h3 className="font-semibold text-[#0B214A] mb-2">{program.title}</h3>*/}
      {/*          <p className="text-gray-600 text-sm leading-relaxed">{program.description}</p>*/}
      {/*        </div>*/}
      {/*      ))}*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/* Community Initiatives */}
      {/*<section className="max-w-7xl mx-auto px-6 py-20">*/}
      {/*  <div className="text-center mb-14">*/}
      {/*    <h2 className="text-4xl text-[#0B214A] mb-4">Community Initiatives</h2>*/}
      {/*    <p className="text-gray-600 max-w-2xl mx-auto">*/}
      {/*      Beyond the church walls, we engage our communities through tangible acts of justice,*/}
      {/*      service, and empowerment.*/}
      {/*    </p>*/}
      {/*  </div>*/}

      {/*  <div className="grid md:grid-cols-2 gap-6">*/}
      {/*    {initiatives.map((item, i) => (*/}
      {/*      <div*/}
      {/*        key={i}*/}
      {/*        className="flex items-start gap-5 bg-[#F5F5F5] rounded-2xl p-7"*/}
      {/*      >*/}
      {/*        <div className="w-10 h-10 rounded-full bg-[#0B214A] text-white flex items-center justify-center flex-shrink-0">*/}
      {/*          <HandHeart className="w-5 h-5" />*/}
      {/*        </div>*/}
      {/*        <div>*/}
      {/*          <h3 className="font-semibold text-[#0B214A] mb-2">{item.title}</h3>*/}
      {/*          <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>*/}
      {/*        </div>*/}
      {/*      </div>*/}
      {/*    ))}*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-[#0B214A] rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl mb-4">Be Part of the Mission</h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Every lay member has a role to play. Get involved with the Florida Conference Lay
            Organization today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {/*<Link*/}
            {/*  href="/get-involved"*/}
            {/*  className="bg-white text-[#0B214A] px-8 py-3.5 rounded-full font-semibold hover:bg-gray-100 transition-colors"*/}
            {/*>*/}
            {/*  Get Involved*/}
            {/*</Link>*/}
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
