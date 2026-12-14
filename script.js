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
    summary: `Taking responsibility for my own learning, in and beyond the classroom.`,
    related: ["ict246", "ifs-bsc"], // reflection ids shown as links at the bottom of the essay
    essay: [
      `My journey into Information and Communication Technology (ICT) has taught me the importance of taking responsibility for my own learning. Coming from a business background, I initially found the transition into a more technical field challenging. I was accustomed to approaching problems from a business perspective, so learning to think computationally required me to adjust the way I understood and approached problems.`,
      `This became particularly apparent when I started my first module at SUSS, ICT246 Operating Systems. During the first lesson, I struggled to understand many of the concepts being introduced. Rather than allowing myself to fall behind, I made an effort to revisit the course materials and seek help from my classmates when I encountered difficulties. By reviewing the content and discussing concepts with others, I gradually developed a better understanding of the subject. This experience taught me that learning does not always happen immediately and that I need to identify and adjust my learning strategies according to the challenges I face.`,
      `I further developed this ability during my internship at IFS Capital Limited, where I was given the opportunity to independently develop an internal web application for the company's Balanced Scorecard (BSC) process. Although I had learned Python and JavaScript during my studies, I was unfamiliar with React and PostgreSQL. I took the initiative to learn these technologies through independent research and practical experimentation so that I could complete the application. This experience showed me that learning does not stop at what is taught in the classroom. It also requires the willingness to acquire new skills when faced with unfamiliar tasks.`,
      `Looking back, I have become more comfortable with not knowing everything from the beginning. Instead of viewing unfamiliar concepts as obstacles, I now see them as opportunities to develop my knowledge and capabilities. I have also learnt that effective learning requires self-direction, reflection and the willingness to seek help when necessary.`,
      `Moving forward, I hope to continue strengthening my technical and analytical capabilities through academic projects, independent learning and practical experiences. As technology continues to evolve, I believe the ability to continuously learn and adapt will be essential in helping me grow as an ICT professional.`,
    ],
  },
  {
    id: "resilience-adaptability",
    name: "Resilience & Adaptability",
    summary: `Stepping outside my comfort zone and adjusting to unfamiliar situations.`,
    related: ["ict246", "ifs-bsc", "yonsei"],
    essay: [
      `Throughout my studies and work experiences, I have learnt that being adaptable means being willing to step outside my comfort zone and adjust to unfamiliar situations. My transition from a business background into ICT was one of the first experiences that challenged me to develop this quality.`,
      `When I first started studying ICT at SUSS, I found it difficult to adjust to the technical and computational way of thinking required by my modules. I struggled particularly with my first module, ICT246 Operating Systems, as many of the concepts were unfamiliar to me. Instead of giving up when I could not understand the material immediately, I took the time to revisit the lessons and seek clarification from classmates. This experience taught me to be patient with myself and persistent when learning something unfamiliar.`,
      `I encountered another form of challenge during my internship at IFS Capital Limited. I was given the responsibility of independently designing and developing an internal web application for the company's Balanced Scorecard process. As my colleagues were mainly from the HR discipline rather than technical backgrounds, I had to take considerable responsibility for resolving technical issues that arose during development. I often relied on research, experimentation and trial and error to work through problems. Completing the development and handing over the application gave me greater confidence in my ability to handle unfamiliar responsibilities. It also taught me that being independent does not mean knowing everything, but being resourceful and willing to find ways forward when difficulties arise.`,
      `My six-week summer school programme at Yonsei University in 2025 also gave me an opportunity to develop adaptability outside an academic and work setting. Studying at an overseas university meant adjusting to a different academic environment and teaching style while managing my daily life independently in a foreign country. I also had opportunities to interact and form friendships with students from different backgrounds. Being in an unfamiliar environment encouraged me to become more open to new experiences and more confident in interacting with people beyond my usual surroundings.`,
      `These experiences have helped me recognise that resilience is not simply about overcoming difficulties, but also about being willing to adjust my approach when circumstances change. I have become more comfortable with uncertainty and more confident in taking on responsibilities that may initially seem unfamiliar.`,
      `As I continue developing my career, I hope to carry this mindset into new projects and working environments. I want to remain open to change, approach challenges with persistence and be willing to learn from situations that push me beyond my existing capabilities.`,
    ],
  },
  {
    id: "digital-literacy",
    name: "Digital Literacy",
    summary: `Applying technology to practical needs, and choosing the right tools for the job.`,
    related: ["ifs-bsc", "ict381", "anl201"],
    essay: [
      `My studies in Information and Communication Technology have helped me understand that digital literacy involves more than knowing how to use software or write code. It also involves recognising how technology can be applied to address practical needs, selecting appropriate tools and understanding how different components work together to create a useful solution.`,
      `One experience that allowed me to apply this understanding was my internship at IFS Capital Limited. I was given the opportunity to develop an internal web application to digitise the company's Balanced Scorecard (BSC) process, which previously relied on Excel. The BSC is a strategic management framework that evaluates organisational performance across four perspectives: financial, customer, internal business processes, and learning and growth. My business background helped me understand the purpose of the framework, while my ICT knowledge allowed me to translate the process into a web-based application.`,
      `I developed the frontend using React, implemented backend functionality using Python, and integrated PostgreSQL to manage the application's data. The application also included automated calculations and allowed upper management to update BSC information directly through the website. This experience helped me appreciate how technology can support business processes when it is developed with the intended users and their needs in mind. Although I completed the development and handed over the application, I did not have the opportunity to carry out testing or deployment.`,
      `I further developed my digital skills through ICT381, where I worked on a full-stack application and gained practical experience with technologies and tools such as React, JavaScript, databases, Docker, AWS and Jenkins. This project exposed me to how different parts of an application can be integrated and how cloud technologies and CI/CD practices support the software development process. Compared with developing the BSC application during my internship, this academic project broadened my understanding of the stages and infrastructure involved in building and delivering software.`,
      `In addition to software development, my ANL201 project allowed me to explore the use of data visualisation through Tableau. By working independently on the project, I gained experience in presenting data in a visual format to make information easier to interpret. This helped me recognise that digital tools are useful not only for building applications, but also for analysing information and communicating insights.`,
      `Through these experiences, I have developed a broader understanding of how digital capabilities can be applied in different contexts. Whether developing an application to support a business process or using data visualisation to communicate information, I have learnt to consider the purpose of the task and how technology can help achieve it.`,
      `I hope to continue developing my ability to apply technology in practical ways, particularly in areas involving software development and data analytics. I am interested in opportunities where I can combine technical skills with an understanding of business needs to contribute to solutions that are useful and meaningful.`,
    ],
  },
];

