'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
    Mail,
    MapPin,
    ChevronRight,
    Send,
    CheckCircle,
    Video,
    Copy,
    Check,
    FileText,
    Calendar,
    BookOpen,
} from 'lucide-react';

const CONTACT_EMAIL = 'Floridaconferencelayorg@gmail.com';
const ZOOM_MEETING_ID = '744 813 9338';
const ZOOM_LINK = `https://us05web.zoom.us/j/${ZOOM_MEETING_ID.replace(/\s/g, '')}`;

const contactInfo = [
    {
        icon: Mail,
        label: 'Email',
        value: CONTACT_EMAIL,
        href: `mailto:${CONTACT_EMAIL}`,
    },
    {
        icon: MapPin,
        label: 'Mailing Address',
        value: 'Post Office Box 16532\nTallahassee, Florida 32317',
        href: null,
    },
    {
        icon: Video,
        label: 'Zoom — Quarterly Meetings',
        value: `Meeting ID: ${ZOOM_MEETING_ID}`,
        href: ZOOM_LINK,
    },
];

const departments = [
    { label: 'General Inquiry', value: 'general' },
    { label: 'Event Information', value: 'events' },
    { label: 'Membership', value: 'membership' },
    { label: 'Donations & Giving', value: 'donations' },
    { label: 'Documentation Request', value: 'documents' },
    { label: 'Churches Directory', value: 'churches' },
    { label: 'Scholarships', value: 'scholarships' },
    { label: 'Media & Press', value: 'media' },
];

