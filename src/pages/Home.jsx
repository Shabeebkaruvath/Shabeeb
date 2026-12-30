import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ArrowUpRight } from 'lucide-react';
import profileImage from '../assets/image1.jpg';
import { PROFILE, PROJECTS } from '../data/portfolio';

export default function Home() {
  const [imgError, setImgError] = useState(false);
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-8 pb-8 space-y-6">
      {/* ── MINIMAL M3 EXPRESSIVE HERO ── */}
      <section className="m3-enter rounded-[2rem] sm:rounded-[2.5rem] bg-surface-container/80 backdrop-blur-xl border border-outline-variant/30 p-6 sm:p-10 lg:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.05)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-highest/80 text-on-surface-variant text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-on-surface">
                {PROFILE.headline}
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant max-w-md leading-relaxed">
                {PROFILE.bioLead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                to="/projects"
                className="m3-focus inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-on-primary text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-110 active:scale-95 no-underline"
              >
                <span>Projects</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="m3-focus inline-flex items-center h-11 px-6 rounded-full bg-secondary-container text-on-secondary-container text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:brightness-95 active:scale-95 no-underline"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-56 sm:w-64 lg:w-72">
              <div className="rounded-[2rem] overflow-hidden bg-surface-container-highest border border-outline-variant/35 aspect-square shadow-[0_12px_28px_rgba(0,0,0,0.08)]">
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

              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-high/95 backdrop-blur-2xl border border-outline-variant/35 text-xs font-medium text-on-surface shadow-sm whitespace-nowrap">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MINIMAL SELECTED WORK STRIP ── */}
      <section aria-label="Selected projects" className="m3-enter m3-delay-1 space-y-3">
        <div className="px-2 flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-on-surface-variant">
            Selected work
          </h2>
          <Link
            to="/projects"
            className="m3-focus inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-primary hover:bg-primary/5 transition-colors no-underline"
          >
            <span>All {PROJECTS.length}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {featuredProjects.map((project) => (
            <a
              key={project.id}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="m3-focus group rounded-[1.5rem] bg-surface-container/80 hover:bg-surface-container-high border border-outline-variant/30 p-5 flex items-center justify-between gap-3 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 active:scale-[0.98] no-underline"
            >
              <div className="min-w-0 space-y-1">
                <h3 className="font-display text-base font-semibold text-on-surface truncate">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-on-surface-variant m-0">
                  {project.year}
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-surface-container-highest/70 group-hover:bg-primary group-hover:text-on-primary text-on-surface-variant flex items-center justify-center shrink-0 transition-colors duration-300">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}