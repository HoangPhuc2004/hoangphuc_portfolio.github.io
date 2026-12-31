import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  BarChart3,
  ChevronDown,
  Eye,
  GraduationCap,
  Megaphone,
  Sparkles,
} from 'lucide-react';
import BackToTopButton from './components/BackToTopButton';
import CampaignVisual from './components/CampaignVisual';
import ContactSection from './components/ContactSection';
import Header from './components/Header';
import ProjectModal from './components/ProjectModal';
import Reveal from './components/Reveal';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
  type SectionId,
} from './data/portfolioData';

const SKILL_ICONS = {
  expertise: Megaphone,
  digital: BarChart3,
  soft: Sparkles,
} as const;

const SKILL_STYLES = {
  expertise: {
    iconBg: 'bg-[#294ed5] text-[#f7f8ff]',
    badge:
      'bg-[#121c44] text-[#dbe2ff] border-[#435591] hover:bg-[#cbd6ff] hover:text-[#0d1430] hover:border-[#cbd6ff]',
  },
  digital: {
    iconBg: 'bg-[#29408a] text-[#cbd6ff]',
    badge:
      'bg-[#121c44] text-[#dbe2ff] border-[#435591] hover:bg-[#cbd6ff] hover:text-[#0d1430] hover:border-[#cbd6ff]',
  },
  soft: {
    iconBg: 'bg-[#cbd6ff] text-[#0d1430]',
    badge:
      'bg-[#121c44] text-[#dbe2ff] border-[#435591] hover:bg-[#cbd6ff] hover:text-[#0d1430] hover:border-[#cbd6ff]',
  },
} as const;

