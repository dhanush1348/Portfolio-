export const profile = {
  name: 'Dhanush Reddy',
  role: 'Frontend Developer | Software Testing Enthusiast | ML Explorer',
  headline: ['Not just building interfaces.', 'Building experiences.'],
  intro: 'I am a B.Tech Information Technology student who builds web interfaces and then tries to break them. I care about pages that work on every screen and APIs that fail politely.',
  motto: 'Power in simplicity. Courage in creativity. Precision in execution.',
}
export const facts = [
  ['Studying', 'B.Tech, Information Technology'],
  ['College', 'SRKR Engineering College, Bhimavaram'],
  ['Years', 'Sep 2023 to present, graduating 2027'],
  ['CGPA', '8.2 / 10'],
]
export const honours = [
  'Best Performer Award, Elevate Labs web development internship',
  'Top 3, college hackathon',
  'UiPath Automation Developer Associate (EduSkills / AICTE)',
  'Python Essentials 1 (Cisco Networking Academy)',
]
export const traits = [
  ['Courage', 'I take on problems I have not solved before.'],
  ['Strength', 'I stay consistent until the thing works.'],
  ['Speed', 'I learn new tools quickly and adapt.'],
  ['Creativity', 'I look for an original way through.'],
  ['Simplicity', 'I prefer calm, clear decisions.'],
  ['Risk-taking', 'I explore unfamiliar technology on purpose.'],
]
export const abilities = [
  { id: 'frontend', power: 'Creative energy', field: 'Frontend development', color: '#42C8FF', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive design', 'Component architecture'] },
  { id: 'testing', power: 'Precision and awareness', field: 'Software testing', color: '#FF9B45', skills: ['Manual testing', 'Functional testing', 'Smoke testing', 'Regression testing', 'Cross-browser testing', 'API testing with Postman', 'Bug reporting and retesting', 'UiPath automation'] },
  { id: 'backend', power: 'Engineering power', field: 'Backend development', color: '#8FA8FF', skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'Java', 'SQL'] },
  { id: 'ml', power: 'Intelligence', field: 'Machine learning', color: '#F4F8FF', skills: ['Python', 'OpenCV', 'TensorFlow / Keras', 'CNNs', 'NumPy'] },
]
export const skillNotes = {
  HTML: 'Semantic markup and accessible page structure across Elevate Labs web pages and this portfolio.',
  CSS: 'Responsive layouts, typography, cut-corner framing, and reduced-motion styling.',
  JavaScript: 'Client-side validation, DOM interactions, and test demo logic across projects.',
  React: 'Reusable component architecture in the Responsive React Web Application and this portfolio.',
  'Responsive design': 'Tested mobile, tablet, and desktop layouts during Elevate Labs and React app builds.',
  'Component architecture': 'Modular, maintainable UI blocks split by sections, scenes, and shared controls.',
  'Manual testing': 'Pre-release manual checks on the Responsive React Web Application and web pages.',
  'Functional testing': 'Verified core user flows during the Elevate Labs web development internship.',
  'Smoke testing': 'Quick health checks for critical paths before deeper regression rounds.',
  'Regression testing': 'Re-ran flows after changes to confirm fixes did not break existing features.',
  'Cross-browser testing': 'Checked layout and behaviour compatibility across browsers at Elevate Labs.',
  'API testing with Postman': 'Built the REST API Testing Suite validating 200, 400, 404, and 500 responses.',
  'Bug reporting and retesting': 'Documented defects clearly and retested fixes across iterative builds.',
  'UiPath automation': 'Created 5+ RPA workflows in UiPath Studio during the EduSkills (AICTE) internship.',
  'Node.js': 'Server-side JavaScript runtime used for backend coursework and API experiments.',
  Express: 'Lightweight REST route handling for CRUD backend practice.',
  MongoDB: 'Document database modelling paired with Node.js APIs.',
  'REST APIs': 'Designed and validated JSON endpoints across frontend and Postman testing work.',
  Java: 'Core language behind the Agentic Tester prototype (Java 17, Selenium, TestNG, Maven).',
  SQL: 'Relational queries for structured data and backend verification.',
  Python: 'Pipeline scripting in Real-Time Hand Sign Language Detection and Cisco Python Essentials 1.',
  OpenCV: 'Live camera frame capture and preprocessing for hand sign recognition.',
  'TensorFlow / Keras': 'Training convolutional neural networks to classify hand sign landmarks.',
  CNNs: 'Image and landmark classification architecture in the hand sign detection project.',
  NumPy: 'Array operations and numerical preprocessing for ML model inputs.',
}

