"use client";

import React from 'react';
import { ArrowRight, Info, FileText, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

type Page = 'home' | 'officers' | 'events' | 'resources' | 'about' | 'our-church' | 'budget' | 'donate';

interface HeroProps {
    onNavigate: (page: Page) => void;
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut" as const,  // 👈 add "as const"
        },
    },
};
export function Hero({ onNavigate }: HeroProps) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 }
        }
    };


    return (
        <section className="bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 py-16 lg:py-28">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                    {/* Left: Animated Text Content (Span 7 cols for better text pacing) */}
                    <motion.div
                        className="space-y-8 lg:col-span-7"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <div className="space-y-4">
                            <motion.div
                                variants={itemVariants}
                                className="inline-block bg-[#0B214A]/5 text-[#0B214A] px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-[#0B214A]/10"
                            >
                                11th Episcopal District
                            </motion.div>
                            <motion.h1
                                variants={itemVariants}
                                className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#0B214A] tracking-tight leading-tight"
                            >
                                Florida Conference <br />
                                <span className="text-[#0B214A]/80 font-sans font-light">Lay Organization</span>
                            </motion.h1>
                            <motion.p
                                variants={itemVariants}
                                className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl"
                            >
                                Empowering the laity to serve with purpose, faith, and dedication across the African Methodist Episcopal Church.
                            </motion.p>
                        </div>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => onNavigate('events')}
                                className="bg-[#0B214A] text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-[#0B214A]/90 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                            >
                                View Events
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => onNavigate('officers')}
                                className="bg-white text-[#0B214A] border border-[#0B214A]/30 px-8 py-3.5 rounded-xl font-semibold hover:bg-gray-50 hover:border-[#0B214A] transition-colors"
                            >
                                Meet Our Officers
                            </button>
                        </motion.div>

                        {/* Gray border with subtle Gold numbers as slight accent pops */}
                        <motion.div
                            variants={itemVariants}
                            className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100 max-w-md"
                        >
                            <div>
                                <div className="text-2xl sm:text-3xl font-bold text-[#0B214A]"><span className="text-[#D4AF37] font-light text-xl mr-0.5">▪</span>50+</div>
                                <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1 uppercase tracking-wider">Churches</div>
                            </div>
                            <div>
                                <div className="text-2xl sm:text-3xl font-bold text-[#0B214A]"><span className="text-[#D4AF37] font-light text-xl mr-0.5">▪</span>12</div>
                                <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1 uppercase tracking-wider">Events</div>
                            </div>
                            <div>
                                <div className="text-2xl sm:text-3xl font-bold text-[#0B214A]"><span className="text-[#D4AF37] font-light text-xl mr-0.5">▪</span>1k+</div>
                                <div className="text-xs sm:text-sm text-gray-500 font-medium mt-1 uppercase tracking-wider">Laity</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Traditional Layered Photo Frame & Vector Pattern (Span 5 cols) */}
                    <motion.div
                        className="relative h-[480px] hidden lg:block lg:col-span-5"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    >
                        {/* Background solid accent shield framing layout */}
                        <div className="absolute inset-y-4 right-4 left-12 bg-gradient-to-tr from-[#0B214A] to-[#1E3A8A] rounded-2xl shadow-xl overflow-hidden">
                            {/* Subtle Florida waterlines map overlay */}
                            <div className="absolute inset-0 opacity-5 mix-blend-overlay flex items-center justify-center">
                                <svg className="w-96 h-96 text-white fill-current" viewBox="0 0 200 200">
                                    <path d="M150,20 L160,30 L155,50 L165,60 L160,80 L170,100 L175,130 L170,160 L160,180 L140,190 L120,185 L100,175 L80,165 L70,150 L60,130 L55,110 L50,90 L55,70 L65,50 L80,35 L100,25 L120,20 L150,20 Z" />
                                </svg>
                            </div>
                            <div className="absolute bottom-4 left-4 right-4 text-white/40 text-[10px] tracking-widest uppercase font-mono">
                                Florida Panhandle Region
                            </div>
                        </div>

                        {/* Foreground card showing beautiful classic white AME structure */}
                        <div className="absolute inset-y-12 left-0 right-12 bg-white p-3 rounded-2xl shadow-2xl border border-gray-100 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                            <div className="relative w-full h-full rounded-xl overflow-hidden bg-gray-100 group">
                                <img
                                    src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcQUgv5HIECy4C74v-gBtLV-elnMMfeV7DTsWA0B8vgEdP2EQi3X6p8id4FjRL8-hKmyAKPdb8OSy-leL0s"
                                    alt="Historic architecture of the African Methodist Episcopal Church layout"
                                    className="w-full h-full object-cover grayscale opacity-90 group-hover:scale-105 transition-transform duration-700 mix-blend-luminosity"
                                />
                                {/* Thin overlay to cast a clean soft blue environment color tint over image */}
                                <div className="absolute inset-0 bg-[#0B214A]/10 mix-blend-multiply"></div>
                            </div>
                        </div>

                        {/* Tiny elegant gold cross anchor token to break depth */}
                        <div className="absolute top-8 left-8 w-10 h-10 bg-white border border-gray-100 rounded-xl shadow-lg flex items-center justify-center text-[#D4AF37]">
                            <div className="relative w-4 h-4">
                                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 bg-[#D4AF37] rounded-full"></div>
                                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-[#D4AF37] rounded-full"></div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>

            {/* Quick Access Quick Links */}
            <div className="max-w-7xl mx-auto px-6 pb-24">
                <div className="grid md:grid-cols-3 gap-6">
                    <button
                        onClick={() => onNavigate('about')}
                        className="bg-white border border-gray-100 rounded-xl p-8 hover:border-[#0B214A]/30 hover:shadow-xl transition-all group text-left shadow-sm"
                    >
                        <div className="w-11 h-11 bg-[#0B214A]/5 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                            <Info className="w-5 h-5 text-[#0B214A] group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-[#0B214A] font-bold mb-2 text-lg">About the AME Church</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">Learn about our rich history, foundations, and modern global mission.</p>
                    </button>

                    <button
                        onClick={() => onNavigate('resources')}
                        className="bg-white border border-gray-100 rounded-xl p-8 hover:border-[#0B214A]/30 hover:shadow-xl transition-all group text-left shadow-sm"
                    >
                        <div className="w-11 h-11 bg-[#0B214A]/5 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                            <FileText className="w-5 h-5 text-[#0B214A] group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-[#0B214A] font-bold mb-2 text-lg">Lay Constitution</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">Read and review our foundational bylaws and organizational framework.</p>
                    </button>

                    <button
                        onClick={() => onNavigate('our-church')}
                        className="bg-white border border-gray-100 rounded-xl p-8 hover:border-[#0B214A]/30 hover:shadow-xl transition-all group text-left shadow-sm"
                    >
                        <div className="w-11 h-11 bg-[#0B214A]/5 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#0B214A] transition-colors">
                            <MapPin className="w-5 h-5 text-[#0B214A] group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="text-[#0B214A] font-bold mb-2 text-lg">Find a Church</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">Locate and connect with physical AME congregations across Florida.</p>
                    </button>
                </div>
            </div>
        </section>
    );
}