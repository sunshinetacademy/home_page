import { useCallback } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Courses from '@/sections/Courses';
import Pricing from '@/sections/Pricing';
import Enrollment from '@/sections/Enrollment';
import Testimonials from '@/sections/Testimonials';
import Gallery from '@/sections/Gallery';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function App() {
  const { lang, dir, toggleLanguage, t } = useLanguage();

  const scrollToEnroll = useCallback(() => {
    const el = document.getElementById('enroll');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div dir={dir} lang={lang} className="min-h-screen bg-[#050505] text-[#EEEEEE]">
      <Navbar t={t} toggleLanguage={toggleLanguage} />
      <Hero t={t} />
      <About t={t} />
      <Courses t={t} onEnrollClick={scrollToEnroll} />
      <Pricing t={t} />
      <Testimonials t={t} />
      <Gallery t={t} />
      <Enrollment t={t} />
      <Contact t={t} />
      <Footer t={t} />
    </div>
  );
}