const FRAME = 'mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16';
const NOTE = 'font-mono text-[13px] sm:text-[14px] tracking-[0.12em] uppercase whitespace-nowrap';
const SECTION_HEADING =
  'text-[clamp(1.4rem,3.5vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.04em] text-[#f7f8ff] sm:whitespace-nowrap';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [openSkillGroups, setOpenSkillGroups] = useState<Record<string, boolean>>({
    expertise: false,
    digital: false,
    soft: false,
  });

  const toggleSkillGroup = useCallback((groupId: string) => {
    setOpenSkillGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 16);

      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        setShowBackToTop(aboutRect.bottom <= 96);
      } else {
        setShowBackToTop(scrollY > 520);
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection('contact');
      } else {
        let current: SectionId = 'about';
        const offset = 128;
        for (const item of NAV_ITEMS) {
          const sectionEl = document.getElementById(item.id);
          if (!sectionEl) continue;
          const rect = sectionEl.getBoundingClientRect();
          if (rect.top <= offset) {
            current = item.id;
          }
        }
        setActiveSection(current);
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToSection = useCallback((sectionId: SectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
    const targetTop =
      window.scrollY + element.getBoundingClientRect().top - headerHeight;

    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#0d1430] text-[#f7f8ff] selection:bg-[#cbd6ff]/30 selection:text-white">
      <a
        href="#noi-dung"
        className="sr-only z-[60] bg-[#0d1430] p-3 text-[#f7f8ff] focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Chuyển đến nội dung chính
      </a>

      <Header
        activeSection={activeSection}
        isScrolled={isScrolled}
        onNavigate={scrollToSection}
        onScrollTop={scrollToTop}
      />

      <main id="noi-dung">
        {/* 1. ABOUT / INTRODUCTION (#about) */}
        <section
          id="about"
          aria-labelledby="intro-heading"
          className="relative isolate overflow-hidden bg-[#1535b0]"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/hero-bg.webp`}
            alt={`Ảnh nền giới thiệu của ${PROFILE.fullName}`}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,20,48,0.82)_0%,rgba(13,20,48,0.52)_48%,rgba(13,20,48,0.2)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(13,20,48,0.42)_0%,rgba(13,20,48,0.08)_40%,rgba(13,20,48,0.68)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_72%_50%,black,transparent_85%)]"
          />

          <div className={`${FRAME} relative flex min-h-[min(860px,100svh)] flex-col pt-20 sm:pt-22`}>
            <div className="flex flex-1 flex-col items-start justify-center py-12 sm:py-16 text-left">
              <Reveal>
                <div className="space-y-6">
                  <h1
                    id="intro-heading"
                    className="text-[clamp(1.7rem,5.6vw,5.75rem)] leading-[1.06] font-bold tracking-[-0.045em] text-[#f7f8ff] drop-shadow-sm whitespace-nowrap"
                  >
                    {PROFILE.fullName}
                  </h1>

                  <p className="max-w-[72ch] text-sm sm:text-base leading-[1.85] text-[#edf1ff]">
                    {PROFILE.bio}
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Bottom Hero Bar */}
            <div className="flex min-h-17 items-center justify-between gap-4 border-t border-white/30 text-[#e0e7ff]">
              <p className={NOTE}>01 / Giới thiệu</p>
              <button
                type="button"
                onClick={() => scrollToSection('education')}
                className="inline-flex min-h-11 items-center gap-3 text-sm font-medium underline-offset-4 hover:underline cursor-pointer"
              >
                Khám phá tiếp
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Lower sections wrapper with bright blue + navy gradient and grain texture */}
        <div className="relative overflow-hidden bg-[#0d1430] bg-[radial-gradient(ellipse_at_86%_14%,rgba(72,149,255,0.34)_0%,transparent_46%),radial-gradient(ellipse_at_10%_48%,rgba(41,98,255,0.38)_0%,transparent_50%),radial-gradient(ellipse_at_84%_82%,rgba(56,189,248,0.24)_0%,transparent_48%),linear-gradient(180deg,#0d1430_0%,#122770_26%,#1a3fc4_56%,#132873_84%,#0d1430_100%)]">
          {/* Grain texture overlay (opacity 75%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-75 mix-blend-soft-light bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20200%20200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22n%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.8%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23n)%22%2F%3E%3C%2Fsvg%3E')] bg-repeat bg-[size:180px_180px]"
          />
          <div className="relative z-10">
          {/* 2. EDUCATION & CERTIFICATIONS (#education) */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className={`${FRAME} scroll-mt-20 pt-5 sm:pt-7 pb-10 sm:pb-12`}
        >
          <Reveal>
            <div className="space-y-1.5 mb-5">
              <h2
                id="education-heading"
                className="text-[clamp(1.35rem,3vw,2.85rem)] leading-[1.1] font-bold tracking-[-0.04em] text-[#f7f8ff] sm:whitespace-nowrap"
              >
                Hành trình học thuật &amp; Chứng chỉ<span className="text-[#aebfff]">.</span>
              </h2>
              <p className="text-sm leading-[1.65] text-[#c4cbe6]">
                Nền tảng bài bản về Thương mại điện tử, Marketing và Truyền thông thương hiệu,
                kết hợp các chứng chỉ thực chiến quốc tế.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="rounded-xl border border-[#435591] bg-[#0f183b]/75 backdrop-blur-xs overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Column: Formal Education Timeline + Key Academic Metrics */}
                <div className="lg:col-span-5 p-5 sm:p-6 lg:p-7 border-b lg:border-b-0 lg:border-r border-[#435591]/70 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[#aebfff]">
                      <GraduationCap className="w-4 h-4 shrink-0" />
                      <p className="font-mono text-[11px] tracking-[0.16em] uppercase font-semibold">
                        Học vấn chính quy
                      </p>
                    </div>

                    <div className="space-y-4">
                      {EDUCATION_ITEMS.map((item) => (
                        <article
                          key={item.id}
                          className="relative pl-5 border-l border-[#435591]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-[4.5px] top-1.5 size-2 rounded-full bg-[#cbd6ff]"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#aebfff] font-semibold">
                              {item.period}
                            </span>
                            {item.badge && (
                              <span className="text-[11px] font-semibold text-[#0d1430] bg-[#cbd6ff] px-2.5 py-0.5 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg sm:text-xl leading-snug font-bold text-[#f7f8ff]">
                            {item.school}
                          </h3>
                          <p className="text-[13px] font-medium text-[#b2c3ff] mt-1">
                            {item.major}
                          </p>
                          <p className="mt-2 text-[13px] leading-[1.6] text-[#dbe2ff]">
                            {item.description}
                          </p>
                        </article>
                      ))}
                    </div>
                  </div>

                  {/* Editorial Metrics Strip */}
                  <div className="border-t border-[#435591]/70 pt-4 grid grid-cols-3 gap-3">
                    <div>
                      <p className="text-2xl leading-none font-bold text-[#f7f8ff] tracking-tight">
                        3.01
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#aebfff] mt-1.5">
                        Điểm GPA
                      </p>
                    </div>
                    <div className="border-l border-[#435591]/70 pl-3.5">
                      <p className="text-2xl leading-none font-bold text-[#f7f8ff] tracking-tight">
                        2026
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#aebfff] mt-1.5">
                        Tốt nghiệp
                      </p>
                    </div>
                    <div className="border-l border-[#435591]/70 pl-3.5">
                      <p className="text-2xl leading-none font-bold text-[#f7f8ff] tracking-tight">
                        {String(CERTIFICATIONS.length).padStart(2, '0')}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#aebfff] mt-1.5">
                        Chứng chỉ
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Editorial Certifications Grid */}
                <div className="lg:col-span-7 p-5 sm:p-6 lg:p-7 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#435591]/70 mb-4">
                    <div className="flex items-center gap-2 text-[#aebfff]">
                      <Award className="w-4 h-4 shrink-0" />
                      <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase font-semibold">
                        Danh mục Chứng chỉ
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c4cbe6]">
                      {CERTIFICATIONS.length} chứng nhận
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                    {CERTIFICATIONS.map((cert, index) => (
                      <article
                        key={cert.id}
                        className={`group rounded-lg border border-[#435591] bg-[#1a285b]/80 p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:border-[#cbd6ff] hover:bg-[#1f3170] ${
                          CERTIFICATIONS.length % 2 === 1 && index === 0 ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#aebfff] font-semibold">
                              {cert.issuer}
                            </span>
                            <span className="font-mono text-[10.5px] text-[#dbe2ff] bg-[#121c44] border border-[#435591] px-2 py-0.5 rounded">
                              {cert.year}
                            </span>
                          </div>
                          <h4 className="text-base sm:text-[17px] leading-snug font-bold text-[#f7f8ff] group-hover:text-[#cbd6ff] transition-colors">
                            {cert.name}
                          </h4>
                          <p className="mt-1.5 text-[13px] leading-[1.55] text-[#dbe2ff]">
                            {cert.description}
                          </p>
                        </div>

                        <div className="pt-2.5 mt-3 border-t border-[#435591]/60 flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#c4cbe6]">
                            Chứng nhận chuyên môn
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#aebfff]">
                            0{index + 1} / 0{CERTIFICATIONS.length}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 3. SKILLS (#skills) */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-20 border-t border-[#435591] pt-8 sm:pt-12 pb-14 sm:pb-20"
        >
          <div className={FRAME}>
            <Reveal>
              <div className="space-y-3 mb-10">
                <h2 id="skills-heading" className={SECTION_HEADING}>
                  Năng lực &amp; Công cụ sáng tạo<span className="text-[#aebfff]">.</span>
                </h2>
                <p className="text-sm sm:text-base leading-[1.85] text-[#c4cbe6]">
                  Sự kết hợp giữa tư duy marketing thương hiệu, nền tảng công cụ số, thiết kế giao
                  diện và kỹ năng kể chuyện giàu cảm xúc.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4">
              {SKILL_GROUPS.map((group, groupIndex) => {
                const Icon = SKILL_ICONS[group.id];
                const style = SKILL_STYLES[group.id];
                const isOpen = Boolean(openSkillGroups[group.id]);

                return (
                  <Reveal key={group.id} delay={groupIndex * 80}>
                    <div className="rounded-lg border border-[#435591] bg-[#1a285b] transition-all duration-250 hover:border-[#b2c3ff] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleSkillGroup(group.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 p-5 sm:p-7 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <span
                            className={`inline-flex items-center justify-center w-11 h-11 rounded-lg shrink-0 ${style.iconBg}`}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <div className="min-w-0">
                            <h3 className="text-lg sm:text-xl font-semibold text-[#f7f8ff]">
                              {group.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#c4cbe6] mt-0.5">
                              {group.subtitle}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 border border-[#435591] bg-[#121c44] text-[#cbd6ff] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="flex flex-wrap gap-2.5 px-5 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#435591]/70">
                            {group.items.map((skill) => (
                              <span
                                key={skill.name}
                                className={`inline-flex items-center px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all duration-200 ${style.badge}`}
                              >
                                {skill.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. PROJECTS / CAMPAIGNS (#projects) */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="scroll-mt-20 border-t border-[#435591] pt-8 sm:pt-12 pb-14 sm:pb-20"
        >
          <div className={FRAME}>
            <Reveal>
              <div className="space-y-3 mb-10">
                <h2 id="projects-heading" className={SECTION_HEADING}>
                  Các dự án<span className="text-[#aebfff]">.</span>
                </h2>
                <p className="text-sm sm:text-base leading-[1.85] text-[#c4cbe6]">
                  Những dự án truyền thông và Marketing mình tham gia trong câu lạc bộ và thời gian
                  thực tập, nơi mình học cách biến ý tưởng thành chiến dịch có độ phủ, có tương tác
                  và tạo ra kết quả thực tế.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROJECTS.map((project, index) => (
                <Reveal key={project.id} delay={index * 70} className="h-full">
                  <article
                    onClick={() => setSelectedProject(project)}
                    className="group h-full flex flex-col rounded-lg border border-[#435591] bg-[#1a285b] overflow-hidden transition-all duration-300 hover:border-[#b2c3ff] hover:-translate-y-1 cursor-pointer"
                  >
                    {/* Campaign Visual */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#435591]/70">
                      <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                        <CampaignVisual visualKey={project.visualKey} client={project.client} />
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex-1 flex flex-col p-5">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#aebfff] truncate">
                        {project.client}
                      </p>
                      <h3 className="text-base sm:text-lg font-bold text-[#f7f8ff] mt-1.5 leading-snug line-clamp-2 group-hover:text-[#cbd6ff] transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#dbe2ff] leading-relaxed mt-2 line-clamp-2 flex-1">
                        {project.shortDescription}
                      </p>

                      {/* Action Button */}
                      <div className="flex items-center justify-start pt-4 mt-4 border-t border-[#435591]/70">
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#cbd6ff] text-[#0d1430] text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Xem chi tiết
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CONTACT (#contact) */}
        <ContactSection />
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#435591]">
        <div
          className={`${FRAME} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-sm text-[#dbe2ff]`}
        >
          <p>
            © {new Date().getFullYear()} {PROFILE.brandName}. Bảo lưu mọi quyền.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 items-center gap-3 underline-offset-4 hover:underline hover:text-[#cbd6ff] transition-colors cursor-pointer"
          >
            Về đầu trang
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />

      {/* Campaign Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
