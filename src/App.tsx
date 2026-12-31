import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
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
const NOTE = 'font-mono text-[14px] tracking-[0.12em] uppercase';

function Orbit() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 580 470"
      fill="none"
      className="pointer-events-none absolute top-[10%] right-[-22%] w-[min(100%,640px)] text-white/20 sm:top-[8%] sm:right-[2%]"
    >
      <path d="M40 235h500M290 18v434" stroke="currentColor" strokeDasharray="3 7" />
      <circle cx="290" cy="235" r="184" stroke="currentColor" />
      <circle cx="290" cy="235" r="133" stroke="currentColor" />
      <circle cx="290" cy="235" r="82" stroke="currentColor" />
      <ellipse
        cx="290"
        cy="235"
        rx="252"
        ry="78"
        transform="rotate(-28 290 235)"
        stroke="currentColor"
      />
      <path
        d="M290 216c0 13 6 19 19 19-13 0-19 6-19 19 0-13-6-19-19-19 13 0 19-6 19-19Z"
        fill="#cbd6ff"
      />
      <circle cx="461" cy="166" r="4" fill="#cbd6ff" />
      <path d="M103 328v16m-8-8h16M471 314v14m-7-7h14" stroke="#cbd6ff" />
    </svg>
  );
}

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

  const timelineItems = [
    ...EDUCATION_ITEMS.map((item) => ({
      key: item.id,
      type: 'education' as const,
      category: 'HỌC VẤN',
      period: item.period,
      badge: item.badge,
      title: item.school,
      subtitle: item.major,
      description: item.description,
    })),
    ...CERTIFICATIONS.map((cert) => ({
      key: cert.id,
      type: 'certification' as const,
      category: 'BẰNG CẤP & CHỨNG CHỈ',
      period: cert.year,
      badge: cert.issuer,
      title: cert.name,
      subtitle: '',
      description: cert.description,
    })),
  ];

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
          className="relative isolate overflow-hidden bg-[#1535b0] bg-[radial-gradient(ellipse_at_77%_38%,#294ed5_0%,#183bbf_34%,#102786_76%,#101e61_100%)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_72%_50%,black,transparent_85%)]"
          />
          <Orbit />

          <div className={`${FRAME} relative flex min-h-[min(900px,100svh)] flex-col pt-24 sm:pt-28`}>
            <div className="flex flex-1 flex-col justify-end py-10 sm:py-14 gap-10">
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
                  {/* Main Text Column */}
                  <div className="lg:col-span-8 space-y-7">
                    <div>
                      <p className={`${NOTE} mb-5 flex items-center gap-3 text-[#e0e7ff]`}>
                        <span aria-hidden="true" className="h-px w-7 bg-current" />
                        Xin chào, mình là
                      </p>
                      <h1
                        id="intro-heading"
                        className="text-[clamp(2.9rem,8.2vw,7.75rem)] leading-[0.98] font-bold tracking-[-0.06em] text-[#f7f8ff]"
                      >
                        {PROFILE.fullName}
                        <span className="text-[#b6c7ff]">.</span>
                      </h1>
                    </div>

                    <p className="max-w-[66ch] text-sm/6 sm:text-base/7 text-[#e0e7ff]">
                      {PROFILE.bio}
                    </p>

                    {/* 2 Highlight Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
                      {PROFILE.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-lg border border-white/25 bg-[#0d1430]/35 backdrop-blur-xs p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#cbd6ff]/60"
                        >
                          <p className="text-xl sm:text-2xl font-bold text-[#f7f8ff] tracking-tight">
                            {stat.value}
                          </p>
                          <p className="text-xs sm:text-sm font-medium text-[#d8e1ff] leading-relaxed mt-1.5">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => scrollToSection('contact')}
                        className="inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#cbd6ff] text-[#0d1430] text-sm font-semibold hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                      >
                        Liên hệ tôi
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Profile Portrait Column */}
                  <div className="lg:col-span-4 flex justify-start lg:justify-end">
                    <div className="relative w-56 sm:w-64 lg:w-full max-w-[330px]">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-2.5 rounded-lg border border-white/25 -z-10 translate-x-2 translate-y-2"
                      />
                      <div className="aspect-[4/5] overflow-hidden rounded-lg border border-white/30 bg-[#101e61] shadow-2xl shadow-[#070b1d]/40">
                        <img
                          src={PROFILE.avatar}
                          alt={`Ảnh đại diện của ${PROFILE.fullName}`}
                          className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>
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

        {/* Lower sections wrapper with bright blue + navy gradient */}
        <div className="relative bg-[#0d1430] bg-[radial-gradient(ellipse_at_86%_14%,rgba(72,149,255,0.34)_0%,transparent_46%),radial-gradient(ellipse_at_10%_48%,rgba(41,98,255,0.38)_0%,transparent_50%),radial-gradient(ellipse_at_84%_82%,rgba(56,189,248,0.24)_0%,transparent_48%),linear-gradient(180deg,#0d1430_0%,#122770_26%,#1a3fc4_56%,#132873_84%,#0d1430_100%)]">
          {/* 2. EDUCATION & CERTIFICATIONS (#education) */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className={`${FRAME} scroll-mt-20 py-16 sm:py-24`}
        >
          <Reveal>
            <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className={`${NOTE} mb-4 text-[#aebfff]`}>02 / Học vấn</p>
                <h2
                  id="education-heading"
                  className="text-[clamp(2.4rem,5.5vw,5rem)] leading-none font-bold tracking-[-0.06em]"
                >
                  Hành trình học thuật &amp; Chứng chỉ<span className="text-[#aebfff]">.</span>
                </h2>
              </div>
              <p className="max-w-[38ch] text-sm/6 text-[#c4cbe6] sm:text-base/7">
                Nền tảng bài bản về Thương mại điện tử, Marketing và Truyền thông thương hiệu,
                kết hợp các chứng chỉ thực chiến quốc tế.
              </p>
            </div>
          </Reveal>

          <ol className="relative mx-auto mt-12 max-w-5xl space-y-8 before:absolute before:top-4 before:bottom-0 before:left-[6px] before:w-px before:bg-[#637cdc] md:mt-16 md:before:left-1/2">
            {timelineItems.map((item, index) => {
              const Icon = item.type === 'education' ? GraduationCap : Award;
              return (
                <li key={item.key} className="relative pl-9 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-[17px] left-[6px] size-3 -translate-x-1/2 rounded-full bg-[#b2c3ff] md:left-1/2"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute top-[22px] left-[6px] h-px w-[30px] bg-[#637cdc] md:w-7 ${
                      index % 2 === 0 ? 'md:left-auto md:right-1/2' : 'md:left-1/2'
                    }`}
                  />
                  <Reveal
                    delay={index * 70}
                    className={index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2'}
                  >
                    <article className="rounded-lg border border-[#435591] bg-[#1a285b] p-5 sm:p-7 transition-all duration-250 hover:border-[#b2c3ff] hover:-translate-y-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <p className={`${NOTE} text-[12px] inline-flex items-center gap-2 text-[#bbcbff]`}>
                          <Icon className="w-4 h-4 text-[#aebfff]" />
                          {item.category}
                        </p>
                        <span className="font-mono text-xs font-medium text-[#dbe2ff] bg-[#121c44] border border-[#435591] px-2.5 py-1 rounded">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight sm:text-2xl text-[#f7f8ff]">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-sm font-medium text-[#b2c3ff] mt-1">{item.subtitle}</p>
                      )}
                      {item.badge && (
                        <p className="inline-flex mt-2.5 text-xs font-semibold text-[#0d1430] bg-[#cbd6ff] px-2.5 py-0.5 rounded">
                          {item.badge}
                        </p>
                      )}
                      <p className="mt-3 text-sm/6 text-[#dbe2ff] sm:text-base/7">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 3. SKILLS (#skills) */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="scroll-mt-20 border-t border-[#435591] py-16 sm:py-24"
        >
          <div className={FRAME}>
            <Reveal>
              <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end mb-12">
                <div>
                  <p className={`${NOTE} mb-4 text-[#aebfff]`}>03 / Kỹ năng</p>
                  <h2
                    id="skills-heading"
                    className="text-[clamp(2.4rem,5.5vw,5rem)] leading-none font-bold tracking-[-0.06em]"
                  >
                    Năng lực &amp; Công cụ sáng tạo<span className="text-[#aebfff]">.</span>
                  </h2>
                </div>
                <p className="max-w-[38ch] text-sm/6 text-[#c4cbe6] sm:text-base/7">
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
          className="scroll-mt-20 border-t border-[#435591] py-16 sm:py-24"
        >
          <div className={FRAME}>
            <Reveal>
              <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end mb-12">
                <div>
                  <p className={`${NOTE} mb-4 text-[#aebfff]`}>04 / Dự án &amp; Chiến dịch</p>
                  <h2
                    id="projects-heading"
                    className="text-[clamp(2.4rem,5.5vw,5rem)] leading-none font-bold tracking-[-0.06em]"
                  >
                    Các dự án<span className="text-[#aebfff]">.</span>
                  </h2>
                </div>
                <p className="max-w-[44ch] text-sm/6 text-[#c4cbe6] sm:text-base/7">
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
