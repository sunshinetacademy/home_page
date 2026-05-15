import { useEffect, useRef } from 'react';
import BioluminescentBackground from '@/components/BioluminescentBackground';
import type { TranslationType } from '@/i18n/translations';
import { ArrowDown, Code2, Users, Layers, Baby, Sun } from 'lucide-react'; // أضفنا Sun هنا

interface HeroProps {
  t: TranslationType;
}

export default function Hero({ t }: HeroProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const children = contentRef.current.children;
    Array.from(children).forEach((child, i) => {
      const el = child as HTMLElement;
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s`;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 100);
    });
  }, [t]);

  const stats = [
    { icon: Code2, label: t.hero.stats.courses },
    { icon: Users, label: t.hero.stats.students },
    { icon: Layers, label: t.hero.stats.levels },
    { icon: Baby, label: t.hero.stats.age },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BioluminescentBackground />

      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]/80 z-[1]" />

      <div ref={contentRef} className="relative z-10 content-max-width text-center py-32">
        
        {/* --- جزء الشمس الجديد --- */}
        <div className="flex justify-center mb-12">
          <div className="relative group cursor-pointer">
            {/* توهج خلفي برتقالي */}
            <div className="absolute inset-0 bg-orange-500 rounded-full blur-2xl opacity-20 group-hover:opacity-50 transition-opacity duration-700"></div>
            
            {/* أيقونة الشمس */}
            <Sun 
              size={200} 
              className="text-orange-500 animate-[spin_10s_linear_infinite] group-hover:text-orange-400 group-hover:scale-125 transition-all duration-700 ease-in-out" 
            />
          </div>
        </div>
        {/* ----------------------- */}

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#00FF94] animate-pulse" />
          <span className="text-sm text-[#AAAAAA]">Egypt • Coding Academy</span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight mb-4">
          <span className="text-white">{t.hero.title}</span>
        </h1>

        {/* Subtitle */}
        <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient mb-6">
          {t.hero.subtitle}
        </p>

        {/* ... بقية الكود كما هو ... */}
        <p className="text-lg md:text-xl text-[#AAAAAA] max-w-2xl mx-auto mb-10 leading-relaxed">
          {t.hero.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a href="#courses" className="btn-primary text-lg font-medium">
            {t.hero.ctaPrimary}
          </a>
          <a href="#enroll" className="px-8 py-4 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-all duration-300 text-lg font-medium">
            {t.hero.ctaSecondary}
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-[#00FF94]/30 transition-all duration-300"
            >
              <stat.icon className="w-6 h-6 text-[#00FF94]" />
              <span className="text-sm text-[#EEEEEE] font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-[#AAAAAA]">Scroll</span>
        <ArrowDown className="w-5 h-5 text-[#00FF94]" />
      </div>
    </section>
  );
}