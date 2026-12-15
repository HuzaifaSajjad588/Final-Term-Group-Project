document.addEventListener("DOMContentLoaded", function () { // Run initialization once the HTML document is fully parsed
  // Storage keys (consistent with Huzaifa's query & auth tracking)
  const KEYS = { // Declare constant 'KEYS'
    users: "ct_au_users", // Execute statement
    session: "ct_au_session", // Execute statement
    inquiries: "ct_au_inquiries", // Execute statement
    counter: "ct_au_inquiry_counter" // Execute statement
  }; // Execute statement

  function readStorage(key, fallback) { // Define helper function 'readStorage'
    try { // Begin guarded block to catch potential errors
      const raw = localStorage.getItem(key); // Declare constant 'raw'
      return raw ? JSON.parse(raw) : fallback; // Return result from function
    } catch (err) { // Handle any runtime error thrown in try block
      return fallback; // Return result from function
    } // End of block
  } // End of block

  function writeStorage(key, value) { // Define helper function 'writeStorage'
    try { // Begin guarded block to catch potential errors
      localStorage.setItem(key, JSON.stringify(value)); // Save serialized JSON value to browser localStorage
    } catch (err) { // Handle any runtime error thrown in try block
      // Ignore storage quota or private-mode errors
    } // End of block
  } // End of block

  function removeStorage(key) { // Define helper function 'removeStorage'
    try { // Begin guarded block to catch potential errors
      localStorage.removeItem(key); // Delete key from browser localStorage
    } catch (err) { // Handle any runtime error thrown in try block
      // Ignore storage errors
    } // End of block
  } // End of block

  // SHA-256 hash via Web Crypto API with a deterministic fallback for file:// contexts
  async function hashPassword(password) { // Define asynchronous function 'hashPassword'
    if (window.crypto && window.crypto.subtle) { // Check condition before executing block
      const encoder = new TextEncoder(); // Declare constant 'encoder'
      const data = encoder.encode(password); // Declare constant 'data'
      const hashBuffer = await crypto.subtle.digest("SHA-256", data); // Declare constant 'hashBuffer'
      return Array.from(new Uint8Array(hashBuffer)) // Return result from function
        .map(function (b) { return b.toString(16).padStart(2, "0"); }) // Execute statement
        .join(""); // Execute statement
    } // End of block
    let hash = 2166136261; // Declare mutable variable 'hash'
    for (let i = 0; i < password.length; i++) { // Loop over index range
      hash ^= password.charCodeAt(i); // Execute statement
      hash = Math.imul(hash, 16777619); // Execute statement
    } // End of block
    return (hash >>> 0).toString(16).padStart(8, "0"); // Return result from function
  } // End of block

  // 1. Mobile Navigation
  const menuToggle = document.getElementById("menuToggle"); // Cache DOM element reference for 'menuToggle'
  const navLinks = document.getElementById("navLinks"); // Cache DOM element reference for 'navLinks'

  menuToggle.addEventListener("click", function () { // Attach 'click' event listener
    navLinks.classList.toggle("show"); // Toggle CSS class based on condition
    const isOpen = navLinks.classList.contains("show"); // Declare constant 'isOpen'
    menuToggle.setAttribute("aria-expanded", String(isOpen)); // Update HTML/ARIA attribute on element
    menuToggle.textContent = isOpen ? "✕" : "☰"; // Set plain text content safely (prevents XSS)
  }); // Close callback and function call

  document.querySelectorAll(".nav-links a").forEach(function (link) { // Iterate over each item in collection
    link.addEventListener("click", function () { // Attach 'click' event listener
      navLinks.classList.remove("show"); // Remove CSS class(es) from element
      menuToggle.setAttribute("aria-expanded", "false"); // Update HTML/ARIA attribute on element
      menuToggle.textContent = "☰"; // Set plain text content safely (prevents XSS)
    }); // Close callback and function call
  }); // Close callback and function call

  // 2. Scroll Progress Bar & Back-to-Top Button
  const scrollProgress = document.getElementById("scrollProgress"); // Cache DOM element reference for 'scrollProgress'
  const backToTop = document.createElement("button"); // Create new DOM element 'backToTop'
  backToTop.type = "button"; // Execute statement
  backToTop.className = "back-to-top"; // Execute statement
  backToTop.setAttribute("aria-label", "Back to top"); // Update HTML/ARIA attribute on element
  backToTop.textContent = "↑"; // Set plain text content safely (prevents XSS)
  document.body.appendChild(backToTop); // Insert child node(s) into the DOM

  backToTop.addEventListener("click", function () { // Attach 'click' event listener
    window.scrollTo({ top: 0, behavior: "smooth" }); // Execute statement
  }); // Close callback and function call

  let scrollableHeight = 0; // Declare mutable variable 'scrollableHeight'
  let scrollQueued = false; // Declare mutable variable 'scrollQueued'

  function paintScroll() { // Define helper function 'paintScroll'
    scrollQueued = false; // Execute statement
    const y = window.scrollY; // Declare constant 'y'
    const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, y / scrollableHeight)) : 0; // Declare constant 'progress'
    scrollProgress.style.transform = "scaleX(" + progress + ")"; // Update inline CSS style property
    backToTop.classList.toggle("visible", y > 450); // Toggle CSS class based on condition
    document.querySelector(".header").classList.toggle("scrolled", y > 10); // Toggle CSS class based on condition
  } // End of block

  function queueScroll() { // Define helper function 'queueScroll'
    if (scrollQueued) return; // Check condition before executing block
    scrollQueued = true; // Execute statement
    requestAnimationFrame(paintScroll); // Schedule visual update on next browser repaint frame
  } // End of block

  function measurePage() { // Define helper function 'measurePage'
    scrollableHeight = document.documentElement.scrollHeight - window.innerHeight; // Execute statement
    queueScroll(); // Execute statement
  } // End of block

  window.addEventListener("scroll", queueScroll, { passive: true }); // Attach 'scroll' event listener
  window.addEventListener("resize", measurePage, { passive: true }); // Attach 'resize' event listener
  if ("ResizeObserver" in window) { // Check condition before executing block
    new ResizeObserver(measurePage).observe(document.body); // Execute statement
  } // End of block
  measurePage(); // Execute statement

  // 3. Scroll-Reveal Animation
  const revealItems = document.querySelectorAll( // Query DOM element(s) for 'revealItems'
    ".intro-grid, .stats, .section-heading, .program-card, .faculty-card, .experience-card, .admission-copy, .inquiry-panel" // Execute statement
  ); // Execute statement
  revealItems.forEach(function (item, index) { // Iterate over each item in collection
    item.classList.add("js-reveal"); // Add CSS class(es) to element
    item.style.transitionDelay = (index % 3) * 80 + "ms"; // Update inline CSS style property
  }); // Close callback and function call

  if ("IntersectionObserver" in window) { // Check condition before executing block
    const revealObserver = new IntersectionObserver(function (entries, observer) { // Create IntersectionObserver 'revealObserver' to watch element visibility
      entries.forEach(function (entry) { // Iterate over each item in collection
        if (entry.isIntersecting) { // Check condition before executing block
          entry.target.classList.add("is-visible"); // Add CSS class(es) to element
          observer.unobserve(entry.target); // Execute statement
        } // End of block
      }); // Close callback and function call
    }, { threshold: 0.12 }); // Execute statement

    revealItems.forEach(function (item) { // Iterate over each item in collection
      revealObserver.observe(item); // Execute statement
    }); // Close callback and function call
  } else { // Alternative branch when previous condition is false
    revealItems.forEach(function (item) { // Iterate over each item in collection
      item.classList.add("is-visible"); // Add CSS class(es) to element
    }); // Close callback and function call
  } // End of block

  // 4. Auth Modal & Session UI
  const authModal = document.getElementById("authModal"); // Cache DOM element reference for 'authModal'
  const authDialog = document.getElementById("authDialog"); // Cache DOM element reference for 'authDialog'
  const loginOpenBtn = document.getElementById("loginOpenBtn"); // Cache DOM element reference for 'loginOpenBtn'
  const gateLoginBtn = document.getElementById("gateLoginBtn"); // Cache DOM element reference for 'gateLoginBtn'
  const authCloseBtn = document.getElementById("authCloseBtn"); // Cache DOM element reference for 'authCloseBtn'
  const tabLogin = document.getElementById("tabLogin"); // Cache DOM element reference for 'tabLogin'
  const tabSignup = document.getElementById("tabSignup"); // Cache DOM element reference for 'tabSignup'
  const loginForm = document.getElementById("loginForm"); // Cache DOM element reference for 'loginForm'
  const signupForm = document.getElementById("signupForm"); // Cache DOM element reference for 'signupForm'
  const loginFeedback = document.getElementById("loginFeedback"); // Cache DOM element reference for 'loginFeedback'
  const signupFeedback = document.getElementById("signupFeedback"); // Cache DOM element reference for 'signupFeedback'
  const userControls = document.getElementById("userControls"); // Cache DOM element reference for 'userControls'
  const headerUserName = document.getElementById("headerUserName"); // Cache DOM element reference for 'headerUserName'
  const logoutBtn = document.getElementById("logoutBtn"); // Cache DOM element reference for 'logoutBtn'

  // Inquiry & Query Tracking elements
  const inquiryAuthGate = document.getElementById("inquiryAuthGate"); // Cache DOM element reference for 'inquiryAuthGate'
  const inquiryFormCard = document.getElementById("inquiryFormCard"); // Cache DOM element reference for 'inquiryFormCard'
  const myInquiriesSection = document.getElementById("my-inquiries"); // Cache DOM element reference for 'myInquiriesSection'
  const myInquiriesNavLink = document.getElementById("myInquiriesNavLink"); // Cache DOM element reference for 'myInquiriesNavLink'
  const inquiriesEmpty = document.getElementById("inquiriesEmpty"); // Cache DOM element reference for 'inquiriesEmpty'
  const inquiriesTableWrap = document.getElementById("inquiriesTableWrap"); // Cache DOM element reference for 'inquiriesTableWrap'
  const inquiriesTableBody = document.getElementById("inquiriesTableBody"); // Cache DOM element reference for 'inquiriesTableBody'

  const fullNameInput = document.getElementById("fullName"); // Cache DOM element reference for 'fullNameInput'
  const emailInput = document.getElementById("emailAddress"); // Cache DOM element reference for 'emailInput'
  const mobileInput = document.getElementById("mobileNumber"); // Cache DOM element reference for 'mobileInput'
  const programSelect = document.getElementById("academicProgram"); // Cache DOM element reference for 'programSelect'
  const descriptionInput = document.getElementById("inquiryDescription"); // Cache DOM element reference for 'descriptionInput'
  const charCounter = document.getElementById("charCounter"); // Cache DOM element reference for 'charCounter'
  const inquiryFeedback = document.getElementById("inquiryFeedback"); // Cache DOM element reference for 'inquiryFeedback'

  let pendingProgram = ""; // Declare mutable variable 'pendingProgram'
  let lastFocusedElement = null; // Declare mutable variable 'lastFocusedElement'

  function showBoxMessage(el, message, isSuccess) { // Define helper function 'showBoxMessage'
    el.textContent = message; // Set plain text content safely (prevents XSS)
    el.className = "feedback-box " + (isSuccess ? "success" : "error"); // Execute statement
  } // End of block

  function clearBoxMessage(el) { // Define helper function 'clearBoxMessage'
    el.textContent = ""; // Set plain text content safely (prevents XSS)
    el.className = "feedback-box hidden"; // Execute statement
  } // End of block

  function switchAuthTab(mode) { // Define helper function 'switchAuthTab'
    const isLogin = mode === "login"; // Declare constant 'isLogin'
    tabLogin.classList.toggle("active", isLogin); // Toggle CSS class based on condition
    tabSignup.classList.toggle("active", !isLogin); // Toggle CSS class based on condition
    tabLogin.setAttribute("aria-selected", String(isLogin)); // Update HTML/ARIA attribute on element
    tabSignup.setAttribute("aria-selected", String(!isLogin)); // Update HTML/ARIA attribute on element
    loginForm.classList.toggle("hidden", !isLogin); // Toggle CSS class based on condition
    signupForm.classList.toggle("hidden", isLogin); // Toggle CSS class based on condition
    clearBoxMessage(loginFeedback); // Hide and clear feedback banner
    clearBoxMessage(signupFeedback); // Hide and clear feedback banner
  } // End of block

  tabLogin.addEventListener("click", function () { switchAuthTab("login"); }); // Attach 'click' event listener
  tabSignup.addEventListener("click", function () { switchAuthTab("signup"); }); // Attach 'click' event listener

  function openAuthModal() { // Define helper function 'openAuthModal'
    lastFocusedElement = document.activeElement; // Execute statement
    switchAuthTab("login"); // Execute statement
    authModal.classList.remove("hidden"); // Remove CSS class(es) from element
    document.getElementById("loginEmail").focus(); // Move keyboard focus to target element
  } // End of block

  function closeAuthModal() { // Define helper function 'closeAuthModal'
    authModal.classList.add("hidden"); // Add CSS class(es) to element
    if (lastFocusedElement) { // Check condition before executing block
      lastFocusedElement.focus(); // Move keyboard focus to target element
    } // End of block
  } // End of block

  loginOpenBtn.addEventListener("click", openAuthModal); // Attach 'click' event listener
  gateLoginBtn.addEventListener("click", openAuthModal); // Attach 'click' event listener
  authCloseBtn.addEventListener("click", closeAuthModal); // Attach 'click' event listener

  authModal.addEventListener("click", function (e) { // Attach 'click' event listener
    if (e.target === authModal) { // Check condition before executing block
      closeAuthModal(); // Close login/signup modal and restore focus
    } // End of block
  }); // Close callback and function call

  document.addEventListener("keydown", function (e) { // Attach 'keydown' event listener
    if (authModal.classList.contains("hidden")) return; // Check condition before executing block
    if (e.key === "Escape") { // Check condition before executing block
      closeAuthModal(); // Close login/signup modal and restore focus
      return; // Exit function early
    } // End of block
    if (e.key === "Tab") { // Check condition before executing block
      const focusable = Array.from( // Declare constant 'focusable'
        authDialog.querySelectorAll("button:not(.hidden), input:not(.hidden)") // Execute statement
      ).filter(function (el) { return el.offsetParent !== null; }); // Execute statement
      if (focusable.length === 0) return; // Check condition before executing block
      const first = focusable[0]; // Declare constant 'first'
      const last = focusable[focusable.length - 1]; // Declare constant 'last'
      if (e.shiftKey && document.activeElement === first) { // Check condition before executing block
        e.preventDefault(); // Prevent default browser form submission/action
        last.focus(); // Move keyboard focus to target element
      } else if (!e.shiftKey && document.activeElement === last) { // Check fallback condition
        e.preventDefault(); // Prevent default browser form submission/action
        first.focus(); // Move keyboard focus to target element
      } // End of block
    } // End of block
  }); // Close callback and function call

  document.querySelectorAll(".toggle-pw-btn").forEach(function (btn) { // Iterate over each item in collection
    btn.addEventListener("click", function () { // Attach 'click' event listener
      const target = document.getElementById(btn.getAttribute("data-target")); // Cache DOM element reference for 'target'
      const show = target.type === "password"; // Declare constant 'show'
      target.type = show ? "text" : "password"; // Execute statement
      btn.textContent = show ? "Hide" : "Show"; // Set plain text content safely (prevents XSS)
    }); // Close callback and function call
  }); // Close callback and function call

  function renderInquiriesList(userEmail) { // Define helper function 'renderInquiriesList'
    const allInquiries = readStorage(KEYS.inquiries, []); // Load persisted data from localStorage into 'allInquiries'
    const userInquiries = allInquiries.filter(function (item) { // Declare constant 'userInquiries'
      return item.email.toLowerCase() === userEmail.toLowerCase(); // Return result from function
    }); // Close callback and function call

    inquiriesTableBody.textContent = ""; // Set plain text content safely (prevents XSS)

    if (userInquiries.length === 0) { // Check condition before executing block
      inquiriesEmpty.classList.remove("hidden"); // Remove CSS class(es) from element
      inquiriesTableWrap.classList.add("hidden"); // Add CSS class(es) to element
      return; // Exit function early
    } // End of block

    inquiriesEmpty.classList.add("hidden"); // Add CSS class(es) to element
    inquiriesTableWrap.classList.remove("hidden"); // Remove CSS class(es) from element

    userInquiries.forEach(function (inq) { // Iterate over each item in collection
      const tr = document.createElement("tr"); // Create new DOM element 'tr'

      const tdId = document.createElement("td"); // Create new DOM element 'tdId'
      tdId.textContent = inq.id; // Set plain text content safely (prevents XSS)

      const tdDate = document.createElement("td"); // Create new DOM element 'tdDate'
      tdDate.textContent = inq.date; // Set plain text content safely (prevents XSS)

      const tdProgram = document.createElement("td"); // Create new DOM element 'tdProgram'
      tdProgram.textContent = inq.program; // Set plain text content safely (prevents XSS)

      const tdMsg = document.createElement("td"); // Create new DOM element 'tdMsg'
      tdMsg.textContent = inq.message; // Set plain text content safely (prevents XSS)

      const tdStatus = document.createElement("td"); // Create new DOM element 'tdStatus'
      const statusSpan = document.createElement("span"); // Create new DOM element 'statusSpan'
      statusSpan.className = "status-pill"; // Execute statement
      statusSpan.textContent = inq.status; // Set plain text content safely (prevents XSS)
      tdStatus.appendChild(statusSpan); // Insert child node(s) into the DOM

      tr.appendChild(tdId); // Insert child node(s) into the DOM
      tr.appendChild(tdDate); // Insert child node(s) into the DOM
      tr.appendChild(tdProgram); // Insert child node(s) into the DOM
      tr.appendChild(tdMsg); // Insert child node(s) into the DOM
      tr.appendChild(tdStatus); // Insert child node(s) into the DOM
      inquiriesTableBody.appendChild(tr); // Insert child node(s) into the DOM
    }); // Close callback and function call
  } // End of block

  function updateSessionUI() { // Define helper function 'updateSessionUI'
    const session = readStorage(KEYS.session, null); // Load persisted data from localStorage into 'session'
    if (session && session.email) { // Check condition before executing block
      loginOpenBtn.classList.add("hidden"); // Add CSS class(es) to element
      userControls.classList.remove("hidden"); // Remove CSS class(es) from element
      headerUserName.textContent = session.name; // Set plain text content safely (prevents XSS)

      inquiryAuthGate.classList.add("hidden"); // Add CSS class(es) to element
      inquiryFormCard.classList.remove("hidden"); // Remove CSS class(es) from element
      myInquiriesSection.classList.remove("hidden"); // Remove CSS class(es) from element
      myInquiriesNavLink.classList.remove("hidden"); // Remove CSS class(es) from element

      fullNameInput.value = session.name; // Execute statement
      emailInput.value = session.email; // Execute statement
      if (pendingProgram) { // Check condition before executing block
        programSelect.value = pendingProgram; // Execute statement
        pendingProgram = ""; // Execute statement
      } // End of block
      renderInquiriesList(session.email); // Re-render user's submitted inquiries table
    } else { // Alternative branch when previous condition is false
      loginOpenBtn.classList.remove("hidden"); // Remove CSS class(es) from element
      userControls.classList.add("hidden"); // Add CSS class(es) to element
      headerUserName.textContent = ""; // Set plain text content safely (prevents XSS)

      inquiryAuthGate.classList.remove("hidden"); // Remove CSS class(es) from element
      inquiryFormCard.classList.add("hidden"); // Add CSS class(es) to element
      myInquiriesSection.classList.add("hidden"); // Add CSS class(es) to element
      myInquiriesNavLink.classList.add("hidden"); // Add CSS class(es) to element
    } // End of block
  } // End of block

  function isValidEmail(email) { // Define helper function 'isValidEmail'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); // Return result from function
  } // End of block

  signupForm.addEventListener("submit", async function (e) { // Attach 'submit' event listener
    e.preventDefault(); // Prevent default browser form submission/action
    const name = document.getElementById("signupName").value.trim(); // Cache DOM element reference for 'name'
    const email = document.getElementById("signupEmail").value.trim().toLowerCase(); // Cache DOM element reference for 'email'
    const pw = document.getElementById("signupPassword").value; // Cache DOM element reference for 'pw'
    const confirm = document.getElementById("signupConfirm").value; // Cache DOM element reference for 'confirm'

    if (name.replace(/[^A-Za-z]/g, "").length < 3) { // Check condition before executing block
      showBoxMessage(signupFeedback, "Full name must contain at least 3 letters.", false); // Display feedback banner message to user
      return; // Exit function early
    } // End of block
    if (!isValidEmail(email)) { // Check condition before executing block
      showBoxMessage(signupFeedback, "Please enter a valid email address.", false); // Display feedback banner message to user
      return; // Exit function early
    } // End of block
    if (pw.length < 6) { // Check condition before executing block
      showBoxMessage(signupFeedback, "Password must be at least 6 characters.", false); // Display feedback banner message to user
      return; // Exit function early
    } // End of block
    if (pw !== confirm) { // Check condition before executing block
      showBoxMessage(signupFeedback, "Passwords do not match.", false); // Display feedback banner message to user
      return; // Exit function early
    } // End of block

    const users = readStorage(KEYS.users, []); // Load persisted data from localStorage into 'users'
    if (users.some(function (u) { return u.email.toLowerCase() === email; })) { // Check condition before executing block
      showBoxMessage(signupFeedback, "An account with this email already exists.", false); // Display feedback banner message to user
      return; // Exit function early
    } // End of block

    const passwordHash = await hashPassword(pw); // Declare constant 'passwordHash'
    users.push({ name: name, email: email, passwordHash: passwordHash }); // Execute statement
    writeStorage(KEYS.users, users); // Persist updated data to localStorage
    writeStorage(KEYS.session, { name: name, email: email }); // Persist updated data to localStorage

    signupForm.reset(); // Execute statement
    closeAuthModal(); // Close login/signup modal and restore focus
    updateSessionUI(); // Synchronize page UI with current login session
    document.getElementById("admissions").scrollIntoView(); // Smoothly scroll target section into view
  }); // Close callback and function call

  loginForm.addEventListener("submit", async function (e) { // Attach 'submit' event listener
    e.preventDefault(); // Prevent default browser form submission/action
    const email = document.getElementById("loginEmail").value.trim().toLowerCase(); // Cache DOM element reference for 'email'
    const pw = document.getElementById("loginPassword").value; // Cache DOM element reference for 'pw'

    if (!isValidEmail(email) || !pw) { // Check condition before executing block
      showBoxMessage(loginFeedback, "Please enter your email and password.", false); // Display feedback banner message to user
      return; // Exit function early
    } // End of block

    const users = readStorage(KEYS.users, []); // Load persisted data from localStorage into 'users'
    const user = users.find(function (u) { return u.email.toLowerCase() === email; }); // Declare constant 'user'
    const enteredHash = await hashPassword(pw); // Declare constant 'enteredHash'

    if (!user || user.passwordHash !== enteredHash) { // Check condition before executing block
      showBoxMessage(loginFeedback, "Incorrect email or password.", false); // Display feedback banner message to user
      return; // Exit function early
    } // End of block

    writeStorage(KEYS.session, { name: user.name, email: user.email }); // Persist updated data to localStorage
    loginForm.reset(); // Execute statement
    closeAuthModal(); // Close login/signup modal and restore focus
    updateSessionUI(); // Synchronize page UI with current login session
    document.getElementById("admissions").scrollIntoView(); // Smoothly scroll target section into view
  }); // Close callback and function call

  logoutBtn.addEventListener("click", function () { // Attach 'click' event listener
    removeStorage(KEYS.session); // Execute statement
    clearBoxMessage(inquiryFeedback); // Hide and clear feedback banner
    updateSessionUI(); // Synchronize page UI with current login session
  }); // Close callback and function call

  // 5. "Ask about this program" buttons
  document.querySelectorAll(".ask-program-btn").forEach(function (btn) { // Iterate over each item in collection
    btn.addEventListener("click", function () { // Attach 'click' event listener
      const chosen = btn.getAttribute("data-program"); // Declare constant 'chosen'
      const session = readStorage(KEYS.session, null); // Load persisted data from localStorage into 'session'
      if (session) { // Check condition before executing block
        programSelect.value = chosen; // Execute statement
        document.getElementById("admissions").scrollIntoView(); // Smoothly scroll target section into view
        mobileInput.focus(); // Move keyboard focus to target element
      } else { // Alternative branch when previous condition is false
        pendingProgram = chosen; // Execute statement
        document.getElementById("admissions").scrollIntoView(); // Smoothly scroll target section into view
        openAuthModal(); // Open login/signup modal dialog
      } // End of block
    }); // Close callback and function call
  }); // Close callback and function call

  // 6. Live Character Counter
  descriptionInput.addEventListener("input", function () { // Attach 'input' event listener
    charCounter.textContent = descriptionInput.value.length + " / 500"; // Set plain text content safely (prevents XSS)
  }); // Close callback and function call

  // 7. 5-Field Admission Inquiry Validation & Submission
  const inquiryForm = document.getElementById("inquiryForm"); // Cache DOM element reference for 'inquiryForm'
  const fullNameError = document.getElementById("fullNameError"); // Cache DOM element reference for 'fullNameError'
  const emailError = document.getElementById("emailError"); // Cache DOM element reference for 'emailError'
  const mobileError = document.getElementById("mobileError"); // Cache DOM element reference for 'mobileError'
  const programError = document.getElementById("programError"); // Cache DOM element reference for 'programError'
  const descriptionError = document.getElementById("descriptionError"); // Cache DOM element reference for 'descriptionError'

  function setFieldError(inputEl, errorEl, message) { // Define helper function 'setFieldError'
    errorEl.textContent = message; // Set plain text content safely (prevents XSS)
    inputEl.classList.toggle("invalid", Boolean(message)); // Toggle CSS class based on condition
  } // End of block

  function isValidPakistaniMobile(mobile) { // Define helper function 'isValidPakistaniMobile'
    const cleaned = mobile.replace(/[\s-]/g, ""); // Declare constant 'cleaned'
    return /^(\+923\d{9}|03\d{9})$/.test(cleaned); // Return result from function
  } // End of block

  inquiryForm.addEventListener("submit", function (e) { // Attach 'submit' event listener
    e.preventDefault(); // Prevent default browser form submission/action
    clearBoxMessage(inquiryFeedback); // Hide and clear feedback banner

    const session = readStorage(KEYS.session, null); // Load persisted data from localStorage into 'session'
    if (!session) { // Check condition before executing block
      openAuthModal(); // Open login/signup modal dialog
      return; // Exit function early
    } // End of block

    const nameVal = fullNameInput.value.trim(); // Declare constant 'nameVal'
    const emailVal = emailInput.value.trim(); // Declare constant 'emailVal'
    const mobileVal = mobileInput.value.trim(); // Declare constant 'mobileVal'
    const programVal = programSelect.value.trim(); // Declare constant 'programVal'
    const descVal = descriptionInput.value.trim(); // Declare constant 'descVal'

    let firstInvalid = null; // Declare mutable variable 'firstInvalid'

    if (nameVal.replace(/[^A-Za-z]/g, "").length < 3) { // Check condition before executing block
      setFieldError(fullNameInput, fullNameError, "Full Name must contain at least 3 letters."); // Update field validation error state and message
      firstInvalid = firstInvalid || fullNameInput; // Execute statement
    } else { // Alternative branch when previous condition is false
      setFieldError(fullNameInput, fullNameError, ""); // Update field validation error state and message
    } // End of block

    if (!isValidEmail(emailVal)) { // Check condition before executing block
      setFieldError(emailInput, emailError, "Please enter a valid email address."); // Update field validation error state and message
      firstInvalid = firstInvalid || emailInput; // Execute statement
    } else { // Alternative branch when previous condition is false
      setFieldError(emailInput, emailError, ""); // Update field validation error state and message
    } // End of block

    if (!isValidPakistaniMobile(mobileVal)) { // Check condition before executing block
      setFieldError(mobileInput, mobileError, "Enter a valid Pakistani mobile number (03XXXXXXXXX or +923XXXXXXXXX)."); // Update field validation error state and message
      firstInvalid = firstInvalid || mobileInput; // Execute statement
    } else { // Alternative branch when previous condition is false
      setFieldError(mobileInput, mobileError, ""); // Update field validation error state and message
    } // End of block

    if (!programVal) { // Check condition before executing block
      setFieldError(programSelect, programError, "Please select an academic program."); // Update field validation error state and message
      firstInvalid = firstInvalid || programSelect; // Execute statement
    } else { // Alternative branch when previous condition is false
      setFieldError(programSelect, programError, ""); // Update field validation error state and message
    } // End of block

    if (descVal.length < 10 || descVal.length > 500) { // Check condition before executing block
      setFieldError(descriptionInput, descriptionError, "Description must be between 10 and 500 characters."); // Update field validation error state and message
      firstInvalid = firstInvalid || descriptionInput; // Execute statement
    } else { // Alternative branch when previous condition is false
      setFieldError(descriptionInput, descriptionError, ""); // Update field validation error state and message
    } // End of block

    if (firstInvalid) { // Check condition before executing block
      firstInvalid.focus(); // Move keyboard focus to target element
      return; // Exit function early
    } // End of block

    const nextNum = Number(readStorage(KEYS.counter, 0)) + 1; // Load persisted data from localStorage into 'nextNum'
    writeStorage(KEYS.counter, nextNum); // Persist updated data to localStorage
    const inquiryId = "CT-2026-" + String(nextNum).padStart(3, "0"); // Declare constant 'inquiryId'

    const today = new Date().toISOString().slice(0, 10); // Declare constant 'today'
    const allInquiries = readStorage(KEYS.inquiries, []); // Load persisted data from localStorage into 'allInquiries'
    allInquiries.push({ // Execute statement
      id: inquiryId, // Execute statement
      date: today, // Execute statement
      name: nameVal, // Execute statement
      email: emailVal, // Execute statement
      mobile: mobileVal.replace(/[\s-]/g, ""), // Execute statement
      program: programVal, // Execute statement
      message: descVal, // Execute statement
      status: "Submitted" // Execute statement
    }); // Close callback and function call
    writeStorage(KEYS.inquiries, allInquiries); // Persist updated data to localStorage

    showBoxMessage( // Display feedback banner message to user
      inquiryFeedback, // Execute statement
      "Inquiry submitted successfully! Your Inquiry ID is " + inquiryId + ".", // Execute statement
      true // Execute statement
    ); // Execute statement

    mobileInput.value = ""; // Execute statement
    programSelect.value = ""; // Execute statement
    descriptionInput.value = ""; // Execute statement
    charCounter.textContent = "0 / 500"; // Set plain text content safely (prevents XSS)
    renderInquiriesList(session.email); // Re-render user's submitted inquiries table
  }); // Close callback and function call

  // 8. Extra animation effects
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; // Check CSS media query preference for 'reduceMotion'

  // Once an item has revealed, drop the reveal classes so its hover effects work
  function finishReveal(item) { // Define helper function 'finishReveal'
    item.classList.remove("js-reveal", "is-visible"); // Remove CSS class(es) from element
    item.style.transitionDelay = ""; // Update inline CSS style property
  } // End of block
  revealItems.forEach(function (item) { // Iterate over each item in collection
    if (reduceMotion) { // Check condition before executing block
      finishReveal(item); // Execute statement
      return; // Exit function early
    } // End of block
    item.addEventListener("transitionend", function done(e) { // Attach 'transitionend' event listener
      if (e.target !== item || e.propertyName !== "transform" || !item.classList.contains("is-visible")) return; // Check condition before executing block
      item.removeEventListener("transitionend", done); // Execute statement
      finishReveal(item); // Execute statement
    }); // Close callback and function call
  }); // Close callback and function call

  // Count the stats up from 00 when they come into view
  const statsBlock = document.querySelector(".stats"); // Query DOM element(s) for 'statsBlock'
  if (!reduceMotion && statsBlock && "IntersectionObserver" in window) { // Check condition before executing block
    const numbers = Array.from(statsBlock.querySelectorAll("strong")).map(function (el) { // Declare constant 'numbers'
      const target = Number(el.textContent); // Declare constant 'target'
      el.textContent = "00"; // Set plain text content safely (prevents XSS)
      return { el: el, target: target }; // Return result from function
    }); // Close callback and function call
    const statsObserver = new IntersectionObserver(function (entries) { // Create IntersectionObserver 'statsObserver' to watch element visibility
      if (!entries[0].isIntersecting) return; // Check condition before executing block
      statsObserver.disconnect(); // Execute statement
      const start = performance.now(); // Declare constant 'start'
      (function tick(now) { // Execute statement
        const t = Math.min(1, Math.max(0, (now - start) / 1200)); // Declare constant 't'
        numbers.forEach(function (n) { // Iterate over each item in collection
          n.el.textContent = String(Math.round(n.target * t)).padStart(2, "0"); // Set plain text content safely (prevents XSS)
        }); // Close callback and function call
        if (t < 1) requestAnimationFrame(tick); // Check condition before executing block
      })(start); // Execute statement
    }, { threshold: 0.6 }); // Execute statement
    statsObserver.observe(statsBlock); // Execute statement
  } // End of block

  // Hero artwork follows the mouse slightly
  const hero = document.querySelector(".hero"); // Query DOM element(s) for 'hero'
  const heroArt = document.querySelector(".hero-art"); // Query DOM element(s) for 'heroArt'
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) { // Check condition before executing block
    let mouse = null; // Declare mutable variable 'mouse'
    hero.addEventListener("mousemove", function (e) { // Attach 'mousemove' event listener
      const queued = mouse !== null; // Declare constant 'queued'
      mouse = e; // Execute statement
      if (queued) return; // Check condition before executing block
      requestAnimationFrame(function () { // Schedule visual update on next browser repaint frame
        const box = hero.getBoundingClientRect(); // Declare constant 'box'
        const x = (mouse.clientX - box.left) / box.width - 0.5; // Declare constant 'x'
        const y = (mouse.clientY - box.top) / box.height - 0.5; // Declare constant 'y'
        heroArt.style.translate = x * 24 + "px " + y * 24 + "px"; // Update inline CSS style property
        mouse = null; // Execute statement
      }); // Close callback and function call
    }, { passive: true }); // Close passive scroll/resize/mousemove listener
    hero.addEventListener("mouseleave", function () { // Attach 'mouseleave' event listener
      heroArt.style.translate = ""; // Update inline CSS style property
    }); // Close callback and function call
  } // End of block

  // Shake any invalid fields each time the form is submitted
  inquiryForm.addEventListener("submit", function () { // Attach 'submit' event listener
    inquiryForm.querySelectorAll("input, select, textarea").forEach(function (field) { // Iterate over each item in collection
      field.classList.remove("shake"); // Remove CSS class(es) from element
      if (field.classList.contains("invalid")) { // Check condition before executing block
        void field.offsetWidth; // restart the animation
        field.classList.add("shake"); // Add CSS class(es) to element
      } // End of block
    }); // Close callback and function call
  }); // Close callback and function call

  // 9. Faculty profiles: click a name to open a full-screen view
  const profileView = document.getElementById("profileView"); // Cache DOM element reference for 'profileView'
  const profileBody = profileView.querySelector(".profile-body"); // Declare constant 'profileBody'
  let profileCard = null; // Declare mutable variable 'profileCard'
  let profileClosing = false; // Declare mutable variable 'profileClosing'

  // Transform that moves and shrinks the floating profile onto the clicked card
  function cardTransform(card) { // Define helper function 'cardTransform'
    const from = card.getBoundingClientRect(); // Declare constant 'from'
    const to = profileView.getBoundingClientRect(); // Declare constant 'to'
    const x = from.left + from.width / 2 - (to.left + to.width / 2); // Declare constant 'x'
    const y = from.top + from.height / 2 - (to.top + to.height / 2); // Declare constant 'y'
    return "translate(" + x + "px, " + y + "px) scale(" + from.width / to.width + ")"; // Return result from function
  } // End of block

  function openProfile(card) { // Define helper function 'openProfile'
    profileCard = card; // Execute statement
    const photo = card.querySelector(".faculty-photo img"); // Declare constant 'photo'
    const bigPhoto = document.getElementById("profilePhoto"); // Cache DOM element reference for 'bigPhoto'
    bigPhoto.src = photo.currentSrc || photo.src; // Execute 2D canvas drawing operation
    bigPhoto.alt = photo.alt; // Execute 2D canvas drawing operation
    document.getElementById("profileRole").textContent = card.querySelector(".faculty-role").textContent; // Set plain text content safely (prevents XSS)
    document.getElementById("profileName").textContent = photo.alt; // Set plain text content safely (prevents XSS)
    document.getElementById("profileTitle").textContent = card.querySelector(".faculty-info p").textContent; // Set plain text content safely (prevents XSS)
    document.getElementById("profileMore").replaceChildren( // Insert child node(s) into the DOM
      card.querySelector(".profile-more").content.cloneNode(true) // Execute statement
    ); // Execute statement
    profileView.showModal(); // Execute statement
    profileView.scrollTop = 0; // Execute statement

    if (reduceMotion || !profileView.animate) return; // Check condition before executing block
    profileView.animate( // Run Web Animations API transition
      [{ transform: cardTransform(card), opacity: 0.4 }, { transform: "none", opacity: 1 }], // Execute statement
      { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" } // Execute statement
    ); // Execute statement
    profileBody.animate( // Run Web Animations API transition
      [{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], // Execute statement
      { duration: 350, delay: 220, easing: "ease-out", fill: "backwards" } // Execute statement
    ); // Execute statement
  } // End of block

  function closeProfile() { // Define helper function 'closeProfile'
    if (!profileView.open || profileClosing) return; // Check condition before executing block
    if (reduceMotion || !profileView.animate) { // Check condition before executing block
      profileView.close(); // Execute statement
      return; // Exit function early
    } // End of block
    profileClosing = true; // Execute statement
    profileView.classList.add("fx-closing"); // Add CSS class(es) to element
    profileView.animate( // Run Web Animations API transition
      [{ transform: "none", opacity: 1 }, { transform: cardTransform(profileCard), opacity: 0 }], // Execute statement
      { duration: 300, easing: "cubic-bezier(0.4, 0, 0.2, 1)" } // Execute statement
    ).onfinish = function () { // Execute statement
      profileClosing = false; // Execute statement
      profileView.close(); // Execute statement
      profileView.classList.remove("fx-closing"); // Remove CSS class(es) from element
    }; // Execute statement
  } // End of block

  document.querySelectorAll(".faculty-card").forEach(function (card) { // Iterate over each item in collection
    card.querySelector(".name-btn").addEventListener("click", function () { openProfile(card); }); // Attach 'click' event listener
  }); // Close callback and function call
  document.getElementById("profileClose").addEventListener("click", closeProfile); // Attach 'click' event listener
  // Clicking the blurred area outside the card closes it
  profileView.addEventListener("click", function (e) { // Attach 'click' event listener
    if (e.target === profileView) closeProfile(); // Check condition before executing block
  }); // Close callback and function call
  profileView.addEventListener("cancel", function (e) { // Attach 'cancel' event listener
    e.preventDefault(); // Prevent default browser form submission/action
    closeProfile(); // Execute statement
  }); // Close callback and function call

  updateSessionUI(); // Synchronize page UI with current login session

  // 10. Advanced Motion & Interactive Effects (Integrated from fx)
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches; // Check CSS media query preference for 'still'
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches; // Check CSS media query preference for 'fine'
  const all = (s) => Array.from(document.querySelectorAll(s)); // Query DOM element(s) for 'all'

  // Particle sculpture: morphs between the three programs
  (function () { // Execute statement
    const art = document.querySelector(".hero-art"); // Query DOM element(s) for 'art'
    if (!art) return; // Check condition before executing block
    const cv = document.createElement("canvas"); // Create new DOM element 'cv'
    const cap = document.createElement("div"); // Create new DOM element 'cap'
    cv.className = "fx-canvas"; cap.className = "fx-caption"; // Execute statement
    cv.tabIndex = 0; cv.setAttribute("role", "button"); // Update HTML/ARIA attribute on element
    cv.setAttribute("aria-label", "Show the next particle shape"); // Update HTML/ARIA attribute on element
    art.append(cv, cap); // Insert child node(s) into the DOM
    const ctx = cv.getContext("2d"); // Declare constant 'ctx'
    if (!ctx) return; // Check condition before executing block
    const shapes = [["CT", "Creative Technology"], ["</>", "Software Engineering"], ["AI", "Artificial Intelligence"], ["play", "Gaming and Multimedia"]]; // Declare constant 'shapes'
    let w = 0, h = 0, index = 0, visible = true, running = false, timer; // Declare mutable variable 'w'
    const mouse = { x: -999, y: -999 }; // Declare constant 'mouse'
    const dots = Array.from({ length: 450 }, (_, i) => ({ // Declare constant 'dots'
      x: Math.random() * 600 - 100, y: Math.random() * 500 - 70, vx: 0, vy: 0, tx: 0, ty: 0, // Execute statement
      r: 1.4 + Math.random() * 1.6, c: ["#f4c4cf", "#e7a7b6", "#c97b8e", "#9e475c"][i % 4] // Execute statement
    })); // Execute statement
    function shape(n) { // Define helper function 'shape'
      const off = document.createElement("canvas"); // Create new DOM element 'off'
      off.width = off.height = 300; // Execute statement
      const o = off.getContext("2d", { willReadFrequently: true }); // Declare constant 'o'
      if (shapes[n][0] === "play") { // Check condition before executing block
        o.moveTo(80, 50); o.lineTo(250, 150); o.lineTo(80, 250); o.fill(); // Execute 2D canvas drawing operation
      } else { // Alternative branch when previous condition is false
        o.font = "700 150px 'Space Grotesk', Arial, sans-serif"; // Execute 2D canvas drawing operation
        o.textAlign = "center"; o.textBaseline = "middle"; // Execute 2D canvas drawing operation
        o.fillText(shapes[n][0], 150, 155, 280); // Execute 2D canvas drawing operation
      } // End of block
      const data = o.getImageData(0, 0, 300, 300).data, pts = []; // Declare constant 'data'
      for (let y = 0; y < 300; y += 5) for (let x = 0; x < 300; x += 5) if (data[(y * 300 + x) * 4 + 3] > 128) pts.push([x, y]); // Loop over index range
      pts.sort(() => Math.random() - 0.5); // Execute statement
      const s = Math.min(w, h) / 300 * 0.9; // Declare constant 's'
      dots.forEach((d, i) => { // Iterate over each item in collection
        const p = pts[i % pts.length] || [150, 150]; // Declare constant 'p'
        d.tx = w / 2 + (p[0] - 150) * s + (Math.random() - 0.5) * 3; // Execute statement
        d.ty = h / 2 + (p[1] - 150) * s + (Math.random() - 0.5) * 3; // Execute statement
      }); // Close callback and function call
      cap.textContent = shapes[n][1]; // Set plain text content safely (prevents XSS)
    } // End of block
    function draw() { // Define helper function 'draw'
      ctx.clearRect(0, 0, w, h); // Execute 2D canvas drawing operation
      dots.forEach((d) => { // Iterate over each item in collection
        if (still) { d.x = d.tx; d.y = d.ty; } // Check condition before executing block
        else { // Execute statement
          const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy) || 1; // Declare constant 'dx'
          if (dist < 70) { d.vx += dx / dist * (70 - dist) * 0.05; d.vy += dy / dist * (70 - dist) * 0.05; } // Check condition before executing block
          d.vx = (d.vx + (d.tx - d.x) * 0.018) * 0.86; // Execute statement
          d.vy = (d.vy + (d.ty - d.y) * 0.018) * 0.86; // Execute statement
          d.x += d.vx; d.y += d.vy; // Execute statement
        } // End of block
      }); // Close callback and function call
      // One fill per colour is far cheaper than one per dot
      for (let c = 0; c < 4; c++) { // Loop over index range
        ctx.beginPath(); // Execute 2D canvas drawing operation
        for (let i = c; i < dots.length; i += 4) { const d = dots[i]; ctx.moveTo(d.x + d.r, d.y); ctx.arc(d.x, d.y, d.r, 0, 7); } // Execute 2D canvas drawing operation
        ctx.fillStyle = dots[c].c; ctx.fill(); // Execute 2D canvas drawing operation
      } // End of block
    } // End of block
    function loop() { if (!visible || still) { running = false; return; } if (!document.querySelector("dialog[open]")) draw(); requestAnimationFrame(loop); } // Define helper function 'loop'
    function start() { if (!running) { running = true; loop(); } } // Define helper function 'start'
    function next() { // Define helper function 'next'
      index = (index + 1) % shapes.length; shape(index); // Execute statement
      if (still) draw(); // Check condition before executing block
      clearInterval(timer); // Execute statement
      if (!still) timer = setInterval(next, 4000); // Check condition before executing block
    } // End of block
    function size() { // Define helper function 'size'
      const ratio = Math.min(devicePixelRatio || 1, 1.5); // Declare constant 'ratio'
      w = art.clientWidth; h = art.clientHeight; // Execute statement
      cv.width = w * ratio; cv.height = h * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0); // Execute 2D canvas drawing operation
      shape(index); draw(); // Execute statement
    } // End of block
    cv.addEventListener("click", next); // Attach 'click' event listener
    cv.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } }); // Attach 'keydown' event listener
    cv.addEventListener("pointermove", (e) => { const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; }); // Attach 'pointermove' event listener
    cv.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; }); // Attach 'pointerleave' event listener
    addEventListener("resize", size); // Attach window 'resize' event listener
    size(); document.fonts && document.fonts.ready.then(size); // Execute statement
    if (!still) timer = setInterval(next, 4000); // Check condition before executing block
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) start(); }).observe(art); // Execute statement
    start(); // Execute statement
  })(); // Immediately invoke and close IIFE

  // Scrollspy for the navigation
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => { // Create IntersectionObserver 'spy' to watch element visibility
    if (e.isIntersecting) all(".nav-links a").forEach((a) => a.classList.toggle("fx-current", a.hash === "#" + e.target.id)); // Check condition before executing block
  }), { rootMargin: "-45% 0px -50% 0px" }); // Execute statement
  all("#programs, #faculty, #experience, #admissions, #my-inquiries").forEach((s) => spy.observe(s)); // Iterate over each item in collection

  if (still) return; // Check condition before executing block

  // Headline lines slide up from behind a mask
  const h1 = document.querySelector(".hero h1"); // Query DOM element(s) for 'h1'
  if (h1) { // Check condition before executing block
    h1.classList.add("fx-title"); // Add CSS class(es) to element
    h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/).map((l) => '<span class="fx-line"><span>' + l.trim() + "</span></span>").join(""); // Update element HTML markup
  } // End of block

  // Section headings arrive word by word
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => { // Create IntersectionObserver 'seen' to watch element visibility
    if (e.isIntersecting) { e.target.classList.add("fx-in"); seen.unobserve(e.target); } // Check condition before executing block
  }), { threshold: 0.4 }); // Execute statement
  all("main h2").forEach((h) => { // Iterate over each item in collection
    let i = 0; // Declare mutable variable 'i'
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = []; // Declare constant 'walker'
    while (walker.nextNode()) nodes.push(walker.currentNode); // Execute statement
    nodes.forEach((n) => n.replaceWith(...n.textContent.split(/(\s+)/).filter(Boolean).map((t) => { // Iterate over each item in collection
      if (!t.trim()) return document.createTextNode(t); // Check condition before executing block
      const s = document.createElement("span"); // Create new DOM element 's'
      s.className = "fx-w"; s.textContent = t; s.style.setProperty("--i", i++); // Set plain text content safely (prevents XSS)
      return s; // Return result from function
    }))); // Execute statement
    h.classList.add("fx-split"); seen.observe(h); // Add CSS class(es) to element
  }); // Close callback and function call

  // Scrolling ticker band below the hero
  const heroEl = document.querySelector(".hero"); // Query DOM element(s) for 'heroEl'
  const band = document.createElement("div"); // Create new DOM element 'band'
  band.className = "fx-marquee"; band.setAttribute("aria-hidden", "true"); // Update HTML/ARIA attribute on element
  const words = ["Software Engineering", "Artificial Intelligence", "Game Design", "Animation", "UI/UX", "Computer Vision"] // Declare constant 'words'
    .map((t) => "<span>" + t + "</span><span>✳</span>").join(""); // Execute statement
  band.innerHTML = '<div class="fx-track">' + words + words + "</div>"; // Update element HTML markup
  if (heroEl) heroEl.after(band); // Check condition before executing block
  const content = document.querySelector(".hero-content"); // Query DOM element(s) for 'content'
  let queued = false; // Declare mutable variable 'queued'
  // Hero text drifts and fades as you scroll past it
  if (content) { // Check condition before executing block
    addEventListener("scroll", () => { // Attach window 'scroll' event listener
      if (queued) return; // Check condition before executing block
      queued = true; // Execute statement
      requestAnimationFrame(() => { // Schedule visual update on next browser repaint frame
        queued = false; // Execute statement
        const p = Math.min(1, scrollY / innerHeight); // Declare constant 'p'
        content.style.translate = "0 " + p * 70 + "px"; // Update inline CSS style property
        content.style.opacity = 1 - p * 0.7; // Update inline CSS style property
      }); // Close callback and function call
    }, { passive: true }); // Close passive scroll/resize/mousemove listener
  } // End of block

  if (!fine) return; // Check condition before executing block

  // 3D tilt with a light that follows the cursor
  all(".program-card, .faculty-card, .experience-card").forEach((card) => { // Iterate over each item in collection
    const glow = document.createElement("span"); // Create new DOM element 'glow'
    glow.className = "fx-glow"; card.classList.add("fx-tilt"); card.append(glow); // Add CSS class(es) to element
    card.addEventListener("pointermove", (e) => { // Attach 'pointermove' event listener
      const b = card.getBoundingClientRect(); // Declare constant 'b'
      const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height; // Declare constant 'px'
      const rx = 0.5 - py, ry = px - 0.5; // Declare constant 'rx'
      card.style.rotate = (rx || 0.001) + " " + ry + " 0 " + Math.hypot(rx, ry) * 9 + "deg"; // Update inline CSS style property
      glow.style.setProperty("--x", px * 100 + "%"); glow.style.setProperty("--y", py * 100 + "%"); // Update inline CSS style property
    }); // Close callback and function call
    card.addEventListener("pointerleave", () => { // Attach 'pointerleave' event listener
      card.style.rotate = ""; // Update inline CSS style property
    }); // Close callback and function call
  }); // Close callback and function call

  // Magnetic buttons
  all(".button").forEach((btn) => { // Iterate over each item in collection
    btn.addEventListener("pointermove", (e) => { // Attach 'pointermove' event listener
      const b = btn.getBoundingClientRect(); // Declare constant 'b'
      btn.style.translate = (e.clientX - b.left - b.width / 2) * 0.18 + "px " + (e.clientY - b.top - b.height / 2) * 0.3 + "px"; // Update inline CSS style property
    }); // Close callback and function call
    btn.addEventListener("pointerleave", () => { btn.style.translate = ""; }); // Attach 'pointerleave' event listener
  }); // Close callback and function call
}); // Close callback and function call
