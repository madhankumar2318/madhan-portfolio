# Madhan Kumar S — Developer Portfolio

Personal portfolio website built for **Madhan Kumar S** (*Aspiring Software Engineer | Full Stack Developer*).

- **Live Website:** [madhan-portfolio-green.vercel.app](https://madhan-portfolio-green.vercel.app)

---

## What Is Inside

- **Hero & Smooth Single-URL Navigation:** Studio workstation banner, quick social links (**LinkedIn**, **GitHub**, **LeetCode**), a mobile-friendly drawer menu, and smooth section scrolling without `#section` clutter in the address bar.
- **About & Education:** Brief introduction alongside academic background at JJ College of Engineering and Technology (B.Tech in Artificial Intelligence & Data Science) and school history.
- **Technical Skills:** Grouped into **Programming Languages** (`Java`, `SQL`), **Frameworks** (`Spring Boot`), **Cloud & DevOps** (`Docker`, `AWS`), and **Developer Tools** (`Git`, `GitHub`) with matching outline vector icons.
- **Experience:** Career timeline featuring the **Software Development Engineer Intern** role at **Cothon Solutions**.
- **Featured Projects:** Showcases three full-stack and AI projects with click-to-zoom full screenshots, tech tags, GitHub links, and live demos:
  1. **Autonomous AI Knowledge Worker**
  2. **AI Grievance System**
  3. **CircleLend**
- **Certifications & Learning:** Credentials from **Microsoft**, **NPTEL**, **Udemy**, **Anthropic**, and **HackerRank** with matching issuer icons.
- **Resume Preview & Download:** Clicking **Resume** opens an in-page preview (original PDF viewer on desktop and high-clarity rendered page on mobile) with direct **Open PDF** and **Download** options.
- **Contact Form:** Direct message delivery to email using **Web3Forms** (with a fallback to the visitor's default email app if no key is set) plus one-click copy buttons for email and phone.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Fonts:** Tailwind CSS v4, Plus Jakarta Sans & JetBrains Mono
- **Animations & Icons:** Framer Motion, Lucide React, custom SVG vector icons
- **Email Form:** Web3Forms API
- **Hosting:** Vercel

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx          # Fonts, SEO metadata, and page shell
│   ├── page.tsx            # Single-page section order
│   └── globals.css         # Theme colors and glass styling
├── components/
│   ├── Navbar.tsx          # Desktop navbar, mobile tap-outside drawer, Resume button
│   ├── Hero.tsx            # Main hero showcase and CTA links
│   ├── About.tsx           # Profile summary and education cards
│   ├── Skills.tsx          # Skill categories with vector tech icons
│   ├── Experience.tsx      # Internship timeline
│   ├── Projects.tsx        # Featured project cards
│   ├── ProjectPreview.tsx  # Project screenshot and click-to-zoom lightbox
│   ├── Certifications.tsx  # Certifications grid with issuer logos
│   ├── Contact.tsx         # Web3Forms contact form and quick-copy pills
│   ├── ResumeModal.tsx     # Resume preview and download dialog
│   ├── BrandIcons.tsx      # MK logo mark, skill icons, and issuer icons
│   ├── SectionHeader.tsx   # Reusable section heading layout
│   ├── SectionDivider.tsx  # Section separator glow
│   └── Footer.tsx          # Footer tagline, social links, and Back-to-Top button
├── data/
│   └── portfolio.ts        # Central file for all text, links, skills, projects, and certs
└── lib/
    └── scroll.ts           # Smooth scrolling helper that keeps the URL clean

public/
├── resume.pdf              # Original downloadable resume PDF
└── images/                 # Hero background, project screenshots, and mobile resume image
```

---

## How to Update Content Later

- **Text, links, skills, experience, projects, or certificates:** Edit `src/data/portfolio.ts`.
- **Resume PDF:** Replace `public/resume.pdf` (and update `public/images/resume-page.png` so the mobile preview matches).

---

## Run Locally

1. **Install packages:**
   ```bash
   npm install
   ```

2. **Add your Web3Forms key (optional for local UI testing, required for live email sending):**
   Create a `.env.local` file in the root folder (this file is ignored by Git and stays private):
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
   ```
   *When deploying on Vercel, add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in Project Settings -> Environment Variables.*

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Other useful commands:**
   ```bash
   npm run lint    # Check code formatting and lint rules
   npm run build   # Create production build
   npm run start   # Run production build locally
   ```

---

## Connect

- **Portfolio:** [madhan-portfolio-green.vercel.app](https://madhan-portfolio-green.vercel.app)
- **LinkedIn:** [linkedin.com/in/madhan-kumar-s-019831360](https://www.linkedin.com/in/madhan-kumar-s-019831360/)
- **GitHub:** [github.com/madhankumar2318](https://github.com/madhankumar2318)
- **LeetCode:** [leetcode.com/u/madhanSK](https://leetcode.com/u/madhanSK/)