const documents = [
    {
        icon: BookOpen,
        title: 'FCLO Constitution & Bylaws',
        description: 'The governing document of the Florida Conference Lay Organization.',
        href: '/documentation',
    },
    {
        icon: FileText,
        title: 'Lay Benevolence Policy',
        description: 'Guidelines and policies for lay benevolence support.',
        href: '/documentation',
    },
    {
        icon: FileText,
        title: 'History of the FCLO',
        description: 'A historical record of the Florida Conference Lay Organization.',
        href: '/documentation',
    },
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        department: 'general',
        subject: '',
        message: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [copiedId, setCopiedId] = useState(false);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required.';
        if (!formData.email.trim()) newErrors.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
            newErrors.email = 'Please enter a valid email address.';
        if (!formData.message.trim()) newErrors.message = 'Message is required.';
        return newErrors;
    };

    // mailto: approach — works on Amplify Standard with zero backend
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});

        const subject = encodeURIComponent(
            formData.subject || `[${departments.find(d => d.value === formData.department)?.label}] Message from ${formData.name}`
        );
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\nRegarding: ${departments.find(d => d.value === formData.department)?.label}\n\n${formData.message}`
        );

        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const handleCopyId = () => {
        navigator.clipboard.writeText(ZOOM_MEETING_ID);
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 2500);
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-white">Contact</span>
                    </div>
                    <h1 className="text-5xl mb-5">Contact Us</h1>
                    <p className="text-xl text-gray-200 max-w-2xl leading-relaxed">
                        We'd love to hear from you. Reach out with questions, prayer requests, event inquiries,
                        or to learn more about getting involved.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-6 py-16">
                {/*<div className="grid lg:grid-cols-3 gap-12">*/}
                <div className="max-w-2xl mx-auto">

                    {/* Left Column */}
                    <div className="lg:col-span-1 space-y-10">

                        {/* Contact Details */}
                        <div>
                            <h2 className="text-2xl font-semibold text-[#0B214A] mb-6">Get in Touch</h2>
                            <div className="space-y-5">
                                {contactInfo.map((item, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-11 h-11 rounded-xl bg-[#0B214A]/10 flex items-center justify-center flex-shrink-0">
                                            <item.icon className="w-5 h-5 text-[#0B214A]" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                                                {item.label}
                                            </p>
                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    target={item.href.startsWith('http') ? '_blank' : undefined}
                                                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                                    className="text-[#0B214A] hover:underline text-sm leading-relaxed break-all"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                                                    {item.value}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Zoom Card */}
                        <div className="bg-[#0B214A] rounded-2xl p-6 text-white">
                            <div className="flex items-center gap-3 mb-4">
                                <Video className="w-6 h-6 text-[#C9A227]" />
                                <h3 className="font-bold text-lg">Quarterly Zoom Meetings</h3>
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed mb-5">
                                Our quarterly lay meetings are hosted on Zoom. All members are welcome. Join using
                                the meeting ID below or click the link to open Zoom directly.
                            </p>

                            {/* Meeting ID copy row */}
                            <div className="bg-white/10 rounded-xl px-4 py-3 flex items-center gap-3 mb-4">
                <span className="text-white font-mono font-bold tracking-widest flex-1">
                  {ZOOM_MEETING_ID}
                </span>
                                <button
                                    onClick={handleCopyId}
                                    className="flex items-center gap-1.5 text-xs font-medium text-[#C9A227] hover:text-white transition-colors flex-shrink-0"
                                    aria-label="Copy Meeting ID"
                                >
                                    {copiedId
                                        ? <><Check className="w-3.5 h-3.5" /> Copied</>
                                        : <><Copy className="w-3.5 h-3.5" /> Copy ID</>
                                    }
                                </button>
                            </div>

                            <a
                                href={ZOOM_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 w-full bg-[#C9A227] text-[#0B214A] font-semibold py-3 rounded-xl hover:bg-[#d4b03a] transition-colors text-sm"
                            >
                                <Video className="w-4 h-4" />
                                Join Zoom Meeting
                            </a>

                            <p className="text-gray-400 text-xs mt-3 text-center">
                                Meeting schedule announced via email. Check upcoming events for dates.
                            </p>
                        </div>

                        {/* Documents */}
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                                Key Documents
                            </h3>
                            <div className="space-y-3">
                                {documents.map((doc, i) => (
                                    <Link
                                        key={i}
                                        href={doc.href}
                                        className="flex items-start gap-3 p-4 bg-[#F5F5F5] rounded-xl hover:bg-[#0B214A]/5 transition-colors group"
                                    >
                                        <doc.icon className="w-5 h-5 text-[#0B214A] flex-shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-sm font-semibold text-[#0B214A] group-hover:underline">
                                                {doc.title}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-0.5">{doc.description}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column – Contact Form */}
                    {/*<div className="lg:col-span-2">*/}
                    {/*    <div>*/}
                    {/*        <h2 className="text-2xl font-semibold text-[#0B214A] mb-2">Send a Message</h2>*/}
                    {/*        <p className="text-gray-500 text-sm mb-8">*/}
                    {/*            Fill out the form below and click <strong>Send Message</strong> — your mail app will*/}
                    {/*            open with everything pre-filled, ready to send directly to us.*/}
                    {/*        </p>*/}

                    {/*        <form onSubmit={handleSubmit} className="space-y-6">*/}
                    {/*            <div className="grid md:grid-cols-2 gap-6">*/}
                    {/*                <div>*/}
                    {/*                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">*/}
                    {/*                        Full Name <span className="text-red-500">*</span>*/}
                    {/*                    </label>*/}
                    {/*                    <input*/}
                    {/*                        id="name" name="name" type="text"*/}
                    {/*                        value={formData.name} onChange={handleChange}*/}
                    {/*                        placeholder="e.g. James Thompson"*/}
                    {/*                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors ${*/}
                    {/*                            errors.name ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-[#F5F5F5]'*/}
                    {/*                        }`}*/}
                    {/*                    />*/}
                    {/*                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}*/}
                    {/*                </div>*/}

                    {/*                <div>*/}
                    {/*                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">*/}
                    {/*                        Email Address <span className="text-red-500">*</span>*/}
                    {/*                    </label>*/}
                    {/*                    <input*/}
                    {/*                        id="email" name="email" type="email"*/}
                    {/*                        value={formData.email} onChange={handleChange}*/}
                    {/*                        placeholder="e.g. james@example.com"*/}
                    {/*                        className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors ${*/}
                    {/*                            errors.email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-[#F5F5F5]'*/}
                    {/*                        }`}*/}
                    {/*                    />*/}
                    {/*                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}*/}
                    {/*                </div>*/}
                    {/*            </div>*/}

                    {/*            <div className="grid md:grid-cols-2 gap-6">*/}
                    {/*                <div>*/}
                    {/*                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="phone">*/}
                    {/*                        Phone Number <span className="text-gray-400 font-normal">(Optional)</span>*/}
                    {/*                    </label>*/}
                    {/*                    <input*/}
                    {/*                        id="phone" name="phone" type="tel"*/}
                    {/*                        value={formData.phone} onChange={handleChange}*/}
                    {/*                        placeholder="e.g. (850) 555-0100"*/}
                    {/*                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors"*/}
                    {/*                    />*/}
                    {/*                </div>*/}

                    {/*                <div>*/}
                    {/*                    <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="department">*/}
                    {/*                        Regarding*/}
                    {/*                    </label>*/}
                    {/*                    <select*/}
                    {/*                        id="department" name="department"*/}
                    {/*                        value={formData.department} onChange={handleChange}*/}
                    {/*                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors"*/}
                    {/*                    >*/}
                    {/*                        {departments.map((dept) => (*/}
                    {/*                            <option key={dept.value} value={dept.value}>{dept.label}</option>*/}
                    {/*                        ))}*/}
                    {/*                    </select>*/}
                    {/*                </div>*/}
                    {/*            </div>*/}

                    {/*            <div>*/}
                    {/*                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="subject">*/}
                    {/*                    Subject*/}
                    {/*                </label>*/}
                    {/*                <input*/}
                    {/*                    id="subject" name="subject" type="text"*/}
                    {/*                    value={formData.subject} onChange={handleChange}*/}
                    {/*                    placeholder="Brief subject of your message"*/}
                    {/*                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F5F5F5] text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors"*/}
                    {/*                />*/}
                    {/*            </div>*/}

                    {/*            <div>*/}
                    {/*                <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="message">*/}
                    {/*                    Message <span className="text-red-500">*</span>*/}
                    {/*                </label>*/}
                    {/*                <textarea*/}
                    {/*                    id="message" name="message" rows={6}*/}
                    {/*                    value={formData.message} onChange={handleChange}*/}
                    {/*                    placeholder="Write your message here..."*/}
                    {/*                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#0B214A]/20 focus:border-[#0B214A] transition-colors resize-none ${*/}
                    {/*                        errors.message ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-[#F5F5F5]'*/}
                    {/*                    }`}*/}
                    {/*                />*/}
                    {/*                {errors.message && (*/}
                    {/*                    <p className="text-red-500 text-xs mt-1">{errors.message}</p>*/}
                    {/*                )}*/}
                    {/*            </div>*/}

                    {/*            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">*/}
                    {/*                <p className="text-gray-500 text-xs">*/}
                    {/*                    <span className="text-red-500">*</span> Required fields. Clicking Send Message*/}
                    {/*                    will open your email app with your message pre-filled.*/}
                    {/*                </p>*/}
                    {/*                <button*/}
                    {/*                    type="submit"*/}
                    {/*                    className="flex items-center gap-2.5 bg-[#0B214A] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#1a3a6b] transition-colors flex-shrink-0"*/}
                    {/*                >*/}
                    {/*                    <Send className="w-4 h-4" />*/}
                    {/*                    Send Message*/}
                    {/*                </button>*/}
                    {/*            </div>*/}

                    {/*            /!* Fallback direct email *!/*/}
                    {/*            <p className="text-xs text-gray-400 text-center">*/}
                    {/*                Prefer to email directly?{' '}*/}
                    {/*                <a*/}
                    {/*                    href={`mailto:${CONTACT_EMAIL}`}*/}
                    {/*                    className="text-[#0B214A] underline hover:text-[#C9A227]"*/}
                    {/*                >*/}
                    {/*                    {CONTACT_EMAIL}*/}
                    {/*                </a>*/}
                    {/*            </p>*/}
                    {/*        </form>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>
            </section>

            {/* Quick Links */}
            <section className="bg-[#F5F5F5] py-16">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-2xl font-semibold text-[#0B214A] mb-8 text-center">
                        Frequently Asked About
                    </h2>
                    <div className="grid md:grid-cols-3 gap-5">
                        {[
                            { title: 'Find a Church Near You', desc: 'Browse our directory of AME churches across North Florida.', href: '/churches', icon: MapPin },
                            { title: 'Upcoming Events', desc: 'View our event calendar and register for upcoming conferences and gatherings.', href: '/events', icon: Calendar },
                            { title: 'Download Documents', desc: 'Access the FCLO Constitution, Benevolence Policy, and organizational history.', href: '/documentation', icon: FileText },
                        ].map((item, i) => (
                            <Link
                                key={i}
                                href={item.href}
                                className="group bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-md hover:border-[#0B214A]/20 transition-all"
                            >
                                <div className="w-10 h-10 rounded-xl bg-[#0B214A]/10 flex items-center justify-center mb-4">
                                    <item.icon className="w-5 h-5 text-[#0B214A]" />
                                </div>
                                <h3 className="font-semibold text-[#0B214A] mb-2 group-hover:underline">{item.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-3">{item.desc}</p>
                                <span className="text-[#0B214A] text-sm font-medium flex items-center gap-1">
                  Learn More <ChevronRight className="w-4 h-4" />
                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}