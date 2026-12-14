// Projects, from the résumé. PROJECTS feeds the card grid in the "Projects" section;
// clicking a card opens the detail modal.
//
// Fields (all optional except title/src):
//   title, subtitle      card caption
//   kind                 short tag on the card: 'Web', 'Mobile', 'Web & Mobile' or 'AI'
//   category             small label above the title in the detail modal
//   description          overview and the problem it solves
//   role                 my role on the project
//   contributions[]      what I personally built
//   challenge            technical challenge and how I handled it
//   stats                verified outcome (shown as "Outcome")
//   tools[]              technology stack
//   link                 public live URL; omit when there is none
//   src                  cover image (assets/projects/*.webp). Replace with a real screenshot when available.
//
// Card layout follows array order: on large screens cards 1, 2, 6 and 7 are wide, 3 to 5 are narrow.
//
// Notes (14 Dec 2026):
// - Viksit-Bharat and IPC-Main / IP-Online have only what the résumé says. Add a description,
//   contributions and tools here when you have them; the card and modal pick them up.
// - The résumé's "Improved word recall to 88%" bullet sits under AICTE NEAT Portal but belongs to the
//   separate clinical voice-dictation app, which is intentionally not shown. It is left out here.

export const PROJECTS = [
  {
    title: 'NIELIT-QMS',
    subtitle: 'AI-assisted query management system',
    kind: 'Web',
    category: 'Government web platform · Anuvadini Foundation',
    description: 'Queries to NIELIT arrive by NICeMail. NIELIT-QMS turns each one into a tracked case and moves it through a role-based workflow, from registration to the final response.',
    role: 'Developer: workflow, mailbox integration and LLM integration',
    contributions: [
      'Built the role-based workflow that coordinates five roles from query registration to final response',
      'Developed a browser automation agent on the Chrome DevTools Protocol (CDP) to retrieve and synchronize NICeMail queries',
      'Integrated the Anuvadini Pravah model for case summarization and response drafting'
    ],
    challenge: 'NICeMail offers no direct API. A CDP-driven browser agent reads and syncs the mailbox instead, so queries enter the system without manual copying.',
    stats: 'Five roles on one tracked workflow. AI drafts pass multi-level human review and approval before dispatch.',
    tools: ['React', 'Node.js', 'Express', 'MongoDB', 'Pravah LLM', 'Chrome DevTools Protocol'],
    src: 'assets/projects/nielit-qms.webp',
    alt: 'NIELIT-QMS cover: a workflow board in a browser window'
  },
  {
    title: 'AICTE NEAT Portal',
    subtitle: 'Learning management platform',
    kind: 'Web',
    category: 'Government web platform · Anuvadini Foundation',
    description: 'A learning management platform with separate portals for students, institutes, companies and admins, including bulk student onboarding and payments.',
    role: 'Developer: architecture, authentication, onboarding, payments and test automation',
    contributions: [
      'Architected a secure Next.js Backend-for-Frontend (BFF) with httpOnly JWT authentication',
      'Implemented role-based access control across the student, institute, company and admin portals',
      'Built bulk Excel student onboarding and B2B/B2C payment workflows',
      'Set up automated API tests with Vitest and browser tests with Playwright'
    ],
    challenge: 'Four kinds of users share one platform. The BFF keeps JWTs in httpOnly cookies, out of reach of browser scripts, and checks each role’s access on the server.',
    stats: 'Four role-based portals behind one authenticated BFF, with automated API and browser tests.',
    tools: ['Next.js', 'React', 'Express.js', 'REST APIs', 'MySQL'],
    src: 'assets/projects/aicte-neat-portal.webp',
    alt: 'AICTE NEAT Portal cover: a dashboard with student, institute, company and admin portals'
  },
  {
    title: 'Viksit-Bharat',
    subtitle: 'Web and mobile apps for a Government of India initiative',
    kind: 'Web & Mobile',
    category: 'Government web & mobile · Anuvadini Foundation',
    description: 'Web and mobile applications for the Viksit-Bharat initiative of the Government of India, built at Anuvadini Foundation (AICTE).',
    role: 'Software Developer',
    src: 'assets/projects/viksit-bharat.webp',
    alt: 'Viksit-Bharat cover: a web page and a phone app'
  },
  {
    title: 'IPC-Main / IP-Online',
    subtitle: 'Codebase refactor with role-based dashboards',
    kind: 'Web',
    category: 'Web platform · Anuvadini Foundation',
    description: 'A production codebase restructured into modular services and reusable components behind a consistent API layer, with workflow state management and role-based dashboards added.',
    role: 'Software Developer: refactor, workflow state and dashboards',
    contributions: [
      'Refactored the codebase into modular services and reusable components behind a consistent API layer',
      'Reduced duplicated logic across the application',
      'Added workflow state management',
      'Built role-based dashboards'
    ],
    stats: 'One consistent API layer over modular services, with less duplicated logic.',
    src: 'assets/projects/ip-online.webp',
    alt: 'IPC-Main / IP-Online cover: a dashboard with a workflow stepper and charts'
  },
  {
    title: 'Bhasha Setu',
    subtitle: 'Multilingual language learning app',
    kind: 'Mobile',
    category: 'Mobile app · Anuvadini Foundation',
    description: 'A language learning app for learners of Indian languages, with an AI tutor and speaking practice.',
    role: 'Mobile developer on the app team',
    contributions: [
      'Built interactive lesson and speaking-practice screens, integrating the app’s AI tutor',
      'Enhanced onboarding and practice flows',
      'Contributed to the app’s content bank of learning items'
    ],
    stats: 'The content bank holds 1,050 learning items across Hindi, Marathi, Urdu, Kannada and Bengali (team effort).',
    tools: ['React Native', 'Node.js', 'MongoDB', 'Reanimated', 'Anuvadini STT/TTS'],
    src: 'assets/projects/bhasha-setu.webp',
    alt: 'Bhasha Setu cover: two phones with a Hindi lesson and a language list'
  },
  {
    title: 'JDMC Attendance',
    subtitle: 'Cross-platform attendance with anti-proxy checks',
    kind: 'Mobile',
    category: 'Mobile & web app',
    description: 'A mobile and web attendance platform that replaces paper registers and stops proxy attendance.',
    role: 'Developer',
    contributions: [
      'Developed the cross-platform app with React Native, Node.js, Express and MongoDB, with role-based access control',
      'Integrated GPS geofencing, rotating QR verification and face recognition with anti-spoofing and liveness detection',
      'Automated leave approvals, Tesseract OCR scanning, Excel reporting and scheduled alerts, with offline sync'
    ],
    challenge: 'Proxy attendance. Each check-in is verified three ways: location (geofence), a rotating QR code and a live face match.',
    stats: 'Eliminated proxy attendance and automated paper registers.',
    tools: ['React Native', 'Expo', 'Node.js', 'Express', 'MongoDB', 'Python'],
    src: 'assets/projects/jdmc-attendance.webp',
    alt: 'JDMC Attendance cover: phones showing a QR check-in and a geofence'
  },
  {
    title: 'Video Equipment Detection',
    subtitle: 'Zero-shot vision proof of concept',
    kind: 'AI',
    category: 'AI proof of concept · Anuvadini Foundation',
    description: 'A FastAPI service that detects and counts equipment in Anuvadini-Topr videos.',
    role: 'Developer (proof of concept)',
    contributions: [
      'Built the FastAPI service that processes the videos',
      'Used zero-shot vision models: Grounding DINO for detection and Florence-2 for OCR'
    ],
    challenge: 'No labelled dataset existed. Zero-shot models detect the equipment without training a custom model.',
    stats: 'Detects and counts equipment without a custom labelled dataset.',
    tools: ['Python', 'FastAPI', 'Grounding DINO', 'Florence-2'],
    src: 'assets/projects/video-equipment-detection.webp',
    alt: 'Video equipment detection cover: video frame with detection boxes'
  }
];
