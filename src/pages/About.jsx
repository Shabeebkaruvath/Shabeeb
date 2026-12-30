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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10 sm:space-y-14">
      {/* ── M3 PAGE HEADER CARD ── */}
      <section className="m3-enter rounded-[32px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-10 lg:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>About me</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-on-surface leading-[1.08]">
            {PROFILE.name}
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-primary" aria-hidden="true" />
              Machine Learning Developer
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-primary" aria-hidden="true" />
              M.Sc. Computer Science (ML)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
              {PROFILE.location}
            </span>
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/contact"
            className="m3-state m3-focus inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary text-sm font-medium shrink-0 no-underline"
          >
            <span>Contact me</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={CV_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="m3-state m3-focus inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium no-underline"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </section>

      {/* ── BIO & QUOTE ── */}
      <section className="m3-enter m3-delay-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article className="lg:col-span-8 rounded-[28px] bg-surface-container p-6 sm:p-8 space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
          <h2 className="text-2xl font-bold text-on-surface mb-2">Hello</h2>
          <p>
            I&apos;m Shabeeb, a machine learning developer and M.Sc. Computer Science (Machine
            Learning) student at the University of Kerala. I build end-to-end machine learning and
            computer vision pipelines, including OpenTactic, a football defensive formation
            analysis model.
          </p>
          <p>
            I also work as a freelance ReactJS developer, building responsive web applications and
            Progressive Web Apps deployed on GitHub Pages and Vercel.
          </p>
          <p>
            Since August 2025, I&apos;ve been teaching high school Computer Science and Informatics
            Practices at Lesson Academy, Thiruvananthapuram, covering Python, SQL, computer
            networks, web technology, and C++.
          </p>
          <p>
            My interests include machine learning, computer vision, natural language processing,
            web development, and sports technology. If you&apos;re working on any of these,
            let&apos;s connect.
          </p>
        </article>

        <aside className="lg:col-span-4 rounded-[28px] bg-tertiary-container text-on-tertiary-container p-6 sm:p-8 flex flex-col justify-between gap-6">
          <span className="text-xs font-semibold uppercase tracking-widest opacity-80">
            Philosophy
          </span>
          <blockquote className="m-0 font-display text-xl sm:text-2xl font-semibold leading-snug">
            &ldquo;Clean code, thoughtful interaction, and curiosity about AI. That&apos;s what I
            bring to my work every single day.&rdquo;
          </blockquote>
          <span className="text-sm font-medium opacity-80">— {PROFILE.name}</span>
        </aside>
      </section>

      {/* ── DETAILS GRID ── */}
      <section className="m3-enter m3-delay-2 space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
          Details
        </h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 m-0">
          {DETAILS.map(({ label, value, href }) => (
            <div
              key={label}
              className="rounded-[20px] bg-surface-container-low border border-outline-variant/50 p-5 space-y-1"
            >
              <dt className="text-xs font-medium text-on-surface-variant">{label}</dt>
              <dd className="m-0 text-base font-semibold text-on-surface break-words">
                {href ? (
                  <a
                    href={href}
                    className="m3-focus inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 rounded"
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

      {/* ── SKILLS ── */}
      <section className="m3-enter m3-delay-2 rounded-[28px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-8 space-y-6">
        <h2 className="text-2xl font-bold text-on-surface">Skills and tools</h2>
        <div className="divide-y divide-outline-variant/40">
          {SKILL_GROUPS.map(({ group, items }) => (
            <div
              key={group}
              className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start sm:items-center"
            >
              <h3 className="sm:col-span-3 text-sm font-semibold text-on-surface-variant font-sans">
                {group}
              </h3>
              <ul className="sm:col-span-9 flex flex-wrap gap-2 list-none p-0 m-0">
                {items.map((item) => (
                  <li
                    key={item}
                    className="px-3.5 py-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant/60 text-on-surface text-sm font-medium"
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
      <section className="m3-enter m3-delay-3 space-y-6">
        <div className="flex items-center gap-2.5">
          <Calendar className="w-5 h-5 text-primary" aria-hidden="true" />
          <h2 className="text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            My journey
          </h2>
        </div>

        <ol className="relative list-none p-0 m-0 space-y-4 before:content-[''] before:absolute before:left-[38px] before:top-4 before:bottom-4 before:w-0.5 before:bg-outline-variant/60">
          {TIMELINE.map(({ year, title, event }) => (
            <li key={year} className="relative flex items-start gap-4 sm:gap-6">
              <span className="relative z-10 w-[76px] shrink-0 py-1.5 rounded-full bg-primary-container text-on-primary-container text-center text-sm font-bold tabular-nums border-4 border-surface">
                {year}
              </span>
              <div className="flex-1 rounded-[20px] bg-surface-container border border-outline-variant/40 p-4 sm:p-5 space-y-1">
                <h3 className="text-base font-bold text-on-surface font-display">{title}</h3>
                <p className="m-0 text-sm sm:text-base text-on-surface-variant leading-relaxed">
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