// Cross-category relationships shown as thin animated connections in the Ability Matrix.
export const skillLinks = [
  ['React', 'REST APIs'],
  ['REST APIs', 'API testing with Postman'],
  ['JavaScript', 'Node.js'],
  ['Java', 'Functional testing'],
  ['Manual testing', 'Cross-browser testing'],
  ['Cross-browser testing', 'Responsive design'],
  ['Python', 'OpenCV'],
  ['OpenCV', 'CNNs'],
  ['Node.js', 'Express'],
  ['Express', 'MongoDB'],
]

export const projects = [
  {
    id: 'agentic', title: 'Agentic Tester', status: 'Prototype', preview: 'heal', color: '#FF9B45',
    stack: ['Java 17', 'Selenium', 'TestNG', 'Maven', 'NVIDIA NIM', 'Allure', 'GitHub Actions'],
    overview: 'A UI test automation framework that uses a large language model to help write and maintain tests.',
    problem: 'Writing test scripts by hand is slow, and small UI changes break locators.',
    solution: 'Agents turn plain-language requirements into tests, recover broken locators, draft bug reports and plan tests from a URL.',
    contribution: 'I developed the prototype framework to generate automation scripts from natural-language requirements and reduce manual scripting effort.',
    testing: 'Runs on Selenium and TestNG, reports through Allure, and publishes reports from GitHub Actions to GitHub Pages.',
    repo: 'https://github.com/dhanush1348/agentic-tester',
  },
  {
    id: 'sign', title: 'Real-Time Hand Sign Language Detection', status: 'In progress', preview: 'hand', color: '#42C8FF',
    stack: ['Python', 'OpenCV', 'TensorFlow / Keras', 'CNN', 'NumPy'],
    overview: 'Recognises hand signs from a live camera feed.',
    problem: 'People who use sign language face communication barriers in digital spaces.',
    solution: 'Hand landmarks are extracted from camera frames and a convolutional network classifies the sign.',
    contribution: 'I am building the recognition pipeline: preprocessing, landmark extraction, model training and live inference.',
    testing: 'Work covers varying lighting, hand orientations and backgrounds.',
  },
  {
    id: 'react', title: 'Responsive React Web Application', status: 'Built', preview: 'layout', color: '#8FA8FF',
    stack: ['React', 'HTML5', 'CSS3', 'JavaScript'],
    overview: 'A responsive web application made from reusable React components.',
    problem: 'A modern web app has to work across devices while staying maintainable.',
    solution: 'Modular components, layouts for mobile, tablet and desktop, and client-side form validation.',
    contribution: 'I built the reusable components, responsive layouts and form validation.',
    testing: 'Manual and regression testing before releases.',
  },
  {
    id: 'api', title: 'REST API Testing Suite', status: 'Built', preview: 'api', color: '#F4F8FF',
    stack: ['Postman', 'REST', 'JSON'],
    overview: 'A Postman suite that validates REST services across normal and failure scenarios.',
    problem: 'APIs need thorough checking before a frontend depends on them.',
    solution: 'Cases for create, read, update and delete, status codes, payloads and error handling.',
    contribution: 'I wrote the test cases and documented how the API behaves.',
    testing: 'Checks 200, 400, 404 and 500 responses, request and response payloads, and edge cases.',
  },
]
export const journey = [
  { when: 'Jun 2024 – Jan 2025', role: 'Web Development Intern', org: 'Elevate Labs', points: ['Developed responsive web pages with HTML, CSS and JavaScript.', 'Performed functional testing and checked compatibility across browsers.', 'Collaborated with the team using Git and GitHub.'], award: 'Best Performer Award' },
  { when: 'Jan 2026 – Mar 2026', role: 'UiPath Automation Developer Associate Intern', org: 'EduSkills (AICTE)', points: ['Completed a 10-week automation internship.', 'Created 5+ RPA workflows in UiPath Studio.', 'Practised exception handling and scheduling in UiPath Orchestrator.'] },
]
export const contacts = [
  ['Email', 'reddidhanush1@gmail.com', 'mailto:reddidhanush1@gmail.com'],
  ['LinkedIn', 'linkedin.com/in/reddy-dhanush-678536290', 'https://www.linkedin.com/in/reddy-dhanush-678536290/'],
  ['GitHub', 'github.com/dhanush1348', 'https://github.com/dhanush1348'],
]
// Anime redraws are hosted on Cloudinary. The local files (stylised photos) are the fallback.
// To go back to the photo version, delete the first entry in `character` and `portrait`.
// To host the background locally, save it to `public/art/hero-background.jpg` and prepend it below.
const cdn = 'https://res.cloudinary.com/dxxh4hkks/image/upload/f_auto,q_auto'
export const art = {
  character: [`${cdn},w_1100/v1797933103/portfolio/me-anime-hero.png`, 'art/me-hero.webp'],
  portrait: [`${cdn},w_800/v1797933151/portfolio/me-anime-profile.png`, 'art/me-profile.webp'],
  background: [`${cdn}/v1797931822/portfolio/hero-background.jpg`],
}
