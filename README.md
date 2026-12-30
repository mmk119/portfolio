# Mohammad Kassem - Personal Portfolio

A professional personal portfolio website built with React with my background, skills, projects and certifications as a backend software engineer.

**Live site:** https://mmk119.github.io/portfolio/

## Technologies Used

- **Framework:** React 19
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Language:** JavaScript (ES6+)
- **Fonts:** Inter, JetBrains Mono (Google Fonts)

## Features

- Responsive design (desktop, tablet, mobile)
- One component per section, with the content in a single data file
- Scroll reveal animations
- Interactive 3D card hover effects
- Typewriter role animation in the hero section
- Contact form (frontend only, opens email client)
- Filterable technologies grid

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProjectCard.jsx
│   ├── Particles.jsx
│   └── sections/
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Experience.jsx
│       ├── Technologies.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Certifications.jsx
│       ├── HireMe.jsx
│       └── Contact.jsx
├── data/
│   └── portfolioData.js
├── hooks/
│   ├── useReducedMotion.js
│   └── useScrollReveal.js
├── pages/
│   └── Home.jsx
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/mmk119/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173/portfolio/`

## Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder.
