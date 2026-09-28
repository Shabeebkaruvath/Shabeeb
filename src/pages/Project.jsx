import React from 'react';

const projects = [
  {
    id: 'movie-recommendation-model',
    status: 'Shipped',
    title: 'Movie Recommendation Model',
    stack: ['Python', 'Machine Learning', 'Content-based Filtering', 'Data Processing'],
    desc: 'Machine learning model built to recommend movies based on features like genres, directors, actors, and metadata using similarity analysis and content-based filtering techniques.',
    github: 'https://github.com/Shabeebkaruvath/Movie-Recomendation-Model',
    image: null,
    year: '2026',
  },
  {
    id: 'fuzzy-spam-detector',
    status: 'Shipped',
    title: 'Fuzzy Spam Detector',
    stack: ['Python', 'Fuzzy logic', 'ML', 'NLP'],
    desc: 'Rule-based spam classifier using skfuzzy inference engine. Extracts 5 signal features: keyword score, uppercase ratio, exclamation density, digit ratio, URL score. Outputs SPAM/HAM with confidence.',
    github: 'https://github.com/Shabeebkaruvath/spam-mail-detection',
    image: null,
    year: '2026',
  },
  {
    id: 'product-aggregator',
    status: 'Shipped',
    title: 'Product Aggregator',
    stack: ['React', 'API integration', 'UI/UX'],
    desc: 'Platform aggregating products from multiple sources. Users compare prices and features before purchase. Multi-source data pipeline with real-time sync.',
    github: 'https://github.com/Shabeebkaruvath/fproject',
    image: 'https://github.com/user-attachments/assets/b5f83cd2-1666-4ba9-aa95-d54f165cd7c0',
    year: '2024',
  },
  {
    id: 'cashflow',
    status: 'Shipped',
    title: 'CashFlow',
    stack: ['React', 'Charts', 'State management'],
    desc: 'Personal finance tracker. Expense logging, budget management, and interactive spending visualisations. Full CRUD with persistent local state.',
    github: 'https://github.com/Shabeebkaruvath/CashFlow',
    image: 'https://github.com/user-attachments/assets/d9dd56a9-bfbc-4904-ad35-fe90a49bede8',
    year: '2024',
  },
  
  {
    id: 'weather-app',
    status: 'Shipped',
    title: 'Weather App',
    stack: ['React', 'REST API', 'Responsive'],
    desc: 'Real-time weather application with live forecasts and hourly updates. Consumes meteorological APIs. Fully responsive across all viewport sizes.',
    github: 'https://github.com/Shabeebkaruvath/Reactjs-Weather-app-',
    image: null,
    year: '2022',
  },
];

const summary = [
  { label: 'Total projects', value: `0${projects.length} stable builds` },
  { label: 'Languages', value: 'React (JavaScript), Python' },
  { label: 'Areas', value: 'Web apps, ML inference' },
];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F00]';

function ProjectRow({ project }) {
  return (
    <article className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-5 py-10 border-t border-[#D5D5D3]">
      {/* Left column: year and status */}
      <div className="md:col-span-3 flex md:flex-col items-baseline md:items-start justify-between md:justify-start gap-2">
        <p className="text-xl font-semibold text-[#FF4F00] tabular-nums m-0">{project.year}</p>
        <p className="inline-flex items-center gap-2 text-sm text-[#3D3D3A] m-0">
          <span className="w-2 h-2 rounded-full bg-[#1E9E5A]" aria-hidden="true" />
          {project.status}
        </p>
      </div>

      {/* Right column: text and preview */}
      <div className="md:col-span-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl font-semibold text-[#1C1C1A] m-0">{project.title}</h2>
          <p className="text-base text-[#3D3D3A] leading-relaxed m-0">{project.desc}</p>

          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
            {project.stack.map((tag) => (
              <li
                key={tag}
                className="text-sm px-3 py-1 rounded-full bg-[#E2E2E0] border border-[#D5D5D3] text-[#2E2E2C]"
              >
                {tag}
              </li>
            ))}
          </ul>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-base font-semibold px-5 py-2.5 rounded-lg border border-[#1C1C1A] text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors no-underline ${focusRing}`}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            View source code
            <span className="sr-only"> for {project.title} (opens GitHub in a new tab)</span>
          </a>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D5D5D3] bg-[#EBEBEA]">
            {project.image ? (
              <img
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm text-[#5C5C58]">
                No preview image
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="min-h-screen bg-[#F4F4F3] text-[#1C1C1A] font-sans selection:bg-[#FF4F00] selection:text-white pb-20 md:pb-0">
      {/* ── PAGE HEADER (dark band) ── */}
      <div className="bg-[#1C1C1A] text-[#F4F4F3]">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-12 md:py-16 space-y-8">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[0.95] m-0">
            My <span className="text-[#FF4F00]">projects</span>
          </h1>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4 m-0">
            {summary.map(({ label, value }) => (
              <div key={label} className="border-t border-[#3A3A36] pt-3">
                <dt className="text-sm text-[#B5B5B0]">{label}</dt>
                <dd className="text-base font-semibold mt-0.5 ml-0">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* ── PROJECT LIST ── */}
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <div className="pt-2">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>

        <p className="text-xs text-[#5C5C58] py-8 border-t border-[#D5D5D3]">
          © 2026 Muhammed Shabeeb Karuvath. All rights reserved.
        </p>
      </div>
    </section>
  );
}