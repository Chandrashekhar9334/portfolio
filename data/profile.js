// Personal details, contact routes and social links.
// Edit this file to change what the site shows about Chandra Shekhar.
// Note: <title>, meta tags and JSON-LD in index.html repeat the name and
// headline for search engines and must be updated by hand if these change.

export const PROFILE = {
  name: 'Chandra Shekhar',
  initials: 'CS',
  role: 'Software Developer',
  headline: 'Full-Stack Software Developer — web, mobile and AI-integrated applications',
  organization: 'Anuvadini Foundation (AICTE)',
  location: 'New Delhi, India',

  // Contact form recipient. The form opens the visitor's email app addressed here.
  email: 'chandras.builds@gmail.com',

  // Hero portrait (background removed, monochrome). Set to null to show the CS monogram instead.
  photo: 'assets/profile/chandra-shekhar.webp',

  resume: {
    file: 'assets/resume/Chandra-Shekhar-Resume.pdf',
    downloadName: 'Chandra-Shekhar-Resume.pdf'
  }
};

// Shown in the header, the footer and the mobile menu, in this order.
// Add a profile by adding an entry; `icon` must be a key of SOCIAL_ICONS in render-content.js.
export const SOCIAL_LINKS = [
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com/in/chandrasbuilds' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/chandrashekhar9334' }
];
