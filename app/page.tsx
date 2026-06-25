import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';

export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between selection:bg-whatsapp-light/30 selection:text-whatsapp-dark pb-28 md:pb-32">
      <div className="flex-grow">
        <Hero />
        <Features />
      </div>
      <Footer />
      <StickyCTA />
    </main>
  );
}
