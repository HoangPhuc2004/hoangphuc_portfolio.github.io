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
      className="scroll-mt-20 border-t border-[#435591] pt-8 sm:pt-12 pb-14 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16">
        <Reveal>
          <div className="space-y-3 mb-10">
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2rem,4vw,3.85rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-[#f7f8ff] sm:whitespace-nowrap"
            >
              Liên hệ mình<span className="text-[#aebfff]">.</span>
            </h2>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.7] text-[#c4cbe6]">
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
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#aebfff]">
                    Email
                  </p>
                  <p className="text-[14.5px] font-medium text-[#f7f8ff] group-hover:text-[#cbd6ff] transition-colors break-all mt-1">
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
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#aebfff]">
                    Điện thoại
                  </p>
                  <p className="text-[14.5px] font-medium text-[#f7f8ff] group-hover:text-[#cbd6ff] transition-colors mt-1">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-lg border border-[#435591]/70 bg-[#121c44]/60">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#29408a] text-[#cbd6ff] shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#aebfff]">
                    Địa điểm
                  </p>
                  <p className="text-[14.5px] font-medium text-[#f7f8ff] mt-1">{PROFILE.location}</p>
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
