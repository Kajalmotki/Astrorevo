import Header from '@/components/Header';
import Hero from '@/components/Hero';
import DailyHoroscope from '@/components/DailyHoroscope';
import Services from '@/components/Services';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <DailyHoroscope />
      <Services />
      <Footer />
    </main>
  );
}
