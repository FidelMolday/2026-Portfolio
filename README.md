# Mukuvi Portfolio — React

A professional cybersecurity & software engineer portfolio built with React.

## ⚡ Quick Start

```bash
# 1. Clone or extract the project
cd mukuvi-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start

# Open http://localhost:3000
```

## 🏗️ Build for Production

```bash
npm run build
```

This creates an optimised `build/` folder ready for deployment.

## 🚀 Deploy

### Vercel (recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag and drop the build/ folder at app.netlify.com/drop
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add "homepage": "https://<username>.github.io/<repo>" to package.json
# Add scripts: "predeploy": "npm run build", "deploy": "gh-pages -d build"
npm run deploy
```

---

## 📁 Project Structure

```
mukuvi-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx & Navbar.css
│   │   │   ├── Footer.jsx & Footer.css
│   │   │   └── Layout.jsx
│   │   └── sections/
│   │       ├── Hero.jsx & Hero.css
│   │       ├── About.jsx & About.css
│   │       ├── Skills.jsx & Skills.css
│   │       ├── ProjectsPreview.jsx & ProjectsPreview.css
│   │       ├── Experience.jsx & Experience.css
│   │       └── Contact.jsx & Contact.css
│   ├── data/
│   │   └── portfolio.js       ← ALL content lives here
│   ├── hooks/
│   │   └── index.js           ← Custom hooks
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Projects.jsx & Projects.css
│   │   └── NotFound.jsx & NotFound.css
│   ├── App.js
│   ├── index.js
│   └── index.css              ← Global styles & design tokens
└── package.json
```

---

## ✏️ How to Customise

### Update personal info
Edit **`src/data/portfolio.js`** — this single file controls:
- Profile: name, bio, location, social links
- Skills and proficiency levels
- Certifications
- Projects (add/remove/edit)
- Work experience
- Leadership/community roles
- Stats displayed on the hero

### Add your photo
Replace the avatar placeholder in `About.jsx`:
```jsx
// Find the about__avatar div and replace with:
<img src="/your-photo.jpg" alt="James Ngandu" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
```
Place the photo in `public/`.

### Connect contact form (EmailJS)
1. Create account at https://emailjs.com
2. Install: `npm install @emailjs/browser`
3. In `Contact.jsx`, replace the mock submit with:
```js
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  setStatus('loading');
  await emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY');
  setStatus('success');
};
```

### Update colour scheme
Edit CSS variables in `src/index.css` under `:root {}`.

### Add a new page
1. Create `src/pages/NewPage.jsx`
2. Add route in `src/App.js`
3. Add link in `src/components/layout/Navbar.jsx`

---

## 🛠️ Tech Stack

| Library | Purpose |
|---------|---------|
| React 18 | UI framework |
| React Router v6 | Client-side routing |
| Lucide React | Icon library |
| CSS Custom Properties | Design tokens & theming |
| Canvas API | Particle animation in hero |
| Intersection Observer | Scroll-triggered animations |

No heavy UI libraries — keeping the bundle lean and the design custom.

---

## 📝 Licence
MIT — use freely, attribution appreciated.
