document.addEventListener("DOMContentLoaded", function () {
  // Storage keys (consistent with Huzaifa's query & auth tracking)
  const KEYS = {
    users: "ct_au_users",
    session: "ct_au_session",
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
      // Ignore storage quota or private-mode errors
    }
  }

  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      // Ignore storage errors
    }
  }

  // SHA-256 hash via Web Crypto API with a deterministic fallback for file:// contexts
  async function hashPassword(password) {
    if (window.crypto && window.crypto.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(password);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(hashBuffer))
        .map(function (b) { return b.toString(16).padStart(2, "0"); })
        .join("");
    }
    let hash = 2166136261;
    for (let i = 0; i < password.length; i++) {
      hash ^= password.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  // 1. Mobile Navigation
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

  // 2. Scroll Progress Bar & Back-to-Top Button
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

  // 3. Scroll-Reveal Animation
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

  // 4. Auth Modal & Session UI
  const authModal = document.getElementById("authModal");
  const authDialog = document.getElementById("authDialog");
  const loginOpenBtn = document.getElementById("loginOpenBtn");
  const gateLoginBtn = document.getElementById("gateLoginBtn");
  const authCloseBtn = document.getElementById("authCloseBtn");
  const tabLogin = document.getElementById("tabLogin");
  const tabSignup = document.getElementById("tabSignup");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const loginFeedback = document.getElementById("loginFeedback");
  const signupFeedback = document.getElementById("signupFeedback");
  const userControls = document.getElementById("userControls");
  const headerUserName = document.getElementById("headerUserName");
  const logoutBtn = document.getElementById("logoutBtn");

  // Inquiry & Query Tracking elements
  const inquiryAuthGate = document.getElementById("inquiryAuthGate");
  const inquiryFormCard = document.getElementById("inquiryFormCard");
  const myInquiriesSection = document.getElementById("my-inquiries");
  const myInquiriesNavLink = document.getElementById("myInquiriesNavLink");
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

  let pendingProgram = "";
  let lastFocusedElement = null;

  function showBoxMessage(el, message, isSuccess) {
    el.textContent = message;
    el.className = "feedback-box " + (isSuccess ? "success" : "error");
  }

  function clearBoxMessage(el) {
    el.textContent = "";
    el.className = "feedback-box hidden";
  }

  function switchAuthTab(mode) {
    const isLogin = mode === "login";
    tabLogin.classList.toggle("active", isLogin);
    tabSignup.classList.toggle("active", !isLogin);
    tabLogin.setAttribute("aria-selected", String(isLogin));
    tabSignup.setAttribute("aria-selected", String(!isLogin));
    loginForm.classList.toggle("hidden", !isLogin);
    signupForm.classList.toggle("hidden", isLogin);
    clearBoxMessage(loginFeedback);
    clearBoxMessage(signupFeedback);
  }

  tabLogin.addEventListener("click", function () { switchAuthTab("login"); });
  tabSignup.addEventListener("click", function () { switchAuthTab("signup"); });

  function openAuthModal() {
    lastFocusedElement = document.activeElement;
    switchAuthTab("login");
    authModal.classList.remove("hidden");
    document.getElementById("loginEmail").focus();
  }

  function closeAuthModal() {
    authModal.classList.add("hidden");
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  loginOpenBtn.addEventListener("click", openAuthModal);
  gateLoginBtn.addEventListener("click", openAuthModal);
  authCloseBtn.addEventListener("click", closeAuthModal);

  authModal.addEventListener("click", function (e) {
    if (e.target === authModal) {
      closeAuthModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (authModal.classList.contains("hidden")) return;
    if (e.key === "Escape") {
      closeAuthModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = Array.from(
        authDialog.querySelectorAll("button:not(.hidden), input:not(.hidden)")
      ).filter(function (el) { return el.offsetParent !== null; });
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.querySelectorAll(".toggle-pw-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = document.getElementById(btn.getAttribute("data-target"));
      const show = target.type === "password";
      target.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
    });
  });

  function renderInquiriesList(userEmail) {
    const allInquiries = readStorage(KEYS.inquiries, []);
    const userInquiries = allInquiries.filter(function (item) {
      return item.email.toLowerCase() === userEmail.toLowerCase();
    });

    inquiriesTableBody.textContent = "";

    if (userInquiries.length === 0) {
      inquiriesEmpty.classList.remove("hidden");
      inquiriesTableWrap.classList.add("hidden");
      return;
    }

    inquiriesEmpty.classList.add("hidden");
    inquiriesTableWrap.classList.remove("hidden");

    userInquiries.forEach(function (inq) {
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

  function updateSessionUI() {
    const session = readStorage(KEYS.session, null);
    if (session && session.email) {
      loginOpenBtn.classList.add("hidden");
      userControls.classList.remove("hidden");
      headerUserName.textContent = session.name;

      inquiryAuthGate.classList.add("hidden");
      inquiryFormCard.classList.remove("hidden");
      myInquiriesSection.classList.remove("hidden");
      myInquiriesNavLink.classList.remove("hidden");

      fullNameInput.value = session.name;
      emailInput.value = session.email;
      if (pendingProgram) {
        programSelect.value = pendingProgram;
        pendingProgram = "";
      }
      renderInquiriesList(session.email);
    } else {
      loginOpenBtn.classList.remove("hidden");
      userControls.classList.add("hidden");
      headerUserName.textContent = "";

      inquiryAuthGate.classList.remove("hidden");
      inquiryFormCard.classList.add("hidden");
      myInquiriesSection.classList.add("hidden");
      myInquiriesNavLink.classList.add("hidden");
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  signupForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim().toLowerCase();
    const pw = document.getElementById("signupPassword").value;
    const confirm = document.getElementById("signupConfirm").value;

    if (name.replace(/[^A-Za-z]/g, "").length < 3) {
      showBoxMessage(signupFeedback, "Full name must contain at least 3 letters.", false);
      return;
    }
    if (!isValidEmail(email)) {
      showBoxMessage(signupFeedback, "Please enter a valid email address.", false);
      return;
    }
    if (pw.length < 6) {
      showBoxMessage(signupFeedback, "Password must be at least 6 characters.", false);
      return;
    }
    if (pw !== confirm) {
      showBoxMessage(signupFeedback, "Passwords do not match.", false);
      return;
    }

    const users = readStorage(KEYS.users, []);
    if (users.some(function (u) { return u.email.toLowerCase() === email; })) {
      showBoxMessage(signupFeedback, "An account with this email already exists.", false);
      return;
    }

    const passwordHash = await hashPassword(pw);
    users.push({ name: name, email: email, passwordHash: passwordHash });
    writeStorage(KEYS.users, users);
    writeStorage(KEYS.session, { name: name, email: email });

    signupForm.reset();
    closeAuthModal();
    updateSessionUI();
    document.getElementById("admissions").scrollIntoView();
  });

  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pw = document.getElementById("loginPassword").value;

    if (!isValidEmail(email) || !pw) {
      showBoxMessage(loginFeedback, "Please enter your email and password.", false);
      return;
    }

    const users = readStorage(KEYS.users, []);
    const user = users.find(function (u) { return u.email.toLowerCase() === email; });
    const enteredHash = await hashPassword(pw);

    if (!user || user.passwordHash !== enteredHash) {
      showBoxMessage(loginFeedback, "Incorrect email or password.", false);
      return;
    }

    writeStorage(KEYS.session, { name: user.name, email: user.email });
    loginForm.reset();
    closeAuthModal();
    updateSessionUI();
    document.getElementById("admissions").scrollIntoView();
  });

  logoutBtn.addEventListener("click", function () {
    removeStorage(KEYS.session);
    clearBoxMessage(inquiryFeedback);
    updateSessionUI();
  });

  // 5. "Ask about this program" buttons
  document.querySelectorAll(".ask-program-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chosen = btn.getAttribute("data-program");
      const session = readStorage(KEYS.session, null);
      if (session) {
        programSelect.value = chosen;
        document.getElementById("admissions").scrollIntoView();
        mobileInput.focus();
      } else {
        pendingProgram = chosen;
        document.getElementById("admissions").scrollIntoView();
        openAuthModal();
      }
    });
  });

  // 6. Live Character Counter
  descriptionInput.addEventListener("input", function () {
    charCounter.textContent = descriptionInput.value.length + " / 500";
  });

  // 7. 5-Field Admission Inquiry Validation & Submission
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

    const session = readStorage(KEYS.session, null);
    if (!session) {
      openAuthModal();
      return;
    }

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

    mobileInput.value = "";
    programSelect.value = "";
    descriptionInput.value = "";
    charCounter.textContent = "0 / 500";
    renderInquiriesList(session.email);
  });

  // 8. Extra animation effects
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Once an item has revealed, drop the reveal classes so its hover effects work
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

  // Count the stats up from 00 when they come into view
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

  // Hero artwork follows the mouse slightly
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

  // Shake any invalid fields each time the form is submitted
  inquiryForm.addEventListener("submit", function () {
    inquiryForm.querySelectorAll("input, select, textarea").forEach(function (field) {
      field.classList.remove("shake");
      if (field.classList.contains("invalid")) {
        void field.offsetWidth; // restart the animation
        field.classList.add("shake");
      }
    });
  });

  // 9. Faculty profiles: click a name to open a full-screen view
  const profileView = document.getElementById("profileView");
  const profileBody = profileView.querySelector(".profile-body");
  let profileCard = null;
  let profileClosing = false;

  // Transform that moves and shrinks the floating profile onto the clicked card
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
  // Clicking the blurred area outside the card closes it
  profileView.addEventListener("click", function (e) {
    if (e.target === profileView) closeProfile();
  });
  profileView.addEventListener("cancel", function (e) {
    e.preventDefault();
    closeProfile();
  });

  updateSessionUI();
});