// ---------- Reflections: one short entry per experience (theory → practice) ----------
// Filled from your VSK essays. Only the [TODO] parts still need writing.
// The `id` is used by VSK `related` lists and by connections below.
const reflections = [
  {
    id: "ifs-bsc",
    title: "Work Attachment: IFS Capital (Balanced Scorecard Web App)",
    type: "Non-academic",
    vsks: ["Lifelong Learning", "Resilience & Adaptability", "Digital Literacy"],
    summary: `Digitising an Excel-based Balanced Scorecard process into an internal web application as an HR Tech Intern.`,
    context: `During my internship at IFS Capital Limited as an HR Tech Intern, I independently developed an internal web application to digitise the company's Balanced Scorecard (BSC) process, which previously relied on Excel.`,
    concept: `The Balanced Scorecard is a strategic management framework that evaluates organisational performance across four perspectives: financial, customer, internal business processes, and learning and growth. My business background helped me understand the purpose of the framework.`,
    application: `I translated the BSC process into a web-based application: a React frontend, Python backend and PostgreSQL database, with automated calculations and the ability for upper management to update BSC information directly. I had learned Python and JavaScript at SUSS, and independently learned React and PostgreSQL to complete the project.`,
    learning: `I learnt that technology supports business processes best when it is developed with the intended users and their needs in mind. Understanding why the BSC existed mattered as much as knowing how to build it.`,
    vskLink: `Lifelong Learning: learning React and PostgreSQL on my own. Resilience & Adaptability: resolving technical issues through research and trial and error, as my colleagues were from HR. Digital Literacy: turning a manual business process into a working digital solution.`,
    artefacts: [
      { src: "", caption: "[Screenshot of the BSC web app: check with IFS first and blur any real data]" },
    ],
  },
  {
    id: "ict381",
    title: "ICT381: Full-Stack Application with Cloud & DevOps",
    type: "Academic",
    vsks: ["Digital Literacy"],
    summary: `Building a full-stack application and learning how cloud and CI/CD support software delivery.`,
    context: `In ICT381, I worked on a full-stack application using React, JavaScript, databases, Docker, AWS and Jenkins.`,
    concept: `CI/CD (continuous integration and continuous delivery) and cloud technologies: practices and infrastructure that support how software is integrated, tested and delivered. [TODO: add one sentence in your own words on what CI/CD means.]`,
    application: `Compared with the BSC application at my internship, where I did not get to carry out testing or deployment, this project showed me the stages and infrastructure involved in actually building and delivering software. [TODO: optional, how you would apply this if you built the BSC app again.]`,
    learning: `I gained a broader understanding of how the different parts of an application are integrated, and how building software involves more than just writing the code.`,
    vskLink: `Digital Literacy: understanding how different technologies work together across the software development process.`,
    artefacts: [{ src: "", caption: "[Architecture diagram or screenshot of the app / Jenkins pipeline]" }],
  },
  {
    id: "anl201",
    title: "ANL201: Tableau Data Visualisation Project",
    type: "Academic",
    vsks: ["Digital Literacy"],
    summary: `Presenting data visually in Tableau to make information easier to interpret.`,
    context: `For ANL201, I worked independently on a data visualisation project using Tableau.`,
    concept: `Data visualisation: presenting data in a visual format so that information is easier to interpret. [TODO: name one specific technique you used, e.g. choosing a chart type to suit the question, or building a dashboard.]`,
    application: `[TODO: where you used this outside the module. For example, did it shape how you displayed BSC results for upper management at IFS?]`,
    learning: `I recognised that digital tools are useful not only for building applications, but also for analysing information and communicating insights.`,
    vskLink: `Digital Literacy: using digital tools to analyse and communicate information, not just to build software.`,
    artefacts: [{ src: "", caption: "[Screenshot of your Tableau dashboard]" }],
  },
  {
    id: "ict246",
    title: "ICT246: Operating Systems",
    type: "Academic",
    vsks: ["Lifelong Learning", "Resilience & Adaptability"],
    summary: `My first SUSS module, and the shift from a business mindset to computational thinking.`,
    context: `ICT246 Operating Systems was my first module at SUSS. Coming from a business background, I struggled to understand many of the concepts introduced in the first lesson.`,
    concept: `[TODO: name ONE operating systems concept you found hard at first (e.g. process scheduling, memory management, deadlocks) and explain it in 1–2 sentences.]`,
    application: `I revisited the course materials and discussed concepts with classmates until they made sense. I later used the same approach at IFS when learning React and PostgreSQL on my own.`,
    learning: `Learning does not always happen immediately. I need to identify and adjust my learning strategies according to the challenges I face.`,
    vskLink: `Lifelong Learning and Resilience & Adaptability: being patient with myself and persistent when learning something unfamiliar.`,
    artefacts: [{ src: "", caption: "[Optional: notes, diagram or assignment screenshot]" }],
  },
  {
    id: "yonsei",
    title: "Summer School at Yonsei University, South Korea",
    type: "Non-academic",
    vsks: ["Resilience & Adaptability"],
    summary: `Six weeks studying and living independently in a new academic and cultural environment.`,
    context: `In 2025, I attended a six-week summer school programme at Yonsei University in South Korea.`,
    concept: `[TODO: what module or subject did you take at Yonsei? Name one idea you learned there.]`,
    application: `I adjusted to a different academic environment and teaching style while managing my daily life independently in a foreign country, and formed friendships with students from different backgrounds. [TODO: add ONE specific moment where you had to adapt.]`,
    learning: `Being in an unfamiliar environment made me more open to new experiences and more confident interacting with people beyond my usual surroundings.`,
    vskLink: `Resilience & Adaptability: adjusting my approach when circumstances change.`,
    artefacts: [
        { src: "assets/images/yonsei_grad.JPG", caption: "Completing Yonsei University's six-week summer school programme in 2025, my first time studying and living independently overseas." },
        { src: "assets/images/yonsei_prof.jpg", caption: "With Professor [name], who taught [module]. Adjusting to [a specific difference in teaching style] pushed me to [what you did differently]." },
    ],
  },
];

// ---------- Connections: themes linking reflections (Distinction section) ----------
// Drafted from your essays. Edit freely.
const connections = [
  {
    theme: "Bridging business and technology",
    text: `My business background and ICT studies came together most clearly at IFS Capital. Understanding the Balanced Scorecard as a management framework helped me see what the system needed to do, while my technical skills let me build it. ICT381 then showed me the testing and deployment stages I had not reached during the internship, and ANL201 showed me that communicating information clearly is part of creating value from data. [TODO: one sentence on what this means for the kind of professional you want to become.]`,
    links: ["ifs-bsc", "ict381", "anl201"],
  },
  {
    theme: "Learning beyond my comfort zone",
    text: `The same pattern shows up in very different settings: struggling with unfamiliar concepts in ICT246, teaching myself React and PostgreSQL at IFS, and adjusting to a new country and teaching style at Yonsei. Each time, I adjusted my approach instead of waiting for the situation to become familiar. [TODO: one sentence on how the strategy you learned in ICT246 helped you in the later situations.]`,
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