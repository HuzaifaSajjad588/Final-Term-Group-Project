document.addEventListener("DOMContentLoaded", function () { // Wait until the whole webpage is loaded before running our code

  const KEYS = { // Create a fixed variable 'KEYS' that won't be reassigned
    users: "ct_au_users", // Store the 'users' value inside this object
    session: "ct_au_session", // Store the 'session' value inside this object
    inquiries: "ct_au_inquiries", // Store the 'inquiries' value inside this object
    counter: "ct_au_inquiry_counter" // Store the 'counter' value inside this object
  }; // Run this step

  function readStorage(key, fallback) { // Create a reusable function named 'readStorage'
    try { // Try running this code safely without crashing the page
      const raw = localStorage.getItem(key); // Create a fixed variable 'raw' that won't be reassigned
      return raw ? JSON.parse(raw) : fallback; // Send this result back and stop the function here
    } catch (err) { // If an error happens above, handle it safely here
      return fallback; // Send this result back and stop the function here
    } // End of this code block
  } // End of this code block

  function writeStorage(key, value) { // Create a reusable function named 'writeStorage'
    try { // Try running this code safely without crashing the page
      localStorage.setItem(key, JSON.stringify(value)); // Save data into the browser's localStorage so it stays after refresh
    } catch (err) { // If an error happens above, handle it safely here

    } // End of this code block
  } // End of this code block

  function removeStorage(key) { // Create a reusable function named 'removeStorage'
    try { // Try running this code safely without crashing the page
      localStorage.removeItem(key); // Delete this saved item from the browser's localStorage
    } catch (err) { // If an error happens above, handle it safely here

    } // End of this code block
  } // End of this code block


  async function hashPassword(password) { // Create an async function 'hashPassword' (used for tasks that take a moment, like hashing)
    if (window.crypto && window.crypto.subtle) { // Only run the next block if this condition is true
      const encoder = new TextEncoder(); // Create a fixed variable 'encoder' that won't be reassigned
      const data = encoder.encode(password); // Create a fixed variable 'data' that won't be reassigned
      const hashBuffer = await crypto.subtle.digest("SHA-256", data); // Create a fixed variable 'hashBuffer' that won't be reassigned
      return Array.from(new Uint8Array(hashBuffer)) // Send this result back and stop the function here
        .map(function (b) { return b.toString(16).padStart(2, "0"); }) // Run this step
        .join(""); // Run this step
    } // End of this code block
    let hash = 2166136261; // Create a variable 'hash' whose value can change later
    for (let i = 0; i < password.length; i++) { // Repeat this step in a loop
      hash ^= password.charCodeAt(i); // Run this step
      hash = Math.imul(hash, 16777619); // Run this step
    } // End of this code block
    return (hash >>> 0).toString(16).padStart(8, "0"); // Send this result back and stop the function here
  } // End of this code block


  const menuToggle = document.getElementById("menuToggle"); // Find the HTML element with id 'menuToggle' so we can use it in JS
  const navLinks = document.getElementById("navLinks"); // Find the HTML element with id 'navLinks' so we can use it in JS

  menuToggle.addEventListener("click", function () { // Listen for a 'click' event and run code when it happens
    navLinks.classList.toggle("show"); // Turn a CSS class on or off depending on the condition
    const isOpen = navLinks.classList.contains("show"); // Create a fixed variable 'isOpen' that won't be reassigned
    menuToggle.setAttribute("aria-expanded", String(isOpen)); // Set an HTML attribute (helps with accessibility and screen readers)
    menuToggle.textContent = isOpen ? "✕" : "☰"; // Put plain text inside this element (safe against HTML injection)
  }); // Finish this event or loop action

  document.querySelectorAll(".nav-links a").forEach(function (link) { // Do the same action for every item in this list
    link.addEventListener("click", function () { // Listen for a 'click' event and run code when it happens
      navLinks.classList.remove("show"); // Remove a CSS class from this element
      menuToggle.setAttribute("aria-expanded", "false"); // Set an HTML attribute (helps with accessibility and screen readers)
      menuToggle.textContent = "☰"; // Put plain text inside this element (safe against HTML injection)
    }); // Finish this event or loop action
  }); // Finish this event or loop action


  const scrollProgress = document.getElementById("scrollProgress"); // Find the HTML element with id 'scrollProgress' so we can use it in JS
  const backToTop = document.createElement("button"); // Create a new HTML element in memory called 'backToTop'
  backToTop.type = "button"; // Run this step
  backToTop.className = "back-to-top"; // Run this step
  backToTop.setAttribute("aria-label", "Back to top"); // Set an HTML attribute (helps with accessibility and screen readers)
  backToTop.textContent = "↑"; // Put plain text inside this element (safe against HTML injection)
  document.body.appendChild(backToTop); // Add this element into the webpage so the user can see it

  backToTop.addEventListener("click", function () { // Listen for a 'click' event and run code when it happens
    window.scrollTo({ top: 0, behavior: "smooth" }); // Store the 'window.scrollTo({ top' value inside this object
  }); // Finish this event or loop action

  let scrollableHeight = 0; // Create a variable 'scrollableHeight' whose value can change later
  let scrollQueued = false; // Create a variable 'scrollQueued' whose value can change later

  function paintScroll() { // Create a reusable function named 'paintScroll'
    scrollQueued = false; // Run this step
    const y = window.scrollY; // Create a fixed variable 'y' that won't be reassigned
    const progress = scrollableHeight > 0 ? Math.min(1, Math.max(0, y / scrollableHeight)) : 0; // Create a fixed variable 'progress' that won't be reassigned
    scrollProgress.style.transform = "scaleX(" + progress + ")"; // Change this element's CSS style directly using JavaScript
    backToTop.classList.toggle("visible", y > 450); // Turn a CSS class on or off depending on the condition
    document.querySelector(".header").classList.toggle("scrolled", y > 10); // Turn a CSS class on or off depending on the condition
  } // End of this code block

  function queueScroll() { // Create a reusable function named 'queueScroll'
    if (scrollQueued) return; // Only run the next block if this condition is true
    scrollQueued = true; // Run this step
    requestAnimationFrame(paintScroll); // Wait for the browser's next screen repaint for smooth 60fps animation
  } // End of this code block

  function measurePage() { // Create a reusable function named 'measurePage'
    scrollableHeight = document.documentElement.scrollHeight - window.innerHeight; // Run this step
    queueScroll(); // Run this step
  } // End of this code block

  window.addEventListener("scroll", queueScroll, { passive: true }); // Listen for a 'scroll' event and run code when it happens
  window.addEventListener("resize", measurePage, { passive: true }); // Listen for a 'resize' event and run code when it happens
  if ("ResizeObserver" in window) { // Only run the next block if this condition is true
    new ResizeObserver(measurePage).observe(document.body); // Run this step
  } // End of this code block
  measurePage(); // Run this step


  const revealItems = document.querySelectorAll( // Find all matching HTML elements on the page for 'revealItems'
    ".intro-grid, .stats, .section-heading, .program-card, .faculty-card, .experience-card, .admission-copy, .inquiry-panel" // Run this step
  ); // Run this step
  revealItems.forEach(function (item, index) { // Do the same action for every item in this list
    item.classList.add("js-reveal"); // Add a CSS class to change how this element looks
    item.style.transitionDelay = (index % 3) * 80 + "ms"; // Change this element's CSS style directly using JavaScript
  }); // Finish this event or loop action

  if ("IntersectionObserver" in window) { // Only run the next block if this condition is true
    const revealObserver = new IntersectionObserver(function (entries, observer) { // Watch when elements scroll into view on the screen
      entries.forEach(function (entry) { // Do the same action for every item in this list
        if (entry.isIntersecting) { // Only run the next block if this condition is true
          entry.target.classList.add("is-visible"); // Add a CSS class to change how this element looks
          observer.unobserve(entry.target); // Run this step
        } // End of this code block
      }); // Finish this event or loop action
    }, { threshold: 0.12 }); // Store the '}, { threshold' value inside this object

    revealItems.forEach(function (item) { // Do the same action for every item in this list
      revealObserver.observe(item); // Run this step
    }); // Finish this event or loop action
  } else { // Otherwise, do this instead
    revealItems.forEach(function (item) { // Do the same action for every item in this list
      item.classList.add("is-visible"); // Add a CSS class to change how this element looks
    }); // Finish this event or loop action
  } // End of this code block


  const authModal = document.getElementById("authModal"); // Find the HTML element with id 'authModal' so we can use it in JS
  const authDialog = document.getElementById("authDialog"); // Find the HTML element with id 'authDialog' so we can use it in JS
  const loginOpenBtn = document.getElementById("loginOpenBtn"); // Find the HTML element with id 'loginOpenBtn' so we can use it in JS
  const gateLoginBtn = document.getElementById("gateLoginBtn"); // Find the HTML element with id 'gateLoginBtn' so we can use it in JS
  const authCloseBtn = document.getElementById("authCloseBtn"); // Find the HTML element with id 'authCloseBtn' so we can use it in JS
  const tabLogin = document.getElementById("tabLogin"); // Find the HTML element with id 'tabLogin' so we can use it in JS
  const tabSignup = document.getElementById("tabSignup"); // Find the HTML element with id 'tabSignup' so we can use it in JS
  const loginForm = document.getElementById("loginForm"); // Find the HTML element with id 'loginForm' so we can use it in JS
  const signupForm = document.getElementById("signupForm"); // Find the HTML element with id 'signupForm' so we can use it in JS
  const loginFeedback = document.getElementById("loginFeedback"); // Find the HTML element with id 'loginFeedback' so we can use it in JS
  const signupFeedback = document.getElementById("signupFeedback"); // Find the HTML element with id 'signupFeedback' so we can use it in JS
  const userControls = document.getElementById("userControls"); // Find the HTML element with id 'userControls' so we can use it in JS
  const headerUserName = document.getElementById("headerUserName"); // Find the HTML element with id 'headerUserName' so we can use it in JS
  const logoutBtn = document.getElementById("logoutBtn"); // Find the HTML element with id 'logoutBtn' so we can use it in JS


  const inquiryAuthGate = document.getElementById("inquiryAuthGate"); // Find the HTML element with id 'inquiryAuthGate' so we can use it in JS
  const inquiryFormCard = document.getElementById("inquiryFormCard"); // Find the HTML element with id 'inquiryFormCard' so we can use it in JS
  const myInquiriesSection = document.getElementById("my-inquiries"); // Find the HTML element with id 'myInquiriesSection' so we can use it in JS
  const myInquiriesNavLink = document.getElementById("myInquiriesNavLink"); // Find the HTML element with id 'myInquiriesNavLink' so we can use it in JS
  const inquiriesEmpty = document.getElementById("inquiriesEmpty"); // Find the HTML element with id 'inquiriesEmpty' so we can use it in JS
  const inquiriesTableWrap = document.getElementById("inquiriesTableWrap"); // Find the HTML element with id 'inquiriesTableWrap' so we can use it in JS
  const inquiriesTableBody = document.getElementById("inquiriesTableBody"); // Find the HTML element with id 'inquiriesTableBody' so we can use it in JS

  const fullNameInput = document.getElementById("fullName"); // Find the HTML element with id 'fullNameInput' so we can use it in JS
  const emailInput = document.getElementById("emailAddress"); // Find the HTML element with id 'emailInput' so we can use it in JS
  const mobileInput = document.getElementById("mobileNumber"); // Find the HTML element with id 'mobileInput' so we can use it in JS
  const programSelect = document.getElementById("academicProgram"); // Find the HTML element with id 'programSelect' so we can use it in JS
  const descriptionInput = document.getElementById("inquiryDescription"); // Find the HTML element with id 'descriptionInput' so we can use it in JS
  const charCounter = document.getElementById("charCounter"); // Find the HTML element with id 'charCounter' so we can use it in JS
  const inquiryFeedback = document.getElementById("inquiryFeedback"); // Find the HTML element with id 'inquiryFeedback' so we can use it in JS

  let pendingProgram = ""; // Create a variable 'pendingProgram' whose value can change later
  let lastFocusedElement = null; // Create a variable 'lastFocusedElement' whose value can change later

  function showBoxMessage(el, message, isSuccess) { // Create a reusable function named 'showBoxMessage'
    el.textContent = message; // Put plain text inside this element (safe against HTML injection)
    el.className = "feedback-box " + (isSuccess ? "success" : "error"); // Store the 'el.className = "feedback-box " + (isSuccess ? "success"' value inside this object
  } // End of this code block

  function clearBoxMessage(el) { // Create a reusable function named 'clearBoxMessage'
    el.textContent = ""; // Put plain text inside this element (safe against HTML injection)
    el.className = "feedback-box hidden"; // Run this step
  } // End of this code block

  function switchAuthTab(mode) { // Create a reusable function named 'switchAuthTab'
    const isLogin = mode === "login"; // Create a fixed variable 'isLogin' that won't be reassigned
    tabLogin.classList.toggle("active", isLogin); // Turn a CSS class on or off depending on the condition
    tabSignup.classList.toggle("active", !isLogin); // Turn a CSS class on or off depending on the condition
    tabLogin.setAttribute("aria-selected", String(isLogin)); // Set an HTML attribute (helps with accessibility and screen readers)
    tabSignup.setAttribute("aria-selected", String(!isLogin)); // Set an HTML attribute (helps with accessibility and screen readers)
    loginForm.classList.toggle("hidden", !isLogin); // Turn a CSS class on or off depending on the condition
    signupForm.classList.toggle("hidden", isLogin); // Turn a CSS class on or off depending on the condition
    clearBoxMessage(loginFeedback); // Hide and clear the message box
    clearBoxMessage(signupFeedback); // Hide and clear the message box
  } // End of this code block

  tabLogin.addEventListener("click", function () { switchAuthTab("login"); }); // Listen for a 'click' event and run code when it happens
  tabSignup.addEventListener("click", function () { switchAuthTab("signup"); }); // Listen for a 'click' event and run code when it happens

  function openAuthModal() { // Create a reusable function named 'openAuthModal'
    lastFocusedElement = document.activeElement; // Run this step
    switchAuthTab("login"); // Run this step
    authModal.classList.remove("hidden"); // Remove a CSS class from this element
    document.getElementById("loginEmail").focus(); // Move the keyboard cursor/focus to this element
  } // End of this code block

  function closeAuthModal() { // Create a reusable function named 'closeAuthModal'
    authModal.classList.add("hidden"); // Add a CSS class to change how this element looks
    if (lastFocusedElement) { // Only run the next block if this condition is true
      lastFocusedElement.focus(); // Move the keyboard cursor/focus to this element
    } // End of this code block
  } // End of this code block

  loginOpenBtn.addEventListener("click", openAuthModal); // Listen for a 'click' event and run code when it happens
  gateLoginBtn.addEventListener("click", openAuthModal); // Listen for a 'click' event and run code when it happens
  authCloseBtn.addEventListener("click", closeAuthModal); // Listen for a 'click' event and run code when it happens

  authModal.addEventListener("click", function (e) { // Listen for a 'click' event and run code when it happens
    if (e.target === authModal) { // Only run the next block if this condition is true
      closeAuthModal(); // Close the Login / Sign Up window
    } // End of this code block
  }); // Finish this event or loop action

  document.addEventListener("keydown", function (e) { // Listen for a 'keydown' event and run code when it happens
    if (authModal.classList.contains("hidden")) return; // Only run the next block if this condition is true
    if (e.key === "Escape") { // Only run the next block if this condition is true
      closeAuthModal(); // Close the Login / Sign Up window
      return; // Stop the function early here
    } // End of this code block
    if (e.key === "Tab") { // Only run the next block if this condition is true
      const focusable = Array.from( // Create a fixed variable 'focusable' that won't be reassigned
        authDialog.querySelectorAll("button:not(.hidden), input:not(.hidden)") // Store the 'authDialog.querySelectorAll("button' value inside this object
      ).filter(function (el) { return el.offsetParent !== null; }); // Run this step
      if (focusable.length === 0) return; // Only run the next block if this condition is true
      const first = focusable[0]; // Create a fixed variable 'first' that won't be reassigned
      const last = focusable[focusable.length - 1]; // Create a fixed variable 'last' that won't be reassigned
      if (e.shiftKey && document.activeElement === first) { // Only run the next block if this condition is true
        e.preventDefault(); // Stop the browser from refreshing the page on form submit
        last.focus(); // Move the keyboard cursor/focus to this element
      } else if (!e.shiftKey && document.activeElement === last) { // Otherwise, check this next condition
        e.preventDefault(); // Stop the browser from refreshing the page on form submit
        first.focus(); // Move the keyboard cursor/focus to this element
      } // End of this code block
    } // End of this code block
  }); // Finish this event or loop action

  document.querySelectorAll(".toggle-pw-btn").forEach(function (btn) { // Do the same action for every item in this list
    btn.addEventListener("click", function () { // Listen for a 'click' event and run code when it happens
      const target = document.getElementById(btn.getAttribute("data-target")); // Find the HTML element with id 'target' so we can use it in JS
      const show = target.type === "password"; // Create a fixed variable 'show' that won't be reassigned
      target.type = show ? "text" : "password"; // Store the 'target.type = show ? "text"' value inside this object
      btn.textContent = show ? "Hide" : "Show"; // Put plain text inside this element (safe against HTML injection)
    }); // Finish this event or loop action
  }); // Finish this event or loop action

  function renderInquiriesList(userEmail) { // Create a reusable function named 'renderInquiriesList'
    const allInquiries = readStorage(KEYS.inquiries, []); // Load saved data from the browser into 'allInquiries'
    const userInquiries = allInquiries.filter(function (item) { // Create a fixed variable 'userInquiries' that won't be reassigned
      return item.email.toLowerCase() === userEmail.toLowerCase(); // Send this result back and stop the function here
    }); // Finish this event or loop action

    inquiriesTableBody.textContent = ""; // Put plain text inside this element (safe against HTML injection)

    if (userInquiries.length === 0) { // Only run the next block if this condition is true
      inquiriesEmpty.classList.remove("hidden"); // Remove a CSS class from this element
      inquiriesTableWrap.classList.add("hidden"); // Add a CSS class to change how this element looks
      return; // Stop the function early here
    } // End of this code block

    inquiriesEmpty.classList.add("hidden"); // Add a CSS class to change how this element looks
    inquiriesTableWrap.classList.remove("hidden"); // Remove a CSS class from this element

    userInquiries.forEach(function (inq) { // Do the same action for every item in this list
      const tr = document.createElement("tr"); // Create a new HTML element in memory called 'tr'

      const tdId = document.createElement("td"); // Create a new HTML element in memory called 'tdId'
      tdId.textContent = inq.id; // Put plain text inside this element (safe against HTML injection)

      const tdDate = document.createElement("td"); // Create a new HTML element in memory called 'tdDate'
      tdDate.textContent = inq.date; // Put plain text inside this element (safe against HTML injection)

      const tdProgram = document.createElement("td"); // Create a new HTML element in memory called 'tdProgram'
      tdProgram.textContent = inq.program; // Put plain text inside this element (safe against HTML injection)

      const tdMsg = document.createElement("td"); // Create a new HTML element in memory called 'tdMsg'
      tdMsg.textContent = inq.message; // Put plain text inside this element (safe against HTML injection)

      const tdStatus = document.createElement("td"); // Create a new HTML element in memory called 'tdStatus'
      const statusSpan = document.createElement("span"); // Create a new HTML element in memory called 'statusSpan'
      statusSpan.className = "status-pill"; // Run this step
      statusSpan.textContent = inq.status; // Put plain text inside this element (safe against HTML injection)
      tdStatus.appendChild(statusSpan); // Add this element into the webpage so the user can see it

      tr.appendChild(tdId); // Add this element into the webpage so the user can see it
      tr.appendChild(tdDate); // Add this element into the webpage so the user can see it
      tr.appendChild(tdProgram); // Add this element into the webpage so the user can see it
      tr.appendChild(tdMsg); // Add this element into the webpage so the user can see it
      tr.appendChild(tdStatus); // Add this element into the webpage so the user can see it
      inquiriesTableBody.appendChild(tr); // Add this element into the webpage so the user can see it
    }); // Finish this event or loop action
  } // End of this code block

  function updateSessionUI() { // Create a reusable function named 'updateSessionUI'
    const session = readStorage(KEYS.session, null); // Load saved data from the browser into 'session'
    if (session && session.email) { // Only run the next block if this condition is true
      loginOpenBtn.classList.add("hidden"); // Add a CSS class to change how this element looks
      userControls.classList.remove("hidden"); // Remove a CSS class from this element
      headerUserName.textContent = session.name; // Put plain text inside this element (safe against HTML injection)

      inquiryAuthGate.classList.add("hidden"); // Add a CSS class to change how this element looks
      inquiryFormCard.classList.remove("hidden"); // Remove a CSS class from this element
      myInquiriesSection.classList.remove("hidden"); // Remove a CSS class from this element
      myInquiriesNavLink.classList.remove("hidden"); // Remove a CSS class from this element

      fullNameInput.value = session.name; // Run this step
      emailInput.value = session.email; // Run this step
      if (pendingProgram) { // Only run the next block if this condition is true
        programSelect.value = pendingProgram; // Run this step
        pendingProgram = ""; // Run this step
      } // End of this code block
      renderInquiriesList(session.email); // Update the 'My Inquiries' table with the latest submissions
    } else { // Otherwise, do this instead
      loginOpenBtn.classList.remove("hidden"); // Remove a CSS class from this element
      userControls.classList.add("hidden"); // Add a CSS class to change how this element looks
      headerUserName.textContent = ""; // Put plain text inside this element (safe against HTML injection)

      inquiryAuthGate.classList.remove("hidden"); // Remove a CSS class from this element
      inquiryFormCard.classList.add("hidden"); // Add a CSS class to change how this element looks
      myInquiriesSection.classList.add("hidden"); // Add a CSS class to change how this element looks
      myInquiriesNavLink.classList.add("hidden"); // Add a CSS class to change how this element looks
    } // End of this code block
  } // End of this code block

  function isValidEmail(email) { // Create a reusable function named 'isValidEmail'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); // Send this result back and stop the function here
  } // End of this code block

  signupForm.addEventListener("submit", async function (e) { // Listen for a 'submit' event and run code when it happens
    e.preventDefault(); // Stop the browser from refreshing the page on form submit
    const name = document.getElementById("signupName").value.trim(); // Find the HTML element with id 'name' so we can use it in JS
    const email = document.getElementById("signupEmail").value.trim().toLowerCase(); // Find the HTML element with id 'email' so we can use it in JS
    const pw = document.getElementById("signupPassword").value; // Find the HTML element with id 'pw' so we can use it in JS
    const confirm = document.getElementById("signupConfirm").value; // Find the HTML element with id 'confirm' so we can use it in JS

    if (name.replace(/[^A-Za-z]/g, "").length < 3) { // Only run the next block if this condition is true
      showBoxMessage(signupFeedback, "Full name must contain at least 3 letters.", false); // Show a success or error message box to the user
      return; // Stop the function early here
    } // End of this code block
    if (!isValidEmail(email)) { // Only run the next block if this condition is true
      showBoxMessage(signupFeedback, "Please enter a valid email address.", false); // Show a success or error message box to the user
      return; // Stop the function early here
    } // End of this code block
    if (pw.length < 6) { // Only run the next block if this condition is true
      showBoxMessage(signupFeedback, "Password must be at least 6 characters.", false); // Show a success or error message box to the user
      return; // Stop the function early here
    } // End of this code block
    if (pw !== confirm) { // Only run the next block if this condition is true
      showBoxMessage(signupFeedback, "Passwords do not match.", false); // Show a success or error message box to the user
      return; // Stop the function early here
    } // End of this code block

    const users = readStorage(KEYS.users, []); // Load saved data from the browser into 'users'
    if (users.some(function (u) { return u.email.toLowerCase() === email; })) { // Only run the next block if this condition is true
      showBoxMessage(signupFeedback, "An account with this email already exists.", false); // Show a success or error message box to the user
      return; // Stop the function early here
    } // End of this code block

    const passwordHash = await hashPassword(pw); // Create a fixed variable 'passwordHash' that won't be reassigned
    users.push({ name: name, email: email, passwordHash: passwordHash }); // Store the 'users.push({ name' value inside this object
    writeStorage(KEYS.users, users); // Save the updated information in the browser
    writeStorage(KEYS.session, { name: name, email: email }); // Save the updated information in the browser

    signupForm.reset(); // Run this step
    closeAuthModal(); // Close the Login / Sign Up window
    updateSessionUI(); // Refresh the page to match whether the user is logged in or out
    document.getElementById("admissions").scrollIntoView(); // Scroll the page smoothly down to this section
  }); // Finish this event or loop action

  loginForm.addEventListener("submit", async function (e) { // Listen for a 'submit' event and run code when it happens
    e.preventDefault(); // Stop the browser from refreshing the page on form submit
    const email = document.getElementById("loginEmail").value.trim().toLowerCase(); // Find the HTML element with id 'email' so we can use it in JS
    const pw = document.getElementById("loginPassword").value; // Find the HTML element with id 'pw' so we can use it in JS

    if (!isValidEmail(email) || !pw) { // Only run the next block if this condition is true
      showBoxMessage(loginFeedback, "Please enter your email and password.", false); // Show a success or error message box to the user
      return; // Stop the function early here
    } // End of this code block

    const users = readStorage(KEYS.users, []); // Load saved data from the browser into 'users'
    const user = users.find(function (u) { return u.email.toLowerCase() === email; }); // Create a fixed variable 'user' that won't be reassigned
    const enteredHash = await hashPassword(pw); // Create a fixed variable 'enteredHash' that won't be reassigned

    if (!user || user.passwordHash !== enteredHash) { // Only run the next block if this condition is true
      showBoxMessage(loginFeedback, "Incorrect email or password.", false); // Show a success or error message box to the user
      return; // Stop the function early here
    } // End of this code block

    writeStorage(KEYS.session, { name: user.name, email: user.email }); // Save the updated information in the browser
    loginForm.reset(); // Run this step
    closeAuthModal(); // Close the Login / Sign Up window
    updateSessionUI(); // Refresh the page to match whether the user is logged in or out
    document.getElementById("admissions").scrollIntoView(); // Scroll the page smoothly down to this section
  }); // Finish this event or loop action

  logoutBtn.addEventListener("click", function () { // Listen for a 'click' event and run code when it happens
    removeStorage(KEYS.session); // Run this step
    clearBoxMessage(inquiryFeedback); // Hide and clear the message box
    updateSessionUI(); // Refresh the page to match whether the user is logged in or out
  }); // Finish this event or loop action


  document.querySelectorAll(".ask-program-btn").forEach(function (btn) { // Do the same action for every item in this list
    btn.addEventListener("click", function () { // Listen for a 'click' event and run code when it happens
      const chosen = btn.getAttribute("data-program"); // Create a fixed variable 'chosen' that won't be reassigned
      const session = readStorage(KEYS.session, null); // Load saved data from the browser into 'session'
      if (session) { // Only run the next block if this condition is true
        programSelect.value = chosen; // Run this step
        document.getElementById("admissions").scrollIntoView(); // Scroll the page smoothly down to this section
        mobileInput.focus(); // Move the keyboard cursor/focus to this element
      } else { // Otherwise, do this instead
        pendingProgram = chosen; // Run this step
        document.getElementById("admissions").scrollIntoView(); // Scroll the page smoothly down to this section
        openAuthModal(); // Pop open the Login / Sign Up window
      } // End of this code block
    }); // Finish this event or loop action
  }); // Finish this event or loop action


  descriptionInput.addEventListener("input", function () { // Listen for a 'input' event and run code when it happens
    charCounter.textContent = descriptionInput.value.length + " / 500"; // Put plain text inside this element (safe against HTML injection)
  }); // Finish this event or loop action


  const inquiryForm = document.getElementById("inquiryForm"); // Find the HTML element with id 'inquiryForm' so we can use it in JS
  const fullNameError = document.getElementById("fullNameError"); // Find the HTML element with id 'fullNameError' so we can use it in JS
  const emailError = document.getElementById("emailError"); // Find the HTML element with id 'emailError' so we can use it in JS
  const mobileError = document.getElementById("mobileError"); // Find the HTML element with id 'mobileError' so we can use it in JS
  const programError = document.getElementById("programError"); // Find the HTML element with id 'programError' so we can use it in JS
  const descriptionError = document.getElementById("descriptionError"); // Find the HTML element with id 'descriptionError' so we can use it in JS

  function setFieldError(inputEl, errorEl, message) { // Create a reusable function named 'setFieldError'
    errorEl.textContent = message; // Put plain text inside this element (safe against HTML injection)
    inputEl.classList.toggle("invalid", Boolean(message)); // Turn a CSS class on or off depending on the condition
  } // End of this code block

  function isValidPakistaniMobile(mobile) { // Create a reusable function named 'isValidPakistaniMobile'
    const cleaned = mobile.replace(/[\s-]/g, ""); // Create a fixed variable 'cleaned' that won't be reassigned
    return /^(\+923\d{9}|03\d{9})$/.test(cleaned); // Send this result back and stop the function here
  } // End of this code block

  inquiryForm.addEventListener("submit", function (e) { // Listen for a 'submit' event and run code when it happens
    e.preventDefault(); // Stop the browser from refreshing the page on form submit
    clearBoxMessage(inquiryFeedback); // Hide and clear the message box

    const session = readStorage(KEYS.session, null); // Load saved data from the browser into 'session'
    if (!session) { // Only run the next block if this condition is true
      openAuthModal(); // Pop open the Login / Sign Up window
      return; // Stop the function early here
    } // End of this code block

    const nameVal = fullNameInput.value.trim(); // Create a fixed variable 'nameVal' that won't be reassigned
    const emailVal = emailInput.value.trim(); // Create a fixed variable 'emailVal' that won't be reassigned
    const mobileVal = mobileInput.value.trim(); // Create a fixed variable 'mobileVal' that won't be reassigned
    const programVal = programSelect.value.trim(); // Create a fixed variable 'programVal' that won't be reassigned
    const descVal = descriptionInput.value.trim(); // Create a fixed variable 'descVal' that won't be reassigned

    let firstInvalid = null; // Create a variable 'firstInvalid' whose value can change later

    if (nameVal.replace(/[^A-Za-z]/g, "").length < 3) { // Only run the next block if this condition is true
      setFieldError(fullNameInput, fullNameError, "Full Name must contain at least 3 letters."); // Show or clear the red error message under this input box
      firstInvalid = firstInvalid || fullNameInput; // Run this step
    } else { // Otherwise, do this instead
      setFieldError(fullNameInput, fullNameError, ""); // Show or clear the red error message under this input box
    } // End of this code block

    if (!isValidEmail(emailVal)) { // Only run the next block if this condition is true
      setFieldError(emailInput, emailError, "Please enter a valid email address."); // Show or clear the red error message under this input box
      firstInvalid = firstInvalid || emailInput; // Run this step
    } else { // Otherwise, do this instead
      setFieldError(emailInput, emailError, ""); // Show or clear the red error message under this input box
    } // End of this code block

    if (!isValidPakistaniMobile(mobileVal)) { // Only run the next block if this condition is true
      setFieldError(mobileInput, mobileError, "Enter a valid Pakistani mobile number (03XXXXXXXXX or +923XXXXXXXXX)."); // Show or clear the red error message under this input box
      firstInvalid = firstInvalid || mobileInput; // Run this step
    } else { // Otherwise, do this instead
      setFieldError(mobileInput, mobileError, ""); // Show or clear the red error message under this input box
    } // End of this code block

    if (!programVal) { // Only run the next block if this condition is true
      setFieldError(programSelect, programError, "Please select an academic program."); // Show or clear the red error message under this input box
      firstInvalid = firstInvalid || programSelect; // Run this step
    } else { // Otherwise, do this instead
      setFieldError(programSelect, programError, ""); // Show or clear the red error message under this input box
    } // End of this code block

    if (descVal.length < 10 || descVal.length > 500) { // Only run the next block if this condition is true
      setFieldError(descriptionInput, descriptionError, "Description must be between 10 and 500 characters."); // Show or clear the red error message under this input box
      firstInvalid = firstInvalid || descriptionInput; // Run this step
    } else { // Otherwise, do this instead
      setFieldError(descriptionInput, descriptionError, ""); // Show or clear the red error message under this input box
    } // End of this code block

    if (firstInvalid) { // Only run the next block if this condition is true
      firstInvalid.focus(); // Move the keyboard cursor/focus to this element
      return; // Stop the function early here
    } // End of this code block

    const nextNum = Number(readStorage(KEYS.counter, 0)) + 1; // Load saved data from the browser into 'nextNum'
    writeStorage(KEYS.counter, nextNum); // Save the updated information in the browser
    const inquiryId = "CT-2026-" + String(nextNum).padStart(3, "0"); // Create a fixed variable 'inquiryId' that won't be reassigned

    const today = new Date().toISOString().slice(0, 10); // Create a fixed variable 'today' that won't be reassigned
    const allInquiries = readStorage(KEYS.inquiries, []); // Load saved data from the browser into 'allInquiries'
    allInquiries.push({ // Run this step
      id: inquiryId, // Store the 'id' value inside this object
      date: today, // Store the 'date' value inside this object
      name: nameVal, // Store the 'name' value inside this object
      email: emailVal, // Store the 'email' value inside this object
      mobile: mobileVal.replace(/[\s-]/g, ""), // Store the 'mobile' value inside this object
      program: programVal, // Store the 'program' value inside this object
      message: descVal, // Store the 'message' value inside this object
      status: "Submitted" // Store the 'status' value inside this object
    }); // Finish this event or loop action
    writeStorage(KEYS.inquiries, allInquiries); // Save the updated information in the browser

    showBoxMessage( // Show a success or error message box to the user
      inquiryFeedback, // Run this step
      "Inquiry submitted successfully! Your Inquiry ID is " + inquiryId + ".", // Run this step
      true // Run this step
    ); // Run this step

    mobileInput.value = ""; // Run this step
    programSelect.value = ""; // Run this step
    descriptionInput.value = ""; // Run this step
    charCounter.textContent = "0 / 500"; // Put plain text inside this element (safe against HTML injection)
    renderInquiriesList(session.email); // Update the 'My Inquiries' table with the latest submissions
  }); // Finish this event or loop action


  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; // Check the user's device or motion settings


  function finishReveal(item) { // Create a reusable function named 'finishReveal'
    item.classList.remove("js-reveal", "is-visible"); // Remove a CSS class from this element
    item.style.transitionDelay = ""; // Change this element's CSS style directly using JavaScript
  } // End of this code block
  revealItems.forEach(function (item) { // Do the same action for every item in this list
    if (reduceMotion) { // Only run the next block if this condition is true
      finishReveal(item); // Run this step
      return; // Stop the function early here
    } // End of this code block
    item.addEventListener("transitionend", function done(e) { // Listen for a 'transitionend' event and run code when it happens
      if (e.target !== item || e.propertyName !== "transform" || !item.classList.contains("is-visible")) return; // Only run the next block if this condition is true
      item.removeEventListener("transitionend", done); // Run this step
      finishReveal(item); // Run this step
    }); // Finish this event or loop action
  }); // Finish this event or loop action


  const statsBlock = document.querySelector(".stats"); // Find the first matching HTML element on the page for 'statsBlock'
  if (!reduceMotion && statsBlock && "IntersectionObserver" in window) { // Only run the next block if this condition is true
    const numbers = Array.from(statsBlock.querySelectorAll("strong")).map(function (el) { // Find all matching HTML elements on the page for 'numbers'
      const target = Number(el.textContent); // Create a fixed variable 'target' that won't be reassigned
      el.textContent = "00"; // Put plain text inside this element (safe against HTML injection)
      return { el: el, target: target }; // Send this result back and stop the function here
    }); // Finish this event or loop action
    const statsObserver = new IntersectionObserver(function (entries) { // Watch when elements scroll into view on the screen
      if (!entries[0].isIntersecting) return; // Only run the next block if this condition is true
      statsObserver.disconnect(); // Run this step
      const start = performance.now(); // Create a fixed variable 'start' that won't be reassigned
      (function tick(now) { // Run this step
        const t = Math.min(1, Math.max(0, (now - start) / 1200)); // Create a fixed variable 't' that won't be reassigned
        numbers.forEach(function (n) { // Do the same action for every item in this list
          n.el.textContent = String(Math.round(n.target * t)).padStart(2, "0"); // Put plain text inside this element (safe against HTML injection)
        }); // Finish this event or loop action
        if (t < 1) requestAnimationFrame(tick); // Only run the next block if this condition is true
      })(start); // Run this step
    }, { threshold: 0.6 }); // Store the '}, { threshold' value inside this object
    statsObserver.observe(statsBlock); // Run this step
  } // End of this code block


  const hero = document.querySelector(".hero"); // Find the first matching HTML element on the page for 'hero'
  const heroArt = document.querySelector(".hero-art"); // Find the first matching HTML element on the page for 'heroArt'
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) { // Only run the next block if this condition is true
    let mouse = null; // Create a variable 'mouse' whose value can change later
    hero.addEventListener("mousemove", function (e) { // Listen for a 'mousemove' event and run code when it happens
      const queued = mouse !== null; // Create a fixed variable 'queued' that won't be reassigned
      mouse = e; // Run this step
      if (queued) return; // Only run the next block if this condition is true
      requestAnimationFrame(function () { // Wait for the browser's next screen repaint for smooth 60fps animation
        const box = hero.getBoundingClientRect(); // Measure the exact size and position of the element on screen
        const x = (mouse.clientX - box.left) / box.width - 0.5; // Create a fixed variable 'x' that won't be reassigned
        const y = (mouse.clientY - box.top) / box.height - 0.5; // Create a fixed variable 'y' that won't be reassigned
        heroArt.style.translate = x * 24 + "px " + y * 24 + "px"; // Change this element's CSS style directly using JavaScript
        mouse = null; // Run this step
      }); // Finish this event or loop action
    }, { passive: true }); // Finish listening for scroll/mouse (passive keeps scrolling smooth)
    hero.addEventListener("mouseleave", function () { // Listen for a 'mouseleave' event and run code when it happens
      heroArt.style.translate = ""; // Change this element's CSS style directly using JavaScript
    }); // Finish this event or loop action
  } // End of this code block


  inquiryForm.addEventListener("submit", function () { // Listen for a 'submit' event and run code when it happens
    inquiryForm.querySelectorAll("input, select, textarea").forEach(function (field) { // Do the same action for every item in this list
      field.classList.remove("shake"); // Remove a CSS class from this element
      if (field.classList.contains("invalid")) { // Only run the next block if this condition is true
        void field.offsetWidth; // Run this step
        field.classList.add("shake"); // Add a CSS class to change how this element looks
      } // End of this code block
    }); // Finish this event or loop action
  }); // Finish this event or loop action


  const profileView = document.getElementById("profileView"); // Find the HTML element with id 'profileView' so we can use it in JS
  const profileBody = profileView.querySelector(".profile-body"); // Find the first matching HTML element on the page for 'profileBody'
  let profileCard = null; // Create a variable 'profileCard' whose value can change later
  let profileClosing = false; // Create a variable 'profileClosing' whose value can change later


  function cardTransform(card) { // Create a reusable function named 'cardTransform'
    const from = card.getBoundingClientRect(); // Measure the exact size and position of the element on screen
    const to = profileView.getBoundingClientRect(); // Measure the exact size and position of the element on screen
    const x = from.left + from.width / 2 - (to.left + to.width / 2); // Create a fixed variable 'x' that won't be reassigned
    const y = from.top + from.height / 2 - (to.top + to.height / 2); // Create a fixed variable 'y' that won't be reassigned
    return "translate(" + x + "px, " + y + "px) scale(" + from.width / to.width + ")"; // Send this result back and stop the function here
  } // End of this code block

  function openProfile(card) { // Create a reusable function named 'openProfile'
    profileCard = card; // Run this step
    const photo = card.querySelector(".faculty-photo img"); // Find the first matching HTML element on the page for 'photo'
    const bigPhoto = document.getElementById("profilePhoto"); // Find the HTML element with id 'bigPhoto' so we can use it in JS
    bigPhoto.src = photo.currentSrc || photo.src; // Draw shapes or text onto the 2D canvas
    bigPhoto.alt = photo.alt; // Draw shapes or text onto the 2D canvas
    document.getElementById("profileRole").textContent = card.querySelector(".faculty-role").textContent; // Put plain text inside this element (safe against HTML injection)
    document.getElementById("profileName").textContent = photo.alt; // Put plain text inside this element (safe against HTML injection)
    document.getElementById("profileTitle").textContent = card.querySelector(".faculty-info p").textContent; // Put plain text inside this element (safe against HTML injection)
    document.getElementById("profileMore").replaceChildren( // Add this element into the webpage so the user can see it
      card.querySelector(".profile-more").content.cloneNode(true) // Run this step
    ); // Run this step
    profileView.showModal(); // Run this step
    profileView.scrollTop = 0; // Run this step

    if (reduceMotion || !profileView.animate) return; // Only run the next block if this condition is true
    profileView.animate( // Play a smooth animation on this element
      [{ transform: cardTransform(card), opacity: 0.4 }, { transform: "none", opacity: 1 }], // Store the '[{ transform' value inside this object
      { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" } // Store the '{ duration' value inside this object
    ); // Run this step
    profileBody.animate( // Play a smooth animation on this element
      [{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], // Store the '[{ opacity' value inside this object
      { duration: 350, delay: 220, easing: "ease-out", fill: "backwards" } // Store the '{ duration' value inside this object
    ); // Run this step
  } // End of this code block

  function closeProfile() { // Create a reusable function named 'closeProfile'
    if (!profileView.open || profileClosing) return; // Only run the next block if this condition is true
    if (reduceMotion || !profileView.animate) { // Only run the next block if this condition is true
      profileView.close(); // Run this step
      return; // Stop the function early here
    } // End of this code block
    profileClosing = true; // Run this step
    profileView.classList.add("fx-closing"); // Add a CSS class to change how this element looks
    profileView.animate( // Play a smooth animation on this element
      [{ transform: "none", opacity: 1 }, { transform: cardTransform(profileCard), opacity: 0 }], // Store the '[{ transform' value inside this object
      { duration: 300, easing: "cubic-bezier(0.4, 0, 0.2, 1)" } // Store the '{ duration' value inside this object
    ).onfinish = function () { // Run this step
      profileClosing = false; // Run this step
      profileView.close(); // Run this step
      profileView.classList.remove("fx-closing"); // Remove a CSS class from this element
    }; // Run this step
  } // End of this code block

  document.querySelectorAll(".faculty-card").forEach(function (card) { // Do the same action for every item in this list
    card.querySelector(".name-btn").addEventListener("click", function () { openProfile(card); }); // Listen for a 'click' event and run code when it happens
  }); // Finish this event or loop action
  document.getElementById("profileClose").addEventListener("click", closeProfile); // Listen for a 'click' event and run code when it happens

  profileView.addEventListener("click", function (e) { // Listen for a 'click' event and run code when it happens
    if (e.target === profileView) closeProfile(); // Only run the next block if this condition is true
  }); // Finish this event or loop action
  profileView.addEventListener("cancel", function (e) { // Listen for a 'cancel' event and run code when it happens
    e.preventDefault(); // Stop the browser from refreshing the page on form submit
    closeProfile(); // Run this step
  }); // Finish this event or loop action

  updateSessionUI(); // Refresh the page to match whether the user is logged in or out


  const still = matchMedia("(prefers-reduced-motion: reduce)").matches; // Check the user's device or motion settings
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches; // Check the user's device or motion settings
  const all = (s) => Array.from(document.querySelectorAll(s)); // Find all matching HTML elements on the page for 'all'


  (function () { // Run this step
    const art = document.querySelector(".hero-art"); // Find the first matching HTML element on the page for 'art'
    if (!art) return; // Only run the next block if this condition is true
    const cv = document.createElement("canvas"); // Create a new HTML element in memory called 'cv'
    const cap = document.createElement("div"); // Create a new HTML element in memory called 'cap'
    cv.className = "fx-canvas"; cap.className = "fx-caption"; // Run this step
    cv.tabIndex = 0; cv.setAttribute("role", "button"); // Set an HTML attribute (helps with accessibility and screen readers)
    cv.setAttribute("aria-label", "Show the next particle shape"); // Set an HTML attribute (helps with accessibility and screen readers)
    art.append(cv, cap); // Add this element into the webpage so the user can see it
    const ctx = cv.getContext("2d"); // Create a fixed variable 'ctx' that won't be reassigned
    if (!ctx) return; // Only run the next block if this condition is true
    const shapes = [["CT", "Creative Technology"], ["</>", "Software Engineering"], ["AI", "Artificial Intelligence"], ["play", "Gaming and Multimedia"]]; // Create a fixed variable 'shapes' that won't be reassigned
    let w = 0, h = 0, index = 0, visible = true, running = false, timer; // Create a variable 'w' whose value can change later
    const mouse = { x: -999, y: -999 }; // Create a fixed variable 'mouse' that won't be reassigned
    const dots = Array.from({ length: 450 }, (_, i) => ({ // Create a fixed variable 'dots' that won't be reassigned
      x: Math.random() * 600 - 100, y: Math.random() * 500 - 70, vx: 0, vy: 0, tx: 0, ty: 0, // Store the 'x' value inside this object
      r: 1.4 + Math.random() * 1.6, c: ["#f4c4cf", "#e7a7b6", "#c97b8e", "#9e475c"][i % 4] // Store the 'r' value inside this object
    })); // Run this step
    function shape(n) { // Create a reusable function named 'shape'
      const off = document.createElement("canvas"); // Create a new HTML element in memory called 'off'
      off.width = off.height = 300; // Run this step
      const o = off.getContext("2d", { willReadFrequently: true }); // Create a fixed variable 'o' that won't be reassigned
      if (shapes[n][0] === "play") { // Only run the next block if this condition is true
        o.moveTo(80, 50); o.lineTo(250, 150); o.lineTo(80, 250); o.fill(); // Draw shapes or text onto the 2D canvas
      } else { // Otherwise, do this instead
        o.font = "700 150px 'Space Grotesk', Arial, sans-serif"; // Draw shapes or text onto the 2D canvas
        o.textAlign = "center"; o.textBaseline = "middle"; // Draw shapes or text onto the 2D canvas
        o.fillText(shapes[n][0], 150, 155, 280); // Draw shapes or text onto the 2D canvas
      } // End of this code block
      const data = o.getImageData(0, 0, 300, 300).data, pts = []; // Create a fixed variable 'data' that won't be reassigned
      for (let y = 0; y < 300; y += 5) for (let x = 0; x < 300; x += 5) if (data[(y * 300 + x) * 4 + 3] > 128) pts.push([x, y]); // Repeat this step in a loop
      pts.sort(() => Math.random() - 0.5); // Run this step
      const s = Math.min(w, h) / 300 * 0.9; // Create a fixed variable 's' that won't be reassigned
      dots.forEach((d, i) => { // Do the same action for every item in this list
        const p = pts[i % pts.length] || [150, 150]; // Create a fixed variable 'p' that won't be reassigned
        d.tx = w / 2 + (p[0] - 150) * s + (Math.random() - 0.5) * 3; // Run this step
        d.ty = h / 2 + (p[1] - 150) * s + (Math.random() - 0.5) * 3; // Run this step
      }); // Finish this event or loop action
      cap.textContent = shapes[n][1]; // Put plain text inside this element (safe against HTML injection)
    } // End of this code block
    function draw() { // Create a reusable function named 'draw'
      ctx.clearRect(0, 0, w, h); // Draw shapes or text onto the 2D canvas
      dots.forEach((d) => { // Do the same action for every item in this list
        if (still) { d.x = d.tx; d.y = d.ty; } // Only run the next block if this condition is true
        else { // Run this step
          const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy) || 1; // Create a fixed variable 'dx' that won't be reassigned
          if (dist < 70) { d.vx += dx / dist * (70 - dist) * 0.05; d.vy += dy / dist * (70 - dist) * 0.05; } // Only run the next block if this condition is true
          d.vx = (d.vx + (d.tx - d.x) * 0.018) * 0.86; // Run this step
          d.vy = (d.vy + (d.ty - d.y) * 0.018) * 0.86; // Run this step
          d.x += d.vx; d.y += d.vy; // Run this step
        } // End of this code block
      }); // Finish this event or loop action

      for (let c = 0; c < 4; c++) { // Repeat this step in a loop
        ctx.beginPath(); // Draw shapes or text onto the 2D canvas
        for (let i = c; i < dots.length; i += 4) { const d = dots[i]; ctx.moveTo(d.x + d.r, d.y); ctx.arc(d.x, d.y, d.r, 0, 7); } // Draw shapes or text onto the 2D canvas
        ctx.fillStyle = dots[c].c; ctx.fill(); // Draw shapes or text onto the 2D canvas
      } // End of this code block
    } // End of this code block
    function loop() { if (!visible || still) { running = false; return; } if (!document.querySelector("dialog[open]")) draw(); requestAnimationFrame(loop); } // Create a reusable function named 'loop'
    function start() { if (!running) { running = true; loop(); } } // Create a reusable function named 'start'
    function next() { // Create a reusable function named 'next'
      index = (index + 1) % shapes.length; shape(index); // Run this step
      if (still) draw(); // Only run the next block if this condition is true
      clearInterval(timer); // Run this step
      if (!still) timer = setInterval(next, 4000); // Only run the next block if this condition is true
    } // End of this code block
    function size() { // Create a reusable function named 'size'
      const ratio = Math.min(devicePixelRatio || 1, 1.5); // Create a fixed variable 'ratio' that won't be reassigned
      w = art.clientWidth; h = art.clientHeight; // Run this step
      cv.width = w * ratio; cv.height = h * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0); // Draw shapes or text onto the 2D canvas
      shape(index); draw(); // Run this step
    } // End of this code block
    cv.addEventListener("click", next); // Listen for a 'click' event and run code when it happens
    cv.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } }); // Listen for a 'keydown' event and run code when it happens
    cv.addEventListener("pointermove", (e) => { const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; }); // Listen for a 'pointermove' event and run code when it happens
    cv.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; }); // Listen for a 'pointerleave' event and run code when it happens
    addEventListener("resize", size); // Listen for a 'resize' event on the browser window
    size(); document.fonts && document.fonts.ready.then(size); // Run this step
    if (!still) timer = setInterval(next, 4000); // Only run the next block if this condition is true
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) start(); }).observe(art); // Run this step
    start(); // Run this step
  })(); // Run this self-contained section right away


  const spy = new IntersectionObserver((entries) => entries.forEach((e) => { // Watch when elements scroll into view on the screen
    if (e.isIntersecting) all(".nav-links a").forEach((a) => a.classList.toggle("fx-current", a.hash === "#" + e.target.id)); // Only run the next block if this condition is true
  }), { rootMargin: "-45% 0px -50% 0px" }); // Store the '}), { rootMargin' value inside this object
  all("#programs, #faculty, #experience, #admissions, #my-inquiries").forEach((s) => spy.observe(s)); // Do the same action for every item in this list

  if (still) return; // Only run the next block if this condition is true


  const h1 = document.querySelector(".hero h1"); // Find the first matching HTML element on the page for 'h1'
  if (h1) { // Only run the next block if this condition is true
    h1.classList.add("fx-title"); // Add a CSS class to change how this element looks
    h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/).map((l) => '<span class="fx-line"><span>' + l.trim() + "</span></span>").join(""); // Put HTML tags inside this element
  } // End of this code block


  const seen = new IntersectionObserver((entries) => entries.forEach((e) => { // Watch when elements scroll into view on the screen
    if (e.isIntersecting) { e.target.classList.add("fx-in"); seen.unobserve(e.target); } // Only run the next block if this condition is true
  }), { threshold: 0.4 }); // Store the '}), { threshold' value inside this object
  all("main h2").forEach((h) => { // Do the same action for every item in this list
    let i = 0; // Create a variable 'i' whose value can change later
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = []; // Create a fixed variable 'walker' that won't be reassigned
    while (walker.nextNode()) nodes.push(walker.currentNode); // Run this step
    nodes.forEach((n) => n.replaceWith(...n.textContent.split(/(\s+)/).filter(Boolean).map((t) => { // Do the same action for every item in this list
      if (!t.trim()) return document.createTextNode(t); // Only run the next block if this condition is true
      const s = document.createElement("span"); // Create a new HTML element in memory called 's'
      s.className = "fx-w"; s.textContent = t; s.style.setProperty("--i", i++); // Put plain text inside this element (safe against HTML injection)
      return s; // Send this result back and stop the function here
    }))); // Run this step
    h.classList.add("fx-split"); seen.observe(h); // Add a CSS class to change how this element looks
  }); // Finish this event or loop action


  const heroEl = document.querySelector(".hero"); // Find the first matching HTML element on the page for 'heroEl'
  const band = document.createElement("div"); // Create a new HTML element in memory called 'band'
  band.className = "fx-marquee"; band.setAttribute("aria-hidden", "true"); // Set an HTML attribute (helps with accessibility and screen readers)
  const words = ["Software Engineering", "Artificial Intelligence", "Game Design", "Animation", "UI/UX", "Computer Vision"] // Create a fixed variable 'words' that won't be reassigned
    .map((t) => "<span>" + t + "</span><span>✳</span>").join(""); // Run this step
  band.innerHTML = '<div class="fx-track">' + words + words + "</div>"; // Put HTML tags inside this element
  if (heroEl) heroEl.after(band); // Only run the next block if this condition is true
  const content = document.querySelector(".hero-content"); // Find the first matching HTML element on the page for 'content'
  let queued = false; // Create a variable 'queued' whose value can change later

  if (content) { // Only run the next block if this condition is true
    addEventListener("scroll", () => { // Listen for a 'scroll' event on the browser window
      if (queued) return; // Only run the next block if this condition is true
      queued = true; // Run this step
      requestAnimationFrame(() => { // Wait for the browser's next screen repaint for smooth 60fps animation
        queued = false; // Run this step
        const p = Math.min(1, scrollY / innerHeight); // Create a fixed variable 'p' that won't be reassigned
        content.style.translate = "0 " + p * 70 + "px"; // Change this element's CSS style directly using JavaScript
        content.style.opacity = 1 - p * 0.7; // Change this element's CSS style directly using JavaScript
      }); // Finish this event or loop action
    }, { passive: true }); // Finish listening for scroll/mouse (passive keeps scrolling smooth)
  } // End of this code block

  if (!fine) return; // Only run the next block if this condition is true


  all(".program-card, .faculty-card, .experience-card").forEach((card) => { // Do the same action for every item in this list
    const glow = document.createElement("span"); // Create a new HTML element in memory called 'glow'
    glow.className = "fx-glow"; card.classList.add("fx-tilt"); card.append(glow); // Add a CSS class to change how this element looks
    card.addEventListener("pointermove", (e) => { // Listen for a 'pointermove' event and run code when it happens
      const b = card.getBoundingClientRect(); // Measure the exact size and position of the element on screen
      const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height; // Create a fixed variable 'px' that won't be reassigned
      const rx = 0.5 - py, ry = px - 0.5; // Create a fixed variable 'rx' that won't be reassigned
      card.style.rotate = (rx || 0.001) + " " + ry + " 0 " + Math.hypot(rx, ry) * 9 + "deg"; // Change this element's CSS style directly using JavaScript
      glow.style.setProperty("--x", px * 100 + "%"); glow.style.setProperty("--y", py * 100 + "%"); // Change this element's CSS style directly using JavaScript
    }); // Finish this event or loop action
    card.addEventListener("pointerleave", () => { // Listen for a 'pointerleave' event and run code when it happens
      card.style.rotate = ""; // Change this element's CSS style directly using JavaScript
    }); // Finish this event or loop action
  }); // Finish this event or loop action


  all(".button").forEach((btn) => { // Do the same action for every item in this list
    btn.addEventListener("pointermove", (e) => { // Listen for a 'pointermove' event and run code when it happens
      const b = btn.getBoundingClientRect(); // Measure the exact size and position of the element on screen
      btn.style.translate = (e.clientX - b.left - b.width / 2) * 0.18 + "px " + (e.clientY - b.top - b.height / 2) * 0.3 + "px"; // Change this element's CSS style directly using JavaScript
    }); // Finish this event or loop action
    btn.addEventListener("pointerleave", () => { btn.style.translate = ""; }); // Listen for a 'pointerleave' event and run code when it happens
  }); // Finish this event or loop action
}); // Finish this event or loop action
