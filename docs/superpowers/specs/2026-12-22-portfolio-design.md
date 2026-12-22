# Dhanush Reddy portfolio: design

## Why
Recruiters for frontend and QA/testing roles should remember this site and be able to verify what it says. It should feel like the opening of an anime film and read like a professional developer's portfolio.

**Not wanted:** a gaming site, a template with cards, childish cartoon styling, heavy neon, motion that hurts reading, or any invented experience, result or metric.

## Sources
The portfolio content file and QA resume. Where they disagree on internships, the resume wins. The React app and API testing suite text (problem, what was built, stack, features, testing) comes from the content file. Agentic Tester technical detail comes from the resume and the project's notes. Unsupported numbers (50+ test cases, 30% stability) are left out.

## Look
- Colours: midnight #080F1B, deep blue #10233D, electric blue #42C8FF, flame #FF9B45, steel #F4F8FF, silver #A9B8CA. Blue is technology and speed. Orange is used sparingly, for courage and primary actions.
- Type: Dela Gothic One (display), Manrope (body), JetBrains Mono (test data).
- Signature element: one energy trail, blue turning to orange, runs down the page and joins at the contact scene ("one connection").
- Contrast between sections: hero spectacular, skills immersive, projects and QA interactive, contact quiet.

## Page, in order
1. **Loader:** a short original trail-drawing animation. Never blocks longer than real loading; shown once per visit.
2. **Hero:** "NOT JUST BUILDING INTERFACES. BUILDING EXPERIENCES." / "Frontend Developer | Software Testing Enthusiast | ML Explorer". Buttons: *Explore My Universe* (scrolls to About) and *View My Work* (scrolls to Projects). Layered anime scene with pointer parallax, particles and a scroll-driven camera push.
3. **About:** character profile with floating panels: B.Tech IT, SRKR Engineering College, Sep 2023 to present (expected 2027), CGPA 8.15/10; Best Performer (Elevate Labs); Top 3, college hackathon; certifications: UiPath Automation Developer Associate, Python Essentials 1. Six traits: courage, strength, speed, creativity, simplicity, risk-taking.
4. **Skills:** four connected 3D orbs; selecting one reveals its skills as plain readable text. No percentage bars.
   - Creative Energy (frontend): HTML, CSS, JavaScript, React, responsive design
   - Precision and Awareness (testing): manual, functional, smoke, regression, cross-browser, API testing with Postman, bug reporting; UiPath automation
   - Engineering Power (backend): Node.js, Express, MongoDB, REST APIs, Java, SQL
   - Intelligence (ML): Python, OpenCV, TensorFlow/Keras, CNN, NumPy
5. **Projects (mission files):** each has its own accent motif, a lightweight animated preview, stack, overview, problem, solution, my contribution, development and testing notes.
   - Agentic Tester (lead): Java 17, Selenium, TestNG, Maven, NVIDIA NIM, Allure, GitHub Actions. Described as a prototype. Links to github.com/dhanush1348/agentic-tester.
   - Real-Time Hand Sign Language Detection: Python, OpenCV, TensorFlow/Keras, CNN, hand landmark extraction. Whether it uses MediaPipe is still to be confirmed, so it is not named. Marked **in progress**. No accuracy figure.
   - Responsive React Web Application.
   - REST API Testing Suite (Postman).
   - Missing links and images are visible placeholders. A field with no source material says "Details coming soon"; nothing is made up.
6. **Quality Control:** tabs for test case explorer, API request/response, bug report, execution status, regression overview. All run on local mock data about a fictional login/booking API. A permanent "Simulated demonstration, not real test results" label stays on screen.
7. **Journey:** cinematic timeline.
   - Web Development Intern, Elevate Labs, Jun 2024 to Jan 2025: responsive pages in HTML/CSS/JS, functional and cross-browser testing, Git/GitHub, Best Performer Award.
   - UiPath Automation Developer Associate Intern, EduSkills (AICTE), Jan to Mar 2026: 10-week programme, 5+ RPA workflows, exception handling, Orchestrator scheduling.
8. **Contact:** "EVERY GREAT JOURNEY STARTS WITH ONE CONNECTION." Email reddidhanush1@gmail.com, linkedin.com/in/reddy-dhanush, github.com/dhanush1348. No phone number, no contact form.

## Approaches to the protagonist
| Approach | Trade-off |
|---|---|
| **Layered 2.5D art (chosen)** | Most anime-like and light to load; cannot rotate fully |
| Real 3D model | Rotatable; heavy, and quality depends on the model |
| Stylised figure built in code | Light and original; reads less as anime |

Art: one original character (no existing anime character or style copy), generated as separate background, character and foreground layers, compressed. You see it and can reject it. If image generation is unavailable, a code-drawn silhouette scene stands in, and you are told.

## Build
React + Vite, React Three Fiber, GSAP ScrollTrigger (scroll), Framer Motion (interface), Lenis, Tailwind. Separate folders for scenes, sections, interface components, animation hooks, and one content file holding all text.

## Constraints
- All text is real HTML, readable without WebGL; keyboard usable; WCAG AA contrast.
- Reduced motion: no camera moves, parallax, particles or smooth scroll.
- Phones and weak or missing WebGL: static layered hero and flat skill selector.
- 3D code loads lazily; canvases pause when off screen.

## Done when
It builds with no errors, has been screenshotted and checked at phone, tablet and desktop widths, works with keyboard and reduced motion, and every factual line traces to your files. Publishing online is a separate step that needs your yes.

## Left to the builder
Exact layouts, easing and timing, preview visuals, mock data.
