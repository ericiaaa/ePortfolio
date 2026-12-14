/* =========================================================
   CONTENT — edit these arrays to change the site.
   You shouldn't need to touch the HTML to add or edit entries.

   Tip: any text field can be either
     - one string:            `One paragraph.`
     - or a list of strings:  [`Paragraph 1.`, `Paragraph 2.`]
   Backticks (`) are used so apostrophes like "company's" don't break anything.
   ========================================================= */

// ---------- VSKs: card shows `summary`, pop-up shows the full essay ----------
const vsks = [
  {
    id: "lifelong-learning",
    name: "Lifelong Learning",
    summary: `Developing the willingness to learn beyond my comfort zone.`,
    related: ["ict246", "ifs-bsc"], // reflection ids shown as links at the bottom of the essay
    essay: [
      `When I first entered SUSS to pursue Information and Communication Technology, I found the transition from my previous business background challenging. I was accustomed to approaching problems from a business perspective, whereas ICT required me to develop a more computational way of thinking. This was particularly evident when I took ICT246 (Operating Systems), my first module at SUSS. During the first lesson, I struggled to understand the concepts being taught and found it difficult to follow the technical explanations.`,
      `Rather than allowing this initial difficulty to discourage me, I gradually adjusted my learning approach. I took the initiative to revisit the learning materials, go through the concepts at my own pace and seek clarification from my classmates. Through consistent effort, I became more comfortable with the subject matter and developed a better understanding of the concepts. This experience taught me that learning does not always happen immediately and that I need to take responsibility for identifying and addressing gaps in my knowledge.`,
      `I continued to apply this mindset during my work attachment at IFS Capital Limited as an HR Tech Intern. I was entrusted with designing and developing an internal website to improve the company's Balanced Scorecard (BSC) process. Although I had previously learned Python and JavaScript at SUSS, I had no prior experience with React and PostgreSQL. Recognising that I needed additional knowledge to complete the project, I independently learned these technologies and applied them to develop the website's frontend, backend and database integration. This allowed me to extend my learning beyond the university curriculum and apply new knowledge to an actual workplace requirement.`,
      `Reflecting on these experiences, I have come to understand that lifelong learning involves more than acquiring knowledge through formal education. It requires recognising my own limitations, taking initiative to address them and remaining open to learning unfamiliar skills. I have also become more confident in approaching tasks that initially seem unfamiliar or challenging.`,
      `Moving forward, I aspire to become a technology professional who remains adaptable to changes in the industry. As technology continues to evolve, I recognise that the knowledge and skills I possess today may not always be sufficient for future challenges. Therefore, I hope to maintain a proactive attitude towards learning and continuously develop my technical and analytical capabilities throughout my career.`,
    ],
  },
  {
    id: "resilience-adaptability",
    name: "Resilience & Adaptability",
    summary: `Becoming more independent and open to new experiences.`,
    related: ["ifs-bsc", "yonsei", "dancex"],
    essay: [
      `Throughout my time at SUSS, I have encountered situations that required me to step outside my comfort zone and adapt to unfamiliar environments. One experience that contributed significantly to my development was my work attachment at IFS Capital Limited as an HR Tech Intern.`,
      `During my internship, I was given the responsibility of independently designing and developing an internal website to improve the company's Balanced Scorecard (BSC) process. Since my colleagues were primarily from the HR discipline, they did not always have the technical knowledge to guide me when I encountered development-related problems. Initially, I found this challenging because I had to rely largely on myself to identify issues and find suitable solutions. Instead of giving up when something did not work as expected, I conducted my own research, experimented with different approaches and used trial and error to resolve the problems. Eventually, I completed the website development and handed it over to the company.`,
      `This experience taught me to take greater ownership of my responsibilities and remain persistent when faced with technical difficulties. At the same time, it made me more aware that working independently does not mean I should always try to resolve everything on my own. Knowing when to seek guidance and communicate challenges is also an important part of adapting to a professional working environment.`,
      `Beyond my professional experience, attending the six-week Summer School programme at Yonsei University in South Korea in 2025 also contributed to my personal growth. Studying at an overseas university independently exposed me to a different academic and cultural environment. I had to adjust to unfamiliar surroundings, manage my daily responsibilities and interact with people from different backgrounds. Although being away from my usual environment required some adjustment, the experience encouraged me to become more independent and open to new experiences.`,
      `In addition, joining Dance(X) KDC during my first two years at SUSS allowed me to interact with students from different academic years and disciplines. Through our shared interest in dance, I developed friendships beyond my usual academic circle. This helped me become more comfortable connecting with people from different backgrounds and adapting to different social environments.`,
      `Looking back, these experiences have helped me recognise that adaptability is not simply about adjusting to changes, but also about being willing to embrace unfamiliar situations and learn from them. I have become more independent, more willing to try new things and more confident in navigating situations outside my comfort zone. Moving forward, I hope to carry these qualities into my professional career, where I will inevitably encounter new technologies, responsibilities and working environments that require me to remain flexible and persistent.`,
    ],
  },
  {
    id: "digital-literacy",
    name: "Digital Literacy",
    summary: `Applying technology to solve real-world problems.`,
    related: ["ifs-bsc", "ict381", "anl201"],
    essay: [
      `Throughout my ICT studies at SUSS, I have developed an interest in understanding how digital technologies can be applied to solve problems and improve existing processes. Initially, my exposure to technology was mainly through academic modules and assignments. However, as I progressed through my studies, I gained opportunities to apply these skills through individual projects and workplace experiences.`,
      `One of the most significant opportunities was during my work attachment at IFS Capital Limited as an HR Tech Intern. I was tasked with developing an internal website to improve the company's Balanced Scorecard (BSC) process, which was previously maintained using Excel. The existing process involved manual updates and calculations, and the objective was to introduce a web-based platform that could automate calculations and allow upper management to update information directly.`,
      `To develop the website, I used Python, JavaScript, React and PostgreSQL. While Python and JavaScript were technologies I had previously learned at SUSS, I had to independently acquire knowledge of React and PostgreSQL to complete the project. I was responsible for developing the frontend interface, backend functionality, automated calculations and database integration. Although I completed the development and handed over the website, I was not given the opportunity to carry out the testing and deployment stages.`,
      `This experience helped me understand how digital technologies can be combined to address an actual business requirement. Rather than using technology simply because it was available, I had to consider the existing process and develop a solution that supported the intended users. It also allowed me to appreciate the importance of understanding user requirements when developing digital solutions.`,
      `My understanding of digital literacy was further strengthened through ICT381, where I developed a full-stack application and gained practical exposure to cloud technologies and DevOps practices. Working with React, databases, Docker, AWS and Jenkins helped me understand how different technologies contribute to the development, testing and deployment of applications. In addition, my individual Tableau project for ANL201 allowed me to develop my ability to analyse data and communicate insights through visualisations. These experiences demonstrated that digital literacy extends beyond programming to include the effective use of different digital tools to interpret information, develop solutions and support decision-making.`,
      `Through these experiences, I have come to recognise that being digitally literate involves more than knowing how to operate specific software or programming languages. It also requires the ability to evaluate which technologies are suitable for a particular problem, acquire new technical knowledge when necessary and understand how digital solutions create value for their users.`,
      `Moving forward, I aspire to become a technology professional who can bridge business requirements with technical solutions. With my background in business and the technical knowledge gained through ICT, I hope to continue developing my ability to use digital technologies to improve processes, solve practical problems and create meaningful solutions.`,
    ],
  },
];

