# Harshil Sharma — Portfolio

Personal portfolio website for **Harshil Sharma**, Research Analyst & BCA (AI & Machine Learning) student from Udaipur, India.

Built with React 19, Framer Motion, Lucide Icons, and esbuild, deployed as a fast static site with zero backend dependencies.

## Features

- **Hero & Overview:** Editorial studio portrait, live role & availability badge, key stats, and direct resume download (`./Asset/cv/Harshil_Sharma_Resume.docx`).
- **Filterable Project Archive:** Category filters (`All`, `AI/ML`, `Web`), live search, animated cards, and a modal preview dialog with multi-image galleries.
- **Featured Projects:**
  - **Urban Pulse AI** — Nationwide smart city & multi-modal transit intelligence platform covering 92+ cities (with radar preview gallery).
  - **Reality Prediction Engine** — Multi-agent Monte Carlo & Bayesian simulation engine over a causal network (with concept diagram gallery).
  - **IRIS AI** — Modular AI virtual assistant built with Python, LangChain, LLMs, and Streamlit.
  - **EduMarket Platform** — Multi-user educational marketplace deployed on Vercel.
- **About, Journey & Certifications:** Education timeline, technical toolkit, 5-step research workflow, experience accordion, and certifications list.
- **Contact & Project Brief:** Direct email, LinkedIn, GitHub, phone/WhatsApp links, plus a WhatsApp project brief form.
- **Accessibility & Motion Controls:** Toggleable motion (`Motion on/off`), respects `prefers-reduced-motion`, skip-to-content link, and keyboard-accessible modal focus trap.

## Project Structure

```text
.
├── index.html                  # Entry HTML
├── package.json                # Dependencies & build script
├── vercel.json                 # Vercel headers (CV attachment & cache rules)
├── scripts/
│   └── build.mjs               # esbuild bundler (outputs Asset/dist/app.js + app.css)
├── src/
│   ├── app.jsx                 # React application
│   ├── styles.css              # Design system & responsive styles
│   └── data/
│       ├── projects.json       # Project metadata & gallery image paths
│       └── brands.json         # Optional collaborator logos (safe when empty)
└── Asset/
    ├── cv/
    │   └── Harshil_Sharma_Resume.docx
    ├── dist/
    │   ├── app.js              # Built production bundle
    │   └── app.css             # Built production stylesheet
    └── img/
        ├── favicon.svg
        ├── harshil-portrait.png
        └── projects/           # Project screenshots & gallery previews
```

## Local Build

```bash
npm ci
npm run build
```

This bundles `src/app.jsx` and `src/styles.css` into `Asset/dist/app.js` and `Asset/dist/app.css`.

## Deployment

### Vercel
- **Framework Preset:** `Other`
- **Root Directory:** `.`
- **Build Command:** `npm run build`
- **Output Directory:** `.` (leave blank or `.`)

`vercel.json` automatically configures `Content-Disposition: attachment` for `/Asset/cv/*`, long immutable caching for `/Asset/img/*`, and revalidation for `/Asset/dist/*`.

### Netlify
- **Base directory:** `.`
- **Build command:** `npm run build`
- **Publish directory:** `.`

## Contact

- **Email:** sharshilsharma294@gmail.com
- **LinkedIn:** [harshil-sharma-b631b2271](https://linkedin.com/in/harshil-sharma-b631b2271)
- **GitHub:** [harshil2005x](https://github.com/harshil2005x)
