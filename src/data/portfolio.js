export const PROFILE = {
  name: 'Shabeeb Karuvath',
  fullName: 'Muhammed Shabeeb Karuvath',
  shortName: 'SK',
  role: 'React Developer & M.Sc. Machine Learning Student',
  headline: 'Building crisp web interfaces and intelligent ML experiences.',
  bioLead:
    'React developer with 2+ years of experience, currently studying for an M.Sc. in Machine Learning in Kerala, India.',
  bioSub:
    'I focus on fast, accessible web apps that feel effortless on every screen — and I’m bridging front-end craft with applied machine learning.',
  email: 'shabeebkaruvath@gmail.com',
  location: 'Kerala, India',
  availability: 'Open to opportunities',
  formspreeUrl: 'https://formspree.io/f/mzzaqrvp',
};

export const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Shabeebkaruvath',
    handle: '@Shabeebkaruvath',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/Shabeebkaruvath',
    handle: 'in/Shabeebkaruvath',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/just.shabeeb',
    handle: '@just.shabeeb',
  },
];

export const FACTS = [
  { value: '2+ yrs', label: 'Building React web apps' },
  { value: 'M.Sc.', label: 'Machine Learning candidate' },
  { value: '05', label: 'Shipped web & ML projects' },
  { value: 'Kerala, IN', label: 'Remote & local friendly' },
];

export const SERVICES = [
  {
    id: 'web',
    title: 'Web & PWA Engineering',
    text: 'Fast, responsive React applications and installable Progressive Web Apps designed to feel native across desktop and mobile.',
    highlights: ['React 19', 'Tailwind CSS', 'Vite PWA'],
  },
  {
    id: 'ml',
    title: 'Applied Machine Learning',
    text: 'Building recommendation systems, fuzzy logic classifiers, and computer vision models — then connecting them to clean UIs.',
    highlights: ['Python', 'Neural Networks', 'OpenCV'],
  },
];

export const SKILL_GROUPS = [
  {
    group: 'Front-end',
    items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'PWA'],
  },
  {
    group: 'Machine learning',
    items: ['Python', 'Neural networks', 'OpenCV', 'Fuzzy logic'],
  },
  {
    group: 'Tools & workflow',
    items: ['Vite', 'Git', 'GitHub', 'Figma', 'VS Code'],
  },
];

export const DETAILS = [
  { label: 'Full name', value: 'Muhammed Shabeeb Karuvath' },
  { label: 'Age', value: '22' },
  { label: 'Location', value: 'Kerala, India' },
  { label: 'Role', value: 'Front-end developer' },
  { label: 'Education', value: 'M.Sc. Machine Learning' },
  { label: 'Availability', value: 'Open to work' },
  { label: 'Email', value: 'shabeebkaruvath@gmail.com', href: 'mailto:shabeebkaruvath@gmail.com' },
];

export const TIMELINE = [
  {
    year: '2026',
    title: 'MLOps & Real-time PWAs',
    event: 'Working on MLOps pipelines and real-time PWA scheduling systems.',
  },
  {
    year: '2025',
    title: 'Bridging AI & Interfaces',
    event: 'Connected front-end state with AI models and launched version 2 of this portfolio.',
  },
  {
    year: '2024',
    title: 'M.Sc. in Machine Learning',
    event: 'Started my M.Sc. in Machine Learning and researched fuzzy logic systems.',
  },
  {
    year: '2023',
    title: 'Freelance Delivery',
    event: 'Delivered 3 full-stack web projects as a freelancer.',
  },
  {
    year: '2022',
    title: 'First React Ship',
    event: 'Started learning React and shipped my first public web project.',
  },
];

export const PROJECTS = [
  {
    id: 'movie-recommendation-model',
    category: 'ML',
    status: 'Shipped',
    title: 'Movie Recommendation Model',
    stack: ['Python', 'Machine Learning', 'Content-based Filtering', 'Data Processing'],
    desc: 'Machine learning model recommending movies based on genres, directors, actors, and metadata using similarity analysis and content-based filtering techniques.',
    github: 'https://github.com/Shabeebkaruvath/Movie-Recomendation-Model',
    image: null,
    year: '2026',
  },
  {
    id: 'fuzzy-spam-detector',
    category: 'ML',
    status: 'Shipped',
    title: 'Fuzzy Spam Detector',
    stack: ['Python', 'Fuzzy logic', 'ML', 'NLP'],
    desc: 'Rule-based spam classifier built on the skfuzzy inference engine. Extracts 5 signal features — keyword score, uppercase ratio, exclamation density, digit ratio, and URL score — returning SPAM/HAM with confidence.',
    github: 'https://github.com/Shabeebkaruvath/spam-mail-detection',
    image: null,
    year: '2026',
  },
  {
    id: 'product-aggregator',
    category: 'Web',
    status: 'Shipped',
    title: 'Product Aggregator',
    stack: ['React', 'API integration', 'UI/UX'],
    desc: 'Multi-source platform aggregating products so shoppers can compare prices and features before buying, powered by a synchronized data pipeline.',
    github: 'https://github.com/Shabeebkaruvath/fproject',
    image: 'https://github.com/user-attachments/assets/b5f83cd2-1666-4ba9-aa95-d54f165cd7c0',
    year: '2024',
  },
  {
    id: 'cashflow',
    category: 'Web',
    status: 'Shipped',
    title: 'CashFlow',
    stack: ['React', 'Charts', 'State management'],
    desc: 'Personal finance tracker featuring expense logging, budget management, and interactive spending visualisations with full CRUD and persistent local state.',
    github: 'https://github.com/Shabeebkaruvath/CashFlow',
    image: 'https://github.com/user-attachments/assets/d9dd56a9-bfbc-4904-ad35-fe90a49bede8',
    year: '2024',
  },
  {
    id: 'weather-app',
    category: 'Web',
    status: 'Shipped',
    title: 'Weather App',
    stack: ['React', 'REST API', 'Responsive'],
    desc: 'Real-time weather application delivering live forecasts and hourly updates from meteorological APIs with a responsive layout across viewports.',
    github: 'https://github.com/Shabeebkaruvath/Reactjs-Weather-app-',
    image: null,
    year: '2022',
  },
];
