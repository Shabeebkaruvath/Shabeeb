import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  Loader2,
} from 'lucide-react';
import { PROFILE, SOCIALS } from '../data/portfolio';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

function OutlinedField({ id, label, type = 'text', value, onChange, multiline = false, rows = 5, maxHint }) {
  const active = value.length > 0;
  const InputTag = multiline ? 'textarea' : 'input';

  return (
    <div className="relative">
      <InputTag
        id={id}
        name={id}
        type={multiline ? undefined : type}
        rows={multiline ? rows : undefined}
        required
        value={value}
        onChange={onChange}
        placeholder=" "
        className={`peer w-full rounded-xl bg-transparent border border-outline px-4 text-sm sm:text-base text-on-surface outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary ${
          multiline ? 'pt-5 pb-3 resize-y min-h-[140px] leading-relaxed' : 'h-14 pt-2'
        }`}
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-3 px-1 bg-surface-container-low text-on-surface-variant transition-all duration-150 origin-left ${
          active
            ? '-top-2.5 text-xs font-medium text-primary'
            : 'top-4 text-sm sm:text-base peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-medium peer-focus:text-primary'
        }`}
      >
        {label}
      </label>
      {maxHint !== undefined && (
        <div className="mt-1.5 px-1 flex justify-end text-xs text-on-surface-variant tabular-nums">
          {maxHint} characters
        </div>
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(PROFILE.formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10">
      {/* ── M3 PAGE HEADER ── */}
      <section className="m3-enter rounded-[32px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success-container text-on-success-container text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-on-surface m-0">
          Get in touch
        </h1>
        <p className="text-base text-on-surface-variant max-w-2xl m-0">
          Send a message using the form below or reach out directly by email. I usually reply
          within 24 hours.
        </p>
      </section>

      <div className="m3-enter m3-delay-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* ── LEFT COLUMN: INFO & SOCIAL CARDS ── */}
        <div className="lg:col-span-5 space-y-5">
          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="rounded-[24px] bg-surface-container p-5 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-xs font-medium text-on-surface-variant m-0">Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm sm:text-base font-semibold text-on-surface hover:text-primary break-all no-underline"
                >
                  {PROFILE.email}
                </a>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="m3-state m3-focus inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-xs font-medium cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] bg-surface-container p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-on-surface-variant m-0">Location</p>
                <p className="text-sm sm:text-base font-semibold text-on-surface m-0">
                  {PROFILE.location} (IST)
                </p>
              </div>
            </div>

            <div className="rounded-[24px] bg-surface-container p-5 flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-on-surface-variant m-0">Response time</p>
                <p className="text-sm sm:text-base font-semibold text-on-surface m-0">
                  Within 24 hours
                </p>
              </div>
            </div>
          </div>

          {/* M3 List Card for Social Links */}
          <div className="rounded-[24px] bg-surface-container-low border border-outline-variant/50 overflow-hidden">
            <div className="px-5 pt-4 pb-2">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant m-0 font-sans">
                Elsewhere
              </h2>
            </div>
            <ul className="list-none p-0 m-0 divide-y divide-outline-variant/40">
              {SOCIALS.map(({ id, label, href, handle }) => {
                const Icon = SOCIAL_ICONS[id];
                return (
                  <li key={id}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="m3-state m3-focus flex items-center justify-between gap-4 px-5 py-3.5 text-on-surface no-underline"
                    >
                      <span className="flex items-center gap-3.5">
                        <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                        <span>
                          <span className="block text-sm font-semibold">{label}</span>
                          <span className="block text-xs text-on-surface-variant">{handle}</span>
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* ── RIGHT COLUMN: M3 OUTLINED FORM CARD ── */}
        <div className="lg:col-span-7">
          {status === 'success' ? (
            <div className="rounded-[28px] bg-success-container text-on-success-container p-8 sm:p-12 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-surface-container-lowest/60 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-success" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold m-0">Message sent</h2>
                <p className="text-sm sm:text-base opacity-85 max-w-md mx-auto m-0">
                  Thanks for reaching out! Your message has been received and I&apos;ll reply as
                  soon as possible.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="m3-state m3-focus inline-flex items-center gap-2 px-6 py-3 rounded-full bg-success text-white font-medium text-sm cursor-pointer"
              >
                <span>Send another message</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-8 space-y-6 m3-elevation-1"
            >
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-on-surface m-0">Send a message</h2>
                <p className="text-sm text-on-surface-variant m-0">
                  All fields are required.
                </p>
              </div>

              <div className="space-y-5">
                <OutlinedField
                  id="name"
                  label="Your name"
                  value={form.name}
                  onChange={handleChange}
                />
                <OutlinedField
                  id="email"
                  label="Email address"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                />
                <OutlinedField
                  id="message"
                  label="Message"
                  value={form.message}
                  onChange={handleChange}
                  multiline
                  rows={5}
                  maxHint={form.message.length}
                />
              </div>

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 p-4 rounded-2xl bg-error-container text-on-error-container text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Something went wrong while sending your message. Please try again or email{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-semibold underline underline-offset-2"
                    >
                      {PROFILE.email}
                    </a>{' '}
                    directly.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="m3-state m3-focus inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary text-sm sm:text-base font-medium m3-elevation-1 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send message</span>
                    </>
                  )}
                </button>

                <span className="text-xs text-on-surface-variant">
                  Powered by Formspree
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
