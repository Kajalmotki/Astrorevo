import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import KundliForm from '@/components/KundliForm';
import KundliContent from '@/components/KundliContent';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function KundliPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            {/* Breadcrumbs */}
            <div className="bg-white border-b border-gray-200">
                <div className="container mx-auto px-4 py-2 text-xs text-gray-500 flex items-center">
                    <Link href="/" className="hover:text-astro-orange">Home</Link>
                    <ChevronRight className="w-3 h-3 mx-1" />
                    <span className="text-gray-900 font-medium">Kundli</span>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Content Column */}
                    <div className="lg:w-2/3">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Free Kundli Online</h1>
                        <p className="text-gray-600 mb-8">
                            Get your free detailed birth chart analysis and future predictions.
                        </p>

                        <div className="hidden lg:block">
                            <KundliContent />
                        </div>
                    </div>

                    {/* Right Form Column - Sticky on Desktop */}
                    <div className="lg:w-1/3">
                        <div className="sticky top-24">
                            <KundliForm />
                        </div>
                    </div>

                    {/* Mobile View Content (Show below form on mobile) */}
                    <div className="lg:hidden">
                        <KundliContent />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
