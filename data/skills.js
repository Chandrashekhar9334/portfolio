// Skill groups for the Skills accordion, taken from the résumé's Technical Skills section.
// `defaultOpen` marks the group that starts expanded.

export const SKILL_GROUPS = [
  { title: 'Languages', items: ['JavaScript', 'Python', 'Java', 'Kotlin', 'SQL', 'HTML', 'CSS'] },
  { title: 'Frontend & Mobile', items: ['React.js', 'React Native', 'Tailwind CSS', 'shadcn/ui', 'Vite', 'Reanimated'], defaultOpen: true },
  { title: 'Backend & Data', items: ['Node.js', 'Express.js', 'REST APIs', 'RBAC', 'PostgreSQL', 'MongoDB', 'SQLite'] },
  { title: 'AI & Documents', items: ['LLM integration', 'Prompt engineering', 'OCR', 'PDF extraction', 'Speech-to-text', 'Object detection'] },
  { title: 'Tools & Core CS', items: ['Git', 'GitHub Actions', 'Vercel', 'DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] }
];
