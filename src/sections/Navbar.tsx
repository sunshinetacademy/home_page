import { useState, useEffect } from 'react';
import { Menu, X, Sun } from 'lucide-react';
import type { TranslationType, Language } from '@/i18n/translations';

interface NavbarProps {
  t: TranslationType;
  lang?: Language;
  toggleLanguage: () => void;
}

export default function Navbar({ t, toggleLanguage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hero', label: t.nav.home },
    { href: '#courses', label: t.nav.courses },
    { href: '#about', label: t.nav.about },
    { href: '#testimonials', label: t.nav.testimonials },
    { href: '#enroll', label: t.nav.enroll },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="content-max-width flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <Sun className="w-8 h-8 text-[#00FF94] group-hover:rotate-180 transition-transform duration-700" />
          <span className="text-xl font-bold text-white hidden sm:block">
            Sunshine T Academy
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#AAAAAA] hover:text-[#00FF94] transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#00FF94] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleLanguage}
            className="px-4 py-2 text-sm font-medium text-[#00FF94] border border-[#00FF94]/30 rounded-lg hover:bg-[#00FF94]/10 transition-all duration-300"
          >
            {t.nav.toggleLang}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-white"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="content-max-width py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-lg text-[#AAAAAA] hover:text-[#00FF94] transition-colors duration-300 py-2"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
