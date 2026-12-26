/* Visual effects: loader, snow, floating shapes, parallax, magnetic buttons, tilt, course guide, mobile bar. Front-end only. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const root = document.documentElement;

  /* ---------- loader ---------- */
  const ld = $("#loader");
  function start() { root.classList.add("ready"); document.body.style.overflow = ""; }
  if (ld) {
    let seen = false; try { seen = sessionStorage.getItem("akl") === "1"; } catch (e) {}
    if (seen || reduce) { ld.remove(); start(); }
    else {
      document.body.style.overflow = "hidden";
      const n = $("#ldN"), bar = $("#ldBar"), ring = $("#ldRing"), T = 1700, t0 = performance.now();
      const C = 2 * Math.PI * 56; ring.style.strokeDasharray = C;
      (function step(t) {
        const p = Math.min(1, (t - t0) / T), e = 1 - Math.pow(1 - p, 2.2), v = Math.round(e * 100);
        n.textContent = v; bar.style.transform = `scaleX(${e})`; ring.style.strokeDashoffset = C * (1 - e);
        if (p < 1) requestAnimationFrame(step); else finish();
      })(t0);
      function finish() {
        try { sessionStorage.setItem("akl", "1"); } catch (e) {}
        ld.classList.add("done"); setTimeout(start, 380);
        setTimeout(() => ld.remove(), 1300);
      }
    }
  } else start();

  /* ---------- snow / sparkles ---------- */
  function snow(host, count) {
    if (reduce) return;
    const cv = document.createElement("canvas"); cv.className = "snow"; cv.setAttribute("aria-hidden", "true"); host.prepend(cv);
    const cx = cv.getContext("2d"); let W, H, fl = [], on = false, raf = 0;
    const dpr = Math.min(2, devicePixelRatio || 1);
    function fit() { W = host.clientWidth; H = host.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function mk(top) { const r = 0.8 + Math.random() * 2.8; return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r, vy: 0.25 + r * 0.22, ph: Math.random() * 6.28, sw: 0.3 + Math.random() * 0.8, gold: Math.random() < 0.16 }; }
    fit(); addEventListener("resize", () => { fit(); });
    const n = Math.round(count * Math.min(1, (host.clientWidth * host.clientHeight) / 900000) + 14);
    for (let i = 0; i < n; i++) fl.push(mk(false));
    function draw() {
      cx.clearRect(0, 0, W, H);
      for (const f of fl) {
        f.ph += 0.012; f.y += f.vy; f.x += Math.sin(f.ph) * f.sw;
        if (f.y > H + 10) Object.assign(f, mk(true));
        cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283);
        cx.fillStyle = f.gold ? "rgba(255,200,87,.85)" : `rgba(255,255,255,${0.35 + f.r * 0.12})`;
        if (f.gold) { cx.shadowColor = "rgba(255,182,39,.9)"; cx.shadowBlur = 8; } else cx.shadowBlur = 0;
        cx.fill();
      }
      raf = on ? requestAnimationFrame(draw) : 0;
    }
    new IntersectionObserver((es) => es.forEach((e) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(draw); })).observe(host);
  }
  const mob = innerWidth < 700;
  /* snow removed: too distracting */

  /* ---------- floating shapes with parallax ---------- */
  const SH = ["ring", "plus", "dot", "ring2", "diamond", "dot2"];
  const hosts = [];
  const fx = [];
  hosts.forEach((h, k) => {
    if (getComputedStyle(h).position === "static") h.style.position = "relative";
    for (let i = 0; i < (mob ? 2 : 4); i++) {
      const el = document.createElement("span"); el.className = "fxs"; el.setAttribute("aria-hidden", "true");
      const t = SH[(k + i) % SH.length];
      el.innerHTML = `<i class="${t}"></i>`;
      const left = (i * 23 + k * 17 + 6) % 92, top = (i * 31 + k * 13 + 8) % 86, s = 0.06 + ((i + k) % 4) * 0.05;
      el.style.cssText = `left:${left}%;top:${top}%;--dl:${(i * 0.9).toFixed(1)}s`;
      el.dataset.s = ((i + k) % 2 ? 1 : -1) * s * 1000;
      h.appendChild(el); fx.push(el);
    }
  });
  let tick = false;
  function par() {
    tick = false; const vh = innerHeight;
    for (const el of fx) {
      const r = el.parentNode.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) continue;
      el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * el.dataset.s) / 1000}px,0)`;
    }
    const sc = document.documentElement.scrollHeight - vh;
    $("#mBar")?.classList.toggle("show", scrollY > 520 && scrollY < sc - 500);
    $(".nav")?.classList.toggle("scrolled", scrollY > 24);
  }
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(par); } }, { passive: true }); par();

  /* ---------- cursor glow + magnetic buttons + tilt ---------- */
  if (fine && !reduce) {
    const g = document.createElement("div"); g.className = "cglow"; document.body.appendChild(g);
    let gx = 0, gy = 0, tx = 0, ty = 0;
    addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; g.classList.add("on"); }, { passive: true });
    (function f() { gx += (tx - gx) * 0.14; gy += (ty - gy) * 0.14; g.style.transform = `translate3d(${gx - 160}px,${gy - 160}px,0)`; requestAnimationFrame(f); })();
    document.addEventListener("pointermove", (e) => {
      const b = e.target.closest && e.target.closest(".btn-lg,.btn-amber,.nav .btn");
      $$(".mag").forEach((x) => { if (x !== b) { x.classList.remove("mag"); x.style.translate = ""; } });
      if (b) { const r = b.getBoundingClientRect(); b.classList.add("mag"); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.28}px`; }
      const t = e.target.closest && e.target.closest(".course,.mentor,.why,.offers article,.steps5 li");
      $$(".tilting").forEach((x) => { if (x !== t) { x.classList.remove("tilting"); x.style.transform = ""; } });
      if (t && innerWidth > 960) { const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; t.classList.add("tilting"); t.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`; }
    }, { passive: true });
  }

  /* ---------- course guide ---------- */
  const G = [
    ["Graphic design", "photoshop-illustrator", "A complete start for logos, posters and social media design."],
    ["AI tools", "claude-ai", "Work faster with practical, Claude-based AI workflows."],
    ["Earning online", "ebay", "Learn practical e-commerce skills with live guidance."],
    ["Web design with AI", "ai-web", "Build real websites with modern AI tools."],
    ["Urdu medium", "photoshop-urdu", "Photoshop taught step by step in Urdu."],
    ["Video editing", "video-editing", "Reels and short videos. Coming soon: register your interest."],
  ];
  const fin = $("#courses .finder");
  if (fin && window.COURSES) {
    const q = document.createElement("div"); q.className = "guide rv in";
    q.innerHTML = '<div class="guide-h"><span class="g-tag">Course guide</span><h3>Not sure where to start? Choose your interest.</h3></div><div class="g-opts">' +
      G.map((o, i) => `<button type="button" class="g-opt" data-i="${i}">${o[0]}</button>`).join("") + '</div><div class="g-res" id="gRes" hidden></div>';
    fin.parentNode.insertBefore(q, fin);
    q.addEventListener("click", (e) => {
      const b = e.target.closest(".g-opt"); if (!b) return;
      $$(".g-opt", q).forEach((x) => x.classList.toggle("on", x === b));
      const o = G[+b.dataset.i], c = window.COURSES.find((x) => x.id === o[1]); if (!c) return;
      const r = $("#gRes"); r.hidden = false;
      r.innerHTML = `<img src="${c.img}" alt=""><div><small>Recommended</small><h4>${c.title}</h4><p>${o[2]}</p><button class="btn btn-amber" type="button" id="gGo">View course details</button></div>`;
      $("#gGo").onclick = () => window.openCourse && window.openCourse(c.id);
    });
  }

  /* portfolio: show first designs on phones, rest on demand */
  const mw = $("#moreW"), wg = $("#workGrid");
  if (mw && wg) mw.addEventListener("click", () => { const c = wg.classList.toggle("collapsed"); mw.textContent = c ? "Show all designs" : "Show fewer"; });
})();
