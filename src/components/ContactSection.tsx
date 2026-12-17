import { Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';
import {
  BehanceIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
} from './SocialIcons';

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28 border-t border-slate-200/80 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-2.5">
              05 / Liên hệ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-title leading-tight">
              Liên hệ mình
            </h2>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-8">
            <div>
              <h3 className="text-lg font-bold text-title">Thông tin liên hệ</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-start gap-4 p-3.5 -mx-3.5 md:mx-0 rounded-xl hover:bg-brand-soft transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-soft text-title shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <p className="text-sm font-medium text-slate-800 group-hover:text-title transition-colors break-all">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="group flex items-start gap-4 p-3.5 -mx-3.5 md:mx-0 rounded-xl hover:bg-brand-soft transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-soft text-brand shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Điện thoại
                  </p>
                  <p className="text-sm font-medium text-slate-800 group-hover:text-title transition-colors">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-3.5 -mx-3.5 md:mx-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-soft text-title shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Địa điểm
                  </p>
                  <p className="text-sm font-medium text-slate-800">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Mạng xã hội
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-title hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={PROFILE.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-title hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-title hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  <InstagramIcon />
                </a>
                <a
                  href={PROFILE.socials.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-title hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  <TikTokIcon />
                </a>
                <a
                  href={PROFILE.socials.behance}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Behance"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-title hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                >
                  <BehanceIcon />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
