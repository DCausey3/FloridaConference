'use client';
import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin } from 'lucide-react';
import { Button } from "./ui/button";
import Link from "next/link";
import Image from "next/image";

export function EventAnnouncementModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative flex flex-col w-full max-w-2xl overflow-hidden bg-white rounded-xl shadow-2xl">

                {/* Close Button */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full transition-colors shadow"
                >
                    <X size={20} className="text-gray-700" />
                </button>

                {/* Banner Image */}
                <div className="relative w-full aspect-[3/1]">
                    <Image
                        src="/161st-annual-conference-banner.png"
                        alt="Welcome to the 161st Florida Annual Conference — Ft. Walton Beach, Florida"
                        fill
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Details */}
                <div className="p-6 md:p-8">
                    <h2
                        className="text-xl md:text-2xl font-bold text-[#1B365D] mb-2"
                        style={{ fontFamily: 'Lora, serif' }}
                    >
                        Save the Date
                    </h2>
                    <p className="text-gray-600 mb-5 leading-relaxed">
                        The Florida Conference will gather for the 161st Florida Annual Conference
                        in Ft. Walton Beach, presided over by The Right Reverend Marvin C. Zanders, II,
                        with Mrs. Winifred Houston Zanders serving as Episcopal Supervisor. Mark your
                        calendar — more details to follow.
                    </p>

                    <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <Calendar size={18} className="text-[#D4AF37] shrink-0" />
                            <span>August 26–28, 2026</span>
                        </div>
                        <div className="flex items-start gap-3 text-sm text-gray-700">
                            <MapPin size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>Gregg Chapel AMEC — Ft. Walton Beach, Florida</span>
                        </div>
                    </div>

                    <Link href="/events">
                        <Button
                            variant="ghost"
                            className="w-full text-gray-500 hover:text-[#1B365D]"
                            onClick={() => setIsOpen(false)}
                        >
                            View Full Event List
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}