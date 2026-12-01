
/* ══════════════════════════════════════════════════════════════
   EDIT EVERYTHING HERE. Drives the page AND feeds the AI.
   Media: drop real files at these paths. Missing files fall back
   to gradients, so nothing ever looks broken.
   ══════════════════════════════════════════════════════════════ */
const PROFILE = {
  name: "Grace Gwe",
  firstName: "Grace",
  assistant: "ugu",
  /* three generations of pug have held this post. ugu is the third, and the
     running joke is that the handover is Grace's cloud backup. */
  assistantLine: ["bubu", "sisi", "ugu"],   // first, second, current
  assistantSince: 6,                        // the age the file on Grace was opened
  role: "UX / Product Designer &middot; visual storyteller",
  location: "Austin, Texas",
  email: "uxdesign.grace@gmail.com",
  linkedin: "https://linkedin.com/in/gracegwe",
  resume: "https://drive.google.com/file/d/1B6mf4PmCiNEeFVgJt_b0__VWvA1FV3su/view?usp=sharing",   // an indexable page outranks a PDF; keep the PDF as a download
  calendly: "",
  availability: "open to work — austin hybrid or onsite, and remote", // e.g. "https://calendly.com/gracegwe/30min" — falls back to email when blank

  /* `sr` is what a screen reader says — write the number out in words,
     because "$4.2m" and "15+" are announced badly on their own. */
  stats: [
    { n:"166", k:"screens in one sitemap",  sr:"166 screens in one sitemap" },
    { n:"354", k:"process steps mapped",    sr:"354 process steps mapped" },
    { n:"11",  k:"service flows drawn",     sr:"11 service flows drawn" },
    { n:"5",   k:"cities lived in",         sr:"Lived in 5 cities across 4 countries" }
  ],

  perspective: "five cities, one way of looking",
  places: [
    { city:"Jakarta",      note:"born" },
    { city:"Singapore" },
    { city:"Vancouver, BC" },
    { city:"NYC" },
    { city:"Austin, TX",   note:"now" }
  ],

  /* Four palettes for the hero scene. Tweak the hex values freely —
     every layer re-tints from these, no artwork required. */
  scene: {
    cinema: { label:"", note:"", mid:"#120C26",
              sky1:"#07040F", sky2:"#1C1136", orb:"#E6DCFB", glow:"rgba(196,178,252,.5)",
              x:"76%", y:"13%", star:1, haze:"rgba(7,4,15,.72)",
              far:"#1A1033", near:"#0B0620", city:"#140C2C",
              glass:"rgba(30,20,62,.5)", glass2:"rgba(24,15,50,.42)", muted:"rgba(255,255,255,.76)",
              accent:"#BFA9F8", cap:"rgba(255,255,255,.72)", fg:"#FFFFFF", dim:"rgba(255,255,255,.26)" }
  },

  about: "My career hasn’t followed a straight line. Starting in healthcare and moving through different cultures and product environments gave me a practical, human perspective on designing inclusive technology.\n\nRunning has taught me a lot about life and work: stay consistent, keep moving forward, and finish strong, even when the last stretch gets tough.\n\nMy career started in patient care, where I learned the importance of empathy and making people’s lives a little easier. That mindset still shapes how I approach design today.\n\nOutside of work, my love for animals keeps me busy. I volunteer with dogs in need and am currently fostering a Great Pyrenees mix recovering from a spinal cord injury. Watching her regain strength reminds me that patience, compassion, and small steps can make a big difference.",

  companies: ["In Time Tec","UNIUS","NMSDC","Idaho CTE","IdahoSTARS RISE","IDLA"],

  /* tags power the filter chips. metrics are marked TODO — fill them in
     with real numbers before this goes live; ugu answers from these. */
  work: [
    { title:"Tesla trip planning &mdash; <em>three walls between Sarah and Dallas.</em>",
      tag:"automotive &middot; user research", tags:["automotive","research","end to end"],
      meta:"asu grad project", metric:"23 actions mapped",
      cover:"assets/reel/tesla.jpg", video:"assets/case/tesla.mp4",
      blurb:"I watched a Model Y owner plan a 195-mile Austin-to-Dallas trip with one charging stop that had a restroom and a restaurant. Twenty-three actions across five phases. Everything she needed was already in the app, split across three screens that do not share what they know.",
      grad:"linear-gradient(140deg,#2A34D6,#7C86FF)", url:"case-tesla.html", kind:"school" },

    { title:"East Coast Transport &mdash; <em>an audit that became a redesign.</em>",
      tag:"accessibility &middot; wcag 2.2 audit", tags:["accessibility","research","audit"],
      meta:"asu grad project", metric:"19 failures found",
      cover:"assets/reel/accessibility.jpg", video:"assets/case/accessibility.mp4",
      blurb:"A WCAG 2.2 Level AA audit of a live site across Home, Blog and Free Quote: 156 checks, seven criteria failing, 19 failures in all \u2014 nearly every one of them from a single shared template. Then the legal review, an executive summary ranked by severity, and annotated wireframes with the fixes built into the layouts.",
      grad:"linear-gradient(140deg,#14161C,#5F6B4A)", url:"case-accessibility.html", kind:"school" },

    { title:"Smithsonian National Museum of Natural History &mdash; <em>climate data you can walk through.</em>",
      tag:"museum &middot; exhibit design", tags:["museum","exhibit","accessibility","end to end"],
      meta:"asu grad project", metric:"4,340 sq ft gallery",
      cover:"assets/reel/museum.jpg", video:"assets/case/museum.mp4",
      blurb:"\u201cA Century of Change\u201d \u2014 a touchscreen kiosk on NOAA climate data, grown into a four-part installation \u2014 an attract pillar, a 32-foot curved timeline wall, an interactive table and a closing panel. Course work, planned against the real second-floor gallery. The first project where I set the accessibility requirements \u2014 clearances, reach heights, labels that do not rely on color \u2014 before drawing anything.",
      grad:"linear-gradient(140deg,#5F6B4A,#DEDCD5)", url:"case-exhibit.html", kind:"school" }
  ],

  /* ── professional work at In Time Tec ──────────────────────
     Same shape as `work`. Metrics are bracketed until you fill
     them in; ugu reads from here too, so keep them honest. */
  proWork: [
    { title:"SupplierMatch &mdash; <em>sourcing the suppliers a buyer could not find.</em>",
      tag:"precision procurement &middot; b2b", tags:["precision procurement","enterprise","design systems"],
      meta:"in time tec &middot; 2024&ndash;now", metric:"166 screens mapped",
      blurb:"A precision procurement tool for B2B buyers, built with the National Minority Supplier Development Council \u2014 where corporate buyers search, shortlist, and reach certified minority-owned suppliers. I own conference matchmaking, the hub pages, the notification emails, and how a supplier profile renders. ",
      cover:"assets/reel/suppliermatch.svg",
      grad:"linear-gradient(140deg,#5B2BB8,#9B7CF0)", url:"case-suppliermatch.html", kind:"work" },
    { title:"IDLA &mdash; <em>credit from anywhere in Idaho.</em>",
      tag:"ed tech &middot; online learning", tags:["ed tech","public sector","accessibility"],
      meta:"in time tec", metric:"3 portals, 12 role views",
      blurb:"Idaho Digital Learning Alliance partners with schools across Idaho so high schoolers can earn credit online alongside their regular school day \u2014 including classes their own school cannot staff. Three portals, twelve role views, one shared interface spine.",
      cover:"assets/reel/idla.jpg",
      grad:"linear-gradient(140deg,#1F4F7A,#79AEDA)", url:"case-idla.html", kind:"work" },
    { title:"Idaho CTE &mdash; <em>the Performance Quality Metric, made readable.</em>",
      tag:"ed tech &middot; public sector", tags:["ed tech","public sector","accessibility"],
      meta:"in time tec", metric:"coming soon",
      blurb:"The state system behind Idaho's career and technical education programs \u2014 where districts, instructors, and the division itself track programs and the students in them. My work centered on PQM, the Performance Quality Metric that programs are measured against.",
      cover:"assets/reel/idaho-cte.jpg",
      grad:"linear-gradient(140deg,#2E6E6B,#8FC7BE)", url:"#", hide:true, kind:"work" },
    { title:"IdahoSTARS RISE &mdash; <em>eight kinds of proof, one record.</em>",
      tag:"ed tech &middot; early childhood", tags:["ed tech","public sector","accessibility"],
      meta:"in time tec", metric:"coming soon",
      blurb:"Idaho's early-childhood workforce system \u2014 where child-care providers log training, hold credentials, and move through the state's quality ratings. I redesigned the Professional Development Record itself: nine record types on one searchable table pattern, the report and coaching overlays, and seven microinteractions annotated for developers, down to tablet and phone.",
      cover:"assets/reel/idaho-rise.jpg",
      grad:"linear-gradient(140deg,#8C4A7A,#E4A8C8)", url:"#", hide:true, kind:"work" }
  ],

  process: [
    { n:"01", k:"research",  h:"Frame the real problem.",
      p:"Standard practice, in the order NN/g recommends: secondary research first (existing data, analytics, prior studies, competitors), then primary research with the people themselves. Qualitative methods — interviews, contextual inquiry, usability sessions — explain why; quantitative ones — surveys, analytics, task metrics — show how many and how much. AI compresses the synthesis; it never replaces talking to people.",
      tools:["secondary research","interviews","usability testing","surveys","analytics"], grad:"linear-gradient(140deg,#5B2BB8,#9B7CF0)" },
    { n:"02", k:"design",    h:"Prototype in hours, not weeks.",
      p:"Testable interfaces built in code, so what we review is the actual behavior — states, edge cases, and all.",
      tools:["Figma","Cursor","v0"], grad:"linear-gradient(140deg,#14161C,#5B6E9B)" },
    { n:"03", k:"testing",   h:"Put it in front of real people.",
      p:"Usability sessions with the people who'll actually use it, including assistive tech users. Accessibility gets audited here, not bolted on later.",
      tools:["usability testing","WCAG audit","screen readers"], grad:"linear-gradient(140deg,#2E6E6B,#8FC7BE)" },
    { n:"04", k:"iteration", h:"Change what the evidence says.",
      p:"The first version is a hypothesis. I rework what testing exposed and re-test, rather than defending the original idea.",
      tools:["analytics","feedback loops","design system"], grad:"linear-gradient(140deg,#8C4A7A,#E4A8C8)" },
    { n:"05", k:"ship",      h:"Build the real thing.",
      p:"Production React, shipped behind flags, measured, and improved on evidence rather than opinion.",
      tools:["React","TypeScript","Vercel"], grad:"linear-gradient(140deg,#5F6B4A,#C9D6B8)" }
  ],

  capabilities: [
    { k:"product design", h:"0→1 and at scale", p:"Framing the real problem, then the flows, states, and edge cases that make it survive contact with users." },
    { k:"ux research", h:"interviews & testing", p:"Talking to the people who actually use the thing, and turning what they say into decisions." },
    { k:"design systems", h:"tokens, components, docs", p:"Systems teams adopt because they're faster than not using them." },
    { k:"frontend", h:"react · typescript · tailwind", p:"Production code, not throwaway prototypes. I ship what I design." },
    { k:"interaction", h:"prototyping & motion", p:"Motion that explains what just happened, and never gets in the way." },
    { k:"ai-native", h:"claude · cursor · v0", p:"Using AI to compress the loop from idea to working interface — like this page." }
  ],

  quotes: [
    { t:"Grace can transform a business idea into visual design that is useful for the user and still follows the principles of UI/UX \u2014 like magic, and in a timely manner.",
      n:"Lorena Valencia", r:"Vice President \u00b7 NMSDC" },
    { t:"I like the elegance of this design. Elegance can add to a visual\u2019s authority and create a sense of trust via the perception of quality: this has those elements, and in a sincere way. Interaction with a data visualization can be intimidating and confusing \u2014 this design has a minimalist UX with easily understandable data visuals that deliver concise visual narratives. Contrasting color provides excellent readability. Extremely well done here, very detailed and comprehensive.",
      n:"Rob Kramer, PhD", r:"Senior Instructor \u00b7 Arizona State University" },
    { t:"Grace is a talented UX/UI Designer who combines strong visual skills with strategic thinking. She asks insightful questions that push projects in the right direction and consistently delivers user-centered, high-quality work. She takes initiative not only in her projects but also in building a strong team culture. Grace actively seeks feedback to improve and provides thoughtful, constructive feedback to others, making collaboration seamless and productive.",
      n:"Mai Chi Binder", r:"UX/Product Designer" },
    { t:"Grace is the kind of designer you want in the room. She\u2019s capable, curious, and excellent at her craft. In the year we worked together, she made such an impact that you never would have guessed she was new to the team. She assisted me in designing a calf tracking app and brought real design system expertise to the table when we tackled white-labeling our government transparency app suite. \u2026 She\u2019s a self-starter who asks great questions and she\u2019s great at giving thoughtful feedback.",
      n:"Johnny Price", r:"UX \u00b7 Dental Intel" }
  ],

  brief: `Experience: design roles since March 2023.
Currently: open to UX/Product Design and Learning Experience Design roles — Austin hybrid, onsite, or remote.
Sector: has shipped public-sector and enterprise platforms; wants to move toward health and care systems,
drawing on an undergrad in community and public health. Be straight that this is the direction she's aiming
at, not work she has already shipped — never imply she has health-tech experience she doesn't have.
Work: UX and product design, design systems, accessibility and WCAG compliance, UX copywriting,
and writing the work items engineering builds from.
Roles: In Time Tec — UX/UI Designer II, remote, since October 2024; on contract since October 2026,
salaried October 2024 to October 2026, and on contract August to October 2024 before that. Before that, UNIUS — contract UI/UX Designer, remote, March 2023 to June 2024, where she took a new product from zero to one.
Education: MS in UX, Arizona State University, Ira A. Fulton Schools of Engineering, expected December 2026.
BS in community and public health, York College, City University of New York.
Availability: two weeks' notice.
Based in Austin, Texas; previously Sierra Vista, Arizona, and before that New York City.
If you are asked something about her that is not written here, say you do not know and point to the
contact link. Never guess at an employer, a date, a tool, or a result.`
};

