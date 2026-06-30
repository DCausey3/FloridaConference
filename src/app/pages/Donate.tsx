'use client';
import { Heart, Mail, Church, HandHeart, DollarSign, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const purposes = [
    {
        icon: Heart,
        title: 'Events & Conferences',
        description: 'Support our annual conference and quarterly gatherings',
    },
    {
        icon: HandHeart,
        title: 'Community Outreach',
        description: 'Fund missions and service projects throughout Florida',
    },
    {
        icon: Church,
        title: 'General Operations',
        description: 'Support day-to-day operations and administration',
    },
];

const steps = [
    {
        step: '1',
        title: 'Open Zelle',
        description: 'Open your banks app or the Zelle app on your phone. Most major banks include Zelle built-in.',
    },
    {
        step: '2',
        title: 'Send to Email',
        description: 'Select "Send Money," then enter our Zelle email address: Flconflay@gmail.com',
    },
    {
        step: '3',
        title: 'Enter Amount',
        description: 'Type the amount you wish to donate and add a note with your name and donation purpose.',
    },
    {
        step: '4',
        title: 'Confirm & Send',
        description: 'Review and confirm the transfer. Your gift goes directly to the Florida Conference Lay Organization.',
    },
];

export default function Donate() {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText('Flconflay@gmail.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <div className="min-h-screen bg-[#F5F5F5]">

            {/* Header */}
            <section className="bg-[#0B214A] text-white py-20">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="flex items-center gap-4 mb-4">
                        <Heart className="w-10 h-10 text-[#C9A227]" />
                        <h1 className="text-5xl font-bold">Support Our Mission</h1>
                    </div>
                    <p className="text-xl text-gray-200 max-w-2xl mt-2">
                        Your generous contribution helps us continue serving communities across North Florida.
                        We currently accept donations via Zelle — fast, free, and secure.
                    </p>
                </div>
            </section>

            {/* Zelle CTA */}
            <section className="max-w-5xl mx-auto px-6 py-16">
                <div className="bg-white rounded-3xl shadow-md overflow-hidden">
                    <div className="grid md:grid-cols-2">

                        {/* Left — Zelle info */}
                        <div className="p-10 flex flex-col justify-center">
                            <p className="uppercase tracking-[0.2em] text-[#C9A227] font-semibold text-sm mb-3">
                                Donate via Zelle
                            </p>
                            <h2 className="text-3xl font-bold text-[#0B214A] mb-4">
                                Send Your Gift Directly
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-8">
                                We use Zelle to receive donations — no processing fees, no third-party platform.
                                Your gift goes straight to the Florida Conference Lay Organization.
                            </p>

                            <div className="mb-6">
                                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                                    Zelle Email Address
                                </p>
                                <div className="flex items-center gap-3 bg-[#F5F5F5] rounded-2xl px-5 py-4">
                                    <Mail className="w-5 h-5 text-[#0B214A] flex-shrink-0" />
                                    <span className="text-[#0B214A] font-bold text-lg tracking-wide flex-1">
                    Flconflay@gmail.com
                  </span>
                                    <button
                                        onClick={handleCopy}
                                        className="flex items-center gap-1.5 text-sm font-medium text-[#0B214A] hover:text-[#C9A227] transition-colors"
                                        aria-label="Copy email address"
                                    >
                                        {copied
                                            ? <><Check className="w-4 h-4" /> Copied</>
                                            : <><Copy className="w-4 h-4" /> Copy</>
                                        }
                                    </button>
                                </div>
                            </div>

                            <p className="text-sm text-gray-500 leading-relaxed">
                                Please include your name and the purpose of your gift in the Zelle memo field so
                                we can acknowledge your contribution.
                            </p>
                        </div>

                        {/* Right — decorative panel */}
                        <div className="bg-[#0B214A] p-10 flex flex-col justify-center">
                            <Heart className="w-10 h-10 text-[#C9A227] mb-6" />
                            <h3 className="text-2xl font-bold text-white mb-4">Your Gift Makes a Difference</h3>
                            <div className="space-y-5">
                                {purposes.map((p, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-9 h-9 rounded-full bg-[#C9A227]/20 flex items-center justify-center flex-shrink-0">
                                            <p.icon className="w-4 h-4 text-[#C9A227]" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-white">{p.title}</p>
                                            <p className="text-sm text-gray-300 mt-0.5">{p.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* How to Donate Steps */}
            <section className="max-w-5xl mx-auto px-6 pb-16">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-[#0B214A]">How to Donate via Zelle</h2>
                    <p className="text-gray-600 mt-3 max-w-xl mx-auto">
                        Follow these simple steps — it only takes a minute.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {steps.map((s) => (
                        <div key={s.step} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <div className="w-10 h-10 rounded-full bg-[#0B214A] text-white font-bold flex items-center justify-center text-lg mb-4">
                                {s.step}
                            </div>
                            <h3 className="font-semibold text-[#0B214A] mb-2">{s.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Coming Soon + Other Ways */}
            <section className="max-w-5xl mx-auto px-6 pb-20">
                <div className="grid md:grid-cols-2 gap-6">

                    {/* Coming Soon */}
                    <div className="bg-[#0B214A] rounded-2xl p-8 text-white flex flex-col justify-between">
                        <div>
              <span className="inline-block bg-[#C9A227] text-[#0B214A] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Coming Soon
              </span>
                            <h3 className="text-xl font-bold mb-3">Online Registration Platform</h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                We are working to launch a dedicated online platform for event registration. Check back for updates — or follow our announcements to be the
                                first to know when it launches.
                            </p>
                        </div>
                    </div>

                    {/* Mail a Check */}
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-full bg-[#0B214A]/10 flex items-center justify-center mb-4">
                                <DollarSign className="w-6 h-6 text-[#0B214A]" />
                            </div>
                            <h3 className="text-xl font-bold text-[#0B214A] mb-3">Prefer to Mail a Check?</h3>
                            <p className="text-sm text-gray-600 leading-relaxed mb-4">
                                If you'd prefer to give by check, make checks payable to{' '}
                                <span className="font-semibold text-[#0B214A]">
                Florida Conference Lay Organization
            </span>{' '}
                                and mail to the address below.
                            </p>
                            <div className="bg-[#0B214A]/5 rounded-xl px-5 py-4 mb-4">
                                <p className="text-sm font-semibold text-[#0B214A]">Florida Conference Lay Organization</p>
                                <p className="text-sm text-gray-700">PO Box 16532</p>
                                <p className="text-sm text-gray-700">Tallahassee, FL 32317</p>
                            </div>
                            <p className="text-sm text-gray-500">
                                Include your name and donation purpose on the memo line.
                            </p>
                        </div>

                    </div>

                </div>
            </section>

        </div>
    );
}