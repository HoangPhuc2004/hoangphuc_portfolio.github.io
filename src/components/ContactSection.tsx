import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_CONFIG, PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';
import {
  BehanceIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
} from './SocialIcons';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);

  const validate = (current: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!current.name.trim()) {
      nextErrors.name = 'Vui lòng nhập họ và tên của bạn.';
    }

    if (!current.email.trim()) {
      nextErrors.email = 'Vui lòng nhập địa chỉ email.';
    } else if (!EMAIL_REGEX.test(current.email.trim())) {
      nextErrors.email = 'Địa chỉ email chưa đúng định dạng (ví dụ: ten@email.com).';
    }

    if (!current.message.trim()) {
      nextErrors.message = 'Vui lòng nhập nội dung tin nhắn.';
    } else if (current.message.trim().length < 10) {
      nextErrors.message = 'Nội dung cần tối thiểu 10 ký tự để tôi hiểu rõ yêu cầu của bạn.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);

    const trimmed = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };

    const web3Key = CONTACT_CONFIG.web3formsAccessKey.trim();
    const formspreeUrl = CONTACT_CONFIG.formspreeEndpoint.trim();

    if (!web3Key && !formspreeUrl) {
      const subject = encodeURIComponent(`[Portfolio] Liên hệ từ ${trimmed.name}`);
      const body = encodeURIComponent(
        `Họ tên: ${trimmed.name}\nEmail: ${trimmed.email}\n\nNội dung:\n${trimmed.message}`,
      );
      setFallbackMailto(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`);
      setSubmitted(true);
      setValues({ name: '', email: '', message: '' });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = web3Key
        ? await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              access_key: web3Key,
              subject: `[Portfolio] Tin nhắn mới từ ${trimmed.name}`,
              from_name: trimmed.name,
              name: trimmed.name,
              email: trimmed.email,
              message: trimmed.message,
            }),
          })
        : await fetch(formspreeUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(trimmed),
          });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || (web3Key && data && data.success === false)) {
        throw new Error(data?.message || 'Không thể gửi tin nhắn lúc này.');
      }

      setFallbackMailto(null);
      setSubmitted(true);
      setValues({ name: '', email: '', message: '' });
    } catch {
      setSubmitError(
        `Chưa thể gửi tin nhắn tự động. Vui lòng thử lại hoặc gửi email trực tiếp tới ${PROFILE.email}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28 border-t border-stone-200/80">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand mb-2.5">
              05 / Liên hệ
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 leading-tight">
              Kết nối cùng tôi
            </h2>
            <p className="mt-3 text-stone-600">
              Bạn đang tìm kiếm người đồng hành cho chiến dịch sắp tới hay muốn thảo luận về định vị
              thương hiệu? Hãy gửi lời nhắn cho tôi.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7" delay={60}>
            <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs">
              <div className="mb-6 pb-5 border-b border-stone-100">
                <p className="font-display italic text-xl sm:text-2xl font-semibold text-stone-900">
                  Cùng tạo nên câu chuyện cho thương hiệu của bạn
                </p>
                <p className="text-xs text-stone-500 mt-1">
                  Phản hồi nhanh chóng trong vòng 24 giờ làm việc.
                </p>
              </div>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-8 text-center space-y-4"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-soft text-brand">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-stone-900">
                      {fallbackMailto ? 'Tin nhắn đã được chuẩn bị!' : 'Gửi tin nhắn thành công!'}
                    </h3>
                    <p className="text-sm text-stone-600 max-w-md mx-auto">
                      {fallbackMailto
                        ? 'Bấm nút bên dưới để mở ứng dụng Email và gửi tin nhắn trực tiếp tới hộp thư của tôi.'
                        : 'Cảm ơn bạn đã liên hệ. Tôi đã nhận được thông tin và sẽ phản hồi qua email trong thời gian sớm nhất.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {fallbackMailto && (
                      <a
                        href={fallbackMailto}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-brand-dark transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        Gửi qua ứng dụng Email
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFallbackMailto(null);
                      }}
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-stone-200 text-sm font-medium text-stone-700 hover:border-brand/40 hover:text-brand transition-colors cursor-pointer"
                    >
                      Gửi tin nhắn khác
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-stone-800 mb-1.5"
                    >
                      Họ tên <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Nhập họ và tên của bạn"
                      value={values.name}
                      onChange={(event) => handleChange('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 bg-canvas/70 transition-colors focus:bg-white ${
                        errors.name
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-stone-200 hover:border-stone-300 focus:border-brand'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-stone-800 mb-1.5"
                    >
                      Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="ban@example.com"
                      value={values.email}
                      onChange={(event) => handleChange('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 bg-canvas/70 transition-colors focus:bg-white ${
                        errors.email
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-stone-200 hover:border-stone-300 focus:border-brand'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-stone-800 mb-1.5"
                    >
                      Nội dung <span className="text-rose-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Chia sẻ ngắn gọn về thương hiệu, chiến dịch hoặc cơ hội hợp tác..."
                      value={values.message}
                      onChange={(event) => handleChange('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 bg-canvas/70 transition-colors focus:bg-white resize-y ${
                        errors.message
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-stone-200 hover:border-stone-300 focus:border-brand'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-rose-600"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-brand text-white text-sm font-semibold shadow-xs hover:bg-brand-dark hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-200 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Đang gửi...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Gửi
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact Info & Social Links */}
          <Reveal className="lg:col-span-5" delay={140}>
            <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-8">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-stone-900">Thông tin liên hệ</h3>
                <p className="text-sm text-stone-500">
                  Bạn cũng có thể liên hệ trực tiếp qua các kênh bên dưới.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-start gap-4 p-3.5 -mx-3.5 rounded-xl hover:bg-sand/60 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-soft text-brand shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-stone-400">
                      Email
                    </p>
                    <p className="text-sm font-medium text-stone-800 group-hover:text-brand transition-colors break-all">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="group flex items-start gap-4 p-3.5 -mx-3.5 rounded-xl hover:bg-sand/60 transition-colors"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-warm-soft text-warm shrink-0 group-hover:bg-warm group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-stone-400">
                      Điện thoại
                    </p>
                    <p className="text-sm font-medium text-stone-800 group-hover:text-brand transition-colors">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-3.5 -mx-3.5">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-stone-100 text-stone-600 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-stone-400">
                      Địa điểm
                    </p>
                    <p className="text-sm font-medium text-stone-800">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-stone-100 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Mạng xã hội
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-stone-200 bg-white text-stone-600 hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href={PROFILE.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-stone-200 bg-white text-stone-600 hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <FacebookIcon />
                  </a>
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-stone-200 bg-white text-stone-600 hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <InstagramIcon />
                  </a>
                  <a
                    href={PROFILE.socials.tiktok}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="TikTok"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-stone-200 bg-white text-stone-600 hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <TikTokIcon />
                  </a>
                  <a
                    href={PROFILE.socials.behance}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Behance"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-stone-200 bg-white text-stone-600 hover:border-brand hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <BehanceIcon />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
