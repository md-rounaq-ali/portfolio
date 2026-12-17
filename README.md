# 🌌 Mohammed Rounaq Ali — Software Developer Portfolio & Engineering Showcase

<div align="center">

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-https%3A%2F%2Fmd--rounaq--ali.netlify.app-6c5ce7?style=for-the-badge&logo=netlify&logoColor=white)](https://md-rounaq-ali.netlify.app/)
[![Resume (PDF)](https://img.shields.io/badge/Resume-PDF%20%7C%20DOCX-00cec9?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://md-rounaq-ali.netlify.app/assets/resume.html)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Flutter](https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white)](https://flutter.dev)

**A high-performance, responsive developer portfolio and multi-format ATS resume platform featuring a custom in-browser UNIX terminal emulator, rich semantic Schema.org JSON-LD structured data, dark glassmorphism architecture, and GPU-optimized micro-interactions.**

</div>

---

## 📌 Table of Contents
* [🚀 Live Deployment & Verification](#-live-deployment--verification)
* [⚡ Core Engineering Feats](#-core-engineering-feats)
* [💻 In-Browser Terminal Reference Sheet](#-in-browser-terminal-reference-sheet)
* [🏆 Major Achievements & Honors](#-major-achievements--honors)
* [📄 Multi-Format ATS Resume Architecture](#-multi-format-ats-resume-architecture)
* [🛠️ Tech Stack & Clean Architecture](#️-tech-stack--clean-architecture)
* [📂 File Directory Tree](#-file-directory-tree)
* [🖥️ Local Installation & Development](#️-local-installation--development)
* [💼 Recruiter Evaluation & Contact](#-recruiter-evaluation--contact)

---

## 🚀 Live Deployment & Verification

* **Live Interactive Portfolio:** [https://md-rounaq-ali.netlify.app](https://md-rounaq-ali.netlify.app)
* **Hosting & CI/CD Pipeline:** Netlify Continuous Deployment (auto-deploys on `git push origin main`)
* **Security & Encryption:** Automated Let's Encrypt SSL/TLS Certificate (HSTS enforced, HTTPS)
* **Google Search Indexation:** Verified and crawled via Google Search Console HTML verification metadata with full WebSite and ProfilePage JSON-LD structured data schemas.

---

## ⚡ Core Engineering Feats

This portfolio is built from scratch with zero framework bloat, prioritizing Core Web Vitals, accessible DOM semantics, and unified Schema.org entity architecture.

### 1. 💻 In-Browser Terminal Emulator (with Linux Bash History Buffer)
Instead of standard static bio descriptions, the portfolio hosts a fully functional browser command-line interface:
* **Dynamic Keyboard Event Listener:** Intercepts `ArrowUp` and `ArrowDown` keystrokes using native JavaScript event listeners.
* **History Memory Buffer:** Stores previously entered commands in an in-memory array list so pressing up/down cycles through previous inputs cleanly.
* **HTML Sanitization Security:** All CLI commands undergo character escaping filters before rendering in the DOM, preventing Cross-Site Scripting (XSS) vulnerabilities.

### 2. 📄 Multi-Format ATS Resume Engine (HTML, 1-Page PDF & 1-Page DOCX)
* **Recruiter-Standard Times New Roman Typography:** Classic serif resume (`16pt` header, `12pt` section headings, `10pt` body) with monochrome black styling (`#000000`) and balanced 1-page A4 height.
* **Dual Download Channels:** One-click downloads for both **1-Page Vector PDF** (`Mohammed_Rounaq_Ali_Resume.pdf`) and **1-Page Word DOCX** (`Mohammed_Rounaq_Ali_Resume.docx`) built with semantic headings and native lists for high ATS compatibility.
* **Verified Credentials:** Includes the **Infosys Foundation – Java Software Developer (Grade A)** certification alongside **3x NPTEL Elite + Silver** certificates, national honors, and quantified metrics.

### 3. 📋 Recruiter Friction-Reduction Clipboard API
* One-click copy triggers into contact sections (`md.rounaqali@gmail.com` and `+919030059421`) with visual SVG check state transitions and floating `"Copied!"` feedback tooltips.

### 4. 🤖 Unified Schema.org `@graph` Knowledge Graph & Indexability
* Single interconnected **JSON-LD `@graph`** inside `<head>` linking `#person`, `#profilepage`, `#website`, `#nnrg` (**Nalla Narasimha Reddy Education Society's Group of Institutions / NNRG**), `#projects-list`, `#writing-list` (DEV Community & Hashnode articles), `#sitelinks`, `BreadcrumbList`, and verified `EducationalOccupationalCredential` entries.
* Full XML + Image + PDF `sitemap.xml` (`11` canonical URLs + `9` images) backed by `robots.txt` and Netlify `_headers` (`X-Robots-Tag: index, follow` for assets and PDFs).

### 5. ⚙️ Hardware-Accelerated Tech Ticker & Executive Hero Showcase
* Asymmetric hero showcase highlighting live impact metrics and above-the-fold portrait rendering (`fetchpriority="high"`), paired with an infinite CSS marquee (`transform: translate3d`) and dark/light theme persistence.

---

## 💻 In-Browser Terminal Reference Sheet

Below is a reference of the commands built directly into the CLI controller:

| Command | Action | Output Description |
|:---|:---|:---|
| `help` | Lists Options | Renders all available interactive commands |
| `about` | Prints Bio | Displays NNRG (NNRESGI) B.Tech CSE track and software specialties |
| `nnrg` | Academic Info | Prints verified NNRG (NNRESGI) Hyderabad degree & campus credentials |
| `skills` | Renders Stack | Lists core languages, frameworks, AI/ML, databases, and DevOps tools |
| `projects` | Details Assets | Returns highlights for *ClaimTrackr*, *NexBrief*, *VoxCalc*, *FinTrack*, *Block Crush*, and *Weather Intel* |
| `achievements` | Displays Honors | Lists national hackathon victories, 1st prize awards, and C-DAC bug bounty records |
| `writing` | Technical Blogs | Direct links to published articles on DEV Community & Hashnode |
| `resume` | ATS Credentials | Links to interactive web resume and 1-page PDF & DOCX downloads |
| `contact` | Prints Channels | Outlines direct contact details (`md.rounaqali@gmail.com`, WhatsApp, Hyderabad) |
| `clear` | Clears Screen | Flushes terminal command history output |

---

## 🏆 Major Achievements & Honors

1. **🏆 1st Prize, Web Development — HackathonZ 2026 (Hack2Hire)**  
   *Malla Reddy University | July 17–18, 2026*  
   Clinched 1st Prize at a national 24-hour hackathon with team Kernel Knights (5 members). Built **TruthLens AI**, an automated news transparency and narrative verification platform that aggregates multi-source coverage, extracts core facts, and detects media framing and bias using automated NLP pipelines.

2. **🎖️ 6th of 260+ Teams — LaunchPadX 2026 (Top 2.3%)**  
   *SNIST in collaboration with VetriaAI | August 22–23, 2026*  
   Placed 6th out of 260+ teams and 1,200+ participants nationwide. Engineered **Life Admin AI**, an autonomous AI agent leveraging the Model Context Protocol (MCP) to execute multi-app actions across daily workflows (email inboxes, calendars, task managers) instead of passive chatbot recommendations.

3. **🛡️ C-DAC BOSS OS Bug Bounty Challenge 2026**  
   *Centre for Development of Advanced Computing (C-DAC) | July 7–8, 2026*  
   Participated in a PAN-India 36-hour authorized OS security assessment of BOSS OS (Bharat Operating System Solutions). Submitted **11 vulnerability findings, all evaluated** by the C-DAC jury across authentication, package management, kernel, and desktop layers.

4. **💡 MSME Idea Hackathon — Stage 2 National Shortlist**  
   *Ministry of Micro, Small & Medium Enterprises, Govt. of India | August 2026*  
   National innovation proposal selected for Stage 2 evaluation under the Ministry of MSME incubation grant scheme among thousands of nationwide student and startup applicants.

---

## 🛠️ Tech Stack & Clean Architecture

| Layer | Technology | Key Responsibility |
|:---|:---|:---|
| **Semantic Foundation** | HTML5 | Accessible document structure, Open Graph tags, and Schema.org JSON-LD metadata |
| **Design Framework** | CSS3 (Modern Glassmorphism) | Custom CSS variables, responsive CSS Grid / Flexbox layouts, dark theme tokens, and keyframe animations |
| **Logic & CLI Engine** | Modern ES6+ JavaScript | Keyboard event bindings, in-memory command history buffer, DOM manipulation, and clipboard copy triggers |
| **Form Processing** | EmailJS API | Asynchronous serverless email dispatch directly to primary inbox with confetti visual triggers |
| **Document Generation** | Python 3 + python-docx + Edge Headless | Automated 1-page A4 PDF and ATS-compliant semantic DOCX resume compilation |

---

## 📂 File Directory Tree

```text
portfolio-website/
├── achievements/                          # Dedicated Google Sitelink & Case Study subpages
│   ├── hackathonz-2026-1st-prize/         # 1st Prize, Web Development — HackathonZ 2026
│   ├── launchpadx-snist-6th-rank/         # 6th of 260+ teams — LaunchPadX 2026
│   ├── cdac-boss-os-bug-bounty/           # C-DAC BOSS OS Bug Bounty Challenge 2026
│   └── msme-idea-hackathon/               # MSME Idea Hackathon (Stage 2 Shortlist)
├── projects/                              # Dedicated Project Architecture & Case Study pages
│   ├── claimtrackr/                       # ClaimTrackr AI Claims Adjudication System
│   ├── nexbrief/                          # NexBrief Automated IT Intelligence Platform
│   ├── fintrack/                          # FinTrack Full-Stack Personal Finance Tracker
│   └── voxcalc/                           # VoxCalc AI Cross-Platform Flutter Suite
├── profiles/                              # Official Profiles, GitHub Repos & Articles Directory
├── assets/
│   ├── claimtrackr.jpg                    # ClaimTrackr AI System project card banner
│   ├── nexbrief-v2.jpg                    # NexBrief IT Newsletter Platform preview
│   ├── voxcalc.jpg                        # VoxCalc AI Computational Suite preview
│   ├── block-crush.jpg                    # Block Crush Flutter puzzle game preview
│   ├── fintrack.png                       # FinTrack personal finance tracker preview
│   ├── weather-v2.jpg                     # Weather Intel Flutter REST API preview
│   ├── profile-pic.png                    # Professional profile portrait
│   ├── Infosys-logo.png                   # Infosys Foundation certification logo badge
│   ├── nptel-logo.png                     # Verified NPTEL certification logo badge
│   ├── Mohammed_Rounaq_Ali_Resume.pdf     # 1-Page A4 ATS-optimized PDF resume
│   ├── Mohammed_Rounaq_Ali_Resume.docx    # 1-Page ATS-optimized Word DOCX resume
│   ├── resume.html                        # Times New Roman responsive resume webpage
│   ├── JAVA_SOFTWARE_DEVELOPER_CERTIFICATE.pdf # Infosys Foundation & ICT Academy certificate
│   ├── DATABASE_MANAGEMENT_SYSTEM-NPTEL.pdf # NPTEL Elite+Silver DBMS certificate
│   ├── PROGRAMMING_IN_JAVA-NPTEL.pdf      # NPTEL Elite+Silver Java certificate
│   ├── PYTHON_FOR_DATA_SCIENCE-NPTEL.pdf  # NPTEL Elite+Silver Python certificate
│   └── favicon*                           # High-resolution favicon suite (16x16 to 512x512)
├── index.html                             # Main single-page application & semantic layout
├── style.css                              # Design tokens, glassmorphism, animations, & media queries
├── script.js                              # Terminal shell, scroll controller, particles, & EmailJS
├── site.webmanifest                       # Progressive Web App configuration
├── robots.txt                             # Search crawler instruction set
├── sitemap.xml                            # XML sitemap (16 HTML & PDF URLs + 9 asset images)
├── llms.txt                               # Google AI Overview & LLM context summary
├── llms-full.txt                          # Comprehensive LLM ground truth context
├── _headers                               # Netlify custom HTTP headers (CORS, caching & X-Robots-Tag)
└── README.md                              # Professional repository documentation
```

---

## 🖥️ Local Installation & Development

To clone, explore, and run this repository locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/md-rounaq-ali/portfolio.git
   ```

2. **Navigate into the workspace:**
   ```bash
   cd portfolio
   ```

3. **Launch local preview:**
   * Double-click `index.html` to run statically in any modern browser.
   * **Recommended Developer Setup:** Open the folder in VS Code, install the **Live Server** extension, and click **Go Live** on port `5500`.

---

## 💼 Recruiter Evaluation & Contact

* **Live Portfolio:** [https://md-rounaq-ali.netlify.app](https://md-rounaq-ali.netlify.app)
* **Direct Resume (HTML):** [https://md-rounaq-ali.netlify.app/assets/resume.html](https://md-rounaq-ali.netlify.app/assets/resume.html)
* **Direct PDF Resume:** [Mohammed_Rounaq_Ali_Resume.pdf](https://md-rounaq-ali.netlify.app/assets/Mohammed_Rounaq_Ali_Resume.pdf)
* **Direct Word (.docx) Resume:** [Mohammed_Rounaq_Ali_Resume.docx](https://md-rounaq-ali.netlify.app/assets/Mohammed_Rounaq_Ali_Resume.docx)
* **Infosys Java Certificate (PDF):** [JAVA_SOFTWARE_DEVELOPER_CERTIFICATE.pdf](https://md-rounaq-ali.netlify.app/assets/JAVA_SOFTWARE_DEVELOPER_CERTIFICATE.pdf)
* **DEV Community:** [dev.to/mdrounaqali](https://dev.to/mdrounaqali)
* **Hashnode Blog:** [md-rounaq-ali.hashnode.dev](https://md-rounaq-ali.hashnode.dev/)
* **Email:** [md.rounaqali@gmail.com](mailto:md.rounaqali@gmail.com)
* **LinkedIn:** [linkedin.com/in/md-rounaq-ali](https://www.linkedin.com/in/md-rounaq-ali/)
* **GitHub:** [github.com/md-rounaq-ali](https://github.com/md-rounaq-ali)

---

*Architected and developed with precision, clean design, and high-performance software engineering standards.*
