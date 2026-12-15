# Chandra Shekhar — Portfolio

Personal portfolio of **Chandra Shekhar**, full-stack software developer at Anuvadini Foundation (AICTE), building web, mobile and AI-integrated applications.

- Live: <https://chandra-shekhar-portfolio-red.vercel.app>
- LinkedIn: [chandrasbuilds](https://linkedin.com/in/chandrasbuilds)
- GitHub: [chandrashekhar9334](https://github.com/chandrashekhar9334)

## Tech stack

A static site in plain **HTML, CSS and JavaScript**. No framework runs in the browser and nothing needs building to serve it.

| Layer | What is used |
|---|---|
| HTML | One page, `index.html` |
| CSS | `css/tailwind.css` (utility classes, generated once and committed) and `css/main.css` (the site's own styles) |
| JavaScript | Vanilla ES modules in `js/`, plus [three.js](https://threejs.org/) (loaded from a CDN) for the hero background |
| Content | Plain JavaScript data files in `data/` |
| Fonts | Plus Jakarta Sans (Google Fonts) |

## Folder structure

```text
ECHO-WEBSITE/
├── index.html                 The page
├── css/
│   ├── tailwind.css           Utility classes used by the page (generated, do not edit by hand)
│   └── main.css               The site's own styles, by section
├── js/
│   ├── main.js                Page-wide behaviour: navigation, menu, modals, skills accordion, contact form
│   ├── render-content.js      Builds the page from data/: experience, projects, skills, contact hive
│   ├── hero-scene.js          Three.js background of the hero
│   ├── about-section.js       "About me" card that expands as you scroll
│   └── experience-section.js  Horizontal "Where I've been" strip driven by scrolling
├── data/                      Your content (see below)
├── assets/
│   ├── about/                 Images of the About section
│   ├── brand/                 Favicon, touch icon, social preview image
│   ├── profile/               Hero portrait
│   ├── projects/              Project cover images
│   └── resume/                Résumé PDF
├── tools/                     Build tool config for css/tailwind.css (not deployed)
├── package.json               Scripts: start, build:css
├── README.md
└── NOTICE                     Credits and licence of the original ECHO design
```

Scripts load in this order (end of `index.html`): `main.js` first, as a classic deferred script so its functions are global for the `onclick` attributes, then the modules.

## Updating content

Personal content lives in `data/`. Edit these files; the page renders from them.

| File | What it controls |
|---|---|
| `data/profile.js` | Name, role, location, email (contact form recipient), résumé file, hero photo, social links |
| `data/experience.js` | Experience, education and leadership panels in "Where I've been" |
| `data/projects.js` | Project cards and the case-study text in the detail modal |
| `data/skills.js` | Skill groups in the Skills accordion |

Also kept by hand in `index.html`, because search engines read them before scripts run: the `<title>`, meta and Open Graph tags, the JSON-LD block, the hero name, and the About card text.

Images: replace the files in `assets/` and keep the file names, or update the paths in `data/`. Project covers in `assets/projects/` are illustrations; real screenshots can replace them.

## Run locally

```bash
cd ECHO-WEBSITE
npm start                      # same as: python -m http.server 8080
```

Then open http://localhost:8080. A local server is required because the page uses ES modules (opening `index.html` directly does not work).

## Styles: when to regenerate css/tailwind.css

`css/tailwind.css` contains only the utility classes the site uses (`flex`, `px-6`, `md:grid-cols-2`, ...). If you add or change such classes in `index.html`, `js/` or `data/`, regenerate it:

```bash
npm install                    # once: installs the build tool (tools/ holds its config)
npm run build:css
```

Styles that are not utility classes go in `css/main.css`, which needs no build.

## Deploy

Any static host works with this folder as the publish directory. Vercel:

```bash
npx vercel deploy --prod
```

`.vercelignore` keeps the build tool config, `package.json` and private folders out of the deployment. After choosing a custom domain, add `og:url`, `og:image` and a canonical link to `index.html` (see the comment there).

## Credits

Design based on **[ECHO](https://github.com/Jishnu09-siuu/ECHO-WEBSITE)** by **Jishnu Mondal**, published under the MIT License according to its README: the scroll-expand About stage, the horizontal experience strip and the monochrome editorial design. See `NOTICE`.

Libraries: [three.js](https://threejs.org/), [Tailwind CSS](https://tailwindcss.com/) (build time only), Plus Jakarta Sans (Google Fonts).
