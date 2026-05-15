import { useEffect, useRef } from 'react';
import NeuralNetwork from '@/components/NeuralNetwork';
import type { TranslationType } from '@/i18n/translations';

interface GalleryProps {
  t: TranslationType;
}

const galleryItems = [
  { label: 'Student Work', labelAr: 'أعمال الطلاب', color: '#00FF94' },
  { label: 'Classroom', labelAr: 'الفصول الدراسية', color: '#6C5CE7' },
  { label: 'Certificates', labelAr: 'الشهادات', color: '#f5c518' },
  { label: 'Projects', labelAr: 'المشاريع', color: '#ff7043' },
  { label: 'Workshops', labelAr: 'ورش العمل', color: '#4fc3f7' },
  { label: 'Events', labelAr: 'الفعاليات', color: '#00bcd4' },
];

export default function Gallery({ t }: GalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.gallery-item');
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

  return (
    <>
      {/* Student Network Section */}
      <section className="relative h-[500px] overflow-hidden">
        <NeuralNetwork />
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">
              +100
            </h2>
            <p className="text-xl text-[#00FF94]">Students</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] z-[5] pointer-events-none" />
      </section>

      {/* Gallery Section */}
      <section id="gallery" ref={sectionRef} className="section-padding bg-[#050505]">
        <div className="content-max-width">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.gallery.title}
            </h2>
            <p className="text-lg text-[#AAAAAA]">{t.gallery.subtitle}</p>
            <div className="w-16 h-1 bg-gradient-to-r from-[#00FF94] to-[#6C5CE7] mx-auto mt-6" />
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className="gallery-item opacity-0 translate-y-8 transition-all duration-500 group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Colored Placeholder */}
                <div
                  className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}20 0%, ${item.color}08 100%)`,
                  }}
                />
                <div
                  className="absolute inset-0 border border-white/5 rounded-2xl group-hover:border-[#00FF94]/30 transition-colors duration-300"
                />

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div
                      className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}15` }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                    <p className="text-white font-medium">{item.label}</p>
                    <p className="text-[#AAAAAA] text-sm mt-1">{item.labelAr}</p>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#00FF94]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
