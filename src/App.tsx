import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  Download,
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
  CAMPAIGN_FILTERS,
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CampaignFilter,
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
    iconBg: 'bg-brand-soft text-brand',
    badge:
      'bg-brand-soft/80 text-stone-800 border-brand/15 hover:bg-brand hover:text-white hover:border-brand',
  },
  digital: {
    iconBg: 'bg-warm-soft text-warm',
    badge:
      'bg-warm-soft/90 text-stone-800 border-warm/25 hover:bg-warm hover:text-stone-950 hover:border-warm',
  },
  soft: {
    iconBg: 'bg-stone-100 text-stone-700',
    badge:
      'bg-sand/80 text-stone-800 border-stone-200 hover:bg-stone-900 hover:text-white hover:border-stone-900',
  },
} as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<CampaignFilter>('Tất cả');
  const [cvToast, setCvToast] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Tất cả') return PROJECTS;
    return PROJECTS.filter((project) => project.campaignType === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 16);

      // Show floating back-to-top button after scrolling past the first section (#about)
      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        setShowBackToTop(aboutRect.bottom <= 96);
      } else {
        setShowBackToTop(scrollY > 520);
      }

      // Scroll spy: detect the section currently in view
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
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDownloadCV = () => {
    if (PROFILE.cvUrl) {
      const link = document.createElement('a');
      link.href = PROFILE.cvUrl;
      link.download = 'CV.pdf';
      link.target = '_blank';
      link.rel = 'noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();

      setCvToast(true);
      window.setTimeout(() => setCvToast(false), 3200);
      return;
    }

    const cvContent = [
      `HỒ SƠ NĂNG LỰC (CV) — ${PROFILE.fullName}`,
      `Vị trí: ${PROFILE.role}`,
      `Địa điểm: ${PROFILE.location}`,
      `Email: ${PROFILE.email}`,
      `Điện thoại: ${PROFILE.phone}`,
      '',
      'GIỚI THIỆU',
      PROFILE.bio,
      '',
      'HỌC VẤN',
      ...EDUCATION_ITEMS.map(
        (item) => `- ${item.period} | ${item.school} — ${item.major}\n  ${item.description}`,
      ),
      '',
      'CHỨNG CHỈ',
      ...CERTIFICATIONS.map((cert) => `- ${cert.name} (${cert.issuer}, ${cert.year})`),
      '',
      'KỸ NĂNG CHÍNH',
      ...SKILL_GROUPS.map(
        (group) => `- ${group.title}: ${group.items.map((skill) => skill.name).join(', ')}`,
      ),
    ].join('\n');

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Communications-Marketing.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setCvToast(true);
    window.setTimeout(() => setCvToast(false), 3200);
  };

  return (
    <div className="min-h-screen bg-canvas text-stone-900 selection:bg-brand-soft selection:text-brand-dark">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-brand focus:text-white focus:text-sm focus:font-medium"
      >
        Chuyển đến nội dung chính
      </a>

      <Header
        activeSection={activeSection}
        isScrolled={isScrolled}
        onNavigate={scrollToSection}
        onScrollTop={scrollToTop}
      />

      <main className="pt-16">
        {/* 1. ABOUT ME (#about) */}
        <section
          id="about"
          className="scroll-mt-20 relative overflow-hidden py-16 sm:py-24 lg:py-28"
        >
          {/* Subtle Editorial Ambient Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-warm/12 blur-3xl -z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-24 w-[340px] h-[340px] rounded-full bg-brand/8 blur-3xl -z-10"
          />

          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
                {/* Text Column */}
                <div className="md:col-span-7 order-2 md:order-1 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-warm-soft border border-warm/30 text-stone-800 text-xs font-medium">
                    <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                    {PROFILE.availability}
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                      01 / Giới thiệu
                    </p>
                    <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-stone-900 leading-[1.1]">
                      {PROFILE.fullName}
                    </h1>
                    <p className="text-lg sm:text-xl font-semibold text-brand">
                      {PROFILE.role}
                    </p>
                  </div>

                  <p className="text-base text-stone-600 leading-relaxed max-w-xl">
                    {PROFILE.bio}
                  </p>

                  {/* 3 Highlight Stats */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-1 max-w-lg">
                    {PROFILE.stats.map((stat, idx) => (
                      <div
                        key={stat.label}
                        className={`rounded-2xl border p-3.5 sm:p-4 transition-transform duration-200 hover:-translate-y-0.5 ${
                          idx === 0
                            ? 'bg-brand-soft/80 border-brand/15'
                            : idx === 1
                              ? 'bg-warm-soft/90 border-warm/25'
                              : 'bg-white border-stone-200/90'
                        }`}
                      >
                        <p className="font-display text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
                          {stat.value}
                        </p>
                        <p className="text-xs font-medium text-stone-600 mt-1">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      type="button"
                      onClick={handleDownloadCV}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand text-white text-sm font-semibold shadow-sm shadow-brand/20 hover:bg-brand-dark hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      Tải CV
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('contact')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm font-semibold hover:border-brand hover:text-brand hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                    >
                      Liên hệ tôi
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Profile Photo Column */}
                <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
                  <div className="relative w-64 sm:w-80 md:w-full max-w-[360px]">
                    {/* Warm Offset Editorial Frame */}
                    <div
                      aria-hidden="true"
                      className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-brand/20 via-warm/25 to-sand -z-10 rotate-2"
                    />
                    <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-white bg-white shadow-xl shadow-stone-900/10">
                      <img
                        src={PROFILE.avatar}
                        alt={`Ảnh đại diện của ${PROFILE.fullName}`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    {/* Editorial Floating Tag */}
                    <div className="absolute -bottom-4 -left-4 sm:-left-6 rounded-2xl bg-white/95 backdrop-blur-sm border border-stone-200/90 px-4 py-3 shadow-lg">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                        Brand Storytelling
                      </p>
                      <p className="text-xs font-medium text-stone-700 mt-0.5">
                        Chiến lược & Cảm xúc thương hiệu
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. EDUCATION (#education) */}
        <section
          id="education"
          className="scroll-mt-20 py-20 sm:py-28 border-t border-stone-200/80 bg-sand/45"
        >
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-2.5">
                  02 / Học vấn
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
                  Hành trình học thuật & Chứng chỉ
                </h2>
                <p className="mt-3 text-stone-600">
                  Nền tảng bài bản về Báo chí, Truyền thông, Marketing và Quan hệ Công chúng kết hợp
                  các chứng chỉ thực chiến quốc tế.
                </p>
              </div>
            </Reveal>

            {/* Vertical Education Timeline */}
            <div className="relative pl-7 sm:pl-9 space-y-8 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-stone-300/90">
              {EDUCATION_ITEMS.map((item, index) => (
                <Reveal key={item.id} delay={index * 90}>
                  <article className="relative group">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-7 sm:-left-9 top-6 flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-brand text-brand shadow-xs transition-transform duration-200 group-hover:scale-110"
                    >
                      <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>

                    <div className="rounded-3xl border border-stone-200/90 bg-white p-6 sm:p-7 shadow-xs transition-all duration-250 hover:border-brand/35 hover:shadow-md hover:-translate-y-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-brand-soft text-brand">
                          {item.period}
                        </span>
                        {item.badge && (
                          <span className="text-xs font-semibold text-stone-700 bg-warm-soft border border-warm/25 px-2.5 py-1 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-stone-900">
                        {item.school}
                      </h3>
                      <p className="text-sm font-semibold text-brand mt-1">{item.major}</p>
                      <p className="text-sm text-stone-600 leading-relaxed mt-3">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Certifications Sub-group */}
            <div className="mt-16 pt-12 border-t border-stone-200/90">
              <Reveal>
                <div className="flex items-center gap-3 mb-7">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-warm-soft text-warm border border-warm/25">
                    <Award className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
                      Chứng chỉ
                    </h3>
                    <p className="text-xs text-stone-500">
                      Chứng nhận chuyên môn về Digital Marketing & Nội dung
                    </p>
                  </div>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {CERTIFICATIONS.map((cert, index) => (
                  <Reveal key={cert.id} delay={index * 80} className="h-full">
                    <div className="h-full flex flex-col rounded-2xl border border-stone-200/90 bg-white p-6 shadow-xs transition-all duration-250 hover:border-warm hover:shadow-md hover:-translate-y-0.5">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                          {cert.issuer}
                        </span>
                        <span className="text-xs font-medium text-stone-500 bg-sand px-2.5 py-0.5 rounded-full">
                          {cert.year}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-stone-900 leading-snug">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-stone-600 leading-relaxed mt-2.5 flex-1">
                        {cert.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SKILLS (#skills) */}
        <section
          id="skills"
          className="scroll-mt-20 py-20 sm:py-28 border-t border-stone-200/80"
        >
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-2.5">
                  03 / Kỹ năng
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
                  Năng lực & Công cụ sáng tạo
                </h2>
                <p className="mt-3 text-stone-600">
                  Sự giao thoa giữa tư duy chiến lược thương hiệu, nền tảng công cụ số và kỹ năng kể
                  chuyện giàu cảm xúc.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SKILL_GROUPS.map((group, groupIndex) => {
                const Icon = SKILL_ICONS[group.id];
                const style = SKILL_STYLES[group.id];

                return (
                  <Reveal key={group.id} delay={groupIndex * 90} className="h-full">
                    <div className="h-full rounded-3xl border border-stone-200/90 bg-white p-6 sm:p-7 shadow-xs transition-all duration-250 hover:border-brand/35 hover:shadow-md">
                      <div className="flex items-center gap-3.5 mb-5">
                        <span
                          className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl shrink-0 ${style.iconBg}`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <div>
                          <h3 className="text-lg font-bold text-stone-900">{group.title}</h3>
                          <p className="text-xs text-stone-500 mt-0.5">{group.subtitle}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-2">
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
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. PROJECTS / CAMPAIGNS (#projects) */}
        <section
          id="projects"
          className="scroll-mt-20 py-20 sm:py-28 border-t border-stone-200/80 bg-sand/45"
        >
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-2.5">
                    04 / Dự án & Chiến dịch
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
                    Chiến dịch & Case Study tiêu biểu
                  </h2>
                  <p className="mt-3 text-stone-600">
                    Các chiến dịch truyền thông tích hợp đã thực hiện cùng thương hiệu, tập trung
                    vào độ phủ, mức độ gắn kết và hiệu quả tăng trưởng thực tế.
                  </p>
                </div>
              </div>

              {/* Campaign Category Filter Buttons */}
              <div
                role="group"
                aria-label="Lọc chiến dịch theo danh mục"
                className="flex flex-wrap items-center gap-2.5 mb-10"
              >
                {CAMPAIGN_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-brand text-white shadow-sm shadow-brand/25'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-brand/40 hover:text-brand'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredProjects.map((project, index) => (
                <Reveal key={project.id} delay={index * 90} className="h-full">
                  <article className="group h-full flex flex-col rounded-3xl border border-stone-200/90 bg-white overflow-hidden shadow-xs transition-all duration-300 hover:border-brand/40 hover:shadow-xl hover:shadow-stone-900/8 hover:-translate-y-1">
                    {/* Campaign Visual */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-stone-100">
                      <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                        <CampaignVisual visualKey={project.visualKey} client={project.client} />
                      </div>
                      {/* Campaign Type Tags Overlay */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag, tagIdx) => (
                          <span
                            key={tag}
                            className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm shadow-xs ${
                              tagIdx === 0
                                ? 'bg-brand text-white'
                                : 'bg-white/90 text-stone-800'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="flex-1 flex flex-col p-6 sm:p-7">
                      <p className="text-xs font-semibold uppercase tracking-wider text-warm">
                        Khách hàng: {project.client}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-900 mt-1.5 leading-snug group-hover:text-brand transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed mt-2.5 flex-1">
                        {project.shortDescription}
                      </p>

                      {/* Key Result Metrics */}
                      <div className="grid grid-cols-3 gap-2.5 mt-5 p-3.5 rounded-2xl bg-canvas border border-stone-200/80">
                        {project.metrics.map((metric) => (
                          <div key={metric.label} className="text-center">
                            <p className="text-base sm:text-lg font-bold text-brand tracking-tight">
                              {metric.value}
                            </p>
                            <p className="text-[11px] font-medium text-stone-500 mt-0.5">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2.5 pt-5 mt-5 border-t border-stone-100">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand text-white text-xs sm:text-sm font-semibold hover:bg-brand-dark transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          Xem chi tiết
                        </button>
                        <a
                          href={project.caseStudyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-800 text-xs sm:text-sm font-semibold hover:border-brand/40 hover:text-brand transition-colors"
                        >
                          Xem case study
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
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
      </main>

      {/* FOOTER */}
      <footer className="border-t border-stone-200/90 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-500 text-center sm:text-left">
            © {new Date().getFullYear()} {PROFILE.brandName}. Bảo lưu mọi quyền.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-stone-200 bg-canvas text-sm font-medium text-stone-700 hover:border-brand/40 hover:bg-brand-soft hover:text-brand transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            Lên đầu trang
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

      {/* CV Download Toast */}
      {cvToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-stone-900 text-white text-sm font-medium shadow-lg"
        >
          Đã tải xuống tệp CV mẫu thành công.
        </div>
      )}
    </div>
  );
}
