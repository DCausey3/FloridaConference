"use client";

import React from 'react';
import { ArrowRight, Info, FileText, Users } from 'lucide-react';
import { motion, Variants,easeOut } from "framer-motion";

type Page = 'home' | 'officers' | 'events' | 'resources' | 'about' | 'our-church' | 'budget' | 'donate' | 'churches';

interface HeroProps {
    onNavigate: (page: Page) => void;
    part?: 'all' | 'banner' | 'links';
}

const wordVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 24,
    },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
            delay: i * 0.12,
        },
    }),
};

const fadeUp = (delay = 0): Variants => ({
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: easeOut,
            delay,
        },
    },
});

export function Hero({ onNavigate, part = 'all' }: HeroProps) {
    return (
        <section className={part === 'banner' ? 'h-full overflow-hidden' : 'overflow-hidden'}>
            {/* ── Dark Navy Hero ── */}
            {part !== 'links' && (
            <div
                className={part === 'banner' ? 'relative h-full' : 'relative'}
                style={{
                    background: '#0B214A',
                    backgroundImage: `
                        radial-gradient(circle at 20% 80%, rgba(200,165,80,0.12) 0%, transparent 50%),
                        radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 0%, transparent 40%)
                    `,
                }}
            >
                {/* Grid texture */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        backgroundImage: `
                            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
                        `,
                        backgroundSize: '48px 48px',
                    }}
                />

                <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 lg:py-24">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                        {/* Left: Text */}
                        <div className="space-y-6">
                            <motion.div
                                variants={fadeUp(0.1)}
                                initial="hidden"
                                animate="visible"
                                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider"
                                style={{
                                    background: 'rgba(200,165,80,0.15)',
                                    border: '1px solid rgba(200,165,80,0.35)',
                                    color: '#C8A550',
                                }}
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C8A550]" />
                                11th Episcopal District
                            </motion.div>

                            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-bold text-white">
                                {['Florida', 'Conference'].map((word, i) => (
                                    <motion.span
                                        key={word}
                                        custom={i}
                                        variants={wordVariants}
                                        initial="hidden"
                                        animate="visible"
                                        className="inline-block mr-3"
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                                <span className="block mt-1">
                                    {['Lay', 'Organization'].map((word, i) => (
                                        <motion.span
                                            key={word}
                                            custom={i + 2}
                                            variants={wordVariants}
                                            initial="hidden"
                                            animate="visible"
                                            className="inline-block mr-3 font-sans font-light text-3xl sm:text-4xl"
                                            style={{ color: 'rgba(255,255,255,0.55)' }}
                                        >
                                            {word}
                                        </motion.span>
                                    ))}
                                </span>
                            </h1>

                            <motion.p
                                variants={fadeUp(0.9)}
                                initial="hidden"
                                animate="visible"
                                className="text-base sm:text-lg leading-relaxed max-w-md"
                                style={{ color: 'rgba(255,255,255,0.6)' }}
                            >
                                Empowering the laity to serve with purpose, faith, and dedication across the African Methodist Episcopal Churches of Florida.
                            </motion.p>

                            <motion.div
                                variants={fadeUp(1.1)}
                                initial="hidden"
                                animate="visible"
                                className="flex flex-col sm:flex-row gap-3"
                            >
                                <button
                                    onClick={() => onNavigate('churches')}
                                    className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 group"
                                    style={{ background: '#C8A550', color: '#0B214A' }}
                                >
                                    Find a Church
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button
                                    onClick={() => onNavigate('events')}
                                    className="px-7 py-3.5 rounded-xl font-medium text-sm transition-all"
                                    style={{
                                        background: 'rgba(255,255,255,0.07)',
                                        border: '1px solid rgba(255,255,255,0.15)',
                                        color: 'rgba(255,255,255,0.85)',
                                    }}
                                >
                                    Upcoming Events
                                </button>
                            </motion.div>
                        </div>

                        {/* Right: Typographic Statement */}
                        <motion.div
                            variants={fadeUp(0.4)}
                            initial="hidden"
                            animate="visible"
                            className="flex flex-col items-end select-none"
                        >
                            {(['FAITH', 'SERVICE', 'UNITY'] as const).map((word, i) => (
                                <span
                                    key={word}
                                    className="font-serif font-black leading-[0.88] tracking-tight"
                                    style={{
                                        fontSize: 'clamp(56px, 8vw, 84px)',
                                        color: 'transparent',
                                        WebkitTextStroke: i === 1
                                            ? '1px rgba(200,165,80,0.4)'
                                            : '1px rgba(255,255,255,0.13)',
                                    }}
                                >
                                    {word}
                                </span>
                            ))}

                            <div
                                className="w-full my-4"
                                style={{
                                    height: '1px',
                                    background: 'linear-gradient(90deg, transparent, rgba(200,165,80,0.4), transparent)',
                                }}
                            />

                            <div className="flex gap-8">
                                {[['20+', 'Churches'], ['1816', 'Founded']].map(([num, label]) => (
                                    <div key={label} className="text-right">
                                        <div className="font-serif text-3xl font-bold" style={{ color: '#C8A550' }}>{num}</div>
                                        <div className="text-xs uppercase tracking-widest mt-1" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
            )}

            {/* ── Quick Links ── */}
            {part !== 'banner' && (
            <div className="bg-[#f9f7f3] px-6 py-10">
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5">
                    {[
                        {
                            page: 'about' as Page,
                            icon: <Info className="w-5 h-5" />,
                            title: 'About the AME Church',
                            desc: 'Our rich history, foundations, and modern global mission.',
                        },
                        {
                            page: 'resources' as Page,
                            icon: <FileText className="w-5 h-5" />,
                            title: 'Lay Constitution',
                            desc: 'Read our foundational bylaws and organizational framework.',
                        },
                        {
                            page: 'officers' as Page,
                            icon: <Users className="w-5 h-5" />,
                            title: 'Officers & Leadership',
                            desc: 'Meet the elected officers serving our conference this term.',
                        },
                    ].map(({ page, icon, title, desc }, i) => (
                        <motion.button
                            key={page}
                            variants={fadeUp(1.3 + i * 0.15)}
                            initial="hidden"
                            animate="visible"
                            onClick={() => onNavigate(page)}
                            className="bg-white border border-gray-100 rounded-2xl p-7 hover:border-[#0B214A]/30 hover:shadow-xl transition-all group text-left shadow-sm"
                        >
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors"
                                 style={{ background: 'rgba(11,33,74,0.06)' }}
                            >
                                <span className="text-[#0B214A] group-hover:text-white transition-colors">{icon}</span>
                            </div>
                            <h3 className="text-[#0B214A] font-bold mb-1.5 text-base">{title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                        </motion.button>
                    ))}
                </div>
            </div>
            )}
        </section>
    );
}