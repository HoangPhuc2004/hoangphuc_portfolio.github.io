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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/55 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-stone-200"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết chiến dịch"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 text-stone-700 shadow-sm border border-stone-200 hover:bg-stone-100 hover:text-stone-900 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[16/10] w-full overflow-hidden bg-stone-100 border-b border-stone-200">
          <CampaignVisual visualKey={project.visualKey} client={project.client} />
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-soft text-brand"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight pt-1"
            >
              {project.name}
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-stone-500">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-brand" />
                {project.client}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-brand" />
                {project.role}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand" />
                {project.period}
              </span>
            </div>
          </div>

          {/* Key Metrics Highlight */}
          <div className="grid grid-cols-3 gap-3 rounded-2xl bg-sand/70 border border-stone-200/80 p-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <p className="text-lg sm:text-xl font-bold text-brand tracking-tight">
                  {metric.value}
                </p>
                <p className="text-xs text-stone-600 mt-0.5">{metric.label}</p>
              </div>
            ))}
          </div>

          <p className="text-stone-600 leading-relaxed">{project.fullDescription}</p>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-900">
              Kết quả & Dấu ấn chính
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm text-stone-600">
                  <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-100">
            <a
              href={project.caseStudyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-brand-dark transition-colors"
            >
              Xem case study đầy đủ
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-700 text-sm font-medium hover:border-brand/40 hover:text-brand transition-colors cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
