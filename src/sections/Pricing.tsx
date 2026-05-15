import { useEffect, useRef } from 'react';
import { User, Users, UsersRound, Package, RotateCcw } from 'lucide-react';
import type { TranslationType } from '@/i18n/translations';

interface PricingProps {
  t: TranslationType;
}

export default function Pricing({ t }: PricingProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.pricing-animate');
            children.forEach((child, i) => {
              const el = child as HTMLElement;
              setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
              }, i * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const offers = [
    { icon: User, label: t.pricing.newStudent, discount: t.pricing.discount0 },
    { icon: Users, label: t.pricing.siblings2, discount: t.pricing.discount10 },
    { icon: UsersRound, label: t.pricing.siblings3, discount: t.pricing.discount15 },
    { icon: Package, label: t.pricing.bundle, discount: t.pricing.discount10 },
    { icon: RotateCcw, label: t.pricing.returning, discount: t.pricing.discount10 },
  ];

  return (
    <section id="pricing" ref={sectionRef} className="section-padding bg-[#050505]">
      <div className="content-max-width">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="pricing-animate opacity-0 translate-y-8 transition-all duration-700 text-4xl md:text-5xl font-bold text-white mb-4">
            {t.pricing.title}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#00FF94] to-[#6C5CE7] mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Pricing Card */}
          <div className="pricing-animate opacity-0 translate-y-8 transition-all duration-700">
            <div className="glass-card rounded-3xl p-8 lg:p-10 relative overflow-hidden glow-border">
              {/* Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#00FF94]/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#6C5CE7]/20 rounded-full blur-3xl" />

              <div className="relative z-10">
                <p className="text-[#AAAAAA] mb-2">{t.pricing.basePrice}</p>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-6xl font-bold text-white">1800</span>
                  <span className="text-xl text-[#AAAAAA]">EGP</span>
                </div>
                <p className="text-[#AAAAAA] mb-8">{t.pricing.perCourse}</p>

                <div className="space-y-3 mb-8">
                  {['8 Weeks Duration', '2 Sessions per Week', 'Project Portfolio', 'Completion Certificate'].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#00FF94]/20 flex items-center justify-center">
                        <span className="text-[#00FF94] text-xs">✓</span>
                      </div>
                      <span className="text-[#EEEEEE]">{feature}</span>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-[#AAAAAA]">{t.pricing.payment}</p>
              </div>
            </div>
          </div>

          {/* Discount Table */}
          <div className="pricing-animate opacity-0 translate-y-8 transition-all duration-700">
            <h3 className="text-2xl font-semibold text-white mb-6">{t.pricing.offers}</h3>
            <div className="space-y-4">
              {offers.map((offer, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#00FF94]/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#00FF94]/10 flex items-center justify-center">
                      <offer.icon className="w-5 h-5 text-[#00FF94]" />
                    </div>
                    <span className="text-[#EEEEEE] font-medium">{offer.label}</span>
                  </div>
                  <span className="text-2xl font-bold text-[#00FF94]">{offer.discount}</span>
                </div>
              ))}
            </div>

            <a
              href="#enroll"
              className="btn-primary block text-center mt-8 py-4"
            >
              {t.pricing.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
