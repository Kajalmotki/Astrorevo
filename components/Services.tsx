'use client';

import React from 'react';
import { BookOpen, Map, Heart, Briefcase, GraduationCap, Globe } from 'lucide-react';

const Services = () => {
    const services = [
        { icon: <Heart className="w-8 h-8 text-red-500" />, title: "Love & Relationships", desc: "Find your soulmate" },
        { icon: <Briefcase className="w-8 h-8 text-blue-500" />, title: "Career & Job", desc: "Growth & opportunities" },
        { icon: <Map className="w-8 h-8 text-green-500" />, title: "Vastu Shastra", desc: "Balance your space" },
        { icon: <BookOpen className="w-8 h-8 text-purple-500" />, title: "Tarot Reading", desc: "Insightful predictions" },
        { icon: <GraduationCap className="w-8 h-8 text-yellow-500" />, title: "Education", desc: "Success in studies" },
        { icon: <Globe className="w-8 h-8 text-indigo-500" />, title: "Vedic Astrology", desc: "Ancient wisdom" },
    ];

    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                    Our Premium Services
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {services.map((service, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                            <div className="mb-4 p-3 bg-gray-50 rounded-full shadow-sm">
                                {service.icon}
                            </div>
                            <h3 className="font-bold text-gray-800 mb-1">{service.title}</h3>
                            <p className="text-xs text-gray-500">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
