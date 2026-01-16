'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

const signs = [
    { name: 'Aries', date: 'Mar 21 - Apr 19', icon: '♈' },
    { name: 'Taurus', date: 'Apr 20 - May 20', icon: '♉' },
    { name: 'Gemini', date: 'May 21 - Jun 20', icon: '♊' },
    { name: 'Cancer', date: 'Jun 21 - Jul 22', icon: '♋' },
    { name: 'Leo', date: 'Jul 23 - Aug 22', icon: '♌' },
    { name: 'Virgo', date: 'Aug 23 - Sep 22', icon: '♍' },
    { name: 'Libra', date: 'Sep 23 - Oct 22', icon: '♎' },
    { name: 'Scorpio', date: 'Oct 23 - Nov 21', icon: '♏' },
    { name: 'Sagittarius', date: 'Nov 22 - Dec 21', icon: '♐' },
    { name: 'Capricorn', date: 'Dec 22 - Jan 19', icon: '♑' },
    { name: 'Aquarius', date: 'Jan 20 - Feb 18', icon: '♒' },
    { name: 'Pisces', date: 'Feb 19 - Mar 20', icon: '♓' },
];

const DailyHoroscope = () => {
    return (
        <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Today&apos;s Astrology Prediction
                        </h2>
                        <p className="text-gray-600 mt-2">
                            Get your free daily horoscope and astrology insights.
                        </p>
                    </div>
                    <button className="hidden md:flex items-center text-astro-orange font-medium hover:underline">
                        View All <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                </div>

                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {signs.map((sign) => (
                        <div
                            key={sign.name}
                            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-astro-yellow cursor-pointer transition-all flex flex-col items-center text-center group"
                        >
                            <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center text-2xl mb-3 group-hover:bg-astro-yellow group-hover:text-black transition-colors">
                                {sign.icon}
                            </div>
                            <h3 className="font-bold text-gray-800">{sign.name}</h3>
                            <p className="text-[10px] text-gray-500 mt-1">{sign.date}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DailyHoroscope;
