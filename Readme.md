# STARK // SANTHANA KEVIN P — Personal Portfolio

A responsive, single-page personal portfolio website built for **Santhana Kevin P (STARK)**, featuring a dark architectural interface inspired by Limitless / Six Eyes visual aesthetics.

---

## Overview

This repository contains the static source code for the personal portfolio of Santhana Kevin P (`STARK`), a Gamer, Clan Leader, and aspiring Web Developer based in Chennai, Tamil Nadu, India. The site presents his personal profile, technical capabilities, software engineering projects, personal interests, verified developer profiles, and direct contact channels.

---

## Key Features

- **Responsive Tactical Layout**: Built with semantic HTML5, custom CSS variables, and Tailwind CSS utility classes across mobile, tablet, and desktop breakpoints.
- **Centralized Typography System**: Controlled via CSS custom properties (`--font-display`, `--font-cinzel`, `--font-sans`, `--font-mono`) inside `style.css` for consistent scaling and spacing.
- **Ambient Visual Layer**: Includes a subtle canvas particle field (`script.js`), geometric background grids, scroll-triggered reveal animations, and active navigation tracking.
- **Project Showcase**: Highlights verified repositories with technology stacks, descriptions, preview imagery, and direct GitHub repository links:
  - **Crop Health Triage System** (`Python`, `FastAPI`, `MobileNetV3-Small`, `Android`, `Deep Learning`)
  - **Restaurant Management System** (`Java`, `Java Swing GUI`, `MySQL`, `JDBC`, `OOP Architecture`)
- **Dual-Action Email Contact**:
  - Clicking the email address (`kevin0412it@gmail.com`) opens the visitor's default mail client via `mailto:`.
  - Clicking the dedicated `COPY` button copies the address to the clipboard with visual confirmation.
  - Includes an interactive email dispatch form that composes a structured `mailto:` message.
- **Verified Social & Coding Profiles**: Direct links to GitHub, LinkedIn, Instagram, LeetCode, and HackerRank in both the Interests section and the footer.

---

## Project Structure

```text
.
├── index.html          # Main semantic HTML document and section markup
├── style.css           # Custom theme tokens, typography rules, animations, and layout styles
├── script.js           # Particle canvas, mobile drawer, scroll spy, clipboard copy, and mailto handler
├── assets/
│   ├── avatar.png              # Hero section visual artwork
│   ├── kevin.png               # Portfolio owner portrait
│   ├── crop.webp               # Crop Health Triage System preview image
│   └── project-restaurant.jpg  # Restaurant Management System preview image
└── README.md           # Repository documentation
```

---

## Getting Started

No build tools, package managers, or backend servers are required to run this project locally.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Kevin-Stark47/<repository-name>.git
   cd <repository-name>
   ```

2. **Run locally**:
   - Open `index.html` directly in any modern web browser, or
   - Serve the directory using a local static server (such as VS Code Live Server or Python's built-in HTTP server):
     ```bash
     python -m http.server 8000
     ```
   - Navigate to `http://localhost:8000` in your browser.

---

## Customization

- **Colors & Typography**: Edit the CSS custom properties under `:root` in `style.css` to update the color palette, font families, line heights, or letter spacing across the entire site.
- **Content & Links**: Update profile details, project entries, and external profile URLs directly in `index.html`.
- **Media Assets**: Replace files inside the `assets/` directory while keeping matching filenames, or update the `src` attributes in `index.html`.

---

## Contact & Profiles

- **Email**: `kevin0412it@gmail.com`
- **GitHub**: [github.com/Kevin-Stark47](https://github.com/Kevin-Stark47)
- **LinkedIn**: [linkedin.com/in/santhana-kevin-p-18623532b](https://www.linkedin.com/in/santhana-kevin-p-18623532b/)
- **Instagram**: [instagram.com/_stark.__.47](https://www.instagram.com/_stark.__.47/)
- **LeetCode**: [leetcode.com/u/Kevin_04](https://leetcode.com/u/Kevin_04/)
- **HackerRank**: [hackerrank.com/profile/kevin0412it](https://www.hackerrank.com/profile/kevin0412it)
- **Portfolio**: [Portfolio](https://santhana-kevin-portfolio.netlify.app/)

---

## Attribution & License

- **© 2026 SANTHANA KEVIN P. // ALL RIGHTS RESERVED //**
- Portfolio designed and crafted as a gift by [SIVA KUMAR R.](https://sivakumars-portfolio.netlify.app/)
