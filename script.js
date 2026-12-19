(() => {
  "use strict";
  document.documentElement.classList.add("js");

  const CATEGORIES = {
    design: "Graphic Design",
    ai: "Artificial Intelligence",
    freelance: "Freelancing & Digital Skills",
    marketing: "Digital Marketing",
    web: "Web & Creative Development",
  };

  // Course data: edit fees, dates and seats here until the admin panel is connected.
  const COURSES = [
    { id: "canva", code: "Cv", title: "Canva Design Masterclass", cat: "design", free: true,
      desc: "Design social posts, flyers and presentations with Canva, from first click to a finished brand kit.",
      duration: "4 weeks", schedule: "Mon · Wed · Fri, 8–9 PM", mode: "Online", instructor: "Abdul Kareem",
      fee: 0, regFee: 500, certFee: 1000, start: "2027-01-05", seats: 40, filled: 31, status: "few",
      thumb: ["#00A9B5", "#5B2BC9"], icon: ["linear-gradient(135deg,#00C4CC,#7D2AE8)", "#fff"],
      outline: ["Canva interface, templates and brand kit", "Typography and colour basics", "Social media posts and stories", "Flyers, posters and presentations", "Final project: a complete brand kit"] },
    { id: "photoshop", code: "Ps", title: "Adobe Photoshop", cat: "design", free: false,
      desc: "Photo editing, manipulation and social media creatives with industry-standard Photoshop workflows.",
      duration: "8 weeks", schedule: "Tue · Thu · Sat, 7–9 PM", mode: "Online + Lahore", instructor: "Abdul Kareem",
      fee: 12000, regFee: 1000, certFee: 0, start: "2027-01-12", seats: 30, filled: 14, status: "open",
      thumb: ["#0A2A4A", "#1764C0"], icon: ["#001E36", "#31A8FF"],
      outline: ["Workspace, layers and selections", "Retouching and colour correction", "Masks, blend modes and compositing", "Text effects and mockups", "Social media and ad creatives", "Final project: campaign set of 6 designs"] },
    { id: "illustrator", code: "Ai", title: "Illustrator & Logo Design", cat: "design", free: false,
      desc: "Vector design and logo construction in Adobe Illustrator, from sketch to final brand mark.",
      duration: "8 weeks", schedule: "Mon · Wed, 7–9 PM", mode: "Online", instructor: "Abdul Kareem",
      fee: 15000, regFee: 1000, certFee: 0, start: "2027-01-19", seats: 25, filled: 9, status: "open",
      thumb: ["#4A1D00", "#D96B00"], icon: ["#330000", "#FF9A00"],
      outline: ["Pen tool and shape builder", "Logo types and concept sketching", "Grids, golden ratio and construction", "Colour, type and logo variations", "Presenting logos to clients", "Final project: logo for a real brief"] },
    { id: "branding", code: "Br", title: "Branding & Identity", cat: "design", free: false,
      desc: "Build complete identities: logo, colour, type, stationery and brand guidelines.",
      duration: "6 weeks", schedule: "Sat · Sun, 4–6 PM", mode: "Lahore campus", instructor: "Abdul Kareem",
      fee: 14000, regFee: 1000, certFee: 0, start: "2027-02-06", seats: 20, filled: 0, status: "soon",
      thumb: ["#0B2366", "#2F86FF"], icon: ["#fff", "#0B2366"],
      outline: ["Brand strategy and audience", "Logo system and variations", "Colour palette and typography", "Business cards and stationery", "Brand guideline document"] },
    { id: "ai-fund", code: "Pe", title: "AI Fundamentals & Prompt Engineering", cat: "ai", free: true,
      desc: "Understand how AI tools work and write prompts that get useful results for study and work.",
      duration: "3 weeks", schedule: "Tue · Thu, 8–9 PM", mode: "Online", instructor: "AI course mentor",
      fee: 0, regFee: 0, certFee: 800, start: "2026-12-15", seats: 60, filled: 22, status: "open",
      thumb: ["#10204A", "#4B3FD1"], icon: ["#0D0D0D", "#9BE7C4"],
      outline: ["What AI can and cannot do", "Prompt structure: role, task, context, format", "AI for writing, research and study", "AI for designers: ideas and copy", "Final task: prompt library"] },
    { id: "ai-gen", code: "Gv", title: "AI Image & Video Generation", cat: "ai", free: false,
      desc: "Create images, product shots and short videos with modern AI generators, and edit them for clients.",
      duration: "4 weeks", schedule: "Mon · Wed, 9–10:30 PM", mode: "Online", instructor: "AI course mentor",
      fee: 8000, regFee: 500, certFee: 0, start: "2027-01-08", seats: 35, filled: 30, status: "few",
      thumb: ["#2B1B5A", "#C2417A"], icon: ["#1A0F33", "#FFB36B"],
      outline: ["Image generators and styles", "Consistent characters and products", "AI video and motion tools", "AI avatars and voice", "Final project: short promo video"] },
    { id: "freelance", code: "Fr", title: "Freelancing on Fiverr & Upwork", cat: "freelance", free: false,
      desc: "Set up profiles, write gigs and proposals, and handle clients professionally from your first order.",
      duration: "4 weeks", schedule: "Sun, 5–7 PM", mode: "Online", instructor: "Abdul Kareem",
      fee: 6000, regFee: 500, certFee: 0, start: "2026-12-20", seats: 50, filled: 18, status: "open",
      thumb: ["#0D5132", "#1DBF73"], icon: ["#fff", "#14A800"],
      outline: ["Choosing a niche and services", "Fiverr gig and Upwork profile setup", "Portfolio and personal branding", "Proposals and client communication", "Payments, reviews and growth"] },
    { id: "smm", code: "Sm", title: "Social Media Marketing", cat: "marketing", free: false,
      desc: "Plan content, design posts, run ads and grow pages for small businesses.",
      duration: "6 weeks", schedule: "Tue · Thu, 6–8 PM", mode: "Online + Lahore", instructor: "Guest trainer",
      fee: 10000, regFee: 1000, certFee: 0, start: "2027-01-26", seats: 30, filled: 6, status: "open",
      thumb: ["#5A1240", "#E1306C"], icon: ["linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)", "#fff"],
      outline: ["Marketing fundamentals", "Content calendars and creation", "Designing posts and reels", "Meta ads basics", "Managing a client page"] },
    { id: "figma", code: "Fg", title: "UI/UX Design with Figma", cat: "web", free: false,
      desc: "Design websites and app screens in Figma, with UX basics, components and prototypes.",
      duration: "8 weeks", schedule: "Mon · Wed · Fri, 7–8:30 PM", mode: "Online", instructor: "Academy mentor",
      fee: 14000, regFee: 1000, certFee: 0, start: "2027-02-01", seats: 25, filled: 0, status: "soon",
      thumb: ["#1E1E1E", "#7B3FE4"], icon: ["#1E1E1E", "#A259FF"],
      outline: ["UX basics and user flows", "Figma frames, auto layout and components", "Website landing page design", "Mobile app screens", "Prototyping and handoff", "Final project: website redesign"] },
  ];

  const WORKSHOPS = [
    { title: "Free Workshop: Logo Design in 90 Minutes", date: "2026-12-13", sub: "Sunday · 6 PM · Online on Google Meet", ws: true },
    { title: "Workshop: AI Tools Every Designer Should Know", date: "2026-12-27", sub: "Sunday · 5 PM · Lahore campus + Online", ws: true },
  ];

  // Demo certificate records until the database is connected.
  const CERTS = {
    "AKG-2026-0142": { name: "Muhammad Ali", course: "Canva Design Masterclass", issued: "2026-09-30" },
    "AKG-2026-0187": { name: "Fatima Noor", course: "Adobe Photoshop", issued: "2026-10-25" },
  };

  const STATUS = { open: "Admissions open", few: "Few seats left", soon: "Coming soon" };
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rs = (n) => "Rs " + n.toLocaleString("en-PK");
  const fmtDate = (iso, opts = { day: "numeric", month: "short", year: "numeric" }) =>
    new Date(iso + "T00:00:00").toLocaleDateString("en-GB", opts);


  /* Motion helpers. Everything is skipped when the visitor prefers reduced motion. */
  const REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let io = null;
  if ("IntersectionObserver" in window && !REDUCE) {
    io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target; io.unobserve(el);
        el.classList.add("in", "seen");
        // once shown, hand the element back to its normal styles so hover effects stay snappy
        setTimeout(() => { el.classList.remove("rv", "rv-left", "rv-right", "rv-zoom", "in"); el.style.removeProperty("--d"); }, 1700);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -4% 0px" });
  }
  const reveal = (els, variant, cols) => {
    if (!io) return;
    [...els].forEach((el, i) => {
      if (el.classList.contains("rv")) return;
      el.classList.add("rv"); if (variant) el.classList.add("rv-" + variant);
      el.style.setProperty("--d", ((cols ? i % cols : Math.min(i, 5)) * 0.09).toFixed(2) + "s");
      io.observe(el);
    });
  };
  const confetti = (el) => {
    if (REDUCE || !el) return;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = Math.min(Math.max(r.top + r.height / 3, 80), innerHeight - 80);
    const colors = ["#F5A623", "#2F86FF", "#1764C0", "#22C55E", "#ffffff", "#E8392A"];
    const box = document.createElement("div"); box.className = "confetti"; box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 46; i++) {
      const c = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 200;
      c.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]};--tx:${(Math.cos(a) * d).toFixed(0)}px;--ty:${(Math.sin(a) * d - 90).toFixed(0)}px;--r:${(Math.random() * 720 - 360).toFixed(0)}deg;animation-delay:${(Math.random() * 0.12).toFixed(2)}s`;
      box.appendChild(c);
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 2000);
  };

  /* Nav */
  const menu = $("#menu"), links = $("#links"), nav = $(".nav");
  menu.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  });
  const sections = $$("main section[id]");
  const navLinks = $$('.links > a[href^="#"]:not(.btn), .links > .dd > a[href^="#"]');
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 8);
    if (window.scrollY < 300) navLinks.forEach((a) => a.classList.remove("active"));
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  /* Courses */
  let catFilter = "all", priceFilter = "all";
  const tabs = $("#tabs");
  const tabDefs = [["all", "All courses"], ...Object.entries(CATEGORIES)];
  tabs.innerHTML = tabDefs.map(([k, label]) => {
    const n = k === "all" ? COURSES.length : COURSES.filter((c) => c.cat === k).length;
    return `<button class="tab${k === "all" ? " active" : ""}" data-cat="${k}" aria-pressed="${k === "all"}">${esc(label)} <span class="count">${n}</span></button>`;
  }).join("");

  const courseCard = (c) => {
    const left = c.seats - c.filled;
    const pct = Math.round((c.filled / c.seats) * 100);
    const feeParts = [];
    if (c.regFee) feeParts.push(`Registration ${rs(c.regFee)}`);
    if (c.certFee) feeParts.push(`Certificate ${rs(c.certFee)}`);
    if (!c.free && !c.certFee) feeParts.push("Certificate included");
    return `
    <article class="course" data-cat="${c.cat}" data-free="${c.free}">
      <div class="thumb" style="background:linear-gradient(135deg,${c.thumb[0]},${c.thumb[1]})">
        <span class="cat">${esc(CATEGORIES[c.cat])}</span>
        <div class="badges">${c.free ? '<span class="badge free">Free Course</span>' : '<span class="badge">Paid</span>'}<span class="badge">${esc(c.mode)}</span></div>
        <span class="code" style="background:${c.icon[0]};color:${c.icon[1]}">${esc(c.code)}</span>
      </div>
      <div class="course-body">
        <h3>${esc(c.title)}</h3>
        <p class="desc">${esc(c.desc)}</p>
        <dl class="meta">
          <div><dt>Duration</dt><dd>${esc(c.duration)}</dd></div>
          <div><dt>Starts</dt><dd>${fmtDate(c.start)}</dd></div>
          <div><dt>Schedule</dt><dd>${esc(c.schedule)}</dd></div>
          <div><dt>Mentor</dt><dd>${esc(c.instructor)}</dd></div>
        </dl>
        <div class="fees">
          <div class="price">${c.free ? "Free" : rs(c.fee)} ${c.free ? "<small>no tuition</small>" : "<small>course fee</small>"}</div>
          <div class="fee-sub">${feeParts.map(esc).join("<br>")}</div>
        </div>
        <div class="seats">
          <div class="seats-row"><span class="status ${c.status}">${STATUS[c.status]}</span><span>${c.status === "soon" ? c.seats + " seats" : left + " of " + c.seats + " seats left"}</span></div>
          <div class="bar"><i style="width:${pct}%"></i></div>
        </div>
        <details class="outline"><summary>Course outline</summary><ol>${c.outline.map((o) => `<li>${esc(o)}</li>`).join("")}</ol></details>
        <div class="course-actions"><a href="#register" class="btn btn-primary btn-block" data-register="${c.id}">Register Now</a></div>
      </div>
    </article>`;
  };

  const renderCourses = () => {
    const list = COURSES.filter((c) =>
      (catFilter === "all" || c.cat === catFilter) &&
      (priceFilter === "all" || (priceFilter === "free") === c.free));
    $("#courseGrid").innerHTML = list.map(courseCard).join("");
    reveal($$("#courseGrid .course"), "", 3);
    $("#courseEmpty").hidden = list.length > 0;
  };
  renderCourses();

  tabs.addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    catFilter = b.dataset.cat;
    $$(".tab", tabs).forEach((t) => { t.classList.toggle("active", t === b); t.setAttribute("aria-pressed", String(t === b)); });
    renderCourses();
  });
  $$(".pt").forEach((b) => b.addEventListener("click", () => {
    priceFilter = b.dataset.price;
    $$(".pt").forEach((t) => { t.classList.toggle("active", t === b); t.setAttribute("aria-pressed", String(t === b)); });
    renderCourses();
  }));

  /* Courses dropdown in the nav: jump to the course list with that category selected */
  document.addEventListener("click", (e) => {
    const l = e.target.closest("[data-cat-link]"); if (!l) return;
    const t = $(`.tab[data-cat="${l.dataset.catLink}"]`, tabs); if (t) t.click();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  });

  /* Quick course finder */
  const finderSel = $("#finderSel"), finderOut = $("#finderOut");
  finderSel.innerHTML += Object.entries(CATEGORIES).map(([k, label]) => {
    const opts = COURSES.filter((c) => c.cat === k).map((c) => `<option value="${c.id}">${esc(c.title)}${c.free ? " (Free)" : ""}</option>`).join("");
    return opts ? `<optgroup label="${esc(label)}">${opts}</optgroup>` : "";
  }).join("");
  finderSel.addEventListener("change", () => {
    const c = COURSES.find((x) => x.id === finderSel.value);
    if (!c) {
      finderOut.classList.remove("has");
      finderOut.innerHTML = '<p class="finder-empty">Details for the course you choose will appear here.</p>';
      return;
    }
    finderOut.classList.add("has");
    finderOut.innerHTML = `
      <div class="f-top">
        <span class="f-code" style="background:${c.icon[0]};color:${c.icon[1]}">${esc(c.code)}</span>
        <div><h3>${esc(c.title)}</h3><p>${esc(CATEGORIES[c.cat])} · ${esc(c.mode)}</p></div>
      </div>
      <dl class="f-meta">
        <div><dt>Fee</dt><dd>${c.free ? "Free" : rs(c.fee)}</dd></div>
        <div><dt>Duration</dt><dd>${esc(c.duration)}</dd></div>
        <div><dt>Starts</dt><dd>${fmtDate(c.start)}</dd></div>
      </dl>
      <a href="#register" class="btn btn-primary btn-block" data-register="${c.id}">Register for this course →</a>`;
  });

  /* Batches */
  const batches = [
    ...COURSES.map((c) => ({ title: `${c.title}`, date: c.start, sub: `${c.schedule} · ${c.mode} · ${c.duration}`, status: c.status, id: c.id, free: c.free })),
    ...WORKSHOPS,
  ].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 7);
  $("#batchList").innerHTML = batches.map((b) => {
    const d = new Date(b.date + "T00:00:00");
    const pill = b.ws ? '<span class="pill ws">Workshop</span>' : `<span class="pill ${b.status}">${STATUS[b.status]}</span>`;
    const cta = b.ws
      ? '<a class="btn btn-ghost" href="https://wa.me/923164252822" target="_blank" rel="noopener">Reserve seat</a>'
      : `<a class="btn btn-ghost" href="#register" data-register="${b.id}">Register</a>`;
    return `<li class="batch${b.ws ? " workshop" : ""}">
      <div class="date"><b>${d.getDate()}</b><span>${d.toLocaleDateString("en-GB", { month: "short" })} ${String(d.getFullYear()).slice(2)}</span></div>
      <div><h3>${esc(b.title)}${b.free ? ' <span class="pill open" style="vertical-align:middle;margin-left:6px">Free</span>' : ""}</h3><p class="sub">${esc(b.sub)}</p></div>
      ${pill}${cta}
    </li>`;
  }).join("");
  reveal($$("#batchList .batch"), "");

  /* Registration */
  const form = $("#regForm"), courseSel = $("#course"), batchSel = $("#batch");
  courseSel.innerHTML += Object.entries(CATEGORIES).map(([k, label]) => {
    const opts = COURSES.filter((c) => c.cat === k).map((c) => `<option value="${c.id}">${esc(c.title)}${c.free ? " (Free)" : ""}</option>`).join("");
    return opts ? `<optgroup label="${esc(label)}">${opts}</optgroup>` : "";
  }).join("");

  const updateCourse = () => {
    const c = COURSES.find((x) => x.id === courseSel.value);
    const feeLine = $("#feeLine"), payFields = $("#payFields"), payBox = $("#payBox");
    if (!c) {
      batchSel.innerHTML = '<option value="">Choose a course first</option>'; batchSel.disabled = true;
      feeLine.hidden = payFields.hidden = payBox.hidden = true; return;
    }
    const next = new Date(c.start + "T00:00:00"); next.setMonth(next.getMonth() + 2);
    const nextIso = next.toISOString().slice(0, 10);
    batchSel.disabled = false;
    batchSel.innerHTML = `<option value="${c.start}">Starts ${fmtDate(c.start)} · ${esc(c.mode)}</option><option value="${nextIso}">Next batch · ${fmtDate(nextIso, { month: "long", year: "numeric" })}</option>`;
    const parts = [`<span>Course fee: <b>${c.free ? "Free" : rs(c.fee)}</b></span>`];
    if (c.regFee) parts.push(`<span>Registration: <b>${rs(c.regFee)}</b></span>`);
    if (c.certFee) parts.push(`<span>Certificate: <b>${rs(c.certFee)}</b></span>`);
    feeLine.innerHTML = parts.join(""); feeLine.hidden = false;
    const payable = !c.free || c.regFee > 0;
    payFields.hidden = !payable; payBox.hidden = !payable;
  };
  courseSel.addEventListener("change", updateCourse);

  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-register]"); if (!a) return;
    courseSel.value = a.dataset.register; updateCourse();
  });

  const rules = {
    fullName: (v) => v.trim().length >= 3 || "Enter your full name.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email address, like name@gmail.com.",
    whatsapp: (v) => /^\+?[0-9\s-]{10,16}$/.test(v.trim()) || "Enter your WhatsApp number with country code, like +92 316 4252822.",
    city: (v) => v.trim().length >= 2 || "Enter your city.",
    country: (v) => v.trim().length >= 2 || "Enter your country.",
    qualification: (v) => !!v || "Select your qualification.",
    course: (v) => !!v || "Choose a course.",
    batch: (v) => !!v || "Choose a batch.",
  };

  const makeRef = () => {
    const y = new Date().getFullYear();
    const n = new Uint32Array(1); crypto.getRandomValues(n);
    return `AKGDA-${y}-${String(n[0] % 100000).padStart(5, "0")}`;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form.website.value) return;
    const errs = [];
    $$(".invalid", form).forEach((el) => el.classList.remove("invalid"));
    for (const [name, check] of Object.entries(rules)) {
      const el = form.elements[name]; const r = check(el.value);
      if (r !== true) { el.classList.add("invalid"); errs.push(r); }
    }
    if (!$("#payFields").hidden && !form.payStatus.value) { form.payStatus.classList.add("invalid"); errs.push("Select your payment status."); }
    if (form.payStatus.value === "Paid" && !form.payShot.files.length) { form.payShot.classList.add("invalid"); errs.push("Upload your payment screenshot."); }
    if (!$("#agree").checked) errs.push("Please accept the Terms & Conditions.");
    const errEl = $("#regError");
    if (errs.length) {
      errEl.textContent = errs[0] + (errs.length > 1 ? ` (${errs.length - 1} more field${errs.length > 2 ? "s" : ""} to fix)` : "");
      errEl.hidden = false;
      const first = $(".invalid", form); if (first) first.focus();
      return;
    }
    errEl.hidden = true;
    const c = COURSES.find((x) => x.id === courseSel.value);
    const ref = makeRef();
    $("#refNo").textContent = ref;
    $("#refMsg").textContent = `Thank you, ${form.fullName.value.trim().split(" ")[0]}. Your registration for ${c.title} is with our admissions team. We will contact you on WhatsApp at ${form.whatsapp.value.trim()} with class details. Keep this reference number for any query.`;
    form.hidden = true; $("#regSuccess").hidden = false; confetti($("#regSuccess .tick"));
    $("#register").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#regAgain").addEventListener("click", () => {
    form.reset(); updateCourse(); form.hidden = false; $("#regSuccess").hidden = true; $("#fullName").focus();
  });
  form.addEventListener("input", (e) => e.target.classList.remove("invalid"));

  /* Certificate verification */
  const vForm = $("#verifyForm"), certId = $("#certId"), certResult = $("#certResult"), certError = $("#certError");
  vForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = certId.value.trim().toUpperCase();
    certResult.hidden = true;
    if (!/^AKG-\d{4}-\d{4}$/.test(id)) {
      certError.textContent = "Certificate IDs look like AKG-2026-0142. Check the ID printed on the certificate.";
      certError.hidden = false; certId.classList.add("invalid"); return;
    }
    certError.hidden = true; certId.classList.remove("invalid");
    const rec = CERTS[id];
    certResult.className = "cert-result " + (rec ? "ok" : "no");
    certResult.innerHTML = rec
      ? `<div class="cert-status">✓ Verified certificate</div>
         <dl><dt>Student</dt><dd>${esc(rec.name)}</dd><dt>Course</dt><dd>${esc(rec.course)}</dd>
         <dt>Certificate ID</dt><dd class="mono">${esc(id)}</dd><dt>Issued</dt><dd>${fmtDate(rec.issued, { day: "numeric", month: "long", year: "numeric" })}</dd>
         <dt>Status</dt><dd>Valid · issued by AK Graphics Designer Academy</dd></dl>`
      : `<div class="cert-status">✕ No certificate found</div>
         <p>There is no certificate with ID <b class="mono">${esc(id)}</b> in our records. If you think this is a mistake, message the academy on WhatsApp at +92 316 4252822.</p>`;
    certResult.hidden = false;
    if (rec) confetti(certResult);
  });
  $("#demoId").addEventListener("click", () => { certId.value = "AKG-2026-0142"; vForm.requestSubmit(); });

  /* Contact */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget; const err = $("#contactError");
    const fields = ["cName", "cEmail", "cMsg"].map((id) => $("#" + id));
    const empty = fields.filter((el) => !el.value.trim());
    fields.forEach((el) => el.classList.toggle("invalid", empty.includes(el)));
    if (empty.length) { err.textContent = "Please fill in your name, contact and message."; err.hidden = false; empty[0].focus(); return; }
    err.hidden = true; f.reset(); $("#contactSent").hidden = false;
  });

  /* Gallery lightbox */
  const lb = $("#lightbox"), lbBody = $("#lbBody"), lbCap = $("#lbCap");
  $("#gallery").addEventListener("click", (e) => {
    const g = e.target.closest(".g"); if (!g) return;
    const media = g.querySelector("img, .art").cloneNode(true);
    lbBody.replaceChildren(media);
    lbCap.innerHTML = `${esc(g.dataset.title)}<small>${esc(g.dataset.cat)}</small>`;
    if (typeof lb.showModal === "function") lb.showModal();
  });
  $("#lbClose").addEventListener("click", () => lb.close());
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Motion: static reveals, counters, pointer effects, decorations ---------- */
  const group = (sel, variant, cols) => reveal($$(sel), variant, cols);
  group(".section > .wrap > .eyebrow, .section > .wrap > h2, .section > .wrap > .body, .sec-head, .center-head, .finder-grid > div:first-child", "");
  group(".finder-card", "right");
  group(".get-steps li", "", 3);
  group(".about-grid > div:first-child > *", "");
  group(".mv-card", "right");
  group(".method-title, .steps li", "", 3);
  group(".catalogue, .tabs", "");
  group(".why-grid article", "", 3);
  group(".founder-photo", "left");
  group(".founder-copy > *", "");
  group(".team-grid article", "", 4);
  group(".g", "zoom", 4);
  group(".quotes figure", "", 3);
  group(".verify-grid > div:first-child > *", "");
  group(".verify-card, .reg-card, .contact-card", "zoom");
  group(".reg-side > *, .contact-grid > div:first-child > *, .faq-wrap > div:first-child > *", "");
  group(".faq details", "");
  group(".cta-inner > *", "");
  group(".foot-grid > *", "", 4);

  // count-up numbers in the stats card
  const statsEl = $(".stats");
  if (io && statsEl) {
    const nums = $$("dt", statsEl).map((dt) => {
      const m = dt.textContent.trim().match(/^(\d+)(.*)$/);
      if (!m) return null;
      dt.textContent = "0" + m[2];
      return { dt, to: +m[1], tail: m[2] };
    }).filter(Boolean);
    const so = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return; so.disconnect();
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        nums.forEach((n) => { n.dt.textContent = Math.round(n.to * e) + n.tail; });
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    so.observe(statsEl);
    reveal($$(".stats > div"), "zoom", 4);
  }

  // scroll progress bar
  const bar = $("#progress");
  let ticking = false;
  const onProg = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onProg); } }, { passive: true });
  onProg();

  // sparkles in the hero
  const sp = $("#sparkles");
  if (sp && !REDUCE) {
    const n = innerWidth < 640 ? 12 : 24;
    for (let i = 0; i < n; i++) {
      const el = document.createElement("i");
      el.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;--s:${(6 + Math.random() * 12).toFixed(0)}px;--t:${(2.6 + Math.random() * 3).toFixed(1)}s;--dl:${(Math.random() * 4).toFixed(1)}s`;
      sp.appendChild(el);
    }
  }

  // pointer effects: hero spotlight, card spotlight and tilt (mouse only)
  if (FINE && !REDUCE) {
    const hero = $(".hero");
    let raf = 0, last = null;
    const tiltSel = ".course, .why-grid article, .get-steps li, .mv-card, .finder-card";
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (hero && e.target.closest && e.target.closest(".hero")) {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty("--mx", (e.clientX - r.left) + "px"); hero.style.setProperty("--my", (e.clientY - r.top) + "px");
        }
        const card = e.target.closest ? e.target.closest(tiltSel) : null;
        if (last && last !== card) { last.style.removeProperty("--rx"); last.style.removeProperty("--ry"); }
        last = card;
        if (!card) return;
        const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (e.clientX - r.left) + "px"); card.style.setProperty("--my", (e.clientY - r.top) + "px");
        if (card.matches(".course, .why-grid article")) {
          card.style.setProperty("--ry", ((px - 0.5) * 7).toFixed(2) + "deg");
          card.style.setProperty("--rx", ((0.5 - py) * 7).toFixed(2) + "deg");
        }
      });
    }, { passive: true });
  }

  // mobile bottom bar: appears after the hero, hides while the form is on screen
  const mbar = $("#mbar"), regSec = $("#register");
  if (mbar && regSec && "IntersectionObserver" in window) {
    let regVisible = false;
    const upd = () => mbar.classList.toggle("show", scrollY > 520 && !regVisible);
    new IntersectionObserver((en) => { regVisible = en[0].isIntersecting; upd(); }).observe(regSec);
    window.addEventListener("scroll", upd, { passive: true });
  }

  // short logo splash on the first visit of a session
  let seenSplash = false;
  try { seenSplash = sessionStorage.getItem("akSplash") === "1"; sessionStorage.setItem("akSplash", "1"); } catch (_) {}
  if (!REDUCE && !seenSplash) {
    const root = document.documentElement; root.classList.add("splash-on"); root.classList.remove("splash-pre");
    const sp2 = document.createElement("div"); sp2.className = "splash"; sp2.setAttribute("aria-hidden", "true");
    sp2.innerHTML = '<div class="splash-logo"><img src="assets/logo.jpg" alt="" width="132" height="132"></div><div class="splash-bar"><i></i></div>';
    document.body.appendChild(sp2);
    let gone = false;
    const done = () => { if (gone) return; gone = true; sp2.classList.add("out"); setTimeout(() => sp2.remove(), 700); };
    window.addEventListener("load", () => setTimeout(done, 750));
    setTimeout(done, 2600);
  }
})();
