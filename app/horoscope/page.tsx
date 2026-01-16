'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ChevronDown, ChevronUp, Star, Sun, Moon, Calendar, Briefcase, Heart, Activity, DollarSign } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-100 last:border-0">
            <button
                className="w-full flex justify-between items-center py-4 text-left focus:outline-none hover:text-astro-orange transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="font-semibold text-gray-800">{question}</span>
                {isOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
            </button>
            {isOpen && (
                <div className="pb-4 text-gray-600 text-sm leading-relaxed">
                    {answer}
                </div>
            )}
        </div>
    );
};

export default function HoroscopePage() {
    const zodiacSigns = [
        { name: 'Aries', dates: '21 Mar - 19 Apr', icon: '♈' },
        { name: 'Taurus', dates: '20 Apr - 20 May', icon: '♉' },
        { name: 'Gemini', dates: '21 May - 20 Jun', icon: '♊' },
        { name: 'Cancer', dates: '21 Jun - 22 Jul', icon: '♋' },
        { name: 'Leo', dates: '23 Jul - 22 Aug', icon: '♌' },
        { name: 'Virgo', dates: '23 Aug - 22 Sep', icon: '♍' },
        { name: 'Libra', dates: '23 Sep - 22 Oct', icon: '♎' },
        { name: 'Scorpio', dates: '23 Oct - 21 Nov', icon: '♏' },
        { name: 'Sagittarius', dates: '22 Nov - 21 Dec', icon: '♐' },
        { name: 'Capricorn', dates: '22 Dec - 19 Jan', icon: '♑' },
        { name: 'Aquarius', dates: '20 Jan - 18 Feb', icon: '♒' },
        { name: 'Pisces', dates: '19 Feb - 20 Mar', icon: '♓' },
    ];

    const timeframes = ['Yesterday', 'Today', 'Tomorrow', 'Weekly', 'Monthly', 'Yearly'];
    const categories = [
        { name: 'Career', icon: <Briefcase className="w-5 h-5" /> },
        { name: 'Love', icon: <Heart className="w-5 h-5" /> },
        { name: 'Finance', icon: <DollarSign className="w-5 h-5" /> },
        { name: 'Health', icon: <Activity className="w-5 h-5" /> },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            {/* Breadcrumbs */}
            <div className="bg-white border-b border-gray-200">
                <div className="container mx-auto px-4 py-2 text-xs text-gray-500 flex items-center">
                    <Link href="/" className="hover:text-astro-orange">Home</Link>
                    <ChevronRight className="w-3 h-3 mx-1" />
                    <span className="text-gray-900 font-medium">Horoscopes</span>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">

                {/* Intro Section */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Horoscope</h1>
                    <p className="text-gray-600 leading-relaxed">
                        Horoscope is the best way to know what your stars foretell for you. It gives you guidance for your life, career, love, and finance. Astroyogi provides you with the most accurate daily, weekly, monthly, and yearly horoscopes.
                    </p>
                </div>

                {/* Zodiac Grid */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-12">
                    <h2 className="text-xl font-bold text-gray-800 mb-6 border-l-4 border-astro-yellow pl-3">
                        Select Your Zodiac Sign
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
                        {zodiacSigns.map((sign) => (
                            <div key={sign.name} className="flex flex-col items-center justify-center p-6 border border-gray-100 rounded-lg hover:shadow-md hover:border-astro-yellow cursor-pointer transition-all group bg-white">
                                <div className="w-14 h-14 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center text-3xl mb-3 group-hover:bg-astro-yellow group-hover:text-black transition-colors">
                                    {sign.icon}
                                </div>
                                <h3 className="font-bold text-gray-800 text-lg group-hover:text-astro-orange">{sign.name}</h3>
                                <p className="text-xs text-gray-500 mt-1">{sign.dates}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* More Horoscopes */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-12">
                    <h2 className="text-xl font-bold text-gray-800 mb-6 border-l-4 border-astro-yellow pl-3">
                        More Horoscopes for You
                    </h2>

                    {/* Categories */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {categories.map((cat) => (
                            <div key={cat.name} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-orange-50 cursor-pointer transition-colors">
                                <div className="text-astro-orange">{cat.icon}</div>
                                <span className="font-semibold text-gray-700">{cat.name} Horoscope</span>
                            </div>
                        ))}
                    </div>

                    {/* Timeframe Tabs */}
                    <div className="flex flex-wrap gap-3">
                        {timeframes.map((time) => (
                            <button key={time} className="px-6 py-2 rounded-full border border-gray-200 text-gray-700 font-medium hover:bg-astro-yellow hover:border-astro-yellow hover:text-black transition-all">
                                {time}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Informational Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Daily Planetary Movements */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                <Sun className="w-5 h-5 mr-2 text-astro-orange" />
                                Daily Planetary Movements
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                The movement of planets affects every zodiac sign differently. Today, the Moon is in Sagittarius, which might bring a sense of adventure and optimism to your day. Stay focused on your goals but don&apos;t forget to enjoy the journey.
                            </p>
                            <button className="text-astro-orange text-sm font-semibold hover:underline">Read More</button>
                        </div>

                        {/* What is Horoscope */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                <Star className="w-5 h-5 mr-2 text-astro-orange" />
                                What is a Horoscope?
                            </h3>
                            <div className="text-gray-600 text-sm space-y-4">
                                <p>
                                    A horoscope is an astrological chart or diagram representing the positions of the Sun, Moon, planets, astrological aspects and sensitive angles at the time of an event, such as the moment of a person&apos;s birth.
                                </p>
                                <p>
                                    In common usage, horoscope often refers to an astrologer&apos;s interpretation, usually based on a system of solar Sun sign astrology; based strictly on the position of the Sun at the time of birth, or on the calendar significance of an event.
                                </p>
                            </div>
                        </div>

                        {/* FAQ */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-800 mb-4">FAQ for Horoscopes</h3>
                            <div className="space-y-2">
                                <FAQItem
                                    question="How accurate are online horoscopes?"
                                    answer="Online horoscopes on reputable sites like Astroyogi are prepared by expert astrologers based on planetary movements. While general horoscopes cover a broad range, personalized charts offer higher accuracy."
                                />
                                <FAQItem
                                    question="What is the difference between Sun Sign and Moon Sign?"
                                    answer="Your Sun Sign describes your core personality and ego, while your Moon Sign represents your inner emotional self and subconscious reactions. Both are vital for a complete astrological profile."
                                />
                                <FAQItem
                                    question="Can horoscopes predict my future?"
                                    answer="Horoscopes analyze planetary influences to forecast trends and potential events in your life. They provide guidance on favorable times for actions rather than absolute rigid predictions."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Right Column */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-100 text-center">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                                <Calendar className="w-8 h-8 text-astro-orange" />
                            </div>
                            <h3 className="font-bold text-gray-800 mb-2">Speak to an Astrologer</h3>
                            <p className="text-xs text-gray-600 mb-4">Get personalized predictions for your life problems.</p>
                            <button className="w-full bg-astro-yellow hover:bg-yellow-500 text-black font-bold py-2 rounded shadow transition-colors">
                                Consult Now
                            </button>
                        </div>

                        {/* Featured Astrologer Placeholder */}
                        <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                            <div className="flex items-center space-x-4 mb-3">
                                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                                <div>
                                    <h4 className="font-bold text-sm">Acharya Vani</h4>
                                    <p className="text-xs text-gray-500">Vedic Astrology</p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-green-600 font-semibold">● Online</span>
                                <span className="font-bold">₹ 50/min</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <Footer />
        </div>
    );
}
