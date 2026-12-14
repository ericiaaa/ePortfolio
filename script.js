/* =========================================================
   CONTENT — edit these arrays to change the site.
   You shouldn't need to touch the HTML to add a reflection.
   ========================================================= */

// 2–3 VSKs picked from Appendix B of your ePortfolio guide.
const vsks = [
  {
    name: "[VSK 1, e.g. Communication]",
    description: "[What this VSK means to you, and one line on where it grew.]",
  },
  {
    name: "[VSK 2]",
    description: "[What this VSK means to you, and one line on where it grew.]",
  },
  {
    name: "[VSK 3 (optional)]",
    description: "[What this VSK means to you, and one line on where it grew.]",
  },
];

// One object per reflection entry. Aim for 4–6 with a mix of
// "Academic" and "Non-academic". The `id` is used by connections below.
const reflections = [
  {
    id: "example-academic",
    title: "[Module name, e.g. ICT Foundations]",
    type: "Academic",
    vsks: ["[VSK 1]"],
    summary: "[1–2 sentence teaser shown on the card.]",
    // Each block below appears as a headed section in the pop-up.
    // These headings follow the rubric's "Tips" column.
    context: "[What was this experience? 2–3 sentences.]",
    concept: "[Name the theory/concept/skill and explain briefly what it is.]",
    application: "[HOW you applied it OUTSIDE the course (work attachment, CCA, job, project).]",
    learning: "[What NEW thing you learned about it after applying it — how your understanding changed.]",
    vskLink: "[Which VSK grew, and the situation where you became aware of it.]",
    artefacts: [
      // { src: "assets/images/example.png", caption: "Why this artefact matters" },
      { src: "", caption: "[Add a screenshot, certificate or photo with a caption explaining it]" },
    ],
  },
  {
    id: "example-nonacademic",
    title: "[Experience, e.g. Work Attachment at Company X]",
    type: "Non-academic",
    vsks: ["[VSK 1]", "[VSK 2]"],
    summary: "[1–2 sentence teaser shown on the card.]",
    context: "[...]",
    concept: "[...]",
    application: "[...]",
    learning: "[...]",
    vskLink: "[...]",
    artefacts: [{ src: "", caption: "[Artefact caption]" }],
  },
];

// Themes that link reflections together. This is your Distinction section.
// `links` holds reflection ids; each becomes a button that opens that reflection.
const connections = [
  {
    theme: "[Theme 1, e.g. Data and decision-making]",
    text: "[How a concept from one experience showed up again — and was adapted — in another.]",
    links: ["example-academic", "example-nonacademic"],
  },
];

/* =========================================================
   RENDERING — builds the page from the data above.
   ========================================================= */

// Small helper: create an element with a class and text.
// Using textContent (not innerHTML) means your text is shown exactly as typed.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderVsks() {
  const grid = document.getElementById("vsk-grid");
  vsks.forEach((v) => {
    const card = el("div", "card");
    card.append(el("h3", "", v.name), el("p", "", v.description));
    grid.append(card);
  });
}

function renderReflections(filter = "all") {
  const grid = document.getElementById("reflection-grid");
  grid.replaceChildren();
  reflections
    .filter((r) => filter === "all" || r.type === filter)
    .forEach((r) => {
      // A <button> so it works with keyboard (Tab + Enter) as well as mouse.
      const card = el("button", "card reflection-card");
      const tags = el("div", "tags");
      tags.append(el("span", "tag tag-type", r.type));
      r.vsks.forEach((v) => tags.append(el("span", "tag", v)));
      card.append(tags, el("h3", "", r.title), el("p", "", r.summary), el("span", "read-more", "Read reflection →"));
      card.addEventListener("click", () => openReflection(r.id));
      grid.append(card);
    });
}

function renderConnections() {
  const list = document.getElementById("connection-list");
  connections.forEach((c) => {
    const card = el("div", "card connection");
    card.append(el("h3", "", c.theme), el("p", "", c.text));
    const links = el("div", "connection-links");
    c.links.forEach((id) => {
      const r = reflections.find((x) => x.id === id);
      if (!r) return; // skip typos in ids instead of crashing
      const btn = el("button", "", r.title);
      btn.addEventListener("click", () => openReflection(id));
      links.append(btn);
    });
    card.append(links);
    list.append(card);
  });
}

/* ----- Pop-up for a single reflection ----- */
const modal = document.getElementById("reflection-modal");
const modalContent = document.getElementById("modal-content");

function openReflection(id) {
  const r = reflections.find((x) => x.id === id);
  if (!r) return;

  modalContent.replaceChildren();
  const tags = el("div", "tags");
  tags.append(el("span", "tag tag-type", r.type));
  r.vsks.forEach((v) => tags.append(el("span", "tag", v)));
  modalContent.append(tags, el("h2", "", r.title));

  const blocks = [
    ["Context", r.context],
    ["Concept / Theory", r.concept],
    ["Applying it in practice", r.application],
    ["What I learned", r.learning],
    ["Values, Skills & Knowledge", r.vskLink],
  ];
  blocks.forEach(([heading, text]) => {
    if (!text) return;
    const block = el("div", "modal-block");
    block.append(el("h4", "", heading), el("p", "", text));
    modalContent.append(block);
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
    modalContent.append(block);
  }

  modal.showModal();   // native <dialog>: Esc closes it automatically
  modal.scrollTop = 0;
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