// Chapters of the horizontal "Where I've Been" canvas, oldest first.
// Each chapter becomes one full-width panel and one jump button in the bottom bar.
// Panels are laid out automatically; no other file needs changing when you add one.

export const EXPERIENCE_INTRO = {
  eyebrow: 'Foundation & Journey',
  title: ['Where', "I've been"],
  summary: 'From a computer science degree to building web and mobile platforms for Government of India initiatives.'
};

// Large faint words that drift behind the panels.
export const EXPERIENCE_TICKERS = {
  top: 'Full-stack developer · Web · Mobile · AI',
  bottom: '2022 · Computer science · 2025 · HashedBit · 2026 · Anuvadini Foundation'
};

export const EXPERIENCE = [
  {
    jumpLabel: 'Education',
    period: 'Nov 2022 — Apr 2026',
    org: 'Accurate Institute of Management and Technology',
    badge: 'Greater Noida, UP',
    title: ['B.Tech', 'Computer Science'],
    summary: 'Core foundations in data structures and algorithms, OOP, DBMS, operating systems and computer networks, alongside leading software work for the campus tech society.',
    highlights: [
      { label: 'Software Lead · Zairza', text: 'Mentored juniors and led both editions of the Skills++ e-learning platform, spanning 16 domains' },
      { label: 'Event Coordinator · 2023–2025', text: 'Organized inter-college technical and cultural events' },
      { label: 'Sport', text: 'District-level under-14 cricketer (2017)' }
    ]
  },
  {
    jumpLabel: 'Internship',
    period: 'Jun 2025 — Jul 2025',
    org: 'HashedBit Innovations',
    badge: 'Remote',
    title: ['Summer', 'Intern'],
    summary: 'Information Systems Unit. Integrated third-party REST APIs and resolved backend defects, improving data reliability across client-facing modules.',
    highlights: [
      { label: 'Integration', text: 'Connected third-party REST APIs to client-facing modules' },
      { label: 'Reliability', text: 'Resolved backend defects to improve data reliability' },
      { label: 'Collaboration', text: 'Debugged and optimized existing services with the engineering team, reducing recurring bug reports' }
    ]
  },
  {
    jumpLabel: 'Anuvadini',
    period: 'Jul 2026 — Present',
    org: 'Anuvadini Foundation (AICTE)',
    badge: 'New Delhi',
    title: ['Software', 'Developer'],
    summary: 'Building web and mobile applications for Government of India initiatives, including Viksit-Bharat, NIELIT-QMS, the AICTE NEAT portal, Bhasha Setu, Anuvadini-Topr and a government college attendance system.',
    highlights: [
      { label: 'Refactor', text: 'Restructured a production codebase into modular services behind a consistent API layer, with role-based dashboards' },
      { label: 'AI proof of concept', text: 'FastAPI service that counts equipment in Anuvadini-Topr videos with zero-shot vision models' },
      { label: 'Stack', text: 'React, React Native, Node.js, PostgreSQL and Python' }
    ]
  }
];
