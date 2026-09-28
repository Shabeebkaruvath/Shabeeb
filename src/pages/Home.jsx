import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import profileImage from '../assets/photo.png';

function LocalTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="tabular-nums">
      {time.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata',
      })}{' '}
      IST
    </span>
  );
}

const FACTS = [
  { value: '2+ years', label: 'Building websites with React' },
  { value: 'M.Sc.', label: 'Studying Machine Learning' },
  { value: 'Kerala, India', label: 'Working remotely or locally' },
  { value: 'Open', label: 'Happy to hear about new work' },
];

const WHAT_I_DO = [
  {
    title: 'Web development',
    text: 'I build fast, responsive websites and web apps that work well on phones and desktops.',
  },
  {
    title: 'Machine learning',
    text: 'I study and build models such as neural networks and image recognition, and connect them to real interfaces.',
  },
];

const SKILLS = [
  { group: 'Web', items: ['React', 'JavaScript', 'Tailwind CSS', 'Vite', 'PWA'] },
  { group: 'Machine learning', items: ['Python', 'Neural networks', 'OpenCV', 'Fuzzy logic'] },
  { group: 'Tools', items: ['Git'] },
];

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F00]';

function Row({ title, children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-5 py-10 border-t border-[#D5D5D3]">
      <h2 className="md:col-span-3 text-xl font-semibold text-[#1C1C1A]">{title}</h2>
      <div className="md:col-span-9">{children}</div>
    </div>
  );
}

export default function Home() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="min-h-screen bg-[#F4F4F3] text-[#1C1C1A] font-sans selection:bg-[#FF4F00] selection:text-white pb-20 md:pb-0">
      {/* ── HERO (Editorial Split-Panel with Inline Floating Portrait Card) ── */}
      <div className="bg-[#1C1C1A] text-[#F4F4F3] border-b border-[#3A3A36]">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Intro Copy */}
          <div className="lg:col-span-7 space-y-6">
            <p className="inline-flex items-center gap-2 text-sm text-[#E2E2E0] border border-[#3A3A36] rounded-full px-3 py-1 font-mono">
              <span className="w-2 h-2 rounded-full bg-[#3DD68C]" aria-hidden="true" />
              Open to new opportunities
            </p>

            <div>
              <p className="text-base sm:text-lg text-[#B5B5B0] mb-2 font-mono">Hi, I’m</p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[0.95]">
                 Shabeeb <span className="text-[#FF4F00]">Karuvath</span>
              </h1>
            </div>

            <div className="space-y-3 max-w-xl">
              <p className="text-lg sm:text-xl leading-snug">
                React developer with 2+ years of experience, currently studying for an M.Sc. in
                Machine Learning.
              </p>
              <p className="text-base text-[#B5B5B0] leading-relaxed">
                I build websites people enjoy using, and I’m learning how to add smart features to
                them with machine learning.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/projects"
                className={`text-base font-semibold px-6 py-3 rounded-lg bg-[#FF4F00] text-white hover:bg-[#E64700] transition-colors no-underline ${focusRing}`}
              >
                View my projects
              </Link>
              <Link
                to="/contact"
                className={`text-base font-semibold px-6 py-3 rounded-lg border border-[#F4F4F3] text-[#F4F4F3] hover:bg-[#F4F4F3] hover:text-[#1C1C1A] transition-colors no-underline ${focusRing}`}
              >
                Contact me
              </Link>
            </div>

            
          </div>

          {/* Right Column: Architectural Terminal Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[280px] sm:max-w-[320px] bg-[#22221F] border border-[#3A3A36] rounded-2xl p-3 shadow-2xl relative">
              
              {/* Top Card Telemetry Header */}
              <div className="flex items-center justify-between pb-3 px-1 border-b border-[#3A3A36] mb-3 text-[9px] font-mono text-[#8E8E8A]">
                <span>PORTRAIT_MATRIX</span>
                <span className="text-[#3DD68C]">SYS_ONLINE</span>
              </div>

              {/* Image Container */}
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#1C1C1A] border border-[#2E2E2A]">
                {!imgError ? (
                  <img
                    src={profileImage}
                    alt="Portrait of Muhammed Shabeeb Karuvath"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label="Initials MSK"
                    className="w-full h-full flex items-center justify-center bg-[#2A2A27] text-[#DEEDE9] text-4xl font-bold font-mono"
                  >
                    MSK
                  </div>
                )}
              </div>

              {/* Bottom Card Footer Stamp */}
              <div className="pt-3 px-1 flex items-center justify-between text-[9px] font-mono text-[#8E8E8A]">
                <span>DEV // ML_ENGINEER</span>
                <span className="text-[#FF4F00]">ID: SK-001</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ── CONTENT CONTAINER ── */}
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        
        <Row title="Quick facts">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
            {FACTS.map(({ value, label }) => (
              <div key={label} className="border-t-2 border-[#1C1C1A] pt-3">
                <dt className="text-xl sm:text-2xl font-semibold">{value}</dt>
                <dd className="text-sm text-[#4D4D4A] mt-1 leading-snug">{label}</dd>
              </div>
            ))}
          </dl>
        </Row>

        <Row title="What I do">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {WHAT_I_DO.map(({ title, text }) => (
              <div key={title} className="border-l-2 border-[#FF4F00] pl-4">
                <h3 className="text-lg font-semibold mb-1">{title}</h3>
                <p className="text-base text-[#4D4D4A] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </Row>

        <Row title="Skills and tools">
          <div className="space-y-5">
            {SKILLS.map(({ group, items }) => (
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

        {/* Closing call to action */}
        <div className="border-t border-[#D5D5D3] py-12 grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-5 items-center">
          <div className="md:col-span-9">
            <h2 className="text-2xl font-semibold">Have a project or an opportunity in mind?</h2>
            <p className="text-base text-[#4D4D4A] mt-1">
              Send me a message and I’ll get back to you.
            </p>
          </div>
          <div className="md:col-span-3 md:text-right">
            <Link
              to="/contact"
              className={`inline-block text-base font-semibold px-6 py-3 rounded-lg bg-[#FF4F00] text-white hover:bg-[#E64700] transition-colors no-underline ${focusRing}`}
            >
              Contact me
            </Link>
          </div>
        </div>

        <p className="text-xs text-[#5C5C58] pb-8 font-mono">
          © 2026 Muhammed Shabeeb Karuvath. All rights reserved.
        </p>
      </div>
    </section>
  );
}