import { useEffect, useRef } from 'react';
import { Target, GraduationCap, Award } from 'lucide-react';
import StemSpinner from '@/components/StemSpinner';
import type { TranslationType } from '@/i18n/translations';

interface AboutProps {
  t: TranslationType;
}

export default function About({ t }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.animate-on-scroll');
            children.forEach((child, i) => {
              const el = child as HTMLElement;
              setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
              }, i * 150);
            });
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

  const cards = [
    { icon: Target, title: t.about.cards.practical.title, desc: t.about.cards.practical.desc },
    { icon: GraduationCap, title: t.about.cards.instructors.title, desc: t.about.cards.instructors.desc },
    { icon: Award, title: t.about.cards.certificate.title, desc: t.about.cards.certificate.desc },
  ];

  return (
    <section id="about" ref={sectionRef} className="section-padding relative bg-[#050505]">
      <div className="content-max-width">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: STEM Spinner + Text */}
          <div className="order-2 lg:order-1">
            <div
              className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {t.about.title}
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-[#00FF94] to-[#6C5CE7] mb-6" />
              <p className="text-lg text-[#AAAAAA] leading-relaxed mb-10">
                {t.about.description}
              </p>
            </div>

            {/* STEM Spinner */}
            <div
              className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 flex justify-center lg:justify-start"
            >
              <StemSpinner />
            </div>
          </div>

          {/* Right: Feature Cards */}
          <div className="order-1 lg:order-2 grid gap-6">
            {cards.map((card, i) => (
              <div
                key={i}
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 glass-card rounded-2xl p-6 glow-border hover:translate-y-[-4px]"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-[#00FF94]/10 flex items-center justify-center flex-shrink-0">
                    <card.icon className="w-7 h-7 text-[#00FF94]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{card.title}</h3>
                    <p className="text-[#AAAAAA] leading-relaxed">{card.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
