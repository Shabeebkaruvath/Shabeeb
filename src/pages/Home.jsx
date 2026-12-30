import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  BrainCircuit,
  MapPin,
  Sparkles,
  ExternalLink,
  Mail,
} from 'lucide-react';
import profileImage from '../assets/image1.jpg';
import {
  PROFILE,
  FACTS,
  SERVICES,
  SKILL_GROUPS,
  PROJECTS,
} from '../data/portfolio';

const SERVICE_ICONS = {
  web: { Icon: Code2, bg: 'bg-primary-container', fg: 'text-on-primary-container' },
  ml: { Icon: BrainCircuit, bg: 'bg-tertiary-container', fg: 'text-on-tertiary-container' },
};

export default function Home() {
  const [imgError, setImgError] = useState(false);
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12 sm:space-y-16">
      {/* ── EXPRESSIVE M3 HERO SURFACE ── */}
      <section className="m3-enter relative overflow-hidden rounded-[32px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-10 lg:p-14">
        {/* Subtle M3 tonal expressive background shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-container/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-tertiary-container/40 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Intro Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-success-container text-on-success-container text-xs sm:text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-3">
              <p className="text-base sm:text-lg font-medium text-primary">
                Hi, I&apos;m {PROFILE.name}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-on-surface">
                {PROFILE.headline}
              </h1>
            </div>

            <div className="space-y-2.5 max-w-xl text-on-surface-variant">
              <p className="text-base sm:text-lg leading-relaxed text-on-surface/90">
                {PROFILE.bioLead}
              </p>
              <p className="text-sm sm:text-base leading-relaxed">{PROFILE.bioSub}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/projects"
                className="m3-state m3-focus inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary font-medium text-sm sm:text-base m3-elevation-1 no-underline transition-shadow hover:m3-elevation-2"
              >
                <span>View projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="m3-state m3-focus inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-secondary-container text-on-secondary-container font-medium text-sm sm:text-base no-underline"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Get in touch</span>
              </Link>
            </div>
          </div>

          {/* Portrait Container */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
              {/* Tonal offset shape behind portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-[32px] bg-primary-container/70"
              />
              <div className="relative rounded-[32px] overflow-hidden bg-surface-container-highest border border-outline-variant/60 aspect-square m3-elevation-1">
                {!imgError ? (
                  <img
                    src={profileImage}
                    alt={`Portrait of ${PROFILE.fullName}`}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label="Initials SK"
                    className="w-full h-full flex items-center justify-center bg-primary-container text-on-primary-container font-display font-bold text-5xl"
                  >
                    {PROFILE.shortName}
                  </div>
                )}
              </div>

              {/* Floating M3 location pill */}
              <div className="absolute -bottom-3 left-4 right-4 sm:right-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-lowest/95 backdrop-blur-md border border-outline-variant/60 text-on-surface text-xs sm:text-sm font-medium m3-elevation-2">
                <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK FACTS (M3 Tonal Bento Cards) ── */}
      <section aria-label="Quick facts" className="m3-enter m3-delay-1">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 m-0">
          {FACTS.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-[24px] bg-surface-container p-5 sm:p-6 border border-outline-variant/40 flex flex-col justify-between gap-2"
            >
              <dt className="font-display text-2xl sm:text-3xl font-bold text-primary tracking-tight">
                {value}
              </dt>
              <dd className="m-0 text-xs sm:text-sm text-on-surface-variant leading-snug">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── WHAT I DO (M3 Filled Service Cards) ── */}
      <section className="m3-enter m3-delay-2 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Focus areas
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-on-surface">
            What I build
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {SERVICES.map(({ id, title, text, highlights }) => {
            const { Icon, bg, fg } = SERVICE_ICONS[id];
            return (
              <article
                key={id}
                className="rounded-[28px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-8 flex flex-col gap-5 transition-shadow hover:m3-elevation-1"
              >
                <div className={`w-12 h-12 rounded-2xl ${bg} ${fg} flex items-center justify-center`}>
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-bold text-on-surface">{title}</h3>
                  <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {text}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                  {highlights.map((chip) => (
                    <li
                      key={chip}
                      className="px-3 py-1 rounded-lg bg-surface-container-high text-on-surface-variant text-xs font-medium"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* ── FEATURED WORK PREVIEW ── */}
      <section className="m3-enter m3-delay-3 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Selected work
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-on-surface">
              Recent projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="m3-state m3-focus inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2 rounded-full text-sm font-medium text-primary hover:bg-primary/5 no-underline"
          >
            <span>See all {PROJECTS.length} projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-[24px] bg-surface-container border border-outline-variant/40 p-6 flex flex-col gap-4 transition-all hover:bg-surface-container-high hover:m3-elevation-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-secondary-container text-on-secondary-container">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-on-surface-variant">
                  {project.year}
                </span>
              </div>
              <div className="space-y-2 flex-1">
                <h3 className="text-lg font-bold text-on-surface leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                  {project.desc}
                </p>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="m3-state m3-focus inline-flex items-center gap-1.5 self-start px-3.5 py-2 rounded-full text-xs font-medium border border-outline-variant text-on-surface no-underline"
              >
                <span>Source code</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* ── SKILLS & TOOLS ── */}
      <section className="m3-enter m3-delay-3 rounded-[28px] bg-surface-container-low border border-outline-variant/50 p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-primary" aria-hidden="true" />
          <h2 className="text-xl sm:text-2xl font-bold text-on-surface">
            Skills &amp; toolkit
          </h2>
        </div>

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

      {/* ── EXPRESSIVE CLOSING CTA CARD ── */}
      <section className="m3-enter m3-delay-4 rounded-[32px] bg-primary-container text-on-primary-container p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Have a project or role in mind?
          </h2>
          <p className="text-sm sm:text-base text-on-primary-container/85 leading-relaxed">
            I&apos;m always happy to chat about machine learning, computer vision, web development, or collaborative ideas.
          </p>
        </div>
        <Link
          to="/contact"
          className="m3-state m3-focus inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-medium text-sm sm:text-base m3-elevation-1 shrink-0 no-underline"
        >
          <span>Start a conversation</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