const CHAT_ENDPOINT = "/api/chat"; // set to "/api/chat" once your Vercel function is live

/* ── helpers ────────────────────────────────────── */
const $ = s => document.querySelector(s);

/* ── page-load curtain ──────────────────────────────
   Registered before anything else: if a later line throws,
   the visitor still gets the page rather than a stuck screen. */
(function curtain(){
  const el = document.getElementById("intro");
  if (!el) return;
  const lift = () => el.classList.add("done");
  addEventListener("load", () => setTimeout(lift, 1500));
  setTimeout(lift, 2600); // safety net
})();
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── static content ─────────────────────────────── */
document.title = PROFILE.name + " · " + PROFILE.role;
$(".mark-t").textContent = PROFILE.name.toLowerCase();   // wordmark only; the SVG stays put
$("#heroEyebrow").innerHTML =
  `<span class="dot"></span><span class="live">open to work</span>` +
  `<span class="sep">·</span>${PROFILE.location.toLowerCase()}` +
  `<span class="sep">·</span>${PROFILE.role}`;
$("#aboutText").innerHTML = PROFILE.about.split(/\n\n+/).map(t => `<p>${t}</p>`).join("");
$("#availability").textContent = PROFILE.availability;
$("#emailLink").textContent = PROFILE.email;
$("#emailLink").href = "mailto:" + PROFILE.email;
$("#resumeLink").href = $("#resumeLink2").href = PROFILE.resume;
["#resumeLink","#resumeLink2"].forEach(id => { const a = $(id); a.target = "_blank"; a.rel = "noopener"; });
$("#liLink").href = PROFILE.linkedin;
if (PROFILE.calendly){
  const t = $("#talkBtn");
  t.href = PROFILE.calendly;
  t.target = "_blank"; t.rel = "noopener";
  t.innerHTML = "book a call <span aria-hidden='true'>&rarr;</span><span class='sr-only'>(opens Calendly in a new tab)</span>";
}
$("#yr").textContent = new Date().getFullYear();
$("#panelName").textContent = PROFILE.assistant;
$("#footName").textContent = PROFILE.name;
$("#panelSub").textContent = "special agent · embedded with " + PROFILE.firstName;
$("#stats").innerHTML = PROFILE.stats.map(x =>
  `<div class="stat"><b aria-hidden="true" data-to="${x.n}">${x.n}</b><i aria-hidden="true">${x.k}</i><span class="sr-only">${x.sr || (x.n + " " + x.k)}</span></div>`).join("");

