import { useEffect, useRef } from 'react';
import { Phone, Facebook, Instagram, Twitter, MapPin, ExternalLink, MessageCircle } from 'lucide-react';
import AlgorithmGlyphWeaver from '@/components/AlgorithmGlyphWeaver';
import type { TranslationType } from '@/i18n/translations';

interface ContactProps {
  t: TranslationType;
}

export default function Contact({ t }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.contact-animate');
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

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/share/1CoHWu8fmf/', color: '#1877F2' },
    { icon: Instagram, label: 'Instagram', href: '#', color: '#E4405F' },
    { icon: Twitter, label: 'Twitter/X', href: '#', color: '#1DA1F2' },
    { icon: MessageCircle, label: 'Threads', href: '#', color: '#00FF94' },
  ];

  const quickLinks = [
    { label: t.nav.home, href: '#hero' },
    { label: t.nav.courses, href: '#courses' },
    { label: t.nav.enroll, href: '#enroll' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="section-padding bg-[#050505]">
      <div className="content-max-width">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Algorithm Glyph Weaver */}
          <div className="contact-animate opacity-0 translate-y-8 transition-all duration-700 hidden lg:flex items-center justify-center">
            <AlgorithmGlyphWeaver />
          </div>

          {/* Right: Contact Info */}
          <div>
            <div className="contact-animate opacity-0 translate-y-8 transition-all duration-700">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {t.contact.title}
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-[#00FF94] to-[#6C5CE7] mb-10" />
            </div>

            {/* Contact Cards */}
            <div className="space-y-4 mb-10">
              {/* WhatsApp */}
              <a
                href="https://wa.me/201080680930"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-animate opacity-0 translate-y-8 transition-all duration-700 flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#00FF94]/30 hover:bg-[#00FF94]/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#00FF94]/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-[#00FF94]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#AAAAAA]">{t.contact.whatsapp}</p>
                  <p className="text-white font-medium">{t.contact.phone}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#AAAAAA] group-hover:text-[#00FF94] transition-colors" />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1CoHWu8fmf/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-animate opacity-0 translate-y-8 transition-all duration-700 flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#1877F2]/30 hover:bg-[#1877F2]/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1877F2]/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Facebook className="w-6 h-6 text-[#1877F2]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#AAAAAA]">{t.contact.facebook}</p>
                  <p className="text-white font-medium">Sunshine T Academy</p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#AAAAAA] group-hover:text-[#1877F2] transition-colors" />
              </a>

              {/* Location */}
              <div className="contact-animate opacity-0 translate-y-8 transition-all duration-700 flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#6C5CE7]" />
                </div>
                <div>
                  <p className="text-sm text-[#AAAAAA]">Location</p>
                  <p className="text-white font-medium">Egypt</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-animate opacity-0 translate-y-8 transition-all duration-700">
              <p className="text-sm text-[#AAAAAA] mb-4">{t.contact.followUs}</p>
              <div className="flex gap-3">
                {socialLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:scale-110 transition-all duration-300 group"
                    style={{ '--hover-color': link.color } as React.CSSProperties}
                  >
                    <link.icon className="w-5 h-5 text-[#AAAAAA] group-hover:text-[var(--hover-color)] transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="contact-animate opacity-0 translate-y-8 transition-all duration-700 mt-10">
              <p className="text-sm text-[#AAAAAA] mb-4">{t.contact.quickLinks}</p>
              <div className="flex flex-wrap gap-3">
                {quickLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="px-4 py-2 rounded-lg bg-white/5 text-[#EEEEEE] text-sm hover:bg-[#00FF94]/10 hover:text-[#00FF94] transition-all duration-300"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
