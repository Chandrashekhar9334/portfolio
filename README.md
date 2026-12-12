# Chandra Shekhar — Portfolio

Personal portfolio of **Chandra Shekhar**, full-stack software developer at Anuvadini Foundation (AICTE), building web, mobile and AI-integrated applications.

- LinkedIn: [chandrasbuilds](https://linkedin.com/in/chandrasbuilds)
- GitHub: [chandrashekhar9334](https://github.com/chandrashekhar9334)

The site is a static page with no build step: HTML, Tailwind CSS (Play CDN), vanilla ES modules and OGL (WebGL).

## Updating content

Personal content lives in `data/`. Edit these files; the page renders from them.

| File | What it controls |
|---|---|
| `data/profile.js` | Name, role, email (contact form recipient), résumé file, optional hero photo, social links |
| `data/experience.js` | Experience, education and leadership panels in the horizontal "Where I've been" section |
| `data/projects.js` | Featured projects (carousel) and Mobile & AI projects (3D drum), including the case-study text in the detail modal |
| `data/skills.js` | Skill groups in the Skills accordion |

Also kept by hand in `index.html`, because search engines read them before scripts run: the `<title>`, meta and Open Graph tags, the JSON-LD block, the hero name, and the About card text.

Assets:

- `assets/resume/Chandra-Shekhar-Resume.pdf`: the résumé behind the preview and download buttons
- `assets/projects/*.png`: project covers (typographic placeholders; replace with real screenshots, same file names)
- `assets/brand/`: favicon, touch icon and social preview image
- `assets/profile/`: put a photo here and set `photo` in `data/profile.js` to replace the CS monogram

## Run locally

```bash
cd ECHO-WEBSITE
python -m http.server 8080    # or: npx serve .
```

Then open http://localhost:8080. A server is required because the page uses ES modules.

## Deploy

Any static host works (Vercel, Netlify, GitHub Pages) with the repository root as the publish directory. After choosing a domain, add `og:url`, `og:image` and a canonical link to `index.html` (see the comment there).

## Credits

Design and interaction engine based on **[ECHO](https://github.com/Jishnu09-siuu/ECHO-WEBSITE)** by **Jishnu Mondal**, published under the MIT License according to its README. Components from ECHO: the scroll-expand About stage, the horizontal experience canvas, FlexCarousel (OGL), the WorksWheel 3D drum and the overall monochrome editorial design. See `NOTICE`.

Libraries: [OGL](https://github.com/oframe/ogl), [@fiddle-digital/string-tune](https://www.npmjs.com/package/@fiddle-digital/string-tune), [Tailwind CSS](https://tailwindcss.com/), Plus Jakarta Sans (Google Fonts).
