'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Bell } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Navigation items based on Astroyogi
    const navItems = [
        { name: 'Consult Now', href: '/consult-now' },
        { name: 'Horoscope', href: '/horoscope' },
        { name: 'Year 2026', href: '/year-2026', isNew: true },
        { name: 'Panchang', href: '/panchang' },
        { name: 'Kundli', href: '/kundli' },
        { name: 'Numerology', href: '/numerology' },
        { name: 'Tarot', href: '/tarot' },
        { name: 'Free Readings', href: '/free-readings' },
        { name: 'Yogi Live', href: '#', isWatch: true }, // Keeping as # for now as it wasn't specified to create a page
        { name: 'Blog', href: '/blog' },
        { name: 'Store', href: '/store' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
            {/* Top Bar (Optional/Hidden on mobile mostly) */}
            <div className="hidden md:flex justify-end items-center px-4 py-1 text-sm bg-gray-50 border-b border-gray-100 space-x-4">
                <div className="flex items-center space-x-1 cursor-pointer hover:text-astro-orange">
                    <span>English</span>
                    <ChevronDown className="w-4 h-4" />
                </div>
                <Bell className="w-4 h-4 cursor-pointer hover:text-astro-orange" />
                <button className="bg-astro-yellow hover:bg-yellow-500 text-black px-4 py-1 rounded font-medium text-xs transition-colors">
                    Sign In
                </button>
            </div>

            {/* Main Header */}
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* LOGO */}
                <div className="flex items-center">
                    <Link href="/" className="text-2xl font-bold tracking-tight">
                        <span className="text-black">Sidharth</span>
                        <span className="text-astro-yellow">Yogi</span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden xl:flex space-x-6 items-center">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-gray-700 hover:text-astro-orange font-medium text-sm flex items-center relative group"
                        >
                            {item.name}
                            {item.isNew && (
                                <span className="absolute -top-3 -right-2 bg-red-500 text-white text-[9px] px-1 rounded">
                                    NEW
                                </span>
                            )}
                            {item.isWatch && (
                                <span className="absolute -top-3 -right-2 bg-red-500 text-white text-[9px] px-1 rounded">
                                    WATCH
                                </span>
                            )}
                        </Link>
                    ))}
                </nav>

                {/* Mobile View: Hamburger & Sign In */}
                <div className="flex items-center space-x-4 xl:hidden">
                    <button className="bg-astro-yellow hover:bg-yellow-500 text-black px-3 py-1.5 rounded font-medium text-sm">
                        Sign In
                    </button>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-gray-700 hover:text-black focus:outline-none"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="xl:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="flex flex-col p-4 space-y-3">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-gray-700 hover:text-astro-orange font-medium py-2 border-b border-gray-50 flex justify-between"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <span>{item.name}</span>
                                {item.isNew && (
                                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded">NEW</span>
                                )}
                                {item.isWatch && (
                                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded">WATCH</span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
