/* ==================== Portfolio JS (Zero-Reflow, Lazy Telemetry) ==================== */

(function setupAnalytics() {
    let loaded = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    function loadGA() {
        if (loaded) return;
        loaded = true;
        window.gtag('js', new Date());
        window.gtag('config', 'G-7YK2NP4NKW');
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-7YK2NP4NKW';
        document.head.appendChild(s);
    }
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => {
        window.addEventListener(ev, loadGA, { once: true, passive: true });
    });
    window.addEventListener('load', () => setTimeout(loadGA, 3500), { once: true });
})();

function svgMarkup(symbolId, extraClass) {
    const cls = extraClass ? `svg-icon ${extraClass}` : 'svg-icon';
    return `<svg class="${cls}" aria-hidden="true"><use href="/assets/icons.svg#${symbolId}"/></svg>`;
}

function setSvgIcon(svgEl, symbolId) {
    if (!svgEl) return;
    let useEl = svgEl.querySelector('use');
    if (!useEl) {
        useEl = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        svgEl.appendChild(useEl);
    }
    useEl.setAttribute('href', `/assets/icons.svg#${symbolId}`);
}

document.addEventListener('DOMContentLoaded', () => {
    // ---- Theme Toggle ----
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const savedTheme = localStorage.getItem('theme') || 'dark';

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        setSvgIcon(themeIcon, 'fas-sun');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-mode');
            setSvgIcon(themeIcon, isLight ? 'fas-sun' : 'fas-moon');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });
    }

    // ---- Back to Top ----
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    const footerTop = document.querySelector('.footer-back-to-top');
    if (footerTop) {
        footerTop.addEventListener('click', e => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---- Typing Effect ----
    const roles = [
        'Full-Stack & Mobile Developer',
        'AI & LangChain RAG Engineer',
        'Flutter Application Specialist',
        'Hackathon Winner (1st Prize)',
        'B.Tech CSE @ NNRG (2027)',
        'Infosys Java Software Developer'
    ];
    const typedEl = document.getElementById('typedRole');
    let roleIdx = 0, charIdx = roles[0].length, deleting = true;

    if (typedEl) {
        typedEl.textContent = roles[0];
        function typeRole() {
            const current = roles[roleIdx];
            typedEl.textContent = deleting
                ? current.substring(0, charIdx--)
                : current.substring(0, charIdx++);

            if (!deleting && charIdx > current.length) {
                charIdx = current.length;
                setTimeout(() => { deleting = true; typeRole(); }, 2200);
                return;
            }
            if (deleting && charIdx < 0) {
                deleting = false;
                charIdx = 0;
                roleIdx = (roleIdx + 1) % roles.length;
            }
            setTimeout(typeRole, deleting ? 38 : 75);
        }
        setTimeout(typeRole, 2200);
    }

    // ---- Scroll Animations (pure read pass -> pure write pass, zero reflow) ----
    const revealAll = () => {
        document.querySelectorAll('.animate-on-scroll:not(.visible)').forEach(el => {
            el.classList.add('visible');
        });
    };
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isReducedMotion && !window.location.hash && window.scrollY < 40 && 'IntersectionObserver' in window) {
        const viewH = window.innerHeight * 1.15;
        const animEls = Array.from(document.querySelectorAll('.animate-on-scroll'));
        // Read phase first
        const visibleFlags = animEls.map(el => el.getBoundingClientRect().top < viewH);

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 35);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.02, rootMargin: '0px 0px 60px 0px' });

        // Write phase after all geometry reads complete
        document.documentElement.classList.add('js-anim');
        animEls.forEach((el, idx) => {
            if (visibleFlags[idx]) {
                el.classList.add('visible');
            } else {
                observer.observe(el);
            }
        });
        setTimeout(revealAll, 400);
    } else {
        revealAll();
    }

    // ---- Navbar, FAB & Parallax Scroll (rAF-batched, zero forced reflow) ----
    const navbar = document.getElementById('navbar');
    const sections = Array.from(document.querySelectorAll('.section'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const fabResume = document.getElementById('fabResume');
    const parallaxImgs = Array.from(document.querySelectorAll('.parallax-img'));

    let sectionOffsets = [];
    function cacheSectionOffsets() {
        sectionOffsets = sections.map(sec => ({ id: sec.id, top: sec.offsetTop }));
    }
    window.addEventListener('load', () => requestAnimationFrame(cacheSectionOffsets), { once: true });
    window.addEventListener('resize', () => requestAnimationFrame(cacheSectionOffsets), { passive: true });

    let scrollScheduled = false;
    function updateOnScroll() {
        scrollScheduled = false;
        const scrollY = window.scrollY;
        const viewHeight = window.innerHeight;

        if (!sectionOffsets.length) cacheSectionOffsets();

        // Batch layout reads first
        const pMoves = [];
        for (let i = 0; i < parallaxImgs.length; i++) {
            const img = parallaxImgs[i];
            const wrap = img.closest('.parallax-wrap');
            if (!wrap) continue;
            const rect = wrap.getBoundingClientRect();
            if (rect.top < viewHeight && rect.bottom > 0) {
                const percentage = (rect.top / viewHeight) * 100;
                pMoves.push({ img, y: (percentage * 0.2) - 10 });
            }
        }

        let current = '';
        for (let i = 0; i < sectionOffsets.length; i++) {
            if (scrollY >= sectionOffsets[i].top - 200) {
                current = sectionOffsets[i].id;
            }
        }

        // Batch DOM writes together
        if (navbar) navbar.classList.toggle('scrolled', scrollY > 50);
        if (backToTop) backToTop.classList.toggle('visible', scrollY > 400);
        if (fabResume) fabResume.classList.toggle('visible', scrollY > 240);
        for (let i = 0; i < pMoves.length; i++) {
            pMoves[i].img.style.transform = `translateY(${pMoves[i].y}%)`;
        }
        for (let i = 0; i < navLinks.length; i++) {
            navLinks[i].classList.toggle('active', navLinks[i].dataset.section === current);
        }
    }

    function scheduleScroll() {
        if (!scrollScheduled) {
            scrollScheduled = true;
            requestAnimationFrame(updateOnScroll);
        }
    }

    window.addEventListener('scroll', scheduleScroll, { passive: true });
    if (window.scrollY > 0) {
        scheduleScroll();
    }

    // ---- Mobile Nav Toggle ----
    const navToggle = document.getElementById('navToggle');
    const navLinksEl = document.getElementById('navLinks');

    if (navToggle && navLinksEl) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinksEl.classList.toggle('active');
        });
        navLinksEl.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinksEl.classList.remove('active');
            });
        });
    }

    // ---- Counter Animation ----
    const statsEl = document.querySelector('.hero-stats');
    if (statsEl && 'IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll('.stat-number').forEach(num => {
                        const target = +num.dataset.target;
                        const duration = 1500;
                        const start = performance.now();
                        function update(now) {
                            const progress = Math.min((now - start) / duration, 1);
                            const eased = 1 - Math.pow(1 - progress, 3);
                            num.textContent = Math.round(target * eased);
                            if (progress < 1) requestAnimationFrame(update);
                        }
                        requestAnimationFrame(update);
                    });
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counterObserver.observe(statsEl);
    }

    // ---- Cursor Glow ----
    const glow = document.getElementById('cursorGlow');
    if (glow) {
        if (window.matchMedia('(pointer: fine)').matches) {
            document.addEventListener('mousemove', e => {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
            }, { passive: true });
        } else {
            glow.style.display = 'none';
        }
    }

    // ---- Particle Background (deferred after load, skipped under reduced-motion) ----
    const canvas = document.getElementById('particleCanvas');
    if (canvas && !isReducedMotion) {
        const ctx = canvas.getContext('2d');
        const PARTICLE_COUNT = 45;
        let canvasW = 0, canvasH = 0, particles = [], particlesStarted = false;

        function resizeCanvas() {
            const w = window.innerWidth;
            const h = window.innerHeight;
            canvasW = w;
            canvasH = h;
            canvas.width = w;
            canvas.height = h;
        }

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvasW;
                this.y = Math.random() * canvasH;
                this.vx = (Math.random() - 0.5) * 0.3;
                this.vy = (Math.random() - 0.5) * 0.3;
                this.radius = Math.random() * 1.5 + 0.5;
                this.alpha = Math.random() * 0.3 + 0.1;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvasW) this.vx *= -1;
                if (this.y < 0 || this.y > canvasH) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(108, 92, 231, ${this.alpha})`;
                ctx.fill();
            }
        }

        function animateParticles() {
            if (!document.hidden) {
                ctx.clearRect(0, 0, canvasW, canvasH);
                for (let i = 0; i < particles.length; i++) {
                    particles[i].update();
                    particles[i].draw();
                }
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;
                        const distSq = dx * dx + dy * dy;
                        if (distSq < 14400) {
                            const dist = Math.sqrt(distSq);
                            ctx.beginPath();
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);
                            ctx.strokeStyle = `rgba(108, 92, 231, ${0.08 * (1 - dist / 120)})`;
                            ctx.lineWidth = 0.5;
                            ctx.stroke();
                        }
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        function startParticles() {
            if (particlesStarted) return;
            particlesStarted = true;
            resizeCanvas();
            particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
            let resizeTimer;
            window.addEventListener('resize', () => {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => requestAnimationFrame(resizeCanvas), 150);
            }, { passive: true });
            animateParticles();
        }

        window.addEventListener('load', () => {
            if ('requestIdleCallback' in window) {
                requestIdleCallback(startParticles, { timeout: 1200 });
            } else {
                setTimeout(startParticles, 200);
            }
        }, { once: true });
    }

    // ---- EmailJS Setup (Lazy-loaded on form interaction or proximity) ----
    let emailJsPromise = null;
    function ensureEmailJS() {
        if (typeof window.emailjs !== 'undefined') return Promise.resolve(window.emailjs);
        if (emailJsPromise) return emailJsPromise;
        emailJsPromise = new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
            s.onload = () => {
                if (typeof window.emailjs !== 'undefined') {
                    window.emailjs.init('HVnF5mPeKgOKl5pCQ');
                    resolve(window.emailjs);
                } else {
                    reject(new Error('EmailJS unavailable'));
                }
            };
            s.onerror = reject;
            document.head.appendChild(s);
        });
        return emailJsPromise;
    }

    // ---- Contact Form (EmailJS) ----
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('focusin', ensureEmailJS, { once: true });
        form.addEventListener('pointerenter', ensureEmailJS, { once: true });

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('formSubmitBtn');

            btn.innerHTML = `<span>Sending...</span>${svgMarkup('fas-spinner', 'svg-spin')}`;
            btn.disabled = true;

            try {
                const ej = await ensureEmailJS();
                await ej.sendForm('service_iynsmlf', 'template_qb0m7n9', form);
                const nameVal = form.querySelector('[name="from_name"]')?.value || 'there';
                document.getElementById('senderName').textContent = nameVal;
                document.getElementById('thankyouOverlay').classList.add('show');
                launchConfetti();
                form.reset();
            } catch (error) {
                console.error('EmailJS error:', error);
                btn.innerHTML = `<span>Failed to Send</span>${svgMarkup('fas-times')}`;
                btn.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
            }

            setTimeout(() => {
                btn.innerHTML = `<span>Send Message</span>${svgMarkup('fas-paper-plane')}`;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        });
    }

    // ---- Thank You overlay close ----
    const thankyouClose = document.getElementById('thankyouClose');
    const thankyouOverlay = document.getElementById('thankyouOverlay');
    if (thankyouClose && thankyouOverlay) {
        thankyouClose.addEventListener('click', () => {
            thankyouOverlay.classList.remove('show');
            const btn = document.getElementById('formSubmitBtn');
            if (btn) {
                btn.innerHTML = `<span>Send Message</span>${svgMarkup('fas-paper-plane')}`;
                btn.style.background = '';
                btn.disabled = false;
            }
        });
        thankyouOverlay.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) e.currentTarget.classList.remove('show');
        });
    }

    // ---- Confetti ----
    function launchConfetti() {
        const cCanvas = document.getElementById('confettiCanvas');
        if (!cCanvas) return;
        const cCtx = cCanvas.getContext('2d');
        const w = window.innerWidth;
        const h = window.innerHeight;
        cCanvas.width = w;
        cCanvas.height = h;
        const colors = ['#6c5ce7','#00cec9','#fd79a8','#fdcb6e','#55efc4','#a29bfe'];
        const pieces = Array.from({length: 120}, () => ({
            x: Math.random() * w,
            y: Math.random() * -h,
            w: Math.random() * 10 + 4,
            h: Math.random() * 6 + 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            rot: Math.random() * 360,
            vx: (Math.random() - 0.5) * 3,
            vy: Math.random() * 3 + 1.5,
            vr: (Math.random() - 0.5) * 5
        }));
        let raf;
        function draw() {
            cCtx.clearRect(0, 0, w, h);
            pieces.forEach(p => {
                cCtx.save();
                cCtx.translate(p.x, p.y);
                cCtx.rotate(p.rot * Math.PI / 180);
                cCtx.fillStyle = p.color;
                cCtx.globalAlpha = 0.85;
                cCtx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
                cCtx.restore();
                p.x += p.vx; p.y += p.vy; p.rot += p.vr;
            });
            if (pieces.some(p => p.y < h)) raf = requestAnimationFrame(draw);
            else cCtx.clearRect(0, 0, w, h);
        }
        if (raf) cancelAnimationFrame(raf);
        draw();
    }

    // ---- Smooth scroll for anchor links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ---- Copy to Clipboard (delegated via [data-copy], no inline onclick needed) ----
    window.copyToClipboard = function(text, el) {
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(text).then(() => {
            const feedback = document.createElement('div');
            feedback.className = 'copy-feedback';
            feedback.textContent = 'Copied!';
            el.appendChild(feedback);

            const icon = el.querySelector('.copy-badge-icon') || el.querySelector('.svg-icon');
            const useEl = icon ? icon.querySelector('use') : null;
            const originalHref = useEl ? useEl.getAttribute('href') : '';
            if (icon && useEl) {
                useEl.setAttribute('href', '/assets/icons.svg#fas-check');
                icon.style.color = '#00c853';
            }

            setTimeout(() => {
                feedback.remove();
                if (icon && useEl && originalHref) {
                    useEl.setAttribute('href', originalHref);
                    icon.style.color = '';
                }
            }, 1500);
        });
    };

    document.querySelectorAll('[data-copy]').forEach(el => {
        const trigger = () => window.copyToClipboard(el.dataset.copy, el);
        el.addEventListener('click', trigger);
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trigger();
            }
        });
    });

    // ---- Interactive Terminal ----
    const termInput = document.getElementById('terminalInput');
    const termHistory = document.getElementById('terminalHistory');
    const termBody = document.querySelector('.terminal-body');

    if (termBody && termInput) {
        termBody.addEventListener('click', () => termInput.focus());
    }

    let cmdHistoryList = [];
    let cmdHistoryIndex = -1;

    if (termInput && termHistory && termBody) {
        termInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = termInput.value.trim();
                const cmdLower = cmd.toLowerCase();
                termInput.value = '';

                if (cmd !== '') {
                    if (cmdHistoryList.length === 0 || cmdHistoryList[cmdHistoryList.length - 1] !== cmd) {
                        cmdHistoryList.push(cmd);
                    }
                    cmdHistoryIndex = cmdHistoryList.length;
                }

                const promptLine = document.createElement('div');
                promptLine.className = 'terminal-line';
                promptLine.innerHTML = `<span class="terminal-prompt">guest@rounaq-dev:~$</span> <span class="output-cmd">${escapeHTML(cmd)}</span>`;
                termHistory.appendChild(promptLine);

                let reply = '';
                if (cmdLower === 'help') {
                    reply = `<div class="terminal-line output-text">Available commands:<br>
                             - <span class="highlight-cmd">about</span>: Brief summary &amp; NNRG education details.<br>
                             - <span class="highlight-cmd">skills</span>: List of developer tools and tech stack.<br>
                             - <span class="highlight-cmd">projects</span>: Display my built projects &amp; case studies.<br>
                             - <span class="highlight-cmd">achievements</span>: National hackathons, 1st prize &amp; bug bounties.<br>
                             - <span class="highlight-cmd">writing</span>: Technical articles on DEV Community &amp; Hashnode.<br>
                             - <span class="highlight-cmd">nnrg</span>: Academic credentials at NNRG (NNRESGI), Hyderabad.<br>
                             - <span class="highlight-cmd">resume</span>: View interactive ATS resume &amp; download PDF/DOCX.<br>
                             - <span class="highlight-cmd">contact</span>: How to get in touch with me.<br>
                             - <span class="highlight-cmd">clear</span>: Clear this console screen.</div>`;
                } else if (cmdLower === 'about') {
                    reply = `<div class="terminal-line output-text">Hi, I'm Mohammed Rounaq Ali (Md Rounaq Ali)! I am a B.Tech CSE undergraduate at Nalla Narasimha Reddy Education Society's Group of Institutions (NNRG / NNRESGI), Hyderabad (Class of 2027), specializing in AI RAG backends, Flutter apps, and scalable web architectures.</div>`;
                } else if (cmdLower === 'nnrg' || cmdLower === 'education') {
                    reply = `<div class="terminal-line output-text"><strong>Academic Profile — NNRG (NNRESGI) Hyderabad:</strong><br>
                             - Degree: B.Tech Computer Science &amp; Engineering (2023–2027)<br>
                             - Institution: Nalla Narasimha Reddy Education Society's Group of Institutions (<a href="https://nnrg.edu.in/" target="_blank" rel="noopener" style="color:#00cec9;text-decoration:underline;">nnrg.edu.in</a>)<br>
                             - Certifications: Infosys Foundation Java Software Developer (Grade A, held at NNRG) &amp; 3x NPTEL Elite + Silver (Top 2% India in DBMS)</div>`;
                } else if (cmdLower === 'writing' || cmdLower === 'articles' || cmdLower === 'blog') {
                    reply = `<div class="terminal-line output-text"><strong>Technical Articles &amp; Developer Blogs:</strong><br>
                             &bull; <a href="https://dev.to/mdrounaqali/how-i-built-nexbrief-an-automated-daily-it-newsletter-platform-for-engineering-students-3b57" target="_blank" rel="noopener" style="color:#00cec9;text-decoration:underline;">How I Built NexBrief (DEV Community)</a><br>
                             &bull; <a href="https://dev.to/mdrounaqali/how-i-built-voxcalc-an-ai-inspired-next-gen-calculator-with-flutter-google-ml-kit-voice-nlp-34kb" target="_blank" rel="noopener" style="color:#00cec9;text-decoration:underline;">How I Built VoxCalc (DEV Community)</a><br>
                             &bull; <a href="https://md-rounaq-ali.hashnode.dev/voxcalc-flutter-ai-calculator" target="_blank" rel="noopener" style="color:#00cec9;text-decoration:underline;">VoxCalc — Flutter AI Calculator (Hashnode)</a></div>`;
                } else if (cmdLower === 'skills') {
                    reply = `<div class="terminal-line output-text"><strong>Languages:</strong> Python, Java, C, Dart, SQL, HTML5, CSS3, JavaScript<br>
                             <strong>Frameworks &amp; Libraries:</strong> Flutter, Flask, Node.js, Express.js, LangChain, Chart.js, TailwindCSS<br>
                             <strong>AI/ML:</strong> Ollama (Llama 3.2), RAG (FAISS), Google Gemini API, Tesseract OCR, Google ML Kit<br>
                             <strong>Databases:</strong> MySQL, MongoDB Atlas, SQLite, sqlite-vec<br>
                             <strong>DevOps/Tools:</strong> Docker, Git, GitHub, Pytest, Render, Netlify, REST APIs, CI/CD</div>`;
                } else if (cmdLower === 'projects') {
                    reply = `<div class="terminal-line output-text"><strong>Featured Projects:</strong><br>
                             - <strong>ClaimTrackr</strong> (Python, Flask, LangChain RAG, Ollama — AI Insurance Claims System · Team Project)<br>
                             - <strong>NexBrief</strong> (Node.js, Express.js, MongoDB Atlas, Gemini AI — IT Newsletter Platform · 100+ subscribers)<br>
                             - <strong>VoxCalc</strong> (Flutter, Dart, Google ML Kit — AI Computation Suite · 95% OCR accuracy)<br>
                             - <strong>FinTrack</strong> (Python, Flask, SQLAlchemy, MySQL 8.0, Pytest — Personal Finance Tracker)<br>
                             - <strong>Block Crush</strong> (Flutter, Dart — 60+ FPS puzzle game)<br>
                             - <strong>Weather Intel</strong> (Flutter, REST API — Real-time weather app)</div>`;
                } else if (cmdLower === 'achievements' || cmdLower === 'awards' || cmdLower === 'hackathons') {
                    reply = `<div class="terminal-line output-text"><strong>Honors &amp; Hackathon Achievements:</strong><br>
                             - <strong>1st Prize — HackathonZ 2026 (Hack2Hire)</strong> | Malla Reddy University (Jul 17–18, 2026)<br>
                             &nbsp;&nbsp;1st in Web Dev with team Kernel Knights (5 members). Built <em>TruthLens AI</em> (news bias detection platform).<br>
                             - <strong>6th of 260+ Teams — LaunchPadX 2026</strong> | SNIST &amp; VetriaAI (Aug 22–23, 2026)<br>
                             &nbsp;&nbsp;Ranked 6th of 1,200+ participants nationwide. Built <em>Life Admin AI</em> (MCP-powered multi-app execution agent).<br>
                             - <strong>C-DAC BOSS OS Bug Bounty Challenge 2026</strong> | PAN-India 36-Hr Security Assessment (Jul 7–8, 2026)<br>
                             &nbsp;&nbsp;Submitted 11 OS vulnerabilities evaluated by C-DAC jury on India's indigenous BOSS OS.<br>
                             - <strong>MSME Idea Hackathon</strong> | Ministry of MSME, Govt of India (Aug 2026)<br>
                             &nbsp;&nbsp;Shortlisted for Stage 2 national jury evaluation under the Ministry incubation grant scheme.</div>`;
                } else if (cmdLower === 'resume' || cmdLower === 'cv') {
                    reply = `<div class="terminal-line output-text"><strong>Mohammed Rounaq Ali &mdash; Software Engineer Resume:</strong><br>
                             &bull; <a href="assets/resume.html" target="_blank" rel="noopener" style="color: #a29bfe; text-decoration: underline; font-weight: 600;">Interactive ATS Resume (Web View) &rarr;</a><br>
                             &bull; <a href="assets/Mohammed_Rounaq_Ali_Resume.pdf" download style="color: #00cec9; text-decoration: underline;">Download 1-Page Vector PDF</a><br>
                             &bull; <a href="assets/Mohammed_Rounaq_Ali_Resume.docx" download style="color: #00cec9; text-decoration: underline;">Download 1-Page Word DOCX</a></div>`;
                } else if (cmdLower === 'contact') {
                    reply = `<div class="terminal-line output-text"><strong>Let's connect!</strong><br>
                             - Email: md.rounaqali@gmail.com<br>
                             - WhatsApp: +91 9030059421<br>
                             - Location: Hyderabad, India</div>`;
                } else if (cmdLower === 'clear') {
                    termHistory.innerHTML = '';
                } else if (cmd !== '') {
                    reply = `<div class="terminal-line output-text" style="color: #ff5f56;">Command not found: '${escapeHTML(cmd)}'. Type 'help' to see list of options.</div>`;
                }

                if (reply) {
                    const tempDiv = document.createElement('div');
                    tempDiv.innerHTML = reply;
                    termHistory.appendChild(tempDiv.firstElementChild);
                }

                termBody.scrollTop = termBody.scrollHeight;
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (cmdHistoryList.length > 0) {
                    if (cmdHistoryIndex > 0) {
                        cmdHistoryIndex--;
                    }
                    termInput.value = cmdHistoryList[cmdHistoryIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (cmdHistoryIndex < cmdHistoryList.length - 1) {
                    cmdHistoryIndex++;
                    termInput.value = cmdHistoryList[cmdHistoryIndex];
                } else {
                    cmdHistoryIndex = cmdHistoryList.length;
                    termInput.value = '';
                }
            }
        });

        function escapeHTML(str) {
            return str.replace(/[&<>'"]/g,
                tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
            );
        }
    }
});