// ---------- Reflections: one per experience (theory → practice) ----------
// The `id` is used by VSK `related` lists and by connections below.
const reflections = [
  {
    id: "ifs-bsc",
    title: "Work Attachment: IFS Capital (Balanced Scorecard Website)",
    type: "Non-academic",
    vsks: ["Lifelong Learning", "Resilience & Adaptability", "Digital Literacy"],
    summary: `Turning an Excel-based Balanced Scorecard process into an automated internal web platform as an HR Tech Intern.`,
    context: `During my work attachment at IFS Capital Limited as an HR Tech Intern, I designed and developed an internal website to replace the company's Excel-based Balanced Scorecard (BSC) process, which relied on manual updates and calculations.`,
    concept: `[TODO: Explain the Balanced Scorecard framework (Kaplan & Norton): performance measured across financial, customer, internal process, and learning & growth perspectives. Also name the SUSS concept you applied to build it, e.g. relational database design, requirements gathering, or the SDLC, and which module taught it.]`,
    application: `[TODO: How you translated the BSC framework into the system, e.g. how its perspectives and KPIs became database tables and automated calculations, and how you used Python/JavaScript from SUSS plus self-learned React and PostgreSQL.]`,
    learning: `[TODO: What new thing you understood after applying it, e.g. that a useful system depends on understanding the business logic behind it. Optional: how ICT381's CI/CD knowledge showed you what the testing and deployment stages you didn't get to do would have involved.]`,
    vskLink: `[TODO: One or two lines linking to your VSKs, e.g. Lifelong Learning (self-learning React and PostgreSQL) and Resilience (working without technical colleagues to guide you).]`,
    artefacts: [
      { src: "", caption: "[Screenshot of the BSC website: check with IFS first and blur any real data]" },
    ],
  },
  {
    id: "ict381",
    title: "ICT381: Full-Stack Application with Cloud & DevOps",
    type: "Academic",
    vsks: ["Digital Literacy"],
    summary: `Building a full-stack application and deploying it with Docker, AWS and Jenkins.`,
    context: `In ICT381, I developed a full-stack application and gained practical exposure to cloud technologies and DevOps practices, working with React, databases, Docker, AWS and Jenkins.`,
    concept: `[TODO: Name and explain a concept, e.g. CI/CD pipelines, containerisation, or cloud deployment models.]`,
    application: `[TODO: How you applied it outside the module, or how it changed how you would approach a real project such as the IFS website.]`,
    learning: `[TODO: What new understanding you gained after applying it.]`,
    vskLink: `[TODO: Link to Digital Literacy.]`,
    artefacts: [{ src: "", caption: "[Architecture diagram or screenshot of the app / pipeline]" }],
  },
  {
    id: "anl201",
    title: "ANL201: Tableau Data Visualisation Project",
    type: "Academic",
    vsks: ["Digital Literacy"],
    summary: `Analysing data and communicating insights through visualisations in an individual Tableau project.`,
    context: `For ANL201, I completed an individual Tableau project to analyse data and communicate insights through visualisations.`,
    concept: `[TODO: Name and explain a data analytics or visualisation concept you used, e.g. choosing chart types for the question, or KPIs and dashboards.]`,
    application: `[TODO: Where you used this thinking outside the module, e.g. presenting BSC KPIs clearly for upper management at IFS.]`,
    learning: `[TODO: What new understanding you gained.]`,
    vskLink: `[TODO: Link to Digital Literacy.]`,
    artefacts: [{ src: "", caption: "[Screenshot of your Tableau dashboard]" }],
  },
  {
    id: "ict246",
    title: "ICT246: Operating Systems",
    type: "Academic",
    vsks: ["Lifelong Learning"],
    summary: `My first SUSS module, and the shift from a business mindset to computational thinking.`,
    context: `ICT246 (Operating Systems) was my first module at SUSS. Coming from a business background, I initially struggled to follow the technical explanations and had to adjust my learning approach.`,
    concept: `[TODO: Name the specific OS concept you found hardest (e.g. process scheduling, memory management) and explain it briefly.]`,
    application: `[TODO: Where you applied this concept or way of thinking later on.]`,
    learning: `[TODO: What clicked for you once you understood it.]`,
    vskLink: `[TODO: Link to Lifelong Learning: revisiting materials, learning at your own pace, asking classmates.]`,
    artefacts: [{ src: "", caption: "[Optional: notes, diagram or assignment screenshot]" }],
  },
  {
    id: "yonsei",
    title: "Summer School at Yonsei University, South Korea",
    type: "Non-academic",
    vsks: ["Resilience & Adaptability"],
    summary: `Six weeks studying independently overseas in a new academic and cultural environment.`,
    context: `In 2025, I attended a six-week Summer School programme at Yonsei University in South Korea, studying independently in an unfamiliar academic and cultural environment.`,
    concept: `[TODO: What did you study there? Name one concept from it, or a cross-cultural concept you saw in practice.]`,
    application: `[TODO: One specific moment where you had to adapt, e.g. a problem you solved on your own.]`,
    learning: `[TODO: What you learned about yourself from it.]`,
    vskLink: `[TODO: Link to Resilience & Adaptability.]`,
    artefacts: [{ src: "", caption: "[Certificate or photo from Yonsei]" }],
  },
  {
    id: "dancex",
    title: "Dance(X) KDC",
    type: "Non-academic",
    vsks: ["Resilience & Adaptability"],
    summary: `Connecting with students across years and disciplines through a shared interest in dance.`,
    context: `During my first two years at SUSS, I was part of Dance(X) KDC, where I interacted with students from different academic years and disciplines.`,
    concept: `[TODO: Optional: a teamwork or communication concept you saw in practice.]`,
    application: `[TODO: One specific moment, e.g. working with someone very different from you towards a performance.]`,
    learning: `[TODO: What you learned from it.]`,
    vskLink: `[TODO: Link to Resilience & Adaptability.]`,
    artefacts: [{ src: "", caption: "[Performance or practice photo]" }],
  },
];

