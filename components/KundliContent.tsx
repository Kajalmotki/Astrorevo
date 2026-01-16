'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-100 last:border-0">
            <button
                className="w-full flex justify-between items-center py-4 text-left focus:outline-none"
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

const KundliContent = () => {
    const faqs = [
        {
            question: "What is Kundli?",
            answer: "Kundli, also known as the birth chart or natal chart, is an astrological diagram representing the positions of the Sun, Moon, planets, and astrological aspects at the time of an individual's birth."
        },
        {
            question: "Why is Kundli matching important for marriage?",
            answer: "Kundli matching or Gun Milan is crucial in Vedic astrology to check the compatibility between two individuals before marriage to ensure a harmonious and prosperous married life."
        },
        {
            question: "Can I get a Kundli for free?",
            answer: "Yes, you can generate your detailed personalised Kundli for free on Astroyogi by entering your birth details like date, time, and place of birth."
        }
    ];

    return (
        <div className="space-y-8 mt-12">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">How it works</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                    The online Kundli software by Astroyogi prepares your detailed birth chart by using the exact time and place of your birth. The positioning of planets at that specific time influences your personality, career, relationships, and future.
                </p>
                <p className="text-gray-600 leading-relaxed">
                    Our free astrology software provides an in-depth analysis of your horoscope, including various charts like Lagna, Navamsa, and Moon chart, along with detailed predictions and remedies.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
                <div>
                    {faqs.map((faq, index) => (
                        <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default KundliContent;
