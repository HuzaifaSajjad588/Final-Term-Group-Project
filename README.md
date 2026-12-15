<div align="center">

# 🎓 Department of Creative Technology — Official Portal

**Final Semester Project** · Interactive Academic Portal & Admission Inquiry System

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-7c2d41?style=for-the-badge&logo=github)](https://huzaifasajjad588.github.io/creative-tech-final-semester-project/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](script.js)

[View Live Website ↗](https://huzaifasajjad588.github.io/creative-tech-final-semester-project/)

</div>

---

## ✨ Overview

A modern, responsive web portal built for the **Department of Creative Technology**. It combines clean editorial typography, interactive canvas animations, and a browser-persisted student authentication & admission inquiry tracking workflow — built with zero external frameworks.

---

## 🚀 Key Features

- **Interactive Particle Sculpture** — HTML5 `<canvas>` hero artwork that morphs between `CT`, `</>`, `AI`, and a `play` symbol with pointer repulsion.
- **Academic Programs Showcase** — Cards for **BS Software Engineering (BSSE)**, **BS Artificial Intelligence (BSAI)**, and **BS Gaming & Multimedia (BSGM)** with hover-reveal curriculum & career paths.
- **Faculty Profiles Dialog** — Native `<dialog>` floating profile cards with animated transitions and fallback SVG portraits.
- **Student Authentication** — Login & Sign Up modal using `Web Crypto API` (`SHA-256` hashing) and `localStorage` session persistence, complete with keyboard focus trapping.
- **5-Field Admission Inquiry & Tracking** — Validates Full Name, Email, Pakistani mobile (`03XXXXXXXXX` / `+923XXXXXXXXX`), Program, and Description (`10–500` chars), generating unique `CT-2026-XXX` Inquiry IDs viewable in **My Inquiries**.
- **Motion & Accessibility** — Scroll progress bar, navigation scrollspy, 3D card tilt with cursor glow, magnetic buttons, smooth FAQ accordions, and full `prefers-reduced-motion` support.

---

## 📁 Project Structure

```text
creative-tech-final-semester-project/
├── index.html          # Main semantic HTML5 structure & sections
├── style.css           # Core theme, layout, animations & motion styles
├── enhancements.css    # Additional component & panel styles
├── script.js           # Auth, inquiry tracking, canvas & interactive effects
└── images/
    ├── favicon.svg     # Maroon CT browser tab icon
    ├── hero.svg        # Experience prototyping illustration
    ├── campus.svg      # Collaborative environment illustration
    ├── program-*.svg   # Program card illustrations (se, ai, gaming)
    └── faculty-*.jpg   # Faculty portraits (with .svg fallbacks)
```

---

## 🛠️ Run Locally

No build tools or dependencies required:

```bash
git clone https://github.com/HuzaifaSajjad588/creative-tech-final-semester-project.git
cd creative-tech-final-semester-project
```

Open `index.html` directly in your browser, or serve it with any static server:

```bash
npx serve .
```

---

## 👥 Team

- **Huzaifa Sajjad** — [@HuzaifaSajjad588](https://github.com/HuzaifaSajjad588)
- **Bisma**
- **Ali**
- **Asiya**
