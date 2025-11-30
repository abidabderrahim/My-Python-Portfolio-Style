const devData = {
  summary: [
    "My name is Abderrahim Abid, a Full-Stack Developer, UI/UX Designer, and QA & Automation Specialist based in Casablanca, Morocco.",
    "Practical experience in web development, user-centered design, and freelance projects for web applications.",
    "Passionate about continuous learning, creating high-performance digital solutions, and working remotely on global projects.",
  ],

  info: {
    name: "Abderrahim Abid",
    title: "Full-Stack Developer | UI/UX Designer | QA & Automation Specialist",
    email: "abidabderrahim.work@gmail.com",
    phone: "+212 632-473292",
    location: "Casablanca, Morocco",
    age: 25,
    linkedin: "https://linkedin.com/in/abidabderrahim",
    github: "https://github.com/abidabderrahim",
  },

  skills: {
    programmingLanguages: ["JavaScript", "Python", "C"],
    frontEnd: ["HTML5", "CSS3"],
    design: ["UI/UX Design", "Figma", "Responsive Design"],
    personalSkills: [
      "Problem Solving",
      "Communication",
      "Self-Learning",
      "Time Management",
      "Attention to Detail",
    ],
    tools: ["Git", "GitHub", "VS Code", "Linux Terminal"],
    spokenLanguages: {
      Arabic: "Native",
      English: "Intermediate",
      French: "Beginner",
    },
  },

  experience: [
    {
      role: "UI/UX Designer",
      company: "ALX Ventures / 2pi Startup",
      period: "2024 - Present",
      description:
        "Worked on user-centered design and smooth product experiences.",
    },
    {
      role: "Freelance Developer & Designer",
      period: "2023 - Present",
      description: "Delivering web solutions remotely for various clients.",
    },
    {
      role: "Various Jobs (Painter, Tailor, Commerce)",
      period: "2020 - 2023",
      description:
        "Developed communication, interpersonal skills, responsibility, and commitment.",
    },
  ],

  education: [
    {
      degree: "High School Diploma in Physics",
      institution: "Lycée Imam Ghazali, Morocco",
      year: 2020,
    },
    {
      degree: "Continuous Learning & Professional Development",
      institution:
        "ALX Professional Foundations, AI Career Essentials, IBM SkillsBuild Courses",
      period: "2023 - Present",
    },
  ],

  certifications: [
    "IBM SkillsBuild: Web Developer Fundamentals",
    "User Experience Design Fundamentals",
    "Exploring Emerging Technologies",
    "Cybersecurity Fundamentals",
  ],

  hobbies: [
    "Reading tech blogs",
    "Exploring new design trends",
    "Coding personal projects",
    "Weight training",
    "Long-distance running",
    "Hiking",
    "Photography",
    "Traveling",
  ],

  projects: [
    {
      name: "Personal Developer Portfolio",
      link: "https://github.com/abidabderrahim",
      image: "images/project6.jpg",
    },
    {
      name: "E-commerce Store",
      link: "https://github.com/abidabderrahim",
      image: "images/project5.png",
    },
    {
      name: "QA Automation Suite",
      link: "https://github.com/abidabderrahim",
      image: "images/project7.jpg",
    },
  ],
};

const highlight = {
  keyword: (text) => `<span class="keyword">${text}</span>`,
  type: (text) => `<span class="type">${text}</span>`,
  string: (text) => `<span class="string">"${text}"</span>`,
  number: (text) => `<span class="number">${text}</span>`,
  comment: (text) => `<span class="comment"># ${text}</span>`,
};

// CONTENT1: PROFILE & SKILLS in Python style
const content1 = document.querySelector(".content1");

// Profile title
let titleHTML = `<div class="portfolio-title">
<pre>${highlight.keyword("class")} Profile:
    ${highlight.type("title")} = ${highlight.string("My Portfolio")}
</pre></div>`;

// Skills sections
let skillsHTML = `<div class="skills">
<h3>${highlight.comment("Skills")}</h3>

<pre>${highlight.keyword("class")} ProgrammingLanguages:
${devData.skills.programmingLanguages.map(i => `    ${highlight.type(i)}`).join("\n")}
</pre>

<pre>${highlight.keyword("class")} FrontEnd:
${devData.skills.frontEnd.map(i => `    ${highlight.type(i)}`).join("\n")}
</pre>

<pre>${highlight.keyword("class")} Design:
${devData.skills.design.map(i => `    ${highlight.type(i)}`).join("\n")}
</pre>

<pre>${highlight.keyword("class")} PersonalSkills:
${devData.skills.personalSkills.map(i => `    ${highlight.type(i)}`).join("\n")}
</pre>

<pre>${highlight.keyword("class")} Tools:
${devData.skills.tools.map(i => `    ${highlight.type(i)}`).join("\n")}
</pre>

<pre>${highlight.keyword("class")} SpokenLanguages:
${Object.entries(devData.skills.spokenLanguages).map(([lang, level]) => `    ${highlight.type(lang)} = ${highlight.string(level)}`).join("\n")}
</pre>

</div>`;

content1.innerHTML = titleHTML + skillsHTML;

// CONTENT2: SUMMARY, INFO, EXPERIENCE, EDUCATION, PROJECTS, CERTIFICATIONS, HOBBIES
const content2 = document.querySelector(".content2");

// Summary
const summaryHTML = `<div class="summary">
<h3>${highlight.comment("Summary")}</h3>
<pre>
${devData.summary.map(s => `    ${highlight.comment(s)}`).join("\n")}
</pre>
</div>`;

// Info class with links
const infoHTML = `<div class="info">
<h3>${highlight.comment("Info")}</h3>
<pre>${highlight.keyword("class")} Info:
    ${highlight.type("name")} = ${highlight.string(devData.info.name)}
    ${highlight.type("title")} = ${highlight.string(devData.info.title)}
    ${highlight.type("email")} = <a href="mailto:${devData.info.email}" style="color: var(--blue); text-decoration:none;">${highlight.string(devData.info.email)}</a>
    ${highlight.type("phone")} = <a href="tel:${devData.info.phone}" style="color: var(--blue); text-decoration:none;">${highlight.string(devData.info.phone)}</a>
    ${highlight.type("location")} = <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(devData.info.location)}" target="_blank" style="color: var(--blue); text-decoration:none;">${highlight.string(devData.info.location)}</a>
    ${highlight.type("age")} = ${highlight.number(devData.info.age)}
    ${highlight.type("linkedin")} = <a href="${devData.info.linkedin}" target="_blank" style="color: var(--blue); text-decoration:none;">${highlight.string(devData.info.linkedin)}</a>
    ${highlight.type("github")} = <a href="${devData.info.github}" target="_blank" style="color: var(--blue); text-decoration:none;">${highlight.string(devData.info.github)}</a>
</pre></div>`;

// Experience functions
const experienceHTML = `<div class="experience">
<h3>${highlight.comment("Experience")}</h3>
${devData.experience.map((e, i) => `<pre>${highlight.keyword("def")} experience${i + 1}():
    ${highlight.type("role")} = ${highlight.string(e.role)}
    ${highlight.type("company")} = ${highlight.string(e.company || "")}
    ${highlight.type("period")} = ${highlight.string(e.period)}
    ${highlight.type("description")} = ${highlight.string(e.description)}
</pre>`).join("")}
</div>`;

// Education functions
const educationHTML = `<div class="education">
<h3>${highlight.comment("Education")}</h3>
${devData.education.map((e, i) => `<pre>${highlight.keyword("def")} education${i + 1}():
    ${highlight.type("degree")} = ${highlight.string(e.degree)}
    ${highlight.type("institution")} = ${highlight.string(e.institution)}
    ${highlight.type("yearOrPeriod")} = ${highlight.string(e.year || e.period)}
</pre>`).join("")}
</div>`;

// Projects class
const projectsHTML = `<div class="projects">
<h3>${highlight.comment("Projects")}</h3>
<pre>${highlight.keyword("class")} Projects:
${devData.projects.map(p => `    ${highlight.type(p.name)} = <a href="${p.link}" target="_blank" style="color: var(--blue); text-decoration:none;">${highlight.string(p.name)}</a>`).join("\n")}
</pre></div>`;

// Certifications
const certificationsHTML = `<div class="certifications">
<h3>${highlight.comment("Certifications")}</h3>
<pre>${devData.certifications.map(c => `    ${highlight.string(c)}`).join("\n")}
</pre></div>`;

// Hobbies
const hobbiesHTML = `<div class="hobbies">
<h3>${highlight.comment("Hobbies")}</h3>
<pre>${devData.hobbies.map(h => `    ${highlight.type(h)}`).join("\n")}
</pre></div>`;

content2.innerHTML = summaryHTML + infoHTML + experienceHTML + educationHTML + projectsHTML + certificationsHTML + hobbiesHTML;