// ---------- Connections: themes linking reflections (Distinction section) ----------
const connections = [
  {
    theme: "Bridging business and technology",
    text: `[TODO: How your business background and ICT learning came together, e.g. understanding the Balanced Scorecard as a business framework, then building it as a system, then presenting KPIs with data visualisation skills from ANL201.]`,
    links: ["ifs-bsc", "anl201", "ict381"],
  },
  {
    theme: "Learning beyond my comfort zone",
    text: `[TODO: How the same adjustment shows up across very different settings: a hard first module, a new tech stack at work, a new country.]`,
    links: ["ict246", "ifs-bsc", "yonsei"],
  },
];

/* =========================================================
   RENDERING — builds the page from the data above.
   ========================================================= */

// Create an element with a class and text.
// textContent (not innerHTML) shows your text exactly as typed.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Accept a string or a list of strings; return <p> elements.
function paragraphs(text) {
  const list = Array.isArray(text) ? text : [text];
  return list.map((t) => el("p", "", t));
}

function tagRow(type, vskNames) {
  const tags = el("div", "tags");
  if (type) tags.append(el("span", "tag tag-type", type));
  vskNames.forEach((v) => tags.append(el("span", "tag", v)));
  return tags;
}

// Buttons that open reflections, used under VSK essays and in connections.
function reflectionLinks(ids) {
  const wrap = el("div", "connection-links");
  ids.forEach((id) => {
    const r = reflections.find((x) => x.id === id);
    if (!r) return; // skip typos in ids instead of crashing
    const btn = el("button", "", r.title);
    btn.addEventListener("click", () => openReflection(id));
    wrap.append(btn);
  });
  return wrap;
}