/* numerals count up once, when they arrive */
if (!reduced){
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, raw = el.dataset.to;
    const num = parseFloat(raw.replace(/[^0-9.]/g, ""));
    if (isNaN(num)){ cio.unobserve(el); return; }
    const pre = raw.slice(0, raw.search(/[0-9]/));
    const post = raw.slice(raw.search(/[0-9]/)).replace(/[0-9.]/g, "");
    const dec = (raw.split(".")[1] || "").replace(/[^0-9]/g, "").length;
    const t0 = performance.now(), dur = 1100;
    (function step(t){
      const k = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + (num * eased).toFixed(dec) + post;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
    cio.unobserve(el);
  }), { threshold:.6 });
  document.querySelectorAll(".stat b").forEach(b => cio.observe(b));
}
const ticker = $("#ticker");
const logoFiles = {"In Time Tec":"in-time-tec","UNIUS":"unius","NMSDC":"nmsdc","Idaho CTE":"idaho-cte","IdahoSTARS RISE":"idahostars","IDLA":"idla"};
ticker.replaceChildren();
for(let copy=0;copy<2;copy++){
 const group=document.createElement("div");group.className="ticker-group";if(copy)group.setAttribute("aria-hidden","true");
 for(const name of PROFILE.companies){
  const item=document.createElement("span");item.className="ticker-company";
  const img=document.createElement("img");img.alt="";img.width=36;img.height=36;img.decoding="async";img.src="assets/logos/"+logoFiles[name]+".svg";
  img.addEventListener("error",()=>img.remove(),{once:true});
  item.append(img,document.createTextNode(name));group.append(item);
 }ticker.append(group);
}

function tick(){ $("#clock").textContent = new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}); }
tick(); setInterval(tick, 30000);

const DUST = { mode:"night" };
const band = $("#band");

/* ══════════════════════════════════════════════════════════════
   THEME — day / afternoon / night, shared across every page.
   Edit a palette here and the whole page follows: background,
   type, surfaces, borders, accent, grain, vignette and shadows.
   ══════════════════════════════════════════════════════════════ */
const THEMES = {
  day: {
    label:"day",
    sky1:"#FFFFFF", mid:"#FAFAFC", sky2:"#F1F2F7",
    fg:"#14161C", muted:"rgba(20,22,28,.74)", line:"rgba(20,22,28,.16)",
    edge:"rgba(255,255,255,.95)", glass:"rgba(255,255,255,.82)", glass2:"rgba(255,255,255,.7)",
    accent:"#5B2BB8", veil:"rgba(255,255,255,.84)", veilMid:"rgba(255,255,255,.52)",
    glow:"rgba(255,246,214,.8)", haze:"rgba(255,255,255,.42)", bar:"rgba(255,255,255,.6)",
    shadow:"0 10px 28px rgba(20,22,28,.09)", shadowUp:"0 18px 44px rgba(20,22,28,.16)",
    solid:"#FFFFFF", halo:"rgba(255,255,255,.85)",
    grain:".045", vignette:".22", leak:".18", cloud:"1",
    cloudRgb:"148,177,231", sunset:"0",
    uguRim:"#2B2B30", uguGlass:"rgba(38,34,50,.3)",
    uguSheen:"rgba(255,255,255,.2)", uguShade:"rgba(0,0,0,.1)",
    wxCloud:"1", wxSun:"0", wxWarm:"0", uguCloud:"#D7E1F5",
    daylight:"1",
    /* no horizon: the sky runs all the way down, same as night */
    hzHaze:"transparent", hzLine:"transparent",
    hzGround:"transparent", hzGround2:"transparent",
    rakeX:"12%", rakeY:"-6%", rakeHot:"rgba(255,252,238,.92)",
    rakeMid:"rgba(226,236,255,.42)", rakeDir:"118deg", rakeShade:"rgba(126,146,186,.20)",
    bird:"rgba(22,28,44,.78)",
    uguEar:"#36291F", uguEarLine:"#241B15", uguMask:"#3A2E28",
    pl1:"#8FB287", pl2:"#6E9A72",
    vacShell:"#1E1E24", vacTop:"#34343F", vacLine:"#0B0B0F", vacDot:"#9D9DB0"
  },
  afternoon: {
    label:"afternoon",
    sky1:"#DFD4EC", mid:"#FCE1DA", sky2:"#FDF7F8",
    fg:"#14161C", muted:"rgba(20,22,28,.74)", line:"rgba(20,22,28,.26)",
    edge:"rgba(255,255,255,.85)", glass:"rgba(255,251,253,.74)", glass2:"rgba(255,250,252,.6)",
    accent:"#5B2BB8", veil:"rgba(255,255,255,.76)", veilMid:"rgba(255,255,255,.46)",
    glow:"rgba(255,226,192,.72)", haze:"rgba(252,236,236,.38)", bar:"rgba(255,246,248,.44)",
    shadow:"0 10px 30px rgba(140,100,130,.16)", shadowUp:"0 18px 44px rgba(140,100,130,.26)",
    solid:"#FBF3F5", halo:"rgba(255,255,255,.72)",
    grain:".09", vignette:".55", leak:".55", cloud:".82",
    cloudRgb:"255,184,162", sunset:"1",
    uguRim:"#3A2A3C", uguGlass:"rgba(60,40,60,.26)",
    uguSheen:"rgba(255,232,220,.26)", uguShade:"rgba(70,30,10,.13)",
    wxCloud:".4", wxSun:"1", wxWarm:".85", uguCloud:"#F6D6CE",
    daylight:"1",
    /* no horizon: the sky runs all the way down, same as night */
    hzHaze:"transparent", hzLine:"transparent",
    hzGround:"transparent", hzGround2:"transparent",
    rakeX:"92%", rakeY:"28%", rakeHot:"rgba(255,222,170,.95)",
    rakeMid:"rgba(255,186,150,.50)", rakeDir:"248deg", rakeShade:"rgba(150,82,70,.24)",
    bird:"rgba(56,26,20,.72)",
    uguEar:"#3B2A1E", uguEarLine:"#271C13", uguMask:"#402F27",
    pl1:"#B59A63", pl2:"#8E7A52",
    vacShell:"#261F2A", vacTop:"#3D3344", vacLine:"#110D14", vacDot:"#AE9BAC"
  },
  night: {
    label:"night",
    sky1:"#07040F", mid:"#120C26", sky2:"#1C1136",
    fg:"#FFFFFF", muted:"rgba(255,255,255,.78)", line:"rgba(255,255,255,.3)",
    edge:"rgba(255,255,255,.15)", glass:"rgba(30,20,62,.5)", glass2:"rgba(24,15,50,.42)",
    accent:"#BFA9F8", veil:"rgba(7,4,15,.86)", veilMid:"rgba(7,4,15,.6)",
    glow:"rgba(196,178,252,.5)", haze:"rgba(7,4,15,.72)", bar:"rgba(10,6,24,.55)",
    shadow:"0 10px 34px rgba(0,0,0,.42)", shadowUp:"0 16px 46px rgba(0,0,0,.55)",
    solid:"#0B0620", halo:"rgba(0,0,0,.6)",
    grain:".15", vignette:"1", leak:".4", cloud:".1",
    cloudRgb:"190,200,230", sunset:"0",
    uguRim:"#EDE7FA", uguGlass:"rgba(255,255,255,.2)",
    uguSheen:"rgba(255,255,255,.34)", uguShade:"rgba(255,255,255,.07)",
    wxCloud:"0", wxSun:"0", wxWarm:"0", uguCloud:"#BEC8E6",
    /* night keeps its stars and nothing else — daylight 0 hides the lot */
    daylight:"0",
    hzHaze:"transparent", hzLine:"transparent",
    hzGround:"transparent", hzGround2:"transparent",
    rakeX:"50%", rakeY:"0%", rakeHot:"transparent",
    rakeMid:"transparent", rakeDir:"180deg", rakeShade:"transparent",
    bird:"transparent",
    uguEar:"#6E5540", uguEarLine:"#4A3828", uguMask:"#5C4739",
    pl1:"#33454C", pl2:"#223139",
    vacShell:"#E7E4F2", vacTop:"#FBFAFF", vacLine:"#231F2E", vacDot:"#453F58"
  }
};

const THEME_ICONS = {
  day:       '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
  afternoon: '<svg viewBox="0 0 24 24"><path d="M12 9V4M8.5 5.5 12 9l3.5-3.5"/><path d="M3 18h18M6 18a6 6 0 0 1 12 0"/></svg>',
  night:     '<svg viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>'
};

/* NOTE: the choice lasts for this visit only. Once deployed you can
   persist it with localStorage.setItem("theme", name) and read it back. */
let themeAuto = true, themeNow = null;

function byClock(){
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return "day";
  if (h >= 12 && h < 18) return "afternoon";
  return "night";
}

function applyTheme(name){
  const t = THEMES[name]; if (!t) return;
  const light = t.fg !== "#FFFFFF";
  const R = document.documentElement;
  const set = (k, v) => R.style.setProperty(k, v);
  set("--sky-1", t.sky1); set("--sky-mid", t.mid); set("--sky-2", t.sky2);
  set("--ink", t.fg); set("--fg", t.fg); set("--fg-dim", t.line);
  set("--ink-muted", t.muted); set("--line", t.line); set("--edge", t.edge);
  set("--ink-70", light ? "rgba(20,22,28,.72)" : "rgba(255,255,255,.74)");
  set("--ink-45", light ? "rgba(20,22,28,.5)"  : "rgba(255,255,255,.5)");
  set("--paper", t.glass); set("--paper-2", t.glass2);
  set("--ultra", t.accent); set("--on-solid", light ? "#FFFFFF" : "#14161C");
  set("--veil", t.veil); set("--veil-mid", t.veilMid);
  set("--orb-glow", t.glow); set("--haze", t.haze); set("--bar-bg", t.bar);
  set("--surface-shadow", t.shadow); set("--surface-shadow-hover", t.shadowUp);
  set("--solid-surface", t.solid); set("--focus-halo", t.halo);
  set("--grain", t.grain); set("--vignette", t.vignette);
  set("--sunset", t.sunset); set("--cloud-rgb", t.cloudRgb);
  set("--ugu-rim", t.uguRim); set("--ugu-glass", t.uguGlass);
  set("--pl-1", t.pl1); set("--pl-2", t.pl2);
  set("--ugu-ear", t.uguEar); set("--ugu-ear-line", t.uguEarLine);
  set("--ugu-mask", t.uguMask);
  set("--daylight", t.daylight);
  set("--hz-haze", t.hzHaze); set("--hz-line", t.hzLine);
  set("--hz-ground", t.hzGround); set("--hz-ground-2", t.hzGround2);
  set("--rake-x", t.rakeX); set("--rake-y", t.rakeY); set("--rake-hot", t.rakeHot);
  set("--rake-mid", t.rakeMid); set("--rake-dir", t.rakeDir); set("--rake-shade", t.rakeShade);
  set("--bird", t.bird);
  set("--ugu-wx-cloud", t.wxCloud); set("--ugu-wx-sun", t.wxSun);
  set("--ugu-wx-warm", t.wxWarm);   set("--ugu-cloud", t.uguCloud);
  set("--vac-shell", t.vacShell); set("--vac-top", t.vacTop);
  set("--vac-line", t.vacLine);  set("--vac-dot", t.vacDot);
  /* ugu also rides a solid button, whose surface runs opposite to the page: in
     day and afternoon that button is near-black, at night it is white. The
     vacuum has to flip with the surface it sits on, not with the page, or it
     disappears into the button. These are the same two palettes the themes use,
     picked the other way round. */
  const onSolid = light
    ? { shell:"#E7E4F2", top:"#FBFAFF", line:"#231F2E", dot:"#453F58",
        ear:"#6E5540", earLine:"#4A3828", mask:"#5C4739" }
    : { shell:"#1E1E24", top:"#34343F", line:"#0B0B0F", dot:"#9D9DB0",
        ear:"#36291F", earLine:"#241B15", mask:"#3A2E28" };
  set("--vac-shell-on", onSolid.shell); set("--vac-top-on", onSolid.top);
  set("--vac-line-on", onSolid.line);   set("--vac-dot-on", onSolid.dot);
  set("--ugu-ear-on", onSolid.ear);     set("--ugu-ear-line-on", onSolid.earLine);
  set("--ugu-mask-on", onSolid.mask);
  set("--ugu-sheen", t.uguSheen); set("--ugu-shade", t.uguShade);
  set("--leak", t.leak); set("--cloud", t.cloud);
  if (typeof DUST === "object") DUST.mode = name;
  themeNow = name;
  document.querySelectorAll("#tod button").forEach(b => {
    const isAuto = b.dataset.m === "auto";
    b.setAttribute("aria-pressed", isAuto ? themeAuto : (!themeAuto && b.dataset.m === name));
    // `is-now` marks the theme actually showing, whether chosen or resolved by the clock —
    // that is the icon the collapsed mobile rail displays
    b.classList.toggle("is-now", !isAuto && b.dataset.m === name);
  });
  const ann = document.getElementById("announce");
  if (ann) ann.textContent = t.label + " theme" + (themeAuto ? ", following your clock" : "");
}

(function themeSwitcher(){
  const el = document.getElementById("tod");
  if (el){
    el.innerHTML = Object.keys(THEMES).map(m =>
      `<button data-m="${m}" aria-pressed="false" aria-label="${m} theme" title="${m}">` +
      `${THEME_ICONS[m]}<span class="sr-only">${m}</span></button>`).join("")
      + `<button class="auto" data-m="auto" aria-pressed="true" aria-label="Follow my local time">auto</button>`;
    const compact = () => matchMedia("(max-width:760px)").matches;
    // on a phone the rail is a status chip first and a control second,
    // so it always opens showing the live theme and returns to auto on its own
    const closeRail = () => el.classList.remove("open");
    el.onclick = e => {
      // on a phone the rail is collapsed: the first tap opens it
      if (compact() && !el.classList.contains("open")){ el.classList.add("open"); return; }
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.m === "auto"){ themeAuto = true; applyTheme(byClock()); }
      else { themeAuto = false; applyTheme(b.dataset.m); }
      if (compact()) setTimeout(closeRail, 300);
    };
    addEventListener("click", e => { if (compact() && !el.contains(e.target)) closeRail(); });
    addEventListener("keydown", e => { if (e.key === "Escape") closeRail(); });
    addEventListener("scroll", () => { if (compact() && el.classList.contains("open")) closeRail(); },
      { passive:true });
  }
  applyTheme(byClock());
  setInterval(() => { if (themeAuto) applyTheme(byClock()); }, 300000);
})();

/* ── work grid + filters ────────────────────────── */
function card(w){
  const live = (w.url || "#") !== "#";
  return `
  <${live ? "a" : "div"} class="card reveal${live ? "" : " card-off"}"${live ? ` href="${w.url}"` : ' aria-disabled="true"'} data-tags="${(w.tags||[]).join("|")}">
    <div class="card-media" style="background:${w.grad}">
      <span class="card-tag">${w.tag}</span>
      ${w.flag ? `<span class="card-flag">${w.flag}</span>` : ""}
      ${w.video ? `<video data-src="${w.video}" muted loop playsinline preload="none"></video>` : ""}
      ${w.cover ? `<img src="${w.cover}" alt="" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .6s" onload="this.style.opacity=1" onerror="this.remove()">` : ""}
      ${w.video ? `<span class="card-play">hover to play</span>` : ""}
    </div>
    <div class="card-body">
      <h3 class="card-title">${w.title}</h3>
      <div class="card-meta"><span>${w.meta}</span><b>${w.metric}</b></div>
      <p class="card-go">${live
        ? `view case study <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.4 11.6 11.6 4.4M5.6 4.4h6v6"/></svg>`
        : `coming soon`}</p>
    </div>
  </${live ? "a" : "div"}>`; }

/* the hero's primary action opens ugu rather than scrolling to a form */
(() => {
  const b = $("#talkBtn");
  if (b) b.addEventListener("click", () => {
    if (typeof openPanel === "function") openPanel();
    else location.hash = "#contact";
  });
})();

const grid = $("#workGrid"), seg = $("#seg"), segInk = seg.querySelector(".seg-ink");

/* A case study with hide:true stays in the data and off the page, so it
   comes back by deleting one word rather than retyping the entry. */
const shown = list => (list || []).filter(w => !w.hide);

const SETS = {
  work:   { items: shown(PROFILE.proWork),
            note: "Platforms and public-sector systems in daily use, built at In Time Tec. Some details are under NDA \u2014 happy to walk through them on a call." },
  school: { items: shown(PROFILE.work),
            note: "Projects from my MS in UX and accessibility at ASU. Research, interface, and the production code where the brief allowed it." }
};

/* lazy video and hover-play, re-bound every time the grid changes */
function wireMedia(){
  const vio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const v = e.target;
    if (v.dataset.src && !v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
    vio.unobserve(v);
  }), { rootMargin:"200px" });
  grid.querySelectorAll(".card-media video").forEach(v => {
    vio.observe(v);
    const c = v.closest(".card");
    c.addEventListener("mouseenter", () => v.play().catch(() => {}));
    c.addEventListener("mouseleave", () => { if (!reduced) v.pause(); });
  });
  grid.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
}

function renderSet(k){
  const set = SETS[k];
  grid.innerHTML = set.items.map(card).join("");
  $("#segNote").textContent = set.note;
  $("#count").textContent = set.items.length + (set.items.length === 1 ? " project" : " projects");
  const tags = ["all", ...new Set(set.items.flatMap(w => w.tags || []))];
  $("#filters").innerHTML = tags.map((t,i) =>
    `<button class="f" aria-pressed="${i===0}">${t}</button>`).join("");
  wireMedia();
}

/* the pill slides to whichever tab is live */
function moveInk(){
  const on = seg.querySelector('button[aria-selected="true"]');
  if (!on) return;
  segInk.style.width = on.offsetWidth + "px";
  segInk.style.transform = `translateX(${on.offsetLeft - 4}px)`;
}
seg.addEventListener("click", e => {
  const b = e.target.closest("button[data-k]"); if (!b) return;
  seg.querySelectorAll("button[data-k]").forEach(x => x.setAttribute("aria-selected", x === b));
  moveInk();
  renderSet(b.dataset.k);
});
seg.addEventListener("keydown", e => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const tabs = [...seg.querySelectorAll("button[data-k]")];
  const i = tabs.findIndex(t => t.getAttribute("aria-selected") === "true");
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
  next.click(); next.focus();
});
renderSet("work");
requestAnimationFrame(moveInk);
addEventListener("resize", moveInk);

/* one way in for anything that needs to swap the set from outside */
function showSet(k){
  seg.querySelectorAll("button[data-k]").forEach(x =>
    x.setAttribute("aria-selected", x.dataset.k === k));
  moveInk();
  renderSet(k);
}

/* ── the case-studies overview menu ───────────────────────────── */
(() => {
  const btn = $("#csBtn"), mega = $("#csMenu");
  if (!btn || !mega) return;

  /* titles read "SupplierMatch &mdash; <em>the claim.</em>" — the menu
     only wants the name, the grid shows the claim. */
  const nameOf = t => t.split("&mdash;")[0].replace(/<[^>]*>/g, "").trim();

  const row = (w, k, i) => `
    <a class="mi" href="${w.url && w.url !== "#" ? w.url : "#work"}" data-k="${k}" data-i="${i}">
      <span class="mi-sw" style="background:${w.grad}"></span>
      <span class="mi-t"><b>${nameOf(w.title)}${w.flag ? ` <i class="mi-flag">${w.flag}</i>` : ""}</b><span>${w.tag}</span></span>
      <span class="sr-only">${w.blurb || ""}</span>
    </a>`;

  mega.querySelectorAll(".mega-col").forEach(col => {
    const k = col.dataset.k;
    col.querySelector(".mega-list").innerHTML =
      (SETS[k].items || []).map((w, i) => row(w, k, i)).join("");
  });

  const np = shown(PROFILE.proWork).length, ns = shown(PROFILE.work).length;
  $("#megaSum").innerHTML =
    `${np} shipped at In Time Tec and ${ns} from the MS at ASU \u2014 ed-tech and ` +
    `public-sector platforms, with accessibility held to WCAG in the spec, not the retro.`;

  /* the overview pane follows whatever the pointer or keyboard is on */
  const art = $("#mpArt"), mpTag = $("#mpTag"), mpTitle = $("#mpTitle"),
        mpBlurb = $("#mpBlurb"), mpMeta = $("#mpMeta"), mpTags = $("#mpTags"),
        mpGo = $("#mpGo"), mpFlag = $("#mpFlag");
  const itemOf = a => (SETS[a.dataset.k].items || [])[+a.dataset.i];
  function preview(a){
    const w = itemOf(a); if (!w) return;
    mega.querySelectorAll(".mi").forEach(x => x.setAttribute("aria-current", x === a));
    art.style.background = w.grad;
    mpTag.innerHTML   = w.tag;
    mpFlag.textContent = w.flag || "";
    mpFlag.hidden = !w.flag;
    mpTitle.textContent = nameOf(w.title);
    mpBlurb.textContent = w.blurb || "";
    mpMeta.innerHTML  = w.meta;
    mpTags.innerHTML  = (w.tags || []).map(t => `<span>${t}</span>`).join("");
    const live = w.url && w.url !== "#";
    mpGo.setAttribute("href", live ? w.url : "#work");
    mpGo.dataset.k = a.dataset.k;
    mpGo.dataset.i = a.dataset.i;
    mpGo.firstChild.textContent = live ? "read the case study" : "see it in the grid";
  }
  mega.querySelectorAll(".mi").forEach(a => {
    a.addEventListener("mouseenter", () => preview(a));
    a.addEventListener("focus", () => preview(a));
  });
  preview(mega.querySelector(".mi"));

  let t;
  const isOpen = () => mega.classList.contains("open");
  const root  = document.documentElement;
  const open  = () => { clearTimeout(t); mega.classList.add("open");
                        root.classList.add("mega-on");    btn.setAttribute("aria-expanded","true"); };
  const close = () => { clearTimeout(t); mega.classList.remove("open");
                        root.classList.remove("mega-on"); btn.setAttribute("aria-expanded","false"); };

  btn.addEventListener("click", e => { e.preventDefault(); isOpen() ? close() : open(); });

  /* hover is a shortcut, not the only way in — and only where hover is real */
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    [btn, mega].forEach(el => {
      el.addEventListener("mouseenter", () => { clearTimeout(t); t = setTimeout(open, 90); });
      el.addEventListener("mouseleave", () => { clearTimeout(t); t = setTimeout(close, 240); });
    });
  }

  btn.addEventListener("keydown", e => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault(); open();
    requestAnimationFrame(() => mega.querySelector(".mi")?.focus());
  });

  mega.addEventListener("keydown", e => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const items = [...mega.querySelectorAll(".mi,.mega-foot a")];
    const i = items.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
  });

  addEventListener("keydown", e => {
    if (e.key === "Escape" && isOpen()) { close(); btn.focus(); }
  });

  document.addEventListener("click", e => {
    if (isOpen() && !mega.contains(e.target) && !btn.contains(e.target)) close();
  });

  mega.addEventListener("focusout", () => requestAnimationFrame(() => {
    if (!mega.contains(document.activeElement) && document.activeElement !== btn) close();
  }));

  /* a project with no case study yet lands on the grid, with its own
     card flagged, so the click still goes somewhere honest */
  mega.addEventListener("click", e => {
    const a = e.target.closest("a[data-k]");
    if (!a) return;
    if (a.getAttribute("href") !== "#work") { close(); return; }
    e.preventDefault();
    showSet(a.dataset.k);
    close();
    $("#work").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    if (a.dataset.i == null) return;
    setTimeout(() => {
      const c = grid.children[+a.dataset.i];
      if (!c) return;
      c.classList.add("lit");
      setTimeout(() => c.classList.remove("lit"), 1700);
    }, reduced ? 60 : 620);
  });
})();

/* ── "view details", following the pointer across the work grid ──────────
   Delegated to the grid, not the cards: renderSet() replaces the grid's
   innerHTML on every segment switch, so per-card listeners would die. */
(() => {
  const peek = $("#peek"), label = $("#peekLabel");
  if (!peek || !grid) return;
  if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return;

  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, on = false;
  const ease = reduced ? 1 : .2;

  function frame(){
    cx += (tx - cx) * ease;
    cy += (ty - cy) * ease;
    peek.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    raf = requestAnimationFrame(frame);
  }
  function start(){
    if (on) return;
    on = true;
    peek.classList.add("on");
    grid.classList.add("peeking");
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function stop(){
    if (!on) return;
    on = false;
    peek.classList.remove("on");
    grid.classList.remove("peeking");
    /* let the shrink play out before the loop is dropped */
    setTimeout(() => { if (!on && raf){ cancelAnimationFrame(raf); raf = 0; } }, 320);
  }

  grid.addEventListener("pointermove", e => {
    tx = e.clientX; ty = e.clientY;
    if (!on) { cx = tx; cy = ty; }
  });
  grid.addEventListener("pointerover", e => {
    const card = e.target.closest(".card");
    if (!card) return;
    /* a card with no case study yet should not promise one */
    const live = (card.getAttribute("href") || "#") !== "#";
    label.textContent = live ? "view details" : "case study soon";
    start();
  });
  grid.addEventListener("pointerout", e => {
    if (!e.relatedTarget || !e.relatedTarget.closest(".card")) stop();
  });
  grid.addEventListener("pointerleave", stop);
  addEventListener("blur", stop);
  addEventListener("scroll", () => { if (on) stop(); }, { passive:true });
})();

$("#filters").onclick = e => {
  const b = e.target.closest(".f");
  if (!b) return;
  document.querySelectorAll(".f").forEach(x => x.setAttribute("aria-pressed", x === b));
  const t = b.textContent;
  let shown = 0;
  grid.querySelectorAll(".card").forEach(c => {
    const ok = t === "all" || c.dataset.tags.split("|").includes(t);
    c.style.display = ok ? "" : "none";
    if (ok) shown++;
  });
  $("#count").textContent = shown + (shown === 1 ? " project" : " projects");
};

/* ── process stepper ────────────────────────────── */
if ($("#stepTabs")) { $("#stepTabs").innerHTML = PROFILE.process.map((s,i) =>
  `<button role="tab" aria-selected="${i===0}" data-i="${i}">${s.n} &middot; ${s.k}<strong>${s.k}</strong></button>`).join("");
function drawStep(i){
  const s = PROFILE.process[i];
  $("#stepPanel").innerHTML = `
    <div class="fade-in step-grid">
      <div class="step-l">
        <p class="eyebrow">${s.n} &middot; ${s.k}</p>
        <h3>${s.h}</h3>
      </div>
      <div class="step-r">
        <p>${s.p}</p>
        <div class="tools">${s.tools.map(t => `<span class="tool">${t}</span>`).join("")}</div>
      </div>
    </div>
  `;
}
drawStep(0);
$("#stepTabs").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  document.querySelectorAll("#stepTabs button").forEach(x => x.setAttribute("aria-selected", x === b));
  drawStep(+b.dataset.i);
};
}

/* ── capabilities + carousel ────────────────────── */
if ($("#loopWord")) { $("#loopWord").textContent = PROFILE.loopWord;
$("#loopLede").textContent = PROFILE.loopLede;
$("#loopList").innerHTML = PROFILE.capabilities.map((c,i) =>
  `<li class="loop-row"><span class="n">${String(i+1).padStart(2,"0")}</span><span class="t">${c.k}</span><span class="m">${c.h}</span></li>`).join("");

/* rows brighten as they near the middle of the viewport */
const rows = [...document.querySelectorAll(".loop-row")], loopWord = $("#loopWord"), loopSec = $("#loop");
function focusRows(){
  const mid = innerHeight / 2;
  rows.forEach(r => {
    const b = r.getBoundingClientRect();
    const d = Math.abs(b.top + b.height / 2 - mid);
    const k = Math.max(0, 1 - d / (innerHeight * 0.42));
    r.style.opacity = (0.18 + k * 0.82).toFixed(3);
    r.style.transform = `translateY(${((1 - k) * 8).toFixed(1)}px)`;
  });
  let best = null, bestD = Infinity;
  rows.forEach(r => {
    const b = r.getBoundingClientRect();
    const d = Math.abs(b.top + b.height / 2 - mid);
    if (d < bestD){ bestD = d; best = r; }
  });
  rows.forEach(r => r.classList.toggle("lead", r === best));
  const s = loopSec.getBoundingClientRect();
  if (!reduced && s.bottom > 0 && s.top < innerHeight){
    loopWord.style.transform = `translateX(${(((s.top / innerHeight) * -60) - 20).toFixed(1)}px)`;
  }
}
if (reduced) rows.forEach(r => { r.style.opacity = 1; r.style.transform = "none"; });
else { addEventListener("scroll", focusRows, { passive:true }); addEventListener("resize", focusRows); focusRows(); }
}

const rail = $("#rail");
rail.innerHTML = PROFILE.quotes.map(q =>
  `<blockquote class="quote"><p>${q.t}</p><footer><b>${q.n}</b>${q.r}</footer></blockquote>`).join("");
function step(dir){ rail.scrollBy({ left: dir * (rail.firstElementChild.offsetWidth + 20), behavior:"smooth" }); }
const qArrows = $("#qArrows"), qPrev = $("#qPrev"), qNext = $("#qNext");
function qsync(){
  if (!qArrows) return;
  const max = rail.scrollWidth - rail.clientWidth;
  qArrows.hidden = max <= 4;                 /* nothing to page through */
  qPrev.disabled = rail.scrollLeft <= 4;
  qNext.disabled = rail.scrollLeft >= max - 4;
}
if (qPrev){
  qPrev.addEventListener("click", () => step(-1));
  qNext.addEventListener("click", () => step(1));
  rail.addEventListener("scroll", qsync, { passive:true });
  addEventListener("resize", qsync);
  qsync();
}
rail.addEventListener("keydown", e => {
  if (e.key === "ArrowRight"){ e.preventDefault(); step(1); }
  if (e.key === "ArrowLeft"){ e.preventDefault(); step(-1); }
});

function arrows(){

}
rail.addEventListener("scroll", arrows, { passive:true }); arrows();

/* ── reveals ────────────────────────────────────── */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {threshold:.1});
document.querySelectorAll(".reveal").forEach(el => {
  if (el.closest(".hero")) setTimeout(() => el.classList.add("in"), 90 * (+el.dataset.d || 0));
  else io.observe(el);
});

/* ── ask console ────────────────────────────────── */
/* Recruiter-friendly case index: verified public portfolio descriptions only. */
const UGU_CASES = [
 {title:"SupplierMatch",kind:"professional",href:"case-suppliermatch.html",keys:["suppliermatch","supplier match","buyer","supplier","enterprise","b2b","marketplace","meeting"],summary:"Buyer/supplier marketplace work covering discovery, matching, onboarding and meeting workflow states. Grace designed flows and UI with In Time Tec; individual features vary in release status."},
 {title:"IDLA",kind:"professional",href:"case-idla.html",keys:["idla","learning","education","edtech","student","school"],summary:"A multi-role digital learning platform. Grace worked on student, parent and administrator perspectives with complex permissions and course workflows."},
 {title:"RISE / IdahoSTARS",kind:"professional",href:"case-rise.html",keys:["rise","idahostars","quality achievers","childcare"],summary:"Education quality-improvement platform UX with role- and rule-based states for participants and administrators."},
 {title:"Idaho CTE",kind:"professional",href:"case-idaho-cte.html",keys:["cte","career technical"],summary:"Public-sector education design work, with focus on helping staff and users navigate service workflows."},
 {title:"Tesla trip planning",kind:"ASU graduate project",href:"case-tesla.html",keys:["tesla","trip","charging","route","automotive","research"],summary:"Usability assessment of the existing Tesla app with two Tesla owners. Proposed concept connects route planning with charging-stop amenities; proposed design needs further validation."},
 {title:"East Coast Transport accessibility audit",kind:"ASU graduate project",href:"case-accessibility.html",keys:["accessibility","wcag","audit","transport","contrast","inclusive"],summary:"WCAG 2.2 AA audit: 156 checks and 19 identified failures. Includes prioritized remediation recommendations and wireframes; not proof that fixes were deployed."},
 {title:"Smithsonian exhibit concept",kind:"ASU graduate project",href:"case-exhibit.html",keys:["museum","smithsonian","exhibit","timeline"],summary:"Interactive exhibit concept supporting place-based exploration and accessible visitor navigation."}
];
const SUGGESTED = ["Which case study should I read?","What is Grace's accessibility experience?","Show me education design work","How does Grace fit healthtech?","How does Grace approach research?"];
const log = $("#log"), chipBox = $("#chips"), form = $("#askForm"), input = $("#q"), send = $("#send");
const history = [];
const panel = $("#panel"), launcher = $("#launcher"), scrim = $("#scrim"), nudge = $("#nudge");
let opened = false;

function openPanel(){
  panel.inert=false; panel.classList.add("open");
  launcher.classList.add("gone");
  launcher.setAttribute("aria-expanded","true");
  const modal = innerWidth <= 560;
  if (modal) scrim.classList.add("open");
  panel.setAttribute("aria-modal", modal ? "true" : "false");
  hideNudge();
  if (!opened){ opened = true; greet(); }
  setTimeout(() => input.focus(), 260);
}
function closePanel(){
  panel.classList.remove("open"); panel.inert=true;
  scrim.classList.remove("open");
  launcher.classList.remove("gone");
  launcher.setAttribute("aria-expanded","false");
  launcher.focus();
}
launcher.onclick = openPanel;
$("#closePanel").onclick = closePanel;
scrim.onclick = closePanel;
$("#navAsk").onclick = e => { e.preventDefault(); openPanel(); };
addEventListener("keydown", e => {
  if (!panel.classList.contains("open")) return;
  if (e.key === "Escape"){ closePanel(); return; }
  if (e.key !== "Tab" || panel.getAttribute("aria-modal") !== "true") return;
  const f = [...panel.querySelectorAll("button, input, [href], [tabindex]:not([tabindex='-1'])")].filter(el=>!el.disabled && el.getClientRects().length);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});

/* one-time nudge, only if they haven't opened it themselves */
function hideNudge(){ nudge.classList.remove("show"); }
$("#nudgeX").onclick = hideNudge;
nudge.addEventListener("click", e => { if (e.target.id !== "nudgeX") openPanel(); });
/* ugu opens with one of these, picked at random, five seconds in */
const UGU_OPENERS = [
  `special agent ${PROFILE.assistant}. ${PROFILE.firstName} thinks I'm asleep. That's the cover.`,
  `agent ${PROFILE.assistant} here. I've read the file on ${PROFILE.firstName}. Twice. Ask me something.`,
  `Pug. Robot vacuum. Surveillance platform that charges itself. Ask me about ${PROFILE.firstName}.`,
  `${PROFILE.assistant}, field agent. I know where the good case studies are.`,
  `I patrol on a robot vacuum. Ninety minutes, whole house, no legs involved.`,
  `People get an AI. I got a robot vacuum. Dogs are high tech now.`,
  `Third pug on this assignment. The file on ${PROFILE.firstName} starts at age ${PROFILE.assistantSince}.`,
  `special agent ${PROFILE.assistant}, embedded with ${PROFILE.firstName}. The file is open to you.`
];
const nudgeText = document.getElementById("nudgeText");
if (nudgeText) nudgeText.textContent = UGU_OPENERS[Math.floor(Math.random() * UGU_OPENERS.length)];
setTimeout(() => { if (!opened) nudge.classList.add("show"); }, 5000);
setTimeout(hideNudge, 19000);

chipBox.innerHTML = SUGGESTED.map(s => `<button class="chip" type="button">${s}</button>`).join("");
chipBox.onclick = e => { if (e.target.classList.contains("chip")) ask(e.target.textContent); };
function greet(){
  type(add("a",""), `special agent ${PROFILE.assistant}. A pug on a robot vacuum, three years embedded with ${PROFILE.firstName}. The file is open to you, and I know it better than ${PROFILE.firstName} does. Ask me anything.`);
}

/* Assistant bubbles split in two: an aria-hidden node that animates,
   and an sr-only node that receives the finished text exactly once —
   otherwise a live region announces every keystroke. */
function add(kind, text){
  const idle = document.getElementById("uguIdle");
  if (idle) idle.remove();
  const p = document.createElement("p");
  p.className = "msg " + (kind === "q" ? "msg-q" : "msg-a");
  if (kind === "q"){ p.textContent = text; }
  else {
    const vis = document.createElement("span");
    vis.className = "vis"; vis.setAttribute("aria-hidden", "true");
    vis.textContent = text;
    const sr = document.createElement("span");
    sr.className = "sr-only";
    p.append(vis, sr);
  }
  log.appendChild(p); log.scrollTop = log.scrollHeight;
  return p;
}
function type(el, text){
  const vis = el.querySelector(".vis") || el;
  const sr = el.querySelector(".sr-only");
  if (sr) sr.textContent = text;          // announced once, in full
  if (reduced){ vis.textContent = text; return; }
  el = vis;
  el.textContent = "";
  const caret = document.createElement("span");
  caret.className = "caret"; el.appendChild(caret);
  let i = 0;
  const id = setInterval(() => {
    caret.remove();
    el.textContent = text.slice(0, ++i);
    el.appendChild(caret);
    log.scrollTop = log.scrollHeight;
    if (i >= text.length){ clearInterval(id); caret.remove(); }
  }, 14);
}
form.onsubmit = e => { e.preventDefault(); ask(input.value); };

async function ask(question){
  question = (question || "").trim();
  if (!question || question.length > 500 || send.disabled) return;
  input.value = ""; send.disabled = true; chipBox.querySelectorAll("button").forEach(b=>b.disabled=true);
  add("q", question);
  const bubble = add("a", "thinking…");
  history.push({ role:"user", content: question });
  let answer;
  try { answer = await callModel(); } catch { answer = fallback(question); }
  history.push({ role:"assistant", content: answer });
  type(bubble, answer);
  appendCaseLinks(bubble, question);
  send.disabled = false; chipBox.querySelectorAll("button").forEach(b=>b.disabled=false); if(panel.classList.contains("open")) input.focus();
}
async function callModel(){
 const res=await fetch(CHAT_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history.slice(-8)}),signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw new Error("unavailable");
 const data=await res.json();const text=(data.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("\n").trim();
 if(!text)throw new Error("empty");return text;
}
function relatedCases(q){
 const s=q.toLowerCase();
 const direct=UGU_CASES.filter(c=>!["RISE / IdahoSTARS","Idaho CTE","SupplierMatch"].includes(c.title)&&c.keys.some(k=>s.includes(k)));
 if(direct.length) return direct.slice(0,2);
 if(/shipped|professional|enterprise|b2b|real product|work|projects|case stud|portfolio/.test(s))return UGU_CASES.filter(c=>c.title==="IDLA");
 if(/research|concept|academic|grad school/.test(s))return UGU_CASES.filter(c=>c.kind!=="professional").slice(0,3);
 return [];
}
function appendCaseLinks(bubble,q){
 const cases=relatedCases(q);
 if(!cases.length) return;
 const nav=document.createElement("nav");nav.className="ugu-case-links";nav.setAttribute("aria-label","Related case studies");
 cases.forEach(c=>{const a=document.createElement("a");a.href=c.href;a.textContent="Explore " + c.title + " ↗";nav.appendChild(a);});
 bubble.appendChild(nav);
}
function fallback(q){
 const s=q.toLowerCase(),has=(...k)=>k.some(w=>s.includes(w));
 const matched=UGU_CASES.find(c=>!["RISE / IdahoSTARS","Idaho CTE","SupplierMatch"].includes(c.title)&&c.keys.some(k=>s.includes(k)));
 if(has("hire","available","open to","looking","job","freelance","contact","email","reach"))
   return `Grace is open to UX/Product Design opportunities, including Austin-area and remote roles. To connect: ${PROFILE.email}. The subject is actually reachable, unlike my tennis ball.`;
 if(has("healthtech","health tech"))return "Grace brings patient care and health education experience to UX, with a focus on accessibility. Healthtech is a career direction, not a claim of shipped healthtech products.";
 if(has("career","non-linear","nonlinear","linear","healthcare","background","different","unique","stand out"))
   return "Grace started in healthcare, helping patients navigate real systems and barriers. Moving across cultures and industries brought a practical lens to product design. The route wasn't linear; the empathy and problem-solving were consistent. Read Grace's About page for the full story.";
 if(matched)return matched.title+": "+matched.summary+" Explore the linked case study for research, decisions, visuals and limitations.";
 if(has("accessibility","inclusive","wcag"))return UGU_CASES.find(c=>c.href==="case-accessibility.html").summary;
 if(has("work","project","ship","built","portfolio","case"))return "Start with IDLA for role-based education, or the accessibility audit for evidence-led evaluation. Use the case-study links below.";
 if(has("process","approach","how does","problem","design decision"))return "Grace starts by understanding the people, constraints and actual workflow. Then Grace maps the problem, explores trade-offs, prototypes, and iterates with feedback. The case studies show where that process changed a decision, not just the deliverables.";
 if(has("stack","tech","tools","code","figma","skill"))return "Grace works across Figma, user research, accessibility evaluation (WCAG), prototyping and developer handoff. Check the resume for the up-to-date tool list.";
 if(has("where","location","based","remote","timezone","from","born","city","cities"))return "Grace is based in Austin, Texas, and has lived across cultures and countries. That experience influences how Grace designs for people with different assumptions and needs.";
 if(has("bubu","sisi","ugu","generation","lineage","how do you know","predecessor"))return "Third-generation undercover pug. Bubu opened the file, Sisi continued it, and I guard the archive. The vacuum is my patrol vehicle.";
 if(has("vacuum","roomba","cone","why the robot","pug","dog"))return "The robot vacuum is my patrol vehicle; the cone is my uplink. Allegedly. For actual evidence, I recommend Grace's case studies.";
 return `That detail isn't verified in my case file. Try asking about a specific project, accessibility, or Grace's career journey. Or email ${PROFILE.email}. I don't invent intel.`;
}

/* ── a horizon draws under every section heading ── */
const rio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add("in"); rio.unobserve(e.target); }
}), { threshold:.6 });
document.querySelectorAll(".sec-head, .car-head").forEach((head, n) => {
  const eb = head.querySelector(".eyebrow");
  if (eb && !eb.dataset.sc){
    eb.dataset.sc = "1";
    eb.innerHTML = `<span class="sc">sc. ${String(n + 1).padStart(2, "0")}</span>${eb.textContent}`;
  }
  const r = document.createElement("div");
  r.className = "srule";
  head.after(r);
  rio.observe(r);
});

/* ── headings rise word by word ─────────────────── */
function splitWords(el){
  if (el.dataset.split) return;
  el.dataset.split = "1";
  const html = el.innerHTML;
  el.innerHTML = html.split(/(<[^>]+>)/).map(chunk =>
    chunk.startsWith("<") ? chunk
      : chunk.split(/(\s+)/).map(w => /\S/.test(w) ? `<span class="word">${w}</span>` : w).join("")
  ).join("");
}
const wio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  [...e.target.querySelectorAll(".word")].forEach((w, i) =>
    setTimeout(() => w.classList.add("in"), i * 72));
  wio.unobserve(e.target);
}), { threshold:.3 });
document.querySelectorAll(".h1,.h2").forEach(h => {
  if (reduced) return;
  splitWords(h);
  if (h.closest(".hero")){
    [...h.querySelectorAll(".word")].forEach((w,i) => setTimeout(() => w.classList.add("in"), 1150 + i*72));
  } else wio.observe(h);
});

/* ── pointer-tracked glow on controls ───────────── */
if (!reduced && matchMedia("(pointer:fine)").matches){
  document.querySelectorAll(".btn,.arrow").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (e.clientX - r.left) + "px");
      el.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });
}

/* ── ambient field: motes at dawn, pollen at dusk, fireflies at night ── */
(function ambient(){
  if (reduced) return;
  const cv = $("#dust"), ctx = cv.getContext("2d");
  let w, h;
  const P = [];
  function size(){
    w = cv.width = innerWidth * Math.min(devicePixelRatio,2);
    h = cv.height = innerHeight * Math.min(devicePixelRatio,2);
    cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
  }
  size(); addEventListener("resize", size);

  for (let i = 0; i < 118; i++) P.push({
    x: Math.random(), y: Math.random(),
    r: Math.random()*1.7 + .45,
    vy: -(Math.random()*.00024 + .00005),
    vx: (Math.random()-.5)*.00016,
    ph: Math.random()*6.28,
    sp: Math.random()*.02 + .006,
    sway: Math.random()*.0009 + .0003,
    fixed: Math.random() < .6          // stars hold still at night
  });

  const LOOK = {
    day:       { rgb:"150,170,200", base:.05, amp:.14, speed:.6,  sway:.5, stars:false },
    afternoon: { rgb:"255,196,160", base:.16, amp:.42, speed:.85, sway:1.3, stars:false },
    night:     { rgb:"255,226,150", base:.34, amp:.58, speed:1.1, sway:.7,  stars:true }
  };

  (function frame(t){
    const L = LOOK[DUST.mode] || LOOK.day;
    ctx.clearRect(0, 0, w, h);
    for (const p of P){
      const star = L.stars && p.fixed;
      if (!star){
        p.y += p.vy * L.speed;
        p.x += p.vx * L.speed + Math.sin(p.ph*.5) * p.sway * L.sway;
        if (p.y < -.02){ p.y = 1.02; p.x = Math.random(); }
        if (p.x < -.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -.02;
      }
      p.ph += p.sp * L.speed;
      const tw = (Math.sin(p.ph) + 1) / 2;
      const a = (L.base + tw * L.amp) * (star ? 1.35 : 1);
      ctx.beginPath();
      ctx.arc(p.x*w, p.y*h, p.r*devicePixelRatio*(star ? 1.15 : 1), 0, 6.284);
      ctx.fillStyle = `rgba(${star ? "255,255,255" : L.rgb},${a.toFixed(3)})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  })();
})();
