import { useState, useEffect, useRef } from 'react';
import { Code, Smartphone, Terminal, Cpu, Globe, Coffee, Palette, Monitor } from 'lucide-react';
import type { TranslationType } from '@/i18n/translations';

// 1. تعريف شكل البيانات (إضافة السعر وعدد الحصص هنا)
interface CourseData {
  id: string;
  icon: React.ElementType;
  accent: string;
  key: string;
  price: string;    // السعر
  sessions: string; // عدد الحصص
}

// 2. مصفوفة البيانات (تقدر تغير الأسعار والحصص من هنا بسهولة)
const courseData: CourseData[] = [
  { id: 'scratch', icon: Code, accent: '#4fc3f7', key: 'scratch', price: '1800', sessions: '18' },
  { id: 'appInventor', icon: Smartphone, accent: '#4ec9b0', key: 'appInventor', price: '1800', sessions: '18' },
  { id: 'python', icon: Terminal, accent: '#f5c518', key: 'python', price: '1800', sessions: '18' },
  { id: 'arduino', icon: Cpu, accent: '#ff7043', key: 'arduino', price: '1800', sessions: '18' },
  { id: 'htmlcss', icon: Globe, accent: '#e34c26', key: 'htmlcss', price: '1800', sessions: '18' },
  { id: 'java', icon: Coffee, accent: '#c586c0', key: 'java', price: '1800', sessions: '18' },
  { id: 'canva', icon: Palette, accent: '#7c4dff', key: 'canva', price: '500', sessions: '5' },
  { id: 'skills', icon: Monitor, accent: '#00bcd4', key: 'skills', price: '400', sessions: '4' },
];

interface CoursesProps {
  t: TranslationType;
  onEnrollClick: () => void;
}

export default function Courses({ t, onEnrollClick }: CoursesProps) {
  const [selectedCourse, setSelectedCourse] = useState<CourseData | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('.course-card');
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

  const courseKeys = ['scratch', 'appInventor', 'python', 'arduino', 'htmlcss', 'java', 'canva', 'skills'] as const;

  return (
    <>
      <section id="courses" ref={sectionRef} className="section-padding bg-[#050505]">
        <div className="content-max-width">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.courses.title}
            </h2>
            <p className="text-lg text-[#AAAAAA]">{t.courses.subtitle}</p>
            <div className="w-16 h-1 bg-gradient-to-r from-[#00FF94] to-[#6C5CE7] mx-auto mt-6" />
          </div>

          {/* Course Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courseData.map((course, i) => {
              const courseKey = courseKeys[i];
              const courseInfo = t.courseList[courseKey];
              const Icon = course.icon;

              return (
                <div
                  key={course.id}
                  className="course-card opacity-0 translate-y-8 transition-all duration-500 glass-card rounded-2xl p-6 group hover:border-[#00FF94]/30 cursor-pointer relative"
                  style={{ transitionDelay: `${i * 100}ms` }}
                  onClick={() => setSelectedCourse(course)}
                >
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${course.accent}15` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: course.accent }} />
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2">{courseInfo.name}</h3>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 text-xs rounded-md bg-white/5 text-[#AAAAAA] border border-white/10">
                      {courseInfo.level}
                    </span>
                    <span className="px-2 py-1 text-xs rounded-md bg-white/5 text-[#AAAAAA] border border-white/10">
                      {t.courses.age}: {courseInfo.age}
                    </span>
                  </div>

                  <p className="text-sm text-[#AAAAAA] leading-relaxed mb-4 line-clamp-3">
                    {courseInfo.desc}
                  </p>

                  {/* Footer - السعر والحصص (من الخارج) */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-[#00FF94] font-semibold text-sm">
                      {course.price} EGP
                    </span>
                    <span className="text-xs text-[#AAAAAA]">
                      {course.sessions} {t.courses.sessions}
                    </span>
                  </div>

                  {/* Hover Glow */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      boxShadow: `inset 0 0 30px ${course.accent}10, 0 0 30px ${course.accent}08`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          t={t}
          onClose={() => setSelectedCourse(null)}
          onEnrollClick={() => {
            setSelectedCourse(null);
            onEnrollClick();
          }}
        />
      )}
    </>
  );
}

interface CourseModalProps {
  course: CourseData;
  t: TranslationType;
  onClose: () => void;
  onEnrollClick: () => void;
}

function CourseModal({ course, t, onClose, onEnrollClick }: CourseModalProps) {
  const courseKeys = ['scratch', 'appInventor', 'python', 'arduino', 'htmlcss', 'java', 'canva', 'skills'] as const;
  const courseKey = courseKeys[courseData.findIndex(c => c.id === course.id)];
  const courseInfo = t.courseList[courseKey];
  const Icon = course.icon;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-overlay"
      onClick={onClose}
    >
      <div
        className="bg-[#111111] border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-white/5">
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${course.accent}20` }}
            >
              <Icon className="w-8 h-8" style={{ color: course.accent }} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-1">{courseInfo.name}</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-sm rounded-full bg-white/5 text-[#AAAAAA]">
                  {courseInfo.level}
                </span>
                <span className="px-3 py-1 text-sm rounded-full bg-white/5 text-[#AAAAAA]">
                  {t.courses.age}: {courseInfo.age}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#AAAAAA] hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-[#EEEEEE] leading-relaxed">{courseInfo.desc}</p>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">{t.courses.learningGoals}</h4>
            <div className="flex flex-wrap gap-2">
              {courseInfo.goals.map((goal, i) => (
                <span
                  key={i}
                  className="px-3 py-2 rounded-lg bg-[#00FF94]/10 text-[#00FF94] text-sm"
                >
                  {goal}
                </span>
              ))}
            </div>
          </div>

          {/* Info Grid - السعر والحصص (من الداخل) */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-white/5">
              <div className="text-2xl font-bold text-[#00FF94]">{course.sessions}</div>
              <div className="text-xs text-[#AAAAAA] mt-1">{t.courses.sessions}</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/5">
              <div className="text-2xl font-bold text-[#6C5CE7]">{course.price}</div>
              <div className="text-xs text-[#AAAAAA] mt-1">EGP</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/5">
              <div className="text-2xl font-bold text-[#ff7043]">{courseInfo.age}</div>
              <div className="text-xs text-[#AAAAAA] mt-1">{t.courses.age}</div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-white/5 flex gap-4">
          <button
            onClick={onEnrollClick}
            className="flex-1 btn-primary text-center py-3"
          >
            {t.courses.enrollNow}
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-all"
          >
            {t.courses.close}
          </button>
        </div>
      </div>
    </div>
  );
}