import { CommunityAndSupport } from './components/CommunityAndSupport';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PromoBannerSection } from './components/PromoBannerSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100">
      <Navbar />

      <main>
        <HeroSection />
        <CommunityAndSupport />
        <PromoBannerSection />
      </main>

      <Footer />
    </div>
  );
}
