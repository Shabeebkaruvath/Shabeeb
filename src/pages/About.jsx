import React from 'react';

const details = [
  { label: 'Name', value: 'Shabeeb Karuvath' },
  { label: 'Age', value: '22' },
  { label: 'Location', value: 'Kerala, India' },
  { label: 'Role', value: 'Front-end developer' },
  { label: 'Education', value: 'M.Sc. Machine Learning' },
  { label: 'Status', value: 'Open to work' },
  { label: 'Email', value: 'shabeebkaruvath@gmail.com', href: 'mailto:shabeebkaruvath@gmail.com' },
];

const stack = [
  { group: 'Front-end', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Tools', items: ['Vite', 'Git', 'GitHub', 'Figma', 'VS Code'] },
  { group: 'Machine learning', items: ['Python', 'Neural networks', 'Machine learning', 'OpenCV'] },
];

const timeline = [
  { year: '2022', event: 'Started learning React and shipped my first project.' },
  { year: '2023', event: 'Delivered 3 full-stack web projects as a freelancer.' },
  { year: '2024', event: 'Started my M.Sc. in Machine Learning and researched fuzzy logic systems.' },
  { year: '2025', event: 'Connected front-end state with AI and built version 2 of this portfolio.' },
  { year: '2026', event: 'Working on MLOps pipelines and real-time PWA scheduling systems.' },
];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F00]';

/* Same grid as the Home page: label in the left 3 columns, content in the right 9. */
function Row({ title, children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-5 py-10 border-t border-[#D5D5D3]">
      <h2 className="md:col-span-3 text-xl font-semibold text-[#1C1C1A]">{title}</h2>
      <div className="md:col-span-9">{children}</div>
    </div>
  );
}

export default function About() {
  return (
    <section className="min-h-screen bg-[#F4F4F3] text-[#1C1C1A] font-sans selection:bg-[#FF4F00] selection:text-white pb-20 md:pb-0">
      {/* ── PAGE HEADER (dark band) ── */}
      <div className="bg-[#1C1C1A] text-[#F4F4F3]">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-12 md:py-16">
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[0.95]">
            About <span className="text-[#FF4F00]">me</span>
          </h1>
          <p className="text-base sm:text-lg text-[#B5B5B0] mt-3">Shabeeb Karuvath</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Bio */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-5 py-10">
          <h2 className="md:col-span-3 text-xl font-semibold">Hello</h2>
          <div className="md:col-span-9 space-y-8">
            <div className="space-y-4 text-base text-[#3D3D3A] leading-relaxed max-w-2xl">
              <p>
                Hello. I'm Shabeeb — a front-end engineer focused on building clean web interfaces with ReactJS. Over the past 2+ years, I've designed and shipped responsive, structured web applications, turning layout logic and application state into fast, crisp systems.
              </p>
              <p>
                Proficient in React, custom JavaScript architecture, and utility frameworks like Tailwind CSS. I monitor performance footprints closely — optimizing everything from small micro-interactions to overall application compilation overhead.
              </p>
              <p>
                Currently pursuing an M.Sc. in Machine Learning, actively bridging the gap between interface components and raw data compute arrays. Whether working inside standalone environments or collaborating across a team network, I bring focused execution and deep curiosity.
              </p>
              <p>
                Open to engineering challenges and integration spaces. If you need clean execution paired with an eye for detailed product metrics, let's open a route.
              </p>
            </div>

            <blockquote className="max-w-2xl border-l-4 border-[#FF4F00] pl-5 py-1 m-0">
              <p className="text-lg sm:text-xl font-semibold leading-snug">
                Clean code, thoughtful interaction, and curiosity about AI. That's what I bring to my work every single day.
              </p>
            </blockquote>
          </div>
        </div>

        {/* Details */}
        <Row title="Details">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
            {details.map(({ label, value, href }) => (
              <div key={label} className="border-t-2 border-[#1C1C1A] pt-3">
                <dt className="text-sm text-[#5C5C58]">{label}</dt>
                <dd className="text-base font-semibold mt-0.5 break-words">
                  {href ? (
                    <a href={href} className={`text-[#1C1C1A] underline underline-offset-4 hover:text-[#FF4F00] ${focusRing}`}>
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Row>

        {/* Skills */}
        <Row title="Skills and tools">
          <div className="space-y-5">
            {stack.map(({ group, items }) => (
              <div key={group} className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6 items-baseline">
                <h3 className="text-sm font-semibold text-[#4D4D4A]">{group}</h3>
                <ul className="sm:col-span-3 flex flex-wrap gap-2 list-none p-0 m-0">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="text-sm px-3 py-1 rounded-full bg-[#E2E2E0] border border-[#D5D5D3] text-[#2E2E2C]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Row>

        {/* Timeline */}
        <Row title="My journey">
          <ol className="list-none p-0 m-0 divide-y divide-[#D5D5D3] border-y border-[#D5D5D3]">
            {timeline.map(({ year, event }) => (
              <li key={year} className="grid grid-cols-1 sm:grid-cols-4 gap-1 sm:gap-6 py-4 items-baseline">
                <span className="text-base font-semibold text-[#FF4F00] tabular-nums">{year}</span>
                <span className="sm:col-span-3 text-base text-[#3D3D3A] leading-relaxed">{event}</span>
              </li>
            ))}
          </ol>
        </Row>

        <p className="text-xs text-[#5C5C58] py-8 border-t border-[#D5D5D3]">
          © 2026 Muhammed Shabeeb Karuvath. All rights reserved.
        </p>
      </div>
    </section>
  );
}