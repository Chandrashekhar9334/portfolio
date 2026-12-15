// Generates css/tailwind.css: only the utility classes this site uses.
// Build tool only; nothing here runs in the browser. Regenerate after adding or
// changing classes in index.html, js/ or data/:   npm run build:css
module.exports = {
  content: {
    relative: true, // paths below are relative to this file
    files: ['../index.html', '../js/**/*.js', '../data/**/*.js']
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};