function renderVsks() {
  const grid = document.getElementById("vsk-grid");
  vsks.forEach((v) => {
    const card = el("button", "card reflection-card");
    card.append(el("h3", "", v.name), el("p", "", v.summary), el("span", "read-more", "Read reflection →"));
    card.addEventListener("click", () => openVsk(v.id));
    grid.append(card);
  });
}

function renderReflections(filter = "all") {
  const grid = document.getElementById("reflection-grid");
  grid.replaceChildren();
  reflections
    .filter((r) => filter === "all" || r.type === filter)
    .forEach((r) => {
      const card = el("button", "card reflection-card");
      card.append(tagRow(r.type, r.vsks), el("h3", "", r.title), el("p", "", r.summary), el("span", "read-more", "Read reflection →"));
      card.addEventListener("click", () => openReflection(r.id));
      grid.append(card);
    });
}

function renderConnections() {
  const list = document.getElementById("connection-list");
  connections.forEach((c) => {
    const card = el("div", "card connection");
    card.append(el("h3", "", c.theme), ...paragraphs(c.text), reflectionLinks(c.links));
    list.append(card);
  });
}

/* ----- Pop-up (shared by VSKs and reflections) ----- */
const modal = document.getElementById("reflection-modal");
const modalContent = document.getElementById("modal-content");

function showModal(nodes) {
  modalContent.replaceChildren(...nodes);
  if (!modal.open) modal.showModal(); // native <dialog>: Esc closes it automatically
  modal.scrollTop = 0;
}

function openVsk(id) {
  const v = vsks.find((x) => x.id === id);
  if (!v) return;
  const nodes = [tagRow("VSK", []), el("h2", "", v.name), el("p", "lead", v.summary)];
  const body = el("div", "modal-block");
  body.append(...paragraphs(v.essay));
  nodes.push(body);
  if (v.related && v.related.length) {
    const block = el("div", "modal-block");
    block.append(el("h4", "", "Related experiences"), reflectionLinks(v.related));
    nodes.push(block);
  }
  showModal(nodes);
}

function openReflection(id) {
  const r = reflections.find((x) => x.id === id);
  if (!r) return;
  const nodes = [tagRow(r.type, r.vsks), el("h2", "", r.title)];

  [
    ["Context", r.context],
    ["Concept / Theory", r.concept],
    ["Applying it in practice", r.application],
    ["What I learned", r.learning],
    ["Values, Skills & Knowledge", r.vskLink],
  ].forEach(([heading, text]) => {
    if (!text) return;
    const block = el("div", "modal-block");
    block.append(el("h4", "", heading), ...paragraphs(text));
    nodes.push(block);
  });

  if (r.artefacts && r.artefacts.length) {
    const block = el("div", "modal-block");
    block.append(el("h4", "", "Evidence"));
    const wrap = el("div", "artefacts");
    r.artefacts.forEach((a) => {
      const fig = el("figure", "artefact");
      if (a.src) {
        const img = el("img");
        img.src = a.src;
        img.alt = a.caption;
        img.loading = "lazy";
        fig.append(img);
      } else {
        fig.append(el("div", "artefact-placeholder", "Artefact goes here"));
      }
      fig.append(el("figcaption", "", a.caption));
      wrap.append(fig);
    });
    block.append(wrap);
    nodes.push(block);
  }

  showModal(nodes);
}

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
// Clicking the dark backdrop (outside the box) closes it too.
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ----- Filter buttons ----- */
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderReflections(btn.dataset.filter);
  });
});

/* ----- Mobile menu ----- */
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* ----- Build the page ----- */
renderVsks();
renderReflections();
renderConnections();