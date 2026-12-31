"use strict";

/* ---------- Settings ---------- */

// Paste the form address here (for example https://formspree.io/f/abcdwxyz).
// While it is empty, the form opens the visitor's email app instead.
const FORM_ENDPOINT = "";
const EMAIL = "hello@lokin.dev";
const VISITS_API = "https://github-readme-with-hits.vercel.app/api/visit";

/* ---------- Helpers ---------- */

const $ = (selector) => document.querySelector(selector);
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const store = {
  get(area, key) {
    try { return window[area].getItem(key); } catch { return null; }
  },
  set(area, key, value) {
    try { window[area].setItem(key, value); } catch { /* storage is blocked */ }
  },
};

/* ---------- Resume passages for the search ---------- */

const PASSAGES = [
  ["Voice AI at scale", "Reliance Intelligence", "I design voice conversation flows with LiveKit and speech-to-speech models, including SIP trunking for in-house phone numbers."],
  ["Choosing from 120+ skills", "Reliance Intelligence", "I implemented hierarchical RAG so an agent can pick the right tool from more than 120 skills and MCPs."],
  ["Safe skill releases", "Reliance Intelligence", "I built a versioning and publishing pipeline for agent skills, with regression testing and blast-radius analysis."],
  ["Guardrails and security", "Reliance Intelligence", "Guardrails, jailbreak detection and prompt-injection testing are part of our evaluation suite."],
  ["Tracing and evaluation", "Reliance Intelligence", "I integrated MLflow for tracing and Langfuse for evaluations and dataset management."],
  ["Current role", "Reliance Intelligence", "I work as an AI Engineer in Bangalore, building an AI application at 500M+ user scale since July 2026."],
  ["Enterprise LLM chat platform", "Docusign", "I designed and deployed a chat platform for 7,000+ employees with 500+ daily active users, multi-model routing and shareable custom GPTs. I was its sole engineer."],
  ["RAG-as-a-Service", "Docusign", "I architected a production RAG system using Docling, semantic chunking, query expansion, re-ranking and hybrid search."],
  ["Picking a vector database", "Docusign", "I benchmarked Qdrant, Milvus and Pinecone on cost, throughput and indexing speed, resulting in org-wide adoption of Qdrant."],
  ["Cheaper web search", "Docusign", "I reduced web search costs by 40% by switching to Exa through a custom LiteLLM interceptor."],
  ["Agentic workflows", "Docusign", "I deployed agents on Snowflake, CrewAI and Glean to automate enterprise work."],
  ["Performance bonus", "Docusign award, December 2025", "Awarded for developing the internal RAG framework and Snowflake Agents."],
  ["GPU sharing for LLMs", "Anheuser-Busch InBev", "I deployed LLM services on Kubernetes with MIG GPU partitioning and Arize observability, saving about $200k in infrastructure costs."],
  ["RAG Fusion engine", "Anheuser-Busch InBev", "I built a domain-agnostic engine that answers questions from SQL and unstructured data, using Redis as the vector store."],
  ["Serving quantised models", "Anheuser-Busch InBev", "I used vLLM to serve Mistral and LLaMA models with 4-bit AWQ quantisation."],
  ["Voice agents for support", "Anheuser-Busch InBev", "I developed voice agents with Vapi for inbound and outbound customer support calls."],
  ["500+ brewing models", "Anheuser-Busch InBev", "I built a system to train and tune more than 500 LightGBM models, using SHAP to explain what drives brewing results."],
  ["Decision tool for brewers", "Anheuser-Busch InBev", "I built a Dash interface adopted across 3 zones, generating about $300k in added value."],
  ["Faster data pipelines", "Anheuser-Busch InBev", "I migrated legacy code to PySpark, ingesting 2TB+ of data with an 8x runtime improvement."],
  ["Leading a team", "Anheuser-Busch InBev", "I was technical lead for a team of 4 data scientists and managed stakeholders across 3 global zones."],
  ["Forecasting cash flow", "Anheuser-Busch InBev", "I built an AutoML time series forecasting package with Darts that reached 95% accuracy, against a 92% company standard."],
  ["Catching duplicate invoices", "Anheuser-Busch InBev", "I built an NLP system that detects duplicate invoices, delivering $2M in verified cost savings."],
  ["Credit risk", "Anheuser-Busch InBev", "I modelled credit risk with XGBoost and SMOTE on imbalanced data, reaching an AUC of 0.87."],
  ["Three AB InBev awards", "2022 and 2023", "Two Pint Awards, for the Smart Brewing Platform and Vat Anomaly Detection, and the Rockstar Rookie award."],
  ["Backend services", "Sopra Steria", "I built REST API microservices with Flask on OpenShift, deployed through Jenkins."],
  ["Search infrastructure", "Sopra Steria", "I improved Elasticsearch query performance for production workloads."],
  ["Mentoring interns", "Sopra Steria", "I mentored 3 interns for 6 months, and all of them converted to full-time roles."],
  ["Education", "Amity University Kolkata", "I studied for a Bachelor of Technology degree in Computer Science Engineering from 2015 to 2019."],
  ["Languages", "Personal", "I speak English, Hindi and Bengali, and I am learning German."],
  ["Outside work", "Personal", "I love playing chess, reading novels and gaming. I was born in Kolkata."],
].map(([title, source, text]) => ({ title, source, text }));

// Words people use, mapped to words the resume uses
const RELATED = {
  money: "cost saving value", save: "saving", cheap: "cost reduce", cut: "reduce saving", budget: "cost saving",
  hobby: "chess novel gaming", fun: "chess novel gaming", free: "chess novel gaming", interest: "chess novel gaming",
  speech: "voice", phone: "voice sip call", audio: "voice speech", call: "voice",
  gpu: "mig kubernetes vllm", inference: "vllm serve quantisation", llm: "llm vllm gpt", fast: "faster runtime performance",
  finetune: "quantisation tune", quantization: "quantisation", quantized: "quantisation", database: "qdrant redis vector sql",
  retrieval: "rag", search: "search elasticsearch rag", vector: "vector qdrant", chatbot: "chat", gpt: "gpt chat",
  led: "lead team", manage: "lead team stakeholder", leadership: "lead team mentor", lead: "lead team", mentor: "mentor intern",
  degree: "bachelor university", college: "university bachelor", university: "university education", study: "studied university",
  safe: "guardrail jailbreak security", safety: "guardrail jailbreak injection", secure: "guardrail security", security: "guardrail injection",
  job: "role engineer", now: "current", today: "current", work: "role", scale: "scale user", prize: "award",
  cloud: "kubernetes gpu", ml: "model lightgbm xgboost", forecast: "forecasting series", prediction: "forecasting",
  beer: "brewing brewer", docker: "kubernetes", azure: "kubernetes", nlp: "nlp invoice", observability: "tracing arize observability",
  llmops: "tracing evaluation observability", fastapi: "api", python: "flask pyspark api", evaluation: "evaluation tracing",
  live: "bangalore", based: "bangalore", location: "bangalore", mongodb: "vector redis", neo4j: "database", postgresql: "sql",
};
const STOP = new Set("built build a an and are as at be been by can did do does doing for from had has have he her his how i in into is it its lokin me my of on or she show tell that the their them they this to up was were what when where which who whose why will with you your about any ever good like know use used using".split(" "));

const stem = (word) =>
  word.replace(/(ations?|ation)$/, "at").replace(/(ings?|ed|es|er|ers|s|e)$/, (end, _, at) => (at > 2 ? "" : end));
const words = (text) => (text.toLowerCase().match(/[a-z0-9]+/g) || []);

const INDEX = PASSAGES.map((p) => {
  const counts = new Map();
  const add = (text, weight) =>
    words(text).forEach((w) => !STOP.has(w) && counts.set(stem(w), (counts.get(stem(w)) || 0) + weight));
  add(p.title, 2);
  add(p.source, 1.5);
  add(p.text, 1);
  return counts;
});
const rarity = (term) => {
  const n = INDEX.filter((counts) => counts.has(term)).length;
  return n ? Math.log(1 + INDEX.length / n) : 0;
};
const RELATED_BY_STEM = new Map(Object.entries(RELATED).map(([word, list]) => [stem(word), list.split(" ").map(stem)]));

const search = (question) => {
  const terms = new Map();
  for (const word of words(question)) {
    if (STOP.has(word)) continue;
    const base = stem(word);
    terms.set(base, 1);
    for (const other of RELATED_BY_STEM.get(base) || []) if (!terms.has(other)) terms.set(other, 0.6);
  }
  const results = INDEX.map((counts, id) => {
    let score = 0;
    for (const [term, weight] of terms) {
      const n = counts.get(term) || 0;
      score += (weight * rarity(term) * n * 2) / (n + 1);
    }
    return { id, score };
  }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
  const best = results[0] ? results[0].score : 0;
  return { terms, results: results.filter((r) => r.score >= best * 0.35) };
};

const highlighted = (text, terms) =>
  text.split(/([a-zA-Z0-9]+)/).map((part) =>
    /^[a-z0-9]+$/i.test(part) && terms.has(stem(part.toLowerCase())) ? el("mark", { textContent: part }) : part);

/* ---------- Ask my resume ---------- */

const cells = PASSAGES.map((p) => el("i", { title: p.title }));
$("#cells").append(...cells);

let scan = 0;
const ask = async (question) => {
  const mine = ++scan;
  const { terms, results } = search(question);
  const top = results.slice(0, 3);
  cells.forEach((cell) => (cell.className = ""));

  if (!calm.matches) {
    $("#stat").textContent = "Searching…";
    for (const cell of cells) {
      cell.className = "scan";
      await new Promise((done) => setTimeout(done, 14));
      if (mine !== scan) return;
      cell.className = "";
    }
  }
  results.forEach(({ id }) => (cells[id].className = "hit"));
  $("#stat").textContent = results.length
    ? `${results.length} of ${PASSAGES.length} resume passages match. ${results.length > 3 ? "Here are the best three." : ""}`
    : "Nothing in my resume matches that.";
  $("#hits").replaceChildren(
    ...(top.length
      ? top.map(({ id }) => {
          const p = PASSAGES[id];
          return el("li", {}, el("b", {}, ...highlighted(p.title, terms)), el("small", { textContent: p.source }),
            el("p", {}, ...highlighted(p.text, terms)));
        })
      : [el("li", {}, "Try a topic such as voice, GPUs, cost savings or chess, or ",
          el("a", { href: "#contact", textContent: "ask me directly" }), ".")])
  );
};

$("#ask-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const question = $("#question").value.trim();
  if (question) ask(question);
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-ask]");
  if (!button) return;
  const question = button.dataset.ask || button.textContent;
  $("#question").value = question;
  ask(question);
  if (!button.closest(".ask")) $("#ask").scrollIntoView({ block: "start" });
});
$("#question").value = "How have you cut costs?";
ask("How have you cut costs?");

/* ---------- Theme ---------- */

const isDark = () => {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
};
const switchTheme = () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  store.set("localStorage", "theme", next);
  return next;
};
$("#theme").addEventListener("click", switchTheme);

/* ---------- Visitor counter: one visit per browser session ---------- */

let visitors = null;
const loadVisitors = async () => {
  if (location.hostname !== "lokin.dev") return; // previews are not visits
  const counted = store.get("sessionStorage", "counted");
  try {
    const response = await fetch(`${VISITS_API}?name=lokin-dev`, { method: counted ? "GET" : "POST" });
    const { visits } = await response.json();
    if (!response.ok || !Number.isFinite(visits)) return;
    store.set("sessionStorage", "counted", "1");
    visitors = visits;
    $("#visits").textContent = visits.toLocaleString("en");
    $("#visitor-line").hidden = false;
  } catch { /* the page works without the counter */ }
};
loadVisitors();

/* ---------- Contact form ---------- */

$("#contact-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  const status = $("#form-status");
  const data = new FormData(form);
  if (data.get("_gotcha")) return; // only bots fill this in

  if (!FORM_ENDPOINT) {
    const subject = encodeURIComponent(`Hello from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = `Your email app should open with the message ready to send. If it doesn't, write to ${EMAIL}.`;
    return;
  }
  const button = form.querySelector("button");
  button.disabled = true;
  status.textContent = "Sending…";
  try {
    const response = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    status.textContent = "Message sent. Thanks for writing!";
  } catch {
    status.textContent = `That didn't send. Your message is still here; please try again or email ${EMAIL}.`;
  }
  button.disabled = false;
});

/* ---------- Terminal ---------- */

const term = $("#term");
const log = $("#log");
const print = (...content) => {
  log.append(el("p", {}, ...content));
  log.scrollTop = log.scrollHeight;
};
const command = (name) => el("button", { className: "cmd", type: "button", textContent: name, onclick: () => run(name) });
const jump = (id) => {
  term.close();
  $(id).scrollIntoView();
};

// Mate in one, checked with a chess engine library
const PUZZLES = [
  { fen: "6k1/5ppp/8/8/8/8/rq3PPP/3R2K1", from: "d1", to: "d8", name: "back-rank mate" },
  { fen: "6rk/6pp/7N/8/8/8/5PPP/6K1", from: "h6", to: "f7", name: "smothered mate" },
  { fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR", from: "h5", to: "f7", name: "Scholar's mate" },
];
const GLYPH = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const NAMES = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" };
let puzzle = 0;

const chess = () => {
  const { fen, from, to, name } = PUZZLES[puzzle];
  puzzle = (puzzle + 1) % PUZZLES.length;
  print("White to move: checkmate in one. Pick a piece, then its square.");
  const squares = [...fen.replace(/\d/g, (n) => ".".repeat(n)).replace(/\//g, "")];
  const at = {};
  let picked = null;
  let solved = false;
  const note = el("p", { textContent: "Your move." });
  note.setAttribute("aria-live", "polite");

  const draw = (button, square, piece) => {
    const white = piece !== "." && piece === piece.toUpperCase();
    button.dataset.piece = piece;
    button.textContent = piece === "." ? "" : GLYPH[piece.toLowerCase()] + "\uFE0E";
    button.classList.toggle("white", white);
    button.setAttribute("aria-label", piece === "." ? square : `${square}, ${white ? "white" : "black"} ${NAMES[piece.toLowerCase()]}`);
  };
  const board = el("div", { className: "board" }, ...squares.map((piece, i) => {
    const square = "abcdefgh"[i % 8] + (8 - Math.floor(i / 8));
    const button = el("button", { type: "button", className: (i + Math.floor(i / 8)) % 2 ? "dark" : "" });
    at[square] = button;
    draw(button, square, piece);
    button.onclick = () => {
      if (solved) return;
      if (button.classList.contains("white")) {
        if (picked) at[picked].classList.remove("sel");
        picked = square;
        button.classList.add("sel");
        note.textContent = `${square} picked. Where to?`;
      } else if (picked) {
        at[picked].classList.remove("sel");
        if (picked === from && square === to) {
          solved = true;
          draw(at[to], to, at[from].dataset.piece);
          draw(at[from], from, ".");
          at[to].classList.add("won");
          note.replaceChildren(`Checkmate! That's a ${name}. `, command("chess"), " for another.");
        } else note.textContent = "That isn't mate. Try another move.";
        picked = null;
      } else note.textContent = "Pick a white piece first.";
    };
    return button;
  }));
  log.append(board, note);
  board.scrollIntoView({ block: "nearest" });
  log.scrollTop = log.scrollHeight;
};

const COMMANDS = {
  help: ["list the commands", () => Object.entries(COMMANDS).forEach(([name, [about]]) => about && print(command(name), `  ${about}`))],
  whoami: ["who runs this place", () => print("Lokin Sethia. Senior machine learning engineer in Bangalore.\nBuilds agents, RAG systems and LLM infrastructure. Loses track of time playing chess.")],
  ask: ["search my resume, e.g. ask gpu", (question) => {
    if (!question) return print("Ask what? Try: ask voice agents");
    const { terms, results } = search(question);
    if (!results.length) return print("No match. Try voice, GPU, cost or chess.");
    results.slice(0, 2).forEach(({ id }) => print(`${PASSAGES[id].title} (${PASSAGES[id].source})\n`, ...highlighted(PASSAGES[id].text, terms)));
  }],
  work: ["jump to my experience", () => jump("#work")],
  projects: ["jump to my projects", () => jump("#projects")],
  contact: ["jump to the contact form", () => jump("#contact")],
  chess: ["solve a mate in one", chess],
  theme: ["switch between light and dark", () => print(`Switched to ${switchTheme()}.`)],
  visitors: ["how many people came by", () => print(visitors ? `${visitors.toLocaleString("en")} visits so far, including yours.` : "The counter isn't available right now.")],
  clear: ["empty the screen", () => log.replaceChildren()],
  exit: ["close the terminal", () => term.close()],
  sudo: ["", (rest) => print(/hire/.test(rest) ? "Permission granted. Type contact and let's talk." : "Nice try. This incident will be reported to nobody.")],
  ls: ["", () => print("agents/  rag/  llm-serving/  forecasting/  chess/")],
};

const run = (line) => {
  print(el("span", { className: "in", textContent: `> ${line}` }));
  const [name, ...rest] = line.trim().split(/\s+/);
  const found = Object.hasOwn(COMMANDS, name.toLowerCase()) && COMMANDS[name.toLowerCase()];
  if (found) found[1](rest.join(" "));
  else print(`${name}: not a command. Try `, command("help"));
};
const openTerminal = () => {
  if (term.open) return;
  term.showModal();
  if (!log.childElementCount) print("You found the terminal. Try ", command("help"), ", ", command("chess"), " or ", command("whoami"), ".");
  $("#term-input").focus();
};

$("#open-term").addEventListener("click", openTerminal);
$("#close-term").addEventListener("click", () => term.close());
term.addEventListener("click", (event) => event.target === term && term.close());
document.addEventListener("keydown", (event) => {
  if (event.key !== "~" && event.key !== "`") return;
  if (event.target.closest("input, textarea") || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  openTerminal();
});
const typed = [];
let place = 0;
$("#term-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#term-input");
  const line = input.value.trim();
  input.value = "";
  if (!line) return;
  place = typed.push(line);
  run(line);
});
$("#term-input").addEventListener("keydown", (event) => {
  if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
  event.preventDefault();
  place = Math.max(0, Math.min(typed.length, place + (event.key === "ArrowUp" ? -1 : 1)));
  event.target.value = typed[place] || "";
});

$("#year").textContent = new Date().getFullYear();
