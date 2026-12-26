/* Gamified touches: XP bar + levels, quest picker, confetti, card tilt. Pure front-end, nothing is stored. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* ---------- confetti ---------- */
  const cv = document.createElement("canvas"); cv.className = "confetti"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
  const cx = cv.getContext("2d"); let parts = [], raf = 0;
  const COL = ["#B6F23A", "#FF4D8D", "#9B6BFF", "#2EE6C5", "#FFD84D", "#fff"];
  function fit() { cv.width = innerWidth; cv.height = innerHeight; }
  addEventListener("resize", fit); fit();
  function confetti(x = innerWidth / 2, y = innerHeight * 0.4, n = 90) {
    if (reduce) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, g: 0.22, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: COL[(Math.random() * COL.length) | 0], life: 110 + Math.random() * 40 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter((p) => p.life-- > 0 && p.y < cv.height + 20);
    for (const p of parts) {
      p.vy += p.g; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, p.life / 40); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.6); cx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) cx.clearRect(0, 0, cv.width, cv.height);
  }

  /* ---------- scroll progress ---------- */
  const bar = document.createElement("div"); bar.className = "xp-top"; bar.innerHTML = "<i></i>"; document.body.appendChild(bar);
  const barI = $("i", bar);

  /* ---------- XP + levels ---------- */
  const LV = [["Newbie", 0], ["Explorer", 40], ["Creator", 100], ["Pro", 170], ["Legend", 250]];
  let xp = 0; const done = new Set();
  const hud = document.createElement("div"); hud.className = "xp-hud"; hud.setAttribute("aria-live", "polite");
  hud.innerHTML = '<div class="xp-badge" id="xpLv">1</div><div class="xp-body"><b id="xpName">Newbie</b><div class="xp-track"><i id="xpFill"></i></div></div><span class="xp-n" id="xpN">0 XP</span>';
  document.body.appendChild(hud);
  const toast = document.createElement("div"); toast.className = "toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast);
  let tt = 0;
  function say(html, ms = 3600) { toast.innerHTML = html; toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("on"), ms); }
  function lvl() { let i = 0; LV.forEach(([, t], k) => { if (xp >= t) i = k; }); return i; }
  function paint(prev) {
    const i = lvl(), next = LV[i + 1], base = LV[i][1];
    $("#xpLv").textContent = i + 1; $("#xpName").textContent = LV[i][0]; $("#xpN").textContent = xp + " XP";
    $("#xpFill").style.width = (next ? ((xp - base) / (next[1] - base)) * 100 : 100) + "%";
    if (prev !== undefined && i > prev) {
      hud.classList.remove("pop"); void hud.offsetWidth; hud.classList.add("pop");
      confetti(innerWidth < 700 ? innerWidth / 2 : 120, innerHeight - 60, 80);
      if (i === LV.length - 1) say('<b>🏆 Legend unlocked!</b> You explored the whole academy. <a href="#register">Reserve your seat →</a>', 6000);
      else say(`<b>Level up!</b> You are now <b>${LV[i][0]}</b>`);
    }
  }
  function gain(key, n, label) {
    if (done.has(key)) return; done.add(key);
    const prev = lvl(); xp += n; paint(prev);
    hud.classList.add("tick"); setTimeout(() => hud.classList.remove("tick"), 500);
    if (label && lvl() === prev) say(`<b>+${n} XP</b> ${label}`, 1800);
  }
  paint();

  /* sections discovered */
  const secs = $$("main section[id]"), seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) gain("s:" + e.target.id, 10); }), { threshold: 0.35 });
  secs.forEach((s) => seen.observe(s));

  addEventListener("scroll", () => {
    const m = document.documentElement.scrollHeight - innerHeight;
    barI.style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`;
    hud.classList.toggle("show", scrollY > 500);
  }, { passive: true });

  /* actions */
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".course,.poster"); if (c && c.dataset.id) gain("c:" + c.dataset.id, 15, "course explored");
    if (e.target.closest(".chip-b")) gain("chip", 5, "filter used");
    if (e.target.closest(".w")) gain("lb:" + (e.target.closest(".w").dataset.i || Math.random()), 5);
    if (e.target.closest("#faqList summary")) gain("faq", 10, "good question");
  });
  $$("form").forEach((f) => f.addEventListener("submit", () => setTimeout(() => {
    const err = $(".err,[id$=Err]", f);
    if (err && err.textContent.trim()) return;
    confetti(innerWidth / 2, innerHeight * 0.55, 140); gain("form:" + f.id, 30, "message ready on WhatsApp");
  }, 80)));

  /* ---------- quest picker ---------- */
  const Q = [
    ["🎨", "Design posters & logos", "photoshop-illustrator", "Perfect for a future graphic designer."],
    ["🤖", "Use AI to work faster", "claude-ai", "The fastest way to level up with AI tools."],
    ["💸", "Earn online", "ebay", "Learn to turn skills into income."],
    ["🌐", "Build websites with AI", "ai-web", "Make real websites without heavy coding."],
    ["🪔", "Design in Urdu", "photoshop-urdu", "Learn Photoshop step by step in Urdu."],
    ["🎬", "Edit videos & reels", "video-editing", "Coming soon. Register your interest."],
  ];
  const fin = $("#courses .finder");
  if (fin && window.COURSES) {
    const q = document.createElement("div"); q.className = "quest";
    q.innerHTML = '<div class="quest-h"><span class="q-tag">Pick your quest</span><h3>What do you want to do first?</h3></div><div class="q-opts">' +
      Q.map((o, i) => `<button type="button" class="q-opt" data-i="${i}"><span>${o[0]}</span>${o[1]}</button>`).join("") + '</div><div class="q-res" id="qRes" hidden></div>';
    fin.parentNode.insertBefore(q, fin);
    q.addEventListener("click", (e) => {
      const b = e.target.closest(".q-opt"); if (!b) return;
      $$(".q-opt", q).forEach((x) => x.classList.toggle("on", x === b));
      const o = Q[+b.dataset.i], c = window.COURSES.find((x) => x.id === o[2]); if (!c) return;
      const r = $("#qRes"); r.hidden = false;
      r.innerHTML = `<img src="${c.img}" alt=""><div><small>Your match</small><h4>${c.title}</h4><p>${o[3]}</p><button class="btn btn-amber" type="button" id="qGo">Start this quest →</button></div>`;
      $("#qGo").onclick = () => window.openCourse && window.openCourse(c.id);
      gain("quest", 15, "quest picked"); confetti(b.getBoundingClientRect().left + 40, b.getBoundingClientRect().top, 40);
    });
  }

  /* ---------- tilt ---------- */
  if (!reduce && matchMedia("(hover:hover) and (min-width:961px)").matches) {
    document.addEventListener("pointermove", (e) => {
      const t = e.target.closest && e.target.closest(".course,.mentor,.why,.offers article,.steps5 li");
      $$(".tilting").forEach((x) => { if (x !== t) { x.classList.remove("tilting"); x.style.transform = ""; } });
      if (!t) return; const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      t.classList.add("tilting"); t.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
    }, { passive: true });
  }
})();
