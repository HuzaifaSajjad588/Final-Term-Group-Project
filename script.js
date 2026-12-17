document.addEventListener("DOMContentLoaded", function () {

  const KEYS = {
    inquiries: "ct_au_inquiries",
    counter: "ct_au_inquiry_counter"
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {

    }
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");
    const isOpen = navLinks.classList.contains("show");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.className = "back-to-top";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.textContent = "↑";
  document.body.appendChild(backToTop);

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  let scrollableHeight = 0;
  let scrollQueued = false;

  function paintScroll() {
    scrollQueued = false;
    const y = window.scrollY;
    const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, y / scrollableHeight)) : 0;
    scrollProgress.style.transform = "scaleX(" + progress + ")";
    backToTop.classList.toggle("visible", y > 450);
    document.querySelector(".header").classList.toggle("scrolled", y > 10);
  }

  function queueScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(paintScroll);
  }

  function measurePage() {
    scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    queueScroll();
  }

  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("resize", measurePage, { passive: true });
  if ("ResizeObserver" in window) {
    new ResizeObserver(measurePage).observe(document.body);
  }
  measurePage();

  const revealItems = document.querySelectorAll(
    ".intro-grid, .stats, .section-heading, .program-card, .faculty-card, .experience-card, .admission-copy, .inquiry-panel"
  );
  revealItems.forEach(function (item, index) {
    item.classList.add("js-reveal");
    item.style.transitionDelay = (index % 3) * 80 + "ms";
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  const inquiriesEmpty = document.getElementById("inquiriesEmpty");
  const inquiriesTableWrap = document.getElementById("inquiriesTableWrap");
  const inquiriesTableBody = document.getElementById("inquiriesTableBody");

  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailAddress");
  const mobileInput = document.getElementById("mobileNumber");
  const programSelect = document.getElementById("academicProgram");
  const descriptionInput = document.getElementById("inquiryDescription");
  const charCounter = document.getElementById("charCounter");
  const inquiryFeedback = document.getElementById("inquiryFeedback");

  function showBoxMessage(el, message, isSuccess) {
    el.textContent = message;
    el.className = "feedback-box " + (isSuccess ? "success" : "error");
  }

  function clearBoxMessage(el) {
    el.textContent = "";
    el.className = "feedback-box hidden";
  }

  function renderInquiriesList() {
    const allInquiries = readStorage(KEYS.inquiries, []);

    inquiriesTableBody.textContent = "";

    if (allInquiries.length === 0) {
      inquiriesEmpty.classList.remove("hidden");
      inquiriesTableWrap.classList.add("hidden");
      return;
    }

    inquiriesEmpty.classList.add("hidden");
    inquiriesTableWrap.classList.remove("hidden");

    allInquiries.forEach(function (inq) {
      const tr = document.createElement("tr");

      const tdId = document.createElement("td");
      tdId.textContent = inq.id;

      const tdDate = document.createElement("td");
      tdDate.textContent = inq.date;

      const tdProgram = document.createElement("td");
      tdProgram.textContent = inq.program;

      const tdMsg = document.createElement("td");
      tdMsg.textContent = inq.message;

      const tdStatus = document.createElement("td");
      const statusSpan = document.createElement("span");
      statusSpan.className = "status-pill";
      statusSpan.textContent = inq.status;
      tdStatus.appendChild(statusSpan);

      tr.appendChild(tdId);
      tr.appendChild(tdDate);
      tr.appendChild(tdProgram);
      tr.appendChild(tdMsg);
      tr.appendChild(tdStatus);
      inquiriesTableBody.appendChild(tr);
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  document.querySelectorAll(".ask-program-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      programSelect.value = btn.getAttribute("data-program");
      document.getElementById("admissions").scrollIntoView();
      fullNameInput.focus();
    });
  });

  descriptionInput.addEventListener("input", function () {
    charCounter.textContent = descriptionInput.value.length + " / 500";
  });

  const inquiryForm = document.getElementById("inquiryForm");
  const fullNameError = document.getElementById("fullNameError");
  const emailError = document.getElementById("emailError");
  const mobileError = document.getElementById("mobileError");
  const programError = document.getElementById("programError");
  const descriptionError = document.getElementById("descriptionError");

  function setFieldError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    inputEl.classList.toggle("invalid", Boolean(message));
  }

  function isValidPakistaniMobile(mobile) {
    const cleaned = mobile.replace(/[\s-]/g, "");
    return /^(\+923\d{9}|03\d{9})$/.test(cleaned);
  }

  inquiryForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearBoxMessage(inquiryFeedback);

    const nameVal = fullNameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const mobileVal = mobileInput.value.trim();
    const programVal = programSelect.value.trim();
    const descVal = descriptionInput.value.trim();

    let firstInvalid = null;

    if (nameVal.replace(/[^A-Za-z]/g, "").length < 3) {
      setFieldError(fullNameInput, fullNameError, "Full Name must contain at least 3 letters.");
      firstInvalid = firstInvalid || fullNameInput;
    } else {
      setFieldError(fullNameInput, fullNameError, "");
    }

    if (!isValidEmail(emailVal)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (!isValidPakistaniMobile(mobileVal)) {
      setFieldError(mobileInput, mobileError, "Enter a valid Pakistani mobile number (03XXXXXXXXX or +923XXXXXXXXX).");
      firstInvalid = firstInvalid || mobileInput;
    } else {
      setFieldError(mobileInput, mobileError, "");
    }

    if (!programVal) {
      setFieldError(programSelect, programError, "Please select an academic program.");
      firstInvalid = firstInvalid || programSelect;
    } else {
      setFieldError(programSelect, programError, "");
    }

    if (descVal.length < 10 || descVal.length > 500) {
      setFieldError(descriptionInput, descriptionError, "Description must be between 10 and 500 characters.");
      firstInvalid = firstInvalid || descriptionInput;
    } else {
      setFieldError(descriptionInput, descriptionError, "");
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const nextNum = Number(readStorage(KEYS.counter, 0)) + 1;
    writeStorage(KEYS.counter, nextNum);
    const inquiryId = "CT-2026-" + String(nextNum).padStart(3, "0");

    const today = new Date().toISOString().slice(0, 10);
    const allInquiries = readStorage(KEYS.inquiries, []);
    allInquiries.push({
      id: inquiryId,
      date: today,
      name: nameVal,
      email: emailVal,
      mobile: mobileVal.replace(/[\s-]/g, ""),
      program: programVal,
      message: descVal,
      status: "Submitted"
    });
    writeStorage(KEYS.inquiries, allInquiries);

    showBoxMessage(
      inquiryFeedback,
      "Inquiry submitted successfully! Your Inquiry ID is " + inquiryId + ".",
      true
    );

    inquiryForm.reset();
    charCounter.textContent = "0 / 500";
    renderInquiriesList();
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function finishReveal(item) {
    item.classList.remove("js-reveal", "is-visible");
    item.style.transitionDelay = "";
  }
  revealItems.forEach(function (item) {
    if (reduceMotion) {
      finishReveal(item);
      return;
    }
    item.addEventListener("transitionend", function done(e) {
      if (e.target !== item || e.propertyName !== "transform" || !item.classList.contains("is-visible")) return;
      item.removeEventListener("transitionend", done);
      finishReveal(item);
    });
  });

  const statsBlock = document.querySelector(".stats");
  if (!reduceMotion && statsBlock && "IntersectionObserver" in window) {
    const numbers = Array.from(statsBlock.querySelectorAll("strong")).map(function (el) {
      const target = Number(el.textContent);
      el.textContent = "00";
      return { el: el, target: target };
    });
    const statsObserver = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      statsObserver.disconnect();
      const start = performance.now();
      (function tick(now) {
        const t = Math.min(1, Math.max(0, (now - start) / 1200));
        numbers.forEach(function (n) {
          n.el.textContent = String(Math.round(n.target * t)).padStart(2, "0");
        });
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    }, { threshold: 0.6 });
    statsObserver.observe(statsBlock);
  }

  const hero = document.querySelector(".hero");
  const heroArt = document.querySelector(".hero-art");
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    let mouse = null;
    hero.addEventListener("mousemove", function (e) {
      const queued = mouse !== null;
      mouse = e;
      if (queued) return;
      requestAnimationFrame(function () {
        const box = hero.getBoundingClientRect();
        const x = (mouse.clientX - box.left) / box.width - 0.5;
        const y = (mouse.clientY - box.top) / box.height - 0.5;
        heroArt.style.translate = x * 24 + "px " + y * 24 + "px";
        mouse = null;
      });
    }, { passive: true });
    hero.addEventListener("mouseleave", function () {
      heroArt.style.translate = "";
    });
  }

  inquiryForm.addEventListener("submit", function () {
    inquiryForm.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.classList.remove("shake");
      if (field.classList.contains("invalid")) {
        void field.offsetWidth;
        field.classList.add("shake");
      }
    });
  });

  const profileView = document.getElementById("profileView");
  const profileBody = profileView.querySelector(".profile-body");
  let profileCard = null;
  let profileClosing = false;

  function cardTransform(card) {
    const from = card.getBoundingClientRect();
    const to = profileView.getBoundingClientRect();
    const x = from.left + from.width / 2 - (to.left + to.width / 2);
    const y = from.top + from.height / 2 - (to.top + to.height / 2);
    return "translate(" + x + "px, " + y + "px) scale(" + from.width / to.width + ")";
  }

  function openProfile(card) {
    profileCard = card;
    const photo = card.querySelector(".faculty-photo img");
    const bigPhoto = document.getElementById("profilePhoto");
    bigPhoto.src = photo.currentSrc || photo.src;
    bigPhoto.alt = photo.alt;
    document.getElementById("profileRole").textContent = card.querySelector(".faculty-role").textContent;
    document.getElementById("profileName").textContent = photo.alt;
    document.getElementById("profileTitle").textContent = card.querySelector(".faculty-info p").textContent;
    document.getElementById("profileMore").replaceChildren(
      card.querySelector(".profile-more").content.cloneNode(true)
    );
    profileView.showModal();
    profileView.scrollTop = 0;

    if (reduceMotion || !profileView.animate) return;
    profileView.animate(
      [{ transform: cardTransform(card), opacity: 0.4 }, { transform: "none", opacity: 1 }],
      { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    profileBody.animate(
      [{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }],
      { duration: 350, delay: 220, easing: "ease-out", fill: "backwards" }
    );
  }

  function closeProfile() {
    if (!profileView.open || profileClosing) return;
    if (reduceMotion || !profileView.animate) {
      profileView.close();
      return;
    }
    profileClosing = true;
    profileView.classList.add("fx-closing");
    profileView.animate(
      [{ transform: "none", opacity: 1 }, { transform: cardTransform(profileCard), opacity: 0 }],
      { duration: 300, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
    ).onfinish = function () {
      profileClosing = false;
      profileView.close();
      profileView.classList.remove("fx-closing");
    };
  }

  document.querySelectorAll(".faculty-card").forEach(function (card) {
    card.querySelector(".name-btn").addEventListener("click", function () { openProfile(card); });
  });
  document.getElementById("profileClose").addEventListener("click", closeProfile);

  profileView.addEventListener("click", function (e) {
    if (e.target === profileView) closeProfile();
  });
  profileView.addEventListener("cancel", function (e) {
    e.preventDefault();
    closeProfile();
  });

  renderInquiriesList();

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const all = (s) => Array.from(document.querySelectorAll(s));

  (function () {
    const art = document.querySelector(".hero-art");
    if (!art) return;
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

  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) all(".nav-links a").forEach((a) => a.classList.toggle("fx-current", a.hash === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  all("#programs, #faculty, #experience, #admissions, #my-inquiries").forEach((s) => spy.observe(s));

  if (still) return;

  const h1 = document.querySelector(".hero h1");
  if (h1) {
    h1.classList.add("fx-title");
    h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/).map((l) => '<span class="fx-line"><span>' + l.trim() + "</span></span>").join("");
  }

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

  const content = document.querySelector(".hero-content");
  let queued = false;

  if (content) {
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
  }

  if (!fine) return;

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

  all(".button").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const b = btn.getBoundingClientRect();
      btn.style.translate = (e.clientX - b.left - b.width / 2) * 0.18 + "px " + (e.clientY - b.top - b.height / 2) * 0.3 + "px";
    });
    btn.addEventListener("pointerleave", () => { btn.style.translate = ""; });
  });
});
