
# Pallavi — Portfolio

## Getting started

**1. Install dependencies**
```
npm install
```

**2. Run locally**
```
npm start
```
Opens at http://localhost:3000

**3. Build for production**
```
npm run build
```

---

## Customising your content

All portfolio content lives in one file: **`src/data.js`**

Edit it to update:
- Your name, tagline, eyebrow text
- Project cards (name, tag, description, link)
- Footer links (LinkedIn, GitHub, Resume URL)
- Availability status text

## Folder structure

```
pallavi-portfolio/
├── public/
│   └── index.html        ← fonts & page title here
├── src/
│   ├── App.js            ← all components
│   ├── App.css           ← all styles
│   ├── data.js           ← your content (edit this!)
│   └── index.js          ← React entry point
└── package.json
```

## Deploying

- **Vercel**: `npm i -g vercel` then `vercel` in the project folder
- **Netlify**: drag the `build/` folder into netlify.com/drop
- **GitHub Pages**: use the `gh-pages` package
