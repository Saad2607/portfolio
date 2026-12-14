# Mohammed Saad Shaikh — Full-Stack Developer Portfolio

A modern, futuristic full-stack developer portfolio built with **React 19, Vite, Tailwind CSS, and Framer Motion**, featuring a deep navy (`#070916`) visual identity with electric purple (`#853BFF`) and blue (`#258BFF`) gradients, 3D perspective card tilt with holographic light sheen, cursor aurora & scroll-progress laser, live GitHub activity, and verified public repositories from [github.com/Saad2607](https://github.com/Saad2607).

---

## Live Preview & Profile Links

* **Portfolio:** [https://portfolio-saad-shaikh.vercel.app](https://portfolio-saad-shaikh.vercel.app)
* **GitHub:** [https://github.com/Saad2607](https://github.com/Saad2607)
* **LinkedIn:** [https://linkedin.com/in/mohammed-saad-shaikh-18a3032bb/](https://linkedin.com/in/mohammed-saad-shaikh-18a3032bb/)
* **Email:** [msaadbjs7@gmail.com](mailto:msaadbjs7@gmail.com)

---

## Visual Design & Interactive Animations

* **Deep Space Palette & Typography:** `#070916` canvas, `#0D1020` panels, `#121629` cards, `#853BFF` & `#258BFF` accents with `Inter`, `Manrope`, `JetBrains Mono`, and `Caveat`.
* **Dark Default + Light Mode Toggle:** Persistent theme switching (`ThemeContext.jsx`) with dark mode enabled by default and accessible toggle in the navbar.
* **Top Laser Scroll Progress & Cursor Aurora (`AmbientEffects.jsx`):** Spring-animated top scroll progress line (`useScroll` + `useSpring`) paired with a desktop cursor aurora (`pointer: fine` only, `prefers-reduced-motion` aware).
* **3D Tilt & Holographic Sheen (`TiltGlowCard.jsx`):** Mouse-reactive 3D perspective tilt with dynamic radial light reflection across the Hero workspace visual, About Me portrait card, and Project cards.
* **Hero Orbit & Cycling Status Ticker (`Hero.jsx`):** Animated gradient text sweep, orbital React icon spin, diagonal CTA button shimmer, and live cycling *"Currently building..."* status indicator.
* **Energy-Pulse Timeline & Heatmap Wave (`ExperienceGitHub.jsx`):** Animated traveling energy pulse along the **Tenup Software** experience timeline and cascading wave-in reveal on the GitHub contribution grid.

---

## Sections Breakdown

1. **Sticky Navigation (`Navbar.jsx`):** Brand monogram + `Saad`, accurate `getBoundingClientRect` scrollspy indicator (`Home`, `About`, `Skills`, `Projects`, `Experience`, `Contact`), `Download Resume` pill, Light/Dark toggle, and mobile drawer.
2. **Hero (`Hero.jsx`):** Two-column layout introducing **Mohammed Saad Shaikh** (`Saad`), primary/secondary CTAs, verified social links, dual-monitor workspace artwork (`src/assets/hero-workspace.jpg`), floating tech badges (`React`, `Node.js`, `MongoDB`), and cycling status card.
3. **About Me & Skills (`AboutSkills.jsx`):** Horizontal split layout with your tilted glowing portrait (`src/assets/profile.jpeg`), verified summary metrics, and a spring-morphing **My Skills** grid filterable across `All`, `Frontend`, `Backend`, `Database`, `Mobile`, and `Tools & Platforms`.
4. **Projects (`Projects.jsx` & `ProjectModal.jsx`):**
   * **Featured Projects:** Top 4 Vercel-deployed apps with genuine screenshots (`public/projects/`), `GitHub` + `Live Demo` buttons, and interactive case study modal.
   * **More Public GitHub Projects:** Filterable catalog (`All`, `Full Stack`, `Web & POS`, `Mobile`) showing additional public repositories from `Saad2607`. Non-Vercel repositories display **GitHub** links only (no `Live Demo`).
5. **Experience & GitHub Activity (`ExperienceGitHub.jsx` & `api/github.js`):** Highlights the 3-month Android Developer Internship at **Tenup Software** (`Flutter`, `Firebase`: To-Do List App, Chat App with Firebase, Calculator App) alongside live/verified GitHub profile stats, 6-month contribution heatmap, and selected public repositories.
6. **Contact (`Contact.jsx`, `ContactForm.jsx`, `api/contact.js`):** Quick-copy email, LinkedIn, GitHub, animated paper-plane illustration, and Resend-powered serverless contact form.
7. **Footer & Scroll To Top (`Footer.jsx`, `ScrollToTop.jsx`):** Minimal footer (`Saad`, `Full-Stack Developer`, links, social icons, `© 2026 Saad. All rights reserved.`) and floating back-to-top button.

---

## Public Projects Showcase (`Saad2607`)

Includes public project repositories only (private repositories and `CBSE-Exam` are strictly excluded). Only Vercel-deployed apps display a **Live Demo** button.

| Project | Category | Technologies | Public GitHub | Live Demo (Vercel Only) |
| :--- | :--- | :--- | :--- | :--- |
| **FileBridge** *(Featured)* | Full Stack | React, Electron, Node.js, MongoDB | [Repo](https://github.com/Saad2607/FileBridge) | [Live Demo](https://file-bridge-zeta.vercel.app) |
| **QuickKart E-Commerce** *(Featured)* | Full Stack | React, Node.js, MongoDB, Tailwind CSS | [Repo](https://github.com/Saad2607/E-Commerce) | [Live Demo](https://quickkart-sigma.vercel.app/) |
| **Pulse Point** *(Featured)* | Full Stack | MERN, REST APIs, JWT, Tailwind CSS | [Repo](https://github.com/Saad2607/Blood-bank-management-system) | [Live Demo](https://pulse-point-sigma.vercel.app/) |
| **PeoplePay360** *(Featured)* | Full Stack | React 18, Node.js, Express, MongoDB | [Repo](https://github.com/Saad2607/PeoplePay360-HR-Payroll) | [Live Demo](https://people-pay360-hr-payroll-two.vercel.app) |
| **Secure File Vault** | Full Stack | React, Node.js, MongoDB, JWT | [Repo](https://github.com/Saad2607/secure-file-vault) | [Live Demo](https://secure-file-vault-rouge.vercel.app) |
| **TransitOps** | Full Stack | React, Node.js, Express, PostgreSQL | [Repo](https://github.com/Saad2607/TransitOps-Smart-Transport-Operations-Platform) | GitHub Only |
| **Traveloop** | Web & POS | React, JavaScript, Node.js, Tailwind CSS | [Repo](https://github.com/Saad2607/Traveloop-odoo-hackathon) | GitHub Only |
| **Brivio Cafe POS** | Web & POS | TypeScript, React, Node.js, Tailwind CSS | [Repo](https://github.com/Saad2607/odoo-cafe-pos) | GitHub Only |
| **Sweet Delights** | Mobile | Flutter, Dart, Node.js, MongoDB | [Repo](https://github.com/Saad2607/cake-shop-app) | GitHub Only |
| **LuxeSpace Interior Design** | Web & POS | HTML5, CSS3, JavaScript, Responsive UI | [Repo](https://github.com/Saad2607/interior-designing) | GitHub Only |

---

## Environment Variables (Serverless Contact Form)

Configure the following in Vercel Environment Variables (or local `.env` for serverless testing):

```env
RESEND_API_KEY=re_your_api_key_here
MY_EMAIL=your-email@gmail.com
```

---

## Local Development & Build

```bash
cd portfolio
npm install
npm run dev      # Start Vite development server
npm run lint     # Run ESLint check
npm run build    # Build production bundle to dist/
```
