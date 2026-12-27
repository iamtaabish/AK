(() => {
  "use strict";
  document.documentElement.classList.add("js");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const S = window.SITE, COURSES = window.COURSES, CATS = window.CATEGORIES;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const wa = (text) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;

  /* ---------- icons ---------- */
  const IC = {
    live: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4M10 9l5 3-5 3z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/>',
    tool: '<path d="M14.500 6.500a4 4 0 0 0-5 5L3 18l3 3 6.500-6.500a4 4 0 0 0 5-5l-2.500 2.500-2.500-.5-.5-2.500z"/>',
    mentor: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6M17 6.500a3 3 0 0 1 0 5.500M21.500 20c0-2.500-1.500-4.500-3.500-5.500"/>',
    project: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h8"/>',
    cert: '<circle cx="12" cy="9" r="6"/><path d="M8.500 14l-1.500 7 5-3 5 3-1.500-7M12 6.500l.8 1.700 1.800.2-1.300 1.200.4 1.800-1.700-1-1.700 1 .4-1.800L9.400 8.400l1.800-.2z"/>',
    share: '<circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="6" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="M8.300 10.800l7.400-3.600M8.300 13.200l7.400 3.600"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.500l5 2.500-5 2.500z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.800"/><path d="M21 16l-5-5-8 8"/>',
    book: '<path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1zM21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/>',
    nib: '<path d="M12 3l5 8-5 10-5-10 5-8z"/><circle cx="12" cy="11" r="1.600"/><path d="M12 12.600V19"/>',
    box: '<path d="M12 3l9 4.500v9L12 21l-9-4.500v-9z"/><path d="M3 7.500l9 4.500 9-4.500M12 12v9"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  };
  const icon = (n) => `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg></span>`;

  /* ---------- WhatsApp links ---------- */
  $$("[data-wa]").forEach((a) => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- nav ---------- */
  const nav = $("#nav"), links = $("#links"), burger = $("#burger");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

  /* ---------- why ---------- */
  const WHY = [
    ["live", "Live online classes", "Learn in real time with your mentor and ask questions as you go."],
    ["globe", "Remote learning", "Join from anywhere in Pakistan or abroad. All you need is a device and internet."],
    ["tool", "Practical working", "Every lesson is hands-on: open the software and make something real."],
    ["mentor", "Mentor support", "Clear feedback from working designers and specialists."],
    ["project", "Project-based learning", "Guided assignments that grow into a portfolio you can show clients."],
    ["cert", "Certificate pathway", "Participants receive a certificate, depending on the course."],
  ];
  $("#whyGrid").innerHTML = WHY.map(([i, t, d], n) => `<article class="why rv" style="--rd:${n * 0.06}s">${icon(i)}<h3>${t}</h3><p>${d}</p></article>`).join("");
  $$(".why").forEach((c) => c.addEventListener("pointermove", (e) => { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }));

  /* ---------- course helpers ---------- */
  const byId = (id) => COURSES.find((c) => c.id === id);
  const statusBadge = (c) => c.status === "open" ? '<span class="b open">Admissions open</span>' : '<span class="b soon">Coming soon</span>';

  /* marquee of open batches */
  const openC = COURSES.filter((c) => c.status === "open" && c.poster);
  const posterHTML = openC.map((c) => `<a class="poster" data-id="${c.id}" tabindex="0" role="button" aria-label="${esc(c.title)}"><img src="${c.img}" alt="${esc(c.title)} poster" loading="lazy"><span>${esc(c.title)}</span></a>`).join("");
  $("#track").innerHTML = posterHTML + posterHTML;
  $("#track").addEventListener("click", (e) => { const p = e.target.closest(".poster"); if (p) openCourse(p.dataset.id); });
  $("#track").addEventListener("keydown", (e) => { if (e.key === "Enter") { const p = e.target.closest(".poster"); if (p) openCourse(p.dataset.id); } });

  /* ---------- course grid / filters ---------- */
  let cat = "all";
  const chips = $("#chips");
  chips.innerHTML = [["all", "All courses"], ...Object.entries(CATS)].map(([k, v]) => `<button class="chip-b ${k === "all" ? "on" : ""}" data-cat="${k}" role="tab">${v}</button>`).join("");
  chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setCat(b.dataset.cat); });
  function setCat(k) { cat = k; $$(".chip-b", chips).forEach((b) => b.classList.toggle("on", b.dataset.cat === k)); renderCourses(); }

  function courseCard(c, i) {
    return `<article class="course rv" style="--rd:${(i % 3) * 0.07}s" data-id="${c.id}" tabindex="0" role="button" aria-label="${esc(c.title)}, view details">
      <div class="c-media"><img src="${c.img}" alt="${c.poster ? esc(c.title) + " poster" : ""}" loading="lazy">
        <div class="c-badges">${statusBadge(c)}${c.badge ? `<span class="b hot">${esc(c.badge)}</span>` : ""}</div></div>
      <div class="c-body"><span class="c-cat">${CATS[c.cat]}</span><h3>${esc(c.title)}</h3>
        <div class="c-meta"><span>${esc(c.level)}</span><span>${esc(c.mode)}</span><span>Starts: ${esc(c.start)}</span></div>
        <div class="c-foot"><span class="fee">${esc(c.fee)}</span><span class="c-go">Details →</span></div></div></article>`;
  }
  function renderCourses() {
    const q = $("#q").value.trim().toLowerCase(), lv = $("#lvl").value, st = $("#stat").value;
    const list = COURSES.filter((c) => (cat === "all" || c.cat === cat) && (!st || c.status === st) && (!lv || c.level.toLowerCase().includes(lv.toLowerCase())) &&
      (!q || (c.title + " " + c.blurb + " " + CATS[c.cat]).toLowerCase().includes(q)));
    const grid = $("#courseGrid");
    grid.innerHTML = list.map(courseCard).join("");
    $("#empty").hidden = list.length > 0;
    reveal(grid);
  }
  ["input", "change"].forEach((ev) => { $("#q").addEventListener(ev, renderCourses); $("#lvl").addEventListener(ev, renderCourses); $("#stat").addEventListener(ev, renderCourses); });
  $("#clearF").addEventListener("click", (e) => { e.preventDefault(); $("#q").value = ""; $("#lvl").value = ""; $("#stat").value = ""; setCat("all"); });
  $("#courseGrid").addEventListener("click", (e) => { const c = e.target.closest(".course"); if (c) openCourse(c.dataset.id); });
  $("#courseGrid").addEventListener("keydown", (e) => { if (e.key === "Enter") { const c = e.target.closest(".course"); if (c) openCourse(c.dataset.id); } });
  $$("[data-cat]").forEach((a) => { if (a.tagName === "A") a.addEventListener("click", () => setCat(a.dataset.cat)); });

  /* register select */
  $("#regCourse").innerHTML = '<option value="">Choose a course…</option>' + COURSES.map((c) => `<option value="${c.id}">${esc(c.title)}${c.status === "soon" ? " (coming soon: waitlist)" : ""}</option>`).join("");

  /* ---------- modals ---------- */
  let lastFocus = null;
  const modal = $("#modal");
  function openModal(el) { lastFocus = document.activeElement; el.hidden = false; document.body.style.overflow = "hidden"; const x = $(".m-x", el); if (x) x.focus(); }
  function closeAll() { $$(".modal,.lightbox").forEach((m) => (m.hidden = true)); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus?.(); }
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
  [modal, $("#policy"), $("#lb")].forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) closeAll(); }));
  ["mClose", "pClose", "lbClose"].forEach((id) => $("#" + id).addEventListener("click", closeAll));

  function openCourse(id) {
    const c = byId(id); if (!c) return;
    const msg = c.status === "open"
      ? `Hello, I want to register for "${c.title}" (${c.start}). Please share the details.`
      : `Hello, I am interested in "${c.title}". Please let me know when the next batch starts.`;
    $("#mBody").innerHTML = `<div class="m-media"><img src="${c.img}" alt="${c.poster ? esc(c.title) + " poster" : ""}"></div>
      <div class="m-main"><div>${statusBadge(c)} ${c.badge ? `<span class="b hot">${esc(c.badge)}</span>` : ""}</div>
        <h2 id="mTitle">${esc(c.title)}</h2><p>${esc(c.blurb)}</p>
        <div class="m-facts"><div><small>Fee</small><b>${esc(c.fee)}</b></div><div><small>Start</small><b>${esc(c.start)}</b></div><div><small>Duration</small><b>${esc(c.duration)}</b></div><div><small>Class time</small><b>${esc(c.time)}</b></div><div><small>Mode</small><b>${esc(c.mode)}</b></div><div><small>Mentor</small><b>${esc(c.mentor)}</b></div></div>
        <h4>What you will learn</h4><ul class="outline">${c.outline.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
        ${c.sample ? '<p class="m-note">Course details are being finalised. Fee, dates and syllabus will be confirmed by the academy.</p>' : ""}
        <a class="btn btn-amber btn-lg" href="${wa(msg)}" target="_blank" rel="noopener">${c.status === "open" ? "Register for this batch" : "Ask about this course"}</a></div>`;
    openModal(modal);
  }

  /* ---------- mentors ---------- */
  $("#mentorGrid").innerHTML = window.MENTORS.map((m, i) => `<article class="mentor rv" style="--rd:${i * 0.07}s"><div class="m-img"><img src="${m.img}" alt="${m.sample && m.img.endsWith(".svg") ? "" : esc(m.name)}" ${m.crop ? `style="--w:${m.crop.split(",")[0]}%;--l:${m.crop.split(",")[1]}%;--t:${m.crop.split(",")[2]}%"` : ""} loading="lazy"></div>
    <div class="m-info"><h4>${esc(m.name)}</h4><p class="role">${esc(m.role)}</p><p>${esc(m.bio)}</p><div class="tags">${m.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>${m.courses ? `<p class="m-courses"><b>Teaches:</b> ${esc(m.courses)}</p>` : ""}</div></article>`).join("");

  /* ---------- work ---------- */
  const WC = [["all", "All"], ["courses", "Course posters"], ["offers", "Offers & services"], ["urdu", "Urdu designs"], ["banners", "Banners & brand"]];
  $("#wchips").innerHTML = WC.map(([k, v], i) => `<button class="chip-b ${i === 0 ? "on" : ""}" data-w="${k}">${v}</button>`).join("");
  let wcat = "all";
  function renderWork() {
    const list = window.WORK.filter((w) => wcat === "all" || w.cat === wcat);
    $("#workGrid").innerHTML = list.map((w, i) => `<figure class="w rv" data-i="${window.WORK.indexOf(w)}"><img src="${w.img}" alt="${esc(w.title)}" loading="lazy"><span>${esc(w.title)}</span></figure>`).join("");
    reveal($("#workGrid"));
  }
  $("#wchips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; wcat = b.dataset.w; $$("#wchips .chip-b").forEach((x) => x.classList.toggle("on", x === b)); renderWork(); });
  $("#workGrid").addEventListener("click", (e) => { const f = e.target.closest(".w"); if (!f) return; const w = window.WORK[+f.dataset.i]; $("#lbImg").src = w.img; $("#lbImg").alt = w.title; $("#lbCap").textContent = w.title; openModal($("#lb")); });

  /* ---------- services & order ---------- */
  $("#svcGrid").innerHTML = window.SERVICES.map((s, i) => `<article class="svc rv" style="--rd:${(i % 2) * 0.06}s">${icon(s.i)}<div><h4>${s.t}</h4><p>${s.d}</p></div></article>`).join("");
  $("#svcSel").innerHTML = window.SERVICES.map((s) => `<option>${s.t}</option>`).join("") + "<option>Other custom project</option>";

  const phoneOK = (v) => v.replace(/\D/g, "").length >= 10;
  function formHandler(form, errEl, build, rules) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form); let bad = null;
      $$("input,select,textarea", form).forEach((el) => el.classList.remove("invalid"));
      for (const [name, test, msg] of rules) {
        const v = (f.get(name) || "").toString().trim();
        if (!test(v, f)) { bad = bad || [name, msg]; form.elements[name].classList.add("invalid"); }
      }
      if (bad) { errEl.textContent = bad[1]; errEl.hidden = false; form.elements[bad[0]].focus(); return; }
      errEl.hidden = true;
      window.open(wa(build(f)), "_blank", "noopener");
      form.reset();
    });
  }
  const req = (n, m) => [n, (v) => v.length > 0, m];
  formHandler($("#orderForm"), $("#orderErr"), (f) =>
    `Hello AK Graphics, I would like to order a project.\nName: ${f.get("name")}\nWhatsApp: ${f.get("phone")}\nService: ${f.get("service")}\nDeadline: ${f.get("deadline") || "flexible"}\nDetails: ${f.get("msg")}`,
    [req("name", "Please enter your name."), ["phone", phoneOK, "Please enter a valid WhatsApp number."], req("msg", "Please describe your project.")]);
  formHandler($("#regForm"), $("#regErr"), (f) => {
    const c = byId(f.get("course"));
    return `Hello AK Graphics Designer Academy, I want to register.\nName: ${f.get("name")}\nWhatsApp: ${f.get("phone")}\nCity/Country: ${f.get("city")}\nEmail: ${f.get("email") || "-"}\nCourse: ${c.title} (${c.fee}, starts ${c.start})\nExperience: ${f.get("exp") || "-"}\nPlease share the next steps and payment details.`;
  }, [req("name", "Please enter your full name."), ["phone", phoneOK, "Please enter a valid WhatsApp number."], req("city", "Please enter your city and country."),
      ["email", (v) => !v || /^\S+@\S+\.\S+$/.test(v), "Please check your email address."], req("course", "Please choose a course."), ["agree", (v, f) => f.get("agree"), "Please accept the terms to continue."]]);
  formHandler($("#contactForm"), $("#contactErr"), (f) => `Hello, this is ${f.get("name")} (${f.get("contact")}).\n${f.get("msg")}`,
    [req("name", "Please enter your name."), req("contact", "Please enter your phone or email."), req("msg", "Please write a message.")]);

  /* ---------- FAQ ---------- */
  $("#faqList").innerHTML = window.FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

  /* ---------- policies (draft text) ---------- */
  const POL = {
    privacy: ["Privacy Policy", "We collect only the details you send us (name, WhatsApp number, city, course and project details) so we can reply and manage your admission or order. This website does not store form data; your message is sent through WhatsApp. We do not sell your information and we do not collect card or banking passwords. Payment receipts are used only to confirm your payment. Contact us to correct or remove your details. This is a draft policy pending academy approval."],
    terms: ["Terms & Conditions", "Course dates, fees and schedules are published on this website and confirmed on WhatsApp. A seat is confirmed after payment is verified by the academy. Class links are shared only with registered students and must not be shared. Certificates are issued according to each course's completion requirements. Project enquiries are requests for review, not confirmed quotes. This is a draft pending academy approval."],
    refund: ["Refund & Cancellation", "If a batch is cancelled by the academy, paid fees are refunded or moved to the next batch. Refund requests from students must be made on WhatsApp before the first class. Registration fees may be non-refundable once classes begin. Final rules will be confirmed by the academy. This is a draft pending academy approval."],
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-policy]"); if (!a) return; e.preventDefault();
    const [t, b] = POL[a.dataset.policy]; $("#pBody").innerHTML = `<h2 id="pTitle">${t}</h2><p>${b}</p>`; openModal($("#policy"));
  });

  /* ---------- reveal + counters ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return; en.target.classList.add("in"); io.unobserve(en.target);
    const n = $("[data-count]", en.target); if (n) count(n);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  function reveal(root = document) { $$(".rv", root).forEach((el) => (io ? io.observe(el) : el.classList.add("in"))); }
  function count(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1400;
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  /* ---------- hero parallax ---------- */
  const hero = $(".hero"), portrait = $("#portrait");
  if (matchMedia("(hover:hover) and (min-width:961px) and (prefers-reduced-motion:no-preference)").matches) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      portrait.style.transform = `perspective(1200px) rotateY(${-6 + x * 8}deg) rotateX(${2 - y * 6}deg)`;
      $(".o1").style.transform = `translate(${x * 60}px,${y * 40}px)`; $(".o2").style.transform = `translate(${x * -70}px,${y * -40}px)`;
    });
    hero.addEventListener("pointerleave", () => { portrait.style.transform = ""; $(".o1").style.transform = ""; $(".o2").style.transform = ""; });
  }

  window.openCourse = openCourse;
  renderCourses(); renderWork(); reveal();
})();
