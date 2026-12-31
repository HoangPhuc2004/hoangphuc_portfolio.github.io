import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from './SocialIcons';

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-[#435591] py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16">
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end mb-12">
            <div>
              <p className="font-mono text-[14px] tracking-[0.12em] uppercase mb-4 text-[#aebfff]">
                05 / Liên hệ
              </p>
              <h2
                id="contact-heading"
                className="text-[clamp(2.4rem,5.5vw,5rem)] leading-none font-bold tracking-[-0.06em] text-[#f7f8ff]"
              >
                Liên hệ mình<span className="text-[#aebfff]">.</span>
              </h2>
            </div>
            <p className="max-w-[34ch] text-sm/6 text-[#c4cbe6] sm:text-base/7">
              Kết nối để trao đổi về cơ hội hợp tác trong lĩnh vực truyền thông và Marketing.
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="rounded-lg border border-[#435591] bg-[#1a285b] p-6 sm:p-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-mono text-[14px] tracking-[0.12em] uppercase text-[#bbcbff]">
                Thông tin liên hệ
              </h3>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#f7f8ff] underline underline-offset-4 hover:text-[#cbd6ff] transition-colors break-all"
              >
                {PROFILE.email}
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-start gap-4 p-4 rounded-lg border border-[#435591]/70 bg-[#121c44]/60 hover:border-[#b2c3ff] hover:bg-[#1f3170] transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#29408a] text-[#cbd6ff] shrink-0 group-hover:bg-[#cbd6ff] group-hover:text-[#0d1430] transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#aebfff]">
                    Email
                  </p>
                  <p className="text-sm font-medium text-[#f7f8ff] group-hover:text-[#cbd6ff] transition-colors break-all mt-1">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="group flex items-start gap-4 p-4 rounded-lg border border-[#435591]/70 bg-[#121c44]/60 hover:border-[#b2c3ff] hover:bg-[#1f3170] transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#29408a] text-[#cbd6ff] shrink-0 group-hover:bg-[#cbd6ff] group-hover:text-[#0d1430] transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#aebfff]">
                    Điện thoại
                  </p>
                  <p className="text-sm font-medium text-[#f7f8ff] group-hover:text-[#cbd6ff] transition-colors mt-1">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-lg border border-[#435591]/70 bg-[#121c44]/60">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#29408a] text-[#cbd6ff] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#aebfff]">
                    Địa điểm
                  </p>
                  <p className="text-sm font-medium text-[#f7f8ff] mt-1">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#435591]/70 space-y-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#aebfff]">
                Mạng xã hội
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#435591] bg-[#121c44]/60 text-[#dbe2ff] hover:border-[#cbd6ff] hover:bg-[#cbd6ff] hover:text-[#0d1430] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={PROFILE.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#435591] bg-[#121c44]/60 text-[#dbe2ff] hover:border-[#cbd6ff] hover:bg-[#cbd6ff] hover:text-[#0d1430] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <FacebookIcon />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#435591] bg-[#121c44]/60 text-[#dbe2ff] hover:border-[#cbd6ff] hover:bg-[#cbd6ff] hover:text-[#0d1430] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <InstagramIcon />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
