import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  GraduationCap,
  Briefcase,
  Mail,
  Sparkles,
  Calendar,
  Download,
} from 'lucide-react';
import { PROFILE, DETAILS, SKILL_GROUPS, TIMELINE } from '../data/portfolio';

const CV_DOWNLOAD_URL =
  'https://drive.google.com/uc?export=download&id=1Omv4ikla_8k303oi-UvGuTWVLagTHJdZ';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-8 pb-8 space-y-6 sm:space-y-8">
      {/* ── M3 EXPRESSIVE PAGE HEADER CARD ── */}
      <section className="m3-enter relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] bg-surface-container/80 backdrop-blur-xl border border-outline-variant/30 shadow-[0_8px_32px_rgba(0,0,0,0.05)] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-secondary-container/45 blur-3xl"
        />

        <div className="relative z-10 space-y-4 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-container/90 text-on-secondary-container border border-outline-variant/20 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
            <span>About me</span>
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-on-surface m-0">
            {PROFILE.name}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/80 border border-outline-variant/25 font-medium">
              <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              Machine Learning Developer
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/80 border border-outline-variant/25 font-medium">
              <GraduationCap className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              M.Sc. Computer Science (ML)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest/80 border border-outline-variant/25 font-medium">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-2.5 shrink-0">
          <Link
            to="/contact"
            className="m3-focus inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-primary text-on-primary text-sm font-medium shadow-sm transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-110 active:scale-95 no-underline"
          >
            <span>Contact me</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
          </Link>
          <a
            href={CV_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="m3-focus inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant/20 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-95 active:scale-95 no-underline"
          >
            <Download className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </section>

      {/* ── BIO ── */}
      <section className="m3-enter m3-delay-1">
        <article className="rounded-[2rem] bg-surface-container/80 backdrop-blur-lg border border-outline-variant/30 p-6 sm:p-8 lg:p-10 space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-on-surface tracking-tight m-0 pb-1">
            Hello
          </h2>
          <p className="m-0">
            I&apos;m Shabeeb, a machine learning developer and M.Sc. Computer Science (Machine
            Learning) student at the University of Kerala. I build end-to-end machine learning and
            computer vision pipelines, including OpenTactic, a football defensive formation
            analysis model.
          </p>
          <p className="m-0">
            I also work as a freelance ReactJS developer, building responsive web applications and
            Progressive Web Apps deployed on GitHub Pages and Vercel.
          </p>
          <p className="m-0">
            Since August 2025, I&apos;ve been teaching high school Computer Science and Informatics
            Practices at Lesson Academy, Thiruvananthapuram, covering Python, SQL, computer
            networks, web technology, and C++.
          </p>
          <p className="m-0">
            My interests include machine learning, computer vision, natural language processing,
            web development, and sports technology. If you&apos;re working on any of these,
            let&apos;s connect.
          </p>
        </article>
      </section>

      {/* ── DETAILS BENTO GRID ── */}
      <section className="m3-enter m3-delay-2 space-y-4">
        <h2 className="px-2 font-display text-xl sm:text-2xl font-bold text-on-surface tracking-tight m-0">
          Details
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 m-0">
          {DETAILS.map(({ label, value, href }) => (
            <div
              key={label}
              className="rounded-[1.75rem] bg-surface-container-low/90 border border-outline-variant/30 p-5 space-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-container hover:-translate-y-0.5"
            >
              <dt className="text-xs font-medium text-on-surface-variant">{label}</dt>
              <dd className="m-0 text-sm sm:text-base font-semibold text-on-surface break-words">
                {href ? (
                  <a
                    href={href}
                    className="m3-focus inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 rounded-full"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{value}</span>
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── SKILLS & TOOLS ── */}
      <section className="m3-enter m3-delay-2 rounded-[2rem] bg-surface-container-low/90 border border-outline-variant/35 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
            <Sparkles className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface tracking-tight m-0">
            Skills &amp; tools
          </h2>
        </div>

        <div className="divide-y divide-outline-variant/30">
          {SKILL_GROUPS.map(({ group, items }) => (
            <div
              key={group}
              className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start sm:items-center"
            >
              <h3 className="sm:col-span-3 text-sm font-semibold text-on-surface-variant font-sans m-0">
                {group}
              </h3>
              <ul className="sm:col-span-9 flex flex-wrap gap-2 list-none p-0 m-0">
                {items.map((item) => (
                  <li
                    key={item}
                    className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest/85 border border-outline-variant/30 text-on-surface text-xs sm:text-sm font-medium transition-colors duration-200 hover:bg-secondary-container/60 hover:text-on-secondary-container"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── JOURNEY TIMELINE ── */}
      <section className="m3-enter m3-delay-3 space-y-5">
        <div className="px-2 flex items-center gap-3">
          <span className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
            <Calendar className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-on-surface tracking-tight m-0">
            My journey
          </h2>
        </div>

        <ol className="relative list-none p-0 m-0 space-y-3.5 before:content-[''] before:absolute before:left-[38px] before:top-4 before:bottom-4 before:w-0.5 before:bg-outline-variant/40">
          {TIMELINE.map(({ year, title, event }) => (
            <li key={year} className="relative flex items-start gap-4 sm:gap-5">
              <span className="relative z-10 w-[76px] shrink-0 py-1.5 rounded-full bg-primary-container text-on-primary-container text-center text-xs sm:text-sm font-bold tabular-nums ring-4 ring-surface shadow-sm">
                {year}
              </span>
              <div className="flex-1 rounded-[1.75rem] bg-surface-container/80 backdrop-blur-lg border border-outline-variant/30 p-5 space-y-1.5 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-surface-container-high hover:-translate-y-0.5">
                <h3 className="text-base font-bold text-on-surface font-display m-0">
                  {title}
                </h3>
                <p className="m-0 text-sm text-on-surface-variant leading-relaxed">
                  {event}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}