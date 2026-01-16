'use client';

import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Linkedin, Download } from 'lucide-react';

const Footer = () => {
    const footerLinks = {
        'Quick Links': ['About Us', 'Contact Us', 'Astrologer Login', 'Sitemap', 'Feedback'],
        'Horoscopes': ['Daily Horoscope', 'Weekly Horoscope', 'Monthly Horoscope', 'Yearly Horoscope 2026'],
        'Services': ['Tarot Reading', 'Numerology', 'Reiki Healing', 'Palm Reading', 'Feng Shui'],
        'Astrologers': ['Best Astrologers in Delhi', 'Best Astrologers in Mumbai', 'Best Astrologers in Bangalore']
    };

    return (
        <footer className="bg-astro-black text-gray-300 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-white font-bold mb-4">{category}</h4>
                            <ul className="space-y-2">
                                {links.map(link => (
                                    <li key={link}>
                                        <a href="#" className="text-sm hover:text-astro-yellow transition-colors">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div className="col-span-2 md:col-span-1">
                        <h4 className="text-white font-bold mb-4">Download App</h4>
                        <div className="flex flex-col space-y-3">
                            <button className="flex items-center bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded border border-gray-700">
                                <Download className="w-5 h-5 mr-2 text-astro-yellow" />
                                <div className="text-left">
                                    <div className="text-[10px] leading-tight">Get it on</div>
                                    <div className="text-sm font-bold text-white">Google Play</div>
                                </div>
                            </button>
                            <button className="flex items-center bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded border border-gray-700">
                                <Download className="w-5 h-5 mr-2 text-astro-yellow" />
                                <div className="text-left">
                                    <div className="text-[10px] leading-tight">Download on the</div>
                                    <div className="text-sm font-bold text-white">App Store</div>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-2xl font-bold text-white mr-1">Astro</span><span className="text-2xl font-bold text-astro-yellow">Yogi</span>
                        <p className="text-xs text-gray-500 mt-1">Copyright © 2026 Astroyogi. All rights reserved.</p>
                    </div>
                    <div className="flex space-x-4">
                        <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-500" />
                        <Twitter className="w-5 h-5 cursor-pointer hover:text-blue-400" />
                        <Instagram className="w-5 h-5 cursor-pointer hover:text-pink-500" />
                        <Youtube className="w-5 h-5 cursor-pointer hover:text-red-600" />
                        <Linkedin className="w-5 h-5 cursor-pointer hover:text-blue-700" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
