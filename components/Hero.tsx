'use client';

import React from 'react';
import { MessageCircle, Phone, Star, Activity } from 'lucide-react';

const Hero = () => {
    return (
        <section className="bg-white pb-8">
            {/* Banner / Poster */}
            <div className="w-full bg-gradient-to-r from-yellow-50 to-orange-50 py-12 md:py-16 px-4">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-1/2 space-y-4 text-center md:text-left">
                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                            Single or committed in <span className="text-astro-orange">2026?</span>
                        </h1>
                        <p className="text-lg text-gray-600">
                            Get accurate predictions from India&apos;s best astrologers.
                        </p>
                        <div className="pt-4 flex justify-center md:justify-start">
                            <button className="bg-astro-yellow hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all animate-bounce-slow">
                                Chat Now - First Chat Free!
                            </button>
                        </div>
                    </div>
                    <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
                        {/* Placeholder for Hero Image */}
                        <div className="w-64 h-64 md:w-80 md:h-80 bg-orange-100 rounded-none flex items-center justify-center border-4 border-white shadow-xl">
                            <span className="text-6xl">🔮</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions Bar */}
            <div className="container mx-auto px-4 -mt-8 relative z-10">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <ActionCard
                        icon={<Phone className="text-green-500 w-8 h-8" />}
                        title="Talk to Astrologer"
                        desc="Consult on Phone"
                    />
                    <ActionCard
                        icon={<MessageCircle className="text-blue-500 w-8 h-8" />}
                        title="Chat with Astrologer"
                        desc="Instant Chat"
                    />
                    <ActionCard
                        icon={<Star className="text-astro-yellow w-8 h-8" />}
                        title="Free Horoscope"
                        desc="Daily Predictions"
                    />
                    <ActionCard
                        icon={<Activity className="text-red-500 w-8 h-8" />}
                        title="Free Kundli"
                        desc="Match Making"
                    />
                </div>
            </div>
        </section>
    );
};

const ActionCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
    <div className="flex flex-col items-center justify-center p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors text-center">
        <div className="mb-3 p-3 bg-gray-50 rounded-full">{icon}</div>
        <h3 className="font-bold text-gray-800 text-sm md:text-base">{title}</h3>
        <p className="text-xs text-gray-500">{desc}</p>
    </div>
);

export default Hero;
