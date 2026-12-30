export const PROFILE = {
  name: 'Shabeeb Karuvath',
  fullName: 'Muhammed Shabeeb Karuvath',
  shortName: 'SK',
  role: 'ReactJS Developer & M.Sc. Machine Learning Student',
  headline: 'Building crisp web interfaces and intelligent ML experiences.',
  bioLead:
    'ReactJS developer with two years of freelance experience, currently pursuing an M.Sc. in Computer Science (Machine Learning) at the University of Kerala.',
  bioSub:
    'I build responsive web apps, PWAs, and end-to-end machine learning and computer vision pipelines — and I teach high school Computer Science and Informatics Practices.',
  email: 'shabeebkaruvath@gmail.com',
  location: 'Kozhikode, Kerala, India',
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
    href: 'https://www.linkedin.com/in/shabeebkaruvath',
    handle: 'in/shabeebkaruvath',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/just.shabeeb',
    handle: '@just.shabeeb',
  },
];

export const FACTS = [
  { value: '2 yrs', label: 'Freelance ReactJS development' },
  { value: 'M.Sc.', label: 'Machine Learning candidate' },
  { value: '05', label: 'Shipped web & ML projects' },
  { value: 'Kerala, IN', label: 'Remote & local friendly' },
];

export const SERVICES = [
  {
    id: 'web',
    title: 'Web & PWA Engineering',
    text: 'Responsive ReactJS applications and installable Progressive Web Apps, deployed on GitHub Pages and Vercel.',
    highlights: ['ReactJS', 'Tailwind CSS', 'Vite PWA'],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Computer Vision',
    text: 'Building recommendation systems, spam classifiers, and computer vision pipelines for detection, tracking, and analysis.',
    highlights: ['Python', 'TensorFlow/Keras', 'YOLOv8', 'OpenCV'],
  },
];

