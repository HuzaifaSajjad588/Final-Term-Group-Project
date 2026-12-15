document.addEventListener("DOMContentLoaded", function () {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const all = (s) => Array.from(document.querySelectorAll(s));

  // 1. Particle sculpture: morphs between the three programs
  (function () {
    const art = document.querySelector(".hero-art");
    const cv = document.createElement("canvas");
    const cap = document.createElement("div");
    cv.className = "fx-canvas"; cap.className = "fx-caption";
    cv.tabIndex = 0; cv.setAttribute("role", "button");
    cv.setAttribute("aria-label", "Show the next particle shape");
    art.append(cv, cap);
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const shapes = [["CT", "Creative Technology"], ["</>", "Software Engineering"], ["AI", "Artificial Intelligence"], ["play", "Gaming and Multimedia"]];
    let w = 0, h = 0, index = 0, visible = true, running = false, timer;
    const mouse = { x: -999, y: -999 };
    const dots = Array.from({ length: 450 }, (_, i) => ({
      x: Math.random() * 600 - 100, y: Math.random() * 500 - 70, vx: 0, vy: 0, tx: 0, ty: 0,
      r: 1.4 + Math.random() * 1.6, c: ["#f4c4cf", "#e7a7b6", "#c97b8e", "#9e475c"][i % 4]
    }));
    function shape(n) {
      const off = document.createElement("canvas");
      off.width = off.height = 300;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (shapes[n][0] === "play") {
        o.moveTo(80, 50); o.lineTo(250, 150); o.lineTo(80, 250); o.fill();
      } else {
        o.font = "700 150px 'Space Grotesk', Arial, sans-serif";
        o.textAlign = "center"; o.textBaseline = "middle";
        o.fillText(shapes[n][0], 150, 155, 280);
      }
      const data = o.getImageData(0, 0, 300, 300).data, pts = [];
      for (let y = 0; y < 300; y += 5) for (let x = 0; x < 300; x += 5) if (data[(y * 300 + x) * 4 + 3] > 128) pts.push([x, y]);
      pts.sort(() => Math.random() - 0.5);
      const s = Math.min(w, h) / 300 * 0.9;
      dots.forEach((d, i) => {
        const p = pts[i % pts.length] || [150, 150];
        d.tx = w / 2 + (p[0] - 150) * s + (Math.random() - 0.5) * 3;
        d.ty = h / 2 + (p[1] - 150) * s + (Math.random() - 0.5) * 3;
      });
      cap.textContent = shapes[n][1];
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d) => {
        if (still) { d.x = d.tx; d.y = d.ty; }
        else {
          const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy) || 1;
          if (dist < 70) { d.vx += dx / dist * (70 - dist) * 0.05; d.vy += dy / dist * (70 - dist) * 0.05; }
          d.vx = (d.vx + (d.tx - d.x) * 0.018) * 0.86;
          d.vy = (d.vy + (d.ty - d.y) * 0.018) * 0.86;
          d.x += d.vx; d.y += d.vy;
        }
      });
      // One fill per colour is far cheaper than one per dot
      for (let c = 0; c < 4; c++) {
        ctx.beginPath();
        for (let i = c; i < dots.length; i += 4) { const d = dots[i]; ctx.moveTo(d.x + d.r, d.y); ctx.arc(d.x, d.y, d.r, 0, 7); }
        ctx.fillStyle = dots[c].c; ctx.fill();
      }
    }
    function loop() { if (!visible || still) { running = false; return; } if (!document.querySelector("dialog[open]")) draw(); requestAnimationFrame(loop); }
    function start() { if (!running) { running = true; loop(); } }
    function next() {
      index = (index + 1) % shapes.length; shape(index);
      if (still) draw();
      clearInterval(timer);
      if (!still) timer = setInterval(next, 4000);
    }
    function size() {
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      w = art.clientWidth; h = art.clientHeight;
      cv.width = w * ratio; cv.height = h * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      shape(index); draw();
    }
    cv.addEventListener("click", next);
    cv.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } });
    cv.addEventListener("pointermove", (e) => { const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
    cv.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    addEventListener("resize", size);
    size(); document.fonts && document.fonts.ready.then(size);
    if (!still) timer = setInterval(next, 4000);
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) start(); }).observe(art);
    start();
  })();

  // 2. Scrollspy for the navigation
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) all(".nav-links a").forEach((a) => a.classList.toggle("fx-current", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  all("#programs, #faculty, #experience, #admissions, #my-inquiries").forEach((s) => spy.observe(s));

  if (still) return;

  // 3. Headline lines slide up from behind a mask
  const h1 = document.querySelector(".hero h1");
  h1.classList.add("fx-title");
  h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/).map((l) => '<span class="fx-line"><span>' + l.trim() + "</span></span>").join("");

  // 4. Section headings arrive word by word
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("fx-in"); seen.unobserve(e.target); }
  }), { threshold: 0.4 });
  all("main h2").forEach((h) => {
    let i = 0;
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => n.replaceWith(...n.textContent.split(/(\s+)/).filter(Boolean).map((t) => {
      if (!t.trim()) return document.createTextNode(t);
      const s = document.createElement("span");
      s.className = "fx-w"; s.textContent = t; s.style.setProperty("--i", i++);
      return s;
    })));
    h.classList.add("fx-split"); seen.observe(h);
  });

  // 5. Scrolling ticker that speeds up as you scroll
  const band = document.createElement("div");
  band.className = "fx-marquee"; band.setAttribute("aria-hidden", "true");
  const words = ["Software Engineering", "Artificial Intelligence", "Game Design", "Animation", "UI/UX", "Computer Vision"]
    .map((t) => "<span>" + t + "</span><span>✳</span>").join("");
  band.innerHTML = '<div class="fx-track">' + words + words + "</div>";
  document.querySelector(".hero").after(band);
  const content = document.querySelector(".hero-content");
  let queued = false;
  // 6. Hero text drifts and fades as you leave it (only works while scrolling)
  addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const p = Math.min(1, scrollY / innerHeight);
      content.style.translate = "0 " + p * 70 + "px";
      content.style.opacity = 1 - p * 0.7;
    });
  }, { passive: true });

  if (!fine) return;

  // 7. 3D tilt with a light that follows the cursor
  all(".program-card, .faculty-card, .experience-card").forEach((card) => {
    const glow = document.createElement("span");
    glow.className = "fx-glow"; card.classList.add("fx-tilt"); card.append(glow);
    card.addEventListener("pointermove", (e) => {
      const b = card.getBoundingClientRect();
      const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
      const rx = 0.5 - py, ry = px - 0.5;
      card.style.rotate = (rx || 0.001) + " " + ry + " 0 " + Math.hypot(rx, ry) * 9 + "deg";
      glow.style.setProperty("--x", px * 100 + "%"); glow.style.setProperty("--y", py * 100 + "%");
    });
    card.addEventListener("pointerleave", () => {
      card.style.rotate = "";
    });
  });

  // 8. Magnetic buttons
  all(".button").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const b = btn.getBoundingClientRect();
      btn.style.translate = (e.clientX - b.left - b.width / 2) * 0.18 + "px " + (e.clientY - b.top - b.height / 2) * 0.3 + "px";
    });
    btn.addEventListener("pointerleave", () => { btn.style.translate = ""; });
  });
});
