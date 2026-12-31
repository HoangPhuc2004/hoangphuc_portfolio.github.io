import { useEffect } from 'react';
import { ArrowUpRight, Building2, Calendar, CheckCircle2, User, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import CampaignVisual from './CampaignVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#070b1d]/80 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex flex-col w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-lg bg-[#10183a] text-[#f7f8ff] shadow-2xl border border-[#435591]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết chiến dịch"
          className="absolute top-3 right-4 z-10 inline-flex items-center justify-center p-1.5 text-[#c4cbe6] hover:text-[#f7f8ff] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 overflow-y-auto">
          <div className="px-4 sm:px-6 pt-10 sm:pt-11">
            <div className="aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden rounded-lg bg-[#1a285b] border border-[#435591]">
              <CampaignVisual visualKey={project.visualKey} client={project.client} />
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[12px] tracking-[0.12em] uppercase text-[#aebfff]">
                {project.campaignType}
              </p>
              <h3
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold text-[#f7f8ff] tracking-tight"
              >
                {project.name}
              </h3>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-[#c4cbe6]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#aebfff]" />
                  {project.client}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#aebfff]" />
                  {project.role}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#aebfff]" />
                  {project.period}
                </span>
              </div>
            </div>

            {/* Key Metrics Highlight */}
            <div className="grid grid-cols-3 gap-3 rounded-lg bg-[#1a285b] border border-[#435591] p-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <p className="text-lg sm:text-xl font-bold text-[#f7f8ff] tracking-tight">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#c4cbe6] mt-0.5">{metric.label}</p>
                </div>
              ))}
            </div>

            <p className="text-[#dbe2ff] leading-relaxed">{project.fullDescription}</p>

            <div className="space-y-3">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#aebfff]">
                Kết quả &amp; Dấu ấn chính
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#dbe2ff]">
                    <CheckCircle2 className="w-4 h-4 text-[#b2c3ff] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#435591]">
              <a
                href={project.caseStudyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#cbd6ff] text-[#0d1430] text-sm font-semibold hover:bg-white transition-colors"
              >
                Xem case study đầy đủ
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#435591] bg-[#1a285b] text-[#f7f8ff] text-sm font-medium hover:border-[#cbd6ff] hover:text-[#cbd6ff] transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