export const SKILL_GROUPS = [
  {
    group: 'Languages',
    items: ['Python', 'JavaScript', 'C', 'C++', 'R', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'Web development',
    items: ['ReactJS', 'Vite', 'Tailwind CSS', 'React Router', 'Bootstrap', 'Lucide React', 'PWA', 'Formspree', 'EmailJS'],
  },
  {
    group: 'Machine learning & vision',
    items: ['scikit-learn', 'TensorFlow/Keras', 'OpenCV', 'scikit-fuzzy', 'YOLOv8', 'ByteTrack', 'GAT', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    group: 'Tools & platforms',
    items: ['Git', 'GitHub', 'GitHub Pages', 'Vercel', 'Linux (Fedora)', 'Django'],
  },
];

export const DETAILS = [
  { label: 'Full name', value: 'Muhammed Shabeeb Karuvath' },
  { label: 'Age', value: '22' },
  { label: 'Location', value: 'Kozhikode, Kerala, India' },
  { label: 'Role', value: 'ReactJS developer & CS teacher' },
  { label: 'Education', value: 'M.Sc. Computer Science (Machine Learning)' },
  { label: 'Languages', value: 'Malayalam, English' },
  { label: 'Availability', value: 'Open to work' },
  { label: 'Email', value: 'shabeebkaruvath@gmail.com', href: 'mailto:shabeebkaruvath@gmail.com' },
];

export const TIMELINE = [
  {
    year: '2026',
    title: 'Football Analytics with ML',
    event: 'Developing OpenTactic, a defensive formation analysis model using Graph Attention Networks.',
  },
  {
    year: '2025',
    title: 'M.Sc. & Teaching',
    event: 'Completed my BCA, started an M.Sc. in Computer Science (Machine Learning) at the University of Kerala, and began teaching at Lesson Academy.',
  },
  {
    year: '2023',
    title: 'Freelance Delivery',
    event: 'Delivered 3 full-stack web projects as a freelancer.',
  },
  {
    year: '2022',
    title: 'BCA & First React Ship',
    event: 'Began my BCA at CHMKM Government College, Tanur, and shipped my first public React project.',
  },
];

export const PROJECTS = [
  {
    id: 'opentactic',
    category: 'ML',
    status: 'In Progress',
    title: 'OpenTactic',
    stack: ['Python', 'GAT', 'YOLOv8', 'ByteTrack', 'Homography'],
    desc: 'Football defensive formation analysis using Graph Attention Networks on the DFL Bundesliga dataset, with a vision pipeline that maps player positions to 2D pitch coordinates.',
    github: 'https://github.com/Shabeebkaruvath/OpenTactics',
    image: null,
    year: '2026',
  },
  {
    id: 'movie-recommendation-model',
    category: 'ML',
    status: 'Shipped',
    title: 'Movie Recommendation System',
    stack: ['Python', 'Machine Learning', 'Text Vectorization', 'Similarity Analysis'],
    desc: 'Multi-model recommendation system built on the TMDB 5000 dataset, evaluating three text-vectorization and similarity models.',
    github: 'https://github.com/Shabeebkaruvath/Movie-Recomendation-Model',
    image: null,
    year: '2026',
  },
  {
    id: 'fuzzy-spam-detector',
    category: 'ML',
    status: 'Shipped',
    title: 'Hybrid Fuzzy Spam Classifier',
    stack: ['Python', 'scikit-fuzzy', 'TF-IDF', 'Naïve Bayes'],
    desc: 'Spam email classifier combining fuzzy logic (skfuzzy) with TF-IDF features and Multinomial Naïve Bayes.',
    github: 'https://github.com/Shabeebkaruvath/spam-mail-detection',
    image: null,
    year: '2026',
  },
  {
    id: 'shopnest',
    category: 'Web',
    status: 'Shipped',
    title: 'ShopNest',
    stack: ['React', 'Django REST Framework', 'Python', 'Firebase'],
    desc: 'Full-stack product aggregation and price comparison platform with web scraping, product search, price sorting, and user accounts with carts.',
    github: 'https://github.com/Shabeebkaruvath/ShopNest',
    image: 'https://github.com/user-attachments/assets/b5f83cd2-1666-4ba9-aa95-d54f165cd7c0',
    year: '2024',
  },
  {
    id: 'cashflow',
    category: 'Web',
    status: 'Shipped',
    title: 'CashFlow',
    stack: ['React', 'Tailwind CSS', 'Firebase', 'Cloud Firestore'],
    desc: 'Personal finance dashboard tracking income, expenses, and bank balances, with authentication, real-time sync, date filtering, and summaries.',
    github: 'https://github.com/Shabeebkaruvath/CashFlow',
    live: 'https://shabeebkaruvath.github.io/CashFlow/',
    image: 'https://private-user-images.githubusercontent.com/89894784/765497618-e0ef8a24-1911-4f96-96a3-8c8abf581abc.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTg2MTgzNDAsIm5iZiI6MTc5ODYxODA0MCwicGF0aCI6Ii84OTg5NDc4NC83NjU0OTc2MTgtZTBlZjhhMjQtMTkxMS00Zjk2LTk2YTMtOGM4YWJmNTgxYWJjLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMzAlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjMwVDA4MDcyMFomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTQ3YTUxZDhlODU4ZDQzYzBiN2FiMWFjNTZmMmNlNjMwZGQ1ZDM0MTVjNTIzNTQ1ODQyMjczMDdkYThmODQ2YjAmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9.MPJaeCeUPh4qEYHS1zb_phb_eG4SiRzRtroTiHNiZag',
    year: '2024',
  },
  {
    id: 'karakas',
    category: 'Web',
    status: 'Shipped',
    title: 'Karakas',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'JSONBin API'],
    desc: 'University arts festival website with event schedules, participant details, live results, faculty leaderboards, and an admin dashboard.',
    github: 'https://github.com/Shabeebkaruvath/karakas',
    image: null,
    year: '2025',
  },
];