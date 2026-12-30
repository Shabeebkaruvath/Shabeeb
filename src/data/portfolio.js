export const PROFILE = {
  name: 'Shabeeb Karuvath',
  fullName: 'Muhammed Shabeeb Karuvath',
  shortName: 'SK',
  role: 'Machine Learning Developer & M.Sc. Student',
  headline: 'Building intelligent ML systems and crisp web interfaces.',
  bioLead:
    'Machine learning developer and M.Sc. Computer Science (Machine Learning) student at the University of Kerala, with freelance ReactJS experience.',
  bioSub:
    'I build end-to-end machine learning and computer vision pipelines, responsive web apps and PWAs, and I teach high school Computer Science and Informatics Practices.',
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
    id: 'ml',
    title: 'Machine Learning & Computer Vision',
    text: 'Building recommendation systems, spam classifiers, and computer vision pipelines for detection, tracking, and analysis.',
    highlights: ['Python', 'TensorFlow/Keras', 'YOLOv8', 'OpenCV'],
  },
  {
    id: 'web',
    title: 'Web & PWA Engineering',
    text: 'Responsive ReactJS applications and installable Progressive Web Apps, with Django REST or Firebase backends, deployed on GitHub Pages and Vercel.',
    highlights: ['ReactJS', 'Tailwind CSS', 'Vite PWA'],
  },
];

export const SKILL_GROUPS = [
  {
    group: 'Languages',
    items: ['Python', 'JavaScript', 'C', 'C++', 'R', 'SQL', 'HTML', 'CSS'],
  },
  {
    group: 'Web development',
    items: ['ReactJS', 'Vite', 'Tailwind CSS', 'React Router', 'Bootstrap', 'Lucide React', 'PWA', 'Django', 'Django REST Framework', 'REST APIs', 'Firebase', 'Cloud Firestore', 'Formspree', 'EmailJS'],
  },
  {
    group: 'Machine learning & vision',
    items: ['scikit-learn', 'TensorFlow/Keras', 'OpenCV', 'scikit-fuzzy', 'YOLOv8', 'ByteTrack', 'GAT', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    group: 'Tools & platforms',
    items: ['Git', 'GitHub', 'GitHub Pages', 'Vercel', 'Linux (Fedora)'],
  },
  {
    group: 'Areas of interest',
    items: ['Machine Learning', 'Computer Vision', 'Machine Vision', 'Natural Language Processing', 'Web Development', 'Sports Technology'],
  },
];

export const DETAILS = [
  { label: 'Full name', value: 'Muhammed Shabeeb Karuvath' },
  { label: 'Age', value: '23' },
  { label: 'Location', value: 'Kozhikode, Kerala, India' },
  { label: 'Role', value: 'Machine Learning developer & Computer Science Teacher' },
  { label: 'Education', value: 'M.Sc. Computer Science (Machine Learning), 2025 – 2027' },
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
    year: '2024',
    title: 'Freelance ReactJS Development',
    event: 'Started freelancing, building and deploying responsive web apps and PWAs with ReactJS.',
  },
  {
    year: '2022',
    title: 'BCA & First React Ship',
    event: 'Began my BCA at CHMKM Government College, Tanur, and shipped my first public React project.',
  },
  {
    year: '2021',
    title: 'Higher Secondary',
    event: 'Completed Class 12 at Government Model Higher Secondary School, Calicut University.',
  },
  {
    year: '2019',
    title: 'SSLC',
    event: 'Completed Class 10 at V.P.K.M.M. Higher Secondary School.',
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
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Football_pitch_metric.svg',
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
    image: '',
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
    image: ' ',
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
    image: 'https://private-user-images.githubusercontent.com/89894784/765713791-64b9028f-d0cd-4e39-9d0d-5ca76dc5b490.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3OTg2MjgwMTUsIm5iZiI6MTc5ODYyNzcxNSwicGF0aCI6Ii84OTg5NDc4NC83NjU3MTM3OTEtNjRiOTAyOGYtZDBjZC00ZTM5LTlkMGQtNWNhNzZkYzViNDkwLnBuZz9YLUFtei1BbGdvcml0aG09QVdTNC1ITUFDLVNIQTI1NiZYLUFtei1DcmVkZW50aWFsPUFLSUFWQ09EWUxTQTUzUFFLNFpBJTJGMjAyNjEyMzAlMkZ1cy1lYXN0LTElMkZzMyUyRmF3czRfcmVxdWVzdCZYLUFtei1EYXRlPTIwMjYxMjMwVDEwNDgzNVomWC1BbXotRXhwaXJlcz0zMDAmWC1BbXotU2lnbmF0dXJlPTkzYzE0OTIyM2E3N2JiZmE3M2JjNDhiNzM0ZWI1ZTI2YzEyNTI4NWUxNTYyZGFiOWRjZWQ1NjlmNGIzMzBhM2EmWC1BbXotU2lnbmVkSGVhZGVycz1ob3N0JnJlc3BvbnNlLWNvbnRlbnQtdHlwZT1pbWFnZSUyRnBuZyJ9._r_Rfh0FCBIlhSJ0cE8WWfj2II0hBbhLdwAc0JMCZFU',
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
    image: 'https://github.com/user-attachments/assets/d9dd56a9-bfbc-4904-ad35-fe90a49bede8',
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
    image: 'https://raw.githubusercontent.com/Shabeebkaruvath/karakas/HEAD/cover1.jpeg',
    year: '',
  },
];