import { useState, useEffect, useRef } from 'react';
import { Send, Check } from 'lucide-react';
import type { TranslationType } from '@/i18n/translations';

interface EnrollmentProps {
  t: TranslationType;
}

export default function Enrollment({ t }: EnrollmentProps) {
  const [submitted, setSubmitted] = useState(false);
  const [numStudents, setNumStudents] = useState(1);
  const [hasExperience, setHasExperience] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const courseOptions = [
    'Scratch', 'App Inventor', 'Python', 'Arduino',
    'HTML+CSS', 'Java', 'Canva', 'Skills', 'Other'
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.enroll-animate');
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
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (data[key]) {
        data[key] = `${data[key]}, ${value}`;
      } else {
        data[key] = value as string;
      }
    });

    const message = `New Enrollment from Sunshine T Academy:%0A%0A` +
      `Parent: ${data.parentName || ''}%0A` +
      `Phone: ${data.phone || ''}%0A` +
      `Email: ${data.email || ''}%0A` +
      `Country: ${data.country || ''}%0A` +
      `City: ${data.city || ''}%0A` +
      `Students: ${data.numStudents || '1'}%0A` +
      `Student: ${data.studentName || ''}%0A` +
      `Age: ${data.studentAge || ''}%0A` +
      `Gender: ${data.gender || ''}%0A` +
      `Courses: ${data.interestedCourses || ''}%0A` +
      `Schedule: ${data.schedule || ''}%0A` +
      `Notes: ${data.notes || ''}`;

    window.open(`https://wa.me/201080680930?text=${message}`, '_blank');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="enroll" className="section-padding bg-[#050505]">
        <div className="content-max-width text-center">
          <div className="glass-card rounded-3xl p-12 max-w-xl mx-auto">
            <div className="w-20 h-20 rounded-full bg-[#00FF94]/20 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-[#00FF94]" />
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              {t.enrollment.success}
            </h3>
            <p className="text-[#AAAAAA]">🌟</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="enroll" ref={sectionRef} className="section-padding bg-[#050505]">
      <div className="content-max-width">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="enroll-animate opacity-0 translate-y-8 transition-all duration-700 text-4xl md:text-5xl font-bold text-white mb-4">
            {t.enrollment.title}
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-[#00FF94] to-[#6C5CE7] mx-auto" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="enroll-animate opacity-0 translate-y-8 transition-all duration-700 max-w-3xl mx-auto">
          <div className="glass-card rounded-2xl p-6 lg:p-8 space-y-6">
            {/* Parent Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.parentName}</label>
                <input
                  name="parentName"
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4a5568] focus:border-[#00FF94] focus:outline-none focus:ring-1 focus:ring-[#00FF94] transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.phone}</label>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4a5568] focus:border-[#00FF94] focus:outline-none focus:ring-1 focus:ring-[#00FF94] transition-all"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.email}</label>
                <input
                  name="email"
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4a5568] focus:border-[#00FF94] focus:outline-none focus:ring-1 focus:ring-[#00FF94] transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.country}</label>
                <select
                  name="country"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#00FF94] focus:outline-none focus:ring-1 focus:ring-[#00FF94] transition-all"
                >
                  <option value="Egypt" className="bg-[#111111]">Egypt</option>
                  <option value="Saudi Arabia" className="bg-[#111111]">Saudi Arabia</option>
                  <option value="UAE" className="bg-[#111111]">UAE</option>
                  <option value="Kuwait" className="bg-[#111111]">Kuwait</option>
                  <option value="Other" className="bg-[#111111]">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.city}</label>
              <input
                name="city"
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4a5568] focus:border-[#00FF94] focus:outline-none focus:ring-1 focus:ring-[#00FF94] transition-all"
              />
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-lg font-semibold text-white mb-4">{t.enrollment.numStudents}</h3>
              <div className="flex gap-4 mb-6">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNumStudents(n)}
                    className={`px-6 py-3 rounded-lg border transition-all duration-300 ${
                      numStudents === n
                        ? 'border-[#00FF94] bg-[#00FF94]/10 text-[#00FF94]'
                        : 'border-white/10 text-[#AAAAAA] hover:border-white/30'
                    }`}
                  >
                    {n}{n === 3 ? '+' : ''}
                  </button>
                ))}
              </div>

              {/* Student Fields */}
              {Array.from({ length: numStudents }, (_, i) => (
                <div key={i} className="space-y-4 mb-6 p-4 rounded-xl bg-white/5">
                  <h4 className="text-sm font-medium text-[#00FF94]">
                    {t.enrollment.studentName} {numStudents > 1 ? `#${i + 1}` : ''}
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-[#AAAAAA] mb-1">{t.enrollment.studentName}</label>
                      <input
                        name="studentName"
                        type="text"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#00FF94] focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#AAAAAA] mb-1">{t.enrollment.studentAge}</label>
                      <input
                        name="studentAge"
                        type="number"
                        min="7"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#00FF94] focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#AAAAAA] mb-1">{t.enrollment.gender}</label>
                      <select
                        name="gender"
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#00FF94] focus:outline-none transition-all"
                      >
                        <option value="Male" className="bg-[#111111]">{t.enrollment.male}</option>
                        <option value="Female" className="bg-[#111111]">{t.enrollment.female}</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Previous Experience */}
            <div className="border-t border-white/10 pt-6">
              <label className="block text-sm text-[#AAAAAA] mb-3">{t.enrollment.prevExperience}</label>
              <div className="flex gap-4 mb-4">
                <button
                  type="button"
                  onClick={() => setHasExperience(true)}
                  className={`px-6 py-3 rounded-lg border transition-all ${
                    hasExperience ? 'border-[#00FF94] bg-[#00FF94]/10 text-[#00FF94]' : 'border-white/10 text-[#AAAAAA]'
                  }`}
                >
                  {t.enrollment.yes}
                </button>
                <button
                  type="button"
                  onClick={() => setHasExperience(false)}
                  className={`px-6 py-3 rounded-lg border transition-all ${
                    !hasExperience ? 'border-[#00FF94] bg-[#00FF94]/10 text-[#00FF94]' : 'border-white/10 text-[#AAAAAA]'
                  }`}
                >
                  {t.enrollment.no}
                </button>
              </div>

              {hasExperience && (
                <div className="mb-4">
                  <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.prevCourses}</label>
                  <div className="flex flex-wrap gap-2">
                    {courseOptions.map((course) => (
                      <label key={course} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 cursor-pointer">
                        <input type="checkbox" name="prevCourses" value={course} className="accent-[#00FF94]" />
                        <span className="text-sm text-[#EEEEEE]">{course}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interested Courses */}
            <div className="border-t border-white/10 pt-6">
              <label className="block text-sm text-[#AAAAAA] mb-3">{t.enrollment.interestedCourses}</label>
              <div className="flex flex-wrap gap-2">
                {courseOptions.map((course) => (
                  <label key={course} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 cursor-pointer hover:bg-white/10 transition-all">
                    <input type="checkbox" name="interestedCourses" value={course} className="accent-[#00FF94]" />
                    <span className="text-sm text-[#EEEEEE]">{course}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div className="border-t border-white/10 pt-6">
              <label className="block text-sm text-[#AAAAAA] mb-3">{t.enrollment.schedule}</label>
              <div className="flex gap-4">
                {['morning', 'afternoon', 'evening'].map((s) => (
                  <label key={s} className="flex items-center gap-2 px-4 py-3 rounded-lg bg-white/5 cursor-pointer">
                    <input type="radio" name="schedule" value={s} className="accent-[#00FF94]" />
                    <span className="text-sm text-[#EEEEEE]">{(t.enrollment as Record<string, string>)[s]}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="border-t border-white/10 pt-6">
              <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.notes}</label>
              <textarea
                name="notes"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-[#4a5568] focus:border-[#00FF94] focus:outline-none focus:ring-1 focus:ring-[#00FF94] transition-all resize-none"
              />
            </div>

            {/* How did you hear about us */}
            <div>
              <label className="block text-sm text-[#AAAAAA] mb-2">{t.enrollment.howHeard}</label>
              <select
                name="howHeard"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-[#00FF94] focus:outline-none transition-all"
              >
                <option value="" className="bg-[#111111]">Select...</option>
                <option value="Facebook" className="bg-[#111111]">{t.enrollment.facebook}</option>
                <option value="Instagram" className="bg-[#111111]">{t.enrollment.instagram}</option>
                <option value="Friend" className="bg-[#111111]">{t.enrollment.friend}</option>
                <option value="Google" className="bg-[#111111]">{t.enrollment.google}</option>
                <option value="Other" className="bg-[#111111]">{t.enrollment.other}</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full btn-primary flex items-center justify-center gap-3 py-4 text-lg font-medium"
            >
              <Send className="w-5 h-5" />
              {t.enrollment.submit}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
