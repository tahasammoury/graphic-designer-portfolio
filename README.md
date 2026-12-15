# 🎨 Interior & Design Portfolio Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Design-Responsive-2EA44F)

A lightweight, responsive **portfolio website** built with pure **HTML5, CSS3, and vanilla JavaScript** (zero build step or external JS frameworks), featuring an interactive multi-image project lightbox carousel, smooth scrolling, mobile navigation, downloadable CV, and direct WhatsApp/Email contact links.

---

## Features

- **Responsive Navigation:** Sticky navbar with smooth-scroll anchor links and a mobile hamburger drawer (auto-closes on link click or outside click)
- **Hero & About Sections:** Full-bleed hero banner with scroll-triggered reveal animations and a direct **Download CV** button
- **Interactive Project Lightbox Carousel (`My Work`):** Showcases **7 interior design project galleries** (*Modern Bar & Living Area*, *The Urban Timber Kitchen*, *Kids' Bedroom*, *Twilight Oasis Poolside*, *Sleek Obsidian Vanity*, *Illuminated Billiards Lounge*, and *Arched Luxury Cosmetics Boutique*) with:
  - Previous / Next slide controls and live image counter (`1 / N`)
  - Keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`)
  - Click-outside backdrop close
- **Services & Testimonials:** Clean overview of residential/commercial design offerings and client quotes
- **Direct Contact:** One-click email (`mailto:`) and WhatsApp chat links

---

## Project Structure

```text
graphic-designer-portfolio/
├── index.html             # Single-page semantic layout & lightbox modal markup
├── styles.css             # Responsive styling, grid layouts & card animations
├── scripts.js             # Mobile menu, smooth scroll & interactive gallery modal
├── cv mostafa.docx        # Downloadable CV document
├── mostafa elhajj.pdf     # PDF portfolio/CV asset
└── mywork/
    ├── project1/          # 7 project images
    ├── project2/          # 7 project images
    ├── project3/          # 2 project images
    ├── project4/          # 2 project images
    ├── project5/          # 4 project images
    ├── project6/          # 6 project images
    └── project7/          # 1 project image
```

---

## Getting Started

No installation or build tools required.

### Option 1: Open Directly
1. Clone the repository:
   ```bash
   git clone https://github.com/tahasammoury/graphic-designer-portfolio.git
   cd graphic-designer-portfolio
   ```
2. Open `index.html` in any modern web browser.

### Option 2: Run with a Local Server
```bash
# Using Python
python -m http.server 8080
```
Then visit http://localhost:8080.

### Deploy on GitHub Pages
1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
