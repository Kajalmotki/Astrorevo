'use client';

import React from 'react';

const KundliForm = () => {
    return (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                Create Your Free Online Kundli
            </h2>
            <form className="space-y-4">
                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-astro-yellow focus:border-transparent outline-none transition-all"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Gender</label>
                    <div className="flex space-x-6">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="radio" name="gender" className="text-astro-yellow focus:ring-astro-yellow" defaultChecked />
                            <span>Male</span>
                        </label>
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input type="radio" name="gender" className="text-astro-yellow focus:ring-astro-yellow" />
                            <span>Female</span>
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                        <input
                            type="date"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-astro-yellow focus:border-transparent outline-none transition-all"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Time of Birth</label>
                        <div className="flex space-x-2">
                            <select className="w-1/3 px-2 py-2 border border-gray-300 rounded-lg bg-white">
                                <option>HH</option>
                                {[...Array(12)].map((_, i) => <option key={i}>{i + 1}</option>)}
                            </select>
                            <select className="w-1/3 px-2 py-2 border border-gray-300 rounded-lg bg-white">
                                <option>MM</option>
                                {[...Array(60)].map((_, i) => <option key={i}>{i}</option>)}
                            </select>
                            <select className="w-1/3 px-2 py-2 border border-gray-300 rounded-lg bg-white">
                                <option>AM</option>
                                <option>PM</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Place of Birth</label>
                    <input
                        type="text"
                        placeholder="Enter city name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-astro-yellow focus:border-transparent outline-none transition-all"
                    />
                </div>

                <button type="button" className="w-full bg-astro-yellow hover:bg-yellow-500 text-black font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all transform active:scale-95 mt-4">
                    Generate Horoscope
                </button>
            </form>
        </div>
    );
};

export default KundliForm;
