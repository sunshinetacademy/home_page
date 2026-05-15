import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import type { TranslationType } from '@/i18n/translations';

interface TestimonialsProps {
  t: TranslationType;
}

const testimonials = [
  {
    quote: 'My daughter loved Scratch! She built her first game in week 3.',
    quoteAr: 'ابنتي أحبّت سكراتش كثيراً! صنعت أول لعبة لها في الأسبوع الثالث.',
    name: 'Parent',
    nameAr: 'ولي أمر',
    location: 'Cairo',
    locationAr: 'القاهرة',
    course: 'Scratch',
  },
  {
    quote: 'Python Level 1 was amazing — my son now writes real code!',
    quoteAr: 'مستوى بايثون الأول كان رائعاً — ابني الآن يكتب كود حقيقي!',
    name: 'Parent',
    nameAr: 'ولي أمر',
    location: 'Alexandria',
    locationAr: 'الإسكندرية',
    course: 'Python',
  },
  {
    quote: 'The teacher explains everything in a way kids actually understand.',
    quoteAr: 'المعلّم يشرح كل شيء بطريقة يفهمها الأطفال فعلاً.',
    name: 'Parent',
    nameAr: 'ولي أمر',
    location: 'Egypt',
    locationAr: 'مصر',
    course: 'General',
  },
  {
    quote: 'We enrolled 2 siblings together — great discount and great quality!',
    quoteAr: 'سجّلنا أخوين معاً — خصم رائع وجودة ممتازة!',
    name: 'Parent',
    nameAr: 'ولي أمر',
    location: 'Cairo',
    locationAr: 'القاهرة',
    course: 'Bundle',
  },
  {
    quote: 'HTML+CSS course made my daughter design her own website!',
    quoteAr: 'كورس HTML+CSS جعل ابنتي تصمّم موقعها الخاص!',
    name: 'Parent',
    nameAr: 'ولي أمر',
    location: 'Giza',
    locationAr: 'الجيزة',
    course: 'Web Design',
  },
];

export default function Testimonials({ t }: TestimonialsProps) {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prev = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((current + 1) % testimonials.length);

  const visibleItems = () => {
    const items = [];
    for (let i = -1; i <= 1; i++) {
      const idx = (current + i + testimonials.length) % testimonials.length;
      items.push({ ...testimonials[idx], offset: i });
    }
    return items;
  };

  return (
    <section id="testimonials" ref={sectionRef} className="section-padding bg-[#050505] overflow-hidden">
      <div className="content-max-width">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.testimonials.title}
          </h2>
          <p className="text-lg text-[#AAAAAA]">{t.testimonials.subtitle}</p>
          <div className="w-16 h-1 bg-gradient-to-r from-[#00FF94] to-[#6C5CE7] mx-auto mt-6" />
        </div>

        {/* Carousel */}
        <div className={`relative transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Cards Container */}
          <div className="flex items-center justify-center gap-6 py-8 min-h-[300px]">
            {visibleItems().map((item, i) => (
              <div
                key={`${current}-${i}`}
                className={`glass-card rounded-2xl p-8 transition-all duration-500 flex-shrink-0 ${
                  item.offset === 0
                    ? 'w-full max-w-lg scale-100 opacity-100 z-10'
                    : 'w-full max-w-sm scale-90 opacity-40 hidden md:block'
                }`}
              >
                <Quote className="w-10 h-10 text-[#00FF94]/30 mb-4" />

                <p className="text-lg text-[#EEEEEE] leading-relaxed mb-6">
                  "{item.quoteAr}"
                </p>

                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#f5c518] fill-[#f5c518]" />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00FF94] to-[#6C5CE7] flex items-center justify-center text-white font-bold text-sm">
                    {item.name[0]}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{item.name}, {item.location}</p>
                    <p className="text-[#AAAAAA] text-xs">{item.course}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/5 hover:border-[#00FF94] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 bg-[#00FF94]' : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/5 hover:border-[#00FF94] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
