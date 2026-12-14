import "./style.css";
import "./cinema.js";
import { initCinematicScene } from "./scene.js";

const app = document.querySelector("#app");

if (!app) {
  throw new Error("SAHEB AI: #app container not found.");
}

// ==========================================
// SAHEB AI WEBSITE STRUCTURE
// ==========================================

app.innerHTML = `
  <!-- NAVIGATION -->
  <header class="navbar">

    <a href="#home" class="brand" aria-label="SAHEB AI Home">
      <span class="brand-symbol">S</span>
      <span class="brand-name">SAHEB<span>AI</span></span>
    </a>

    <nav class="nav-links" id="primary-navigation">
      <a href="#home" class="active">Home</a>
      <a href="#features">Features</a>
      <a href="#live">Try App</a>
      <a href="#plans">Plans</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>

    <a href="https://sahebai-app.vercel.app" class="nav-cta">
      Open App <span>↗</span>
    </a>

    <button
      class="menu-toggle"
      type="button"
      aria-label="Open navigation menu"
      aria-expanded="false"
      aria-controls="primary-navigation"
    >
      <span></span>
      <span></span>
    </button>

  </header>

  <!-- MAIN CONTENT -->
  <main>

    <!-- HERO SECTION -->
    <section class="hero" id="home">

      <div class="hero-background">
        <div class="background-glow glow-one"></div>
        <div class="background-glow glow-two"></div>
        <div class="background-grid"></div>
      </div>

      <!-- THREE JS GLOBE -->
      <div id="globe-container"></div>

      <!-- FLOATING EDUCATION TEXT -->
      <div class="floating-words" aria-hidden="true">
        <span class="word word-one">LEARN</span>
        <span class="word word-two">DREAM</span>
        <span class="word word-three">CREATE</span>
        <span class="word word-four">SUCCESS</span>
        <span class="word word-five">ज्ञान</span>
        <span class="word word-six">વિદ્યા</span>
        <span class="word word-seven">∞</span>
        <span class="word word-eight">AI</span>
      </div>

      <!-- HERO CONTENT -->
      <div class="hero-content">

        <div class="hero-eyebrow">
          <span class="eyebrow-line"></span>
          THE FUTURE OF PERSONAL LEARNING
          <span class="eyebrow-line"></span>
        </div>

        <h1>
          Your Dreams.<br />
          Your Future.<br />
          <span class="gold-text">Your SAHEB.</span>
        </h1>

        <p class="hero-gujarati">
          શાળાથી સફળતા સુધી
        </p>

        <p class="hero-description">
          Meet your personal AI teacher — a smarter way to learn,
          understand, practice and achieve your dreams.
        </p>

        <div class="hero-actions">

          <a href="https://sahebai-app.vercel.app" class="primary-button">
            Open SAHEB AI App <span>↗</span>
          </a>

          <a href="#plans" class="secondary-button">
            View Plans
          </a>


        </div>

        <div class="hero-bottom-note">
          <span class="status-dot"></span>
          YOUR PERSONAL AI TEACHER
        </div>

      </div>

      <div class="hero-side-label">
        <span>LEARNING WITHOUT LIMITS</span>
      </div>

      <div class="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <div class="scroll-line"></div>
      </div>

    </section>

    <!-- FEATURES SECTION -->
    <section class="features-section" id="features">

      <div class="section-heading">

        <span class="section-eyebrow">
          THE SAHEB EXPERIENCE
        </span>

        <h2>
          More Than Learning.<br />
          <span class="gold-text">A Smarter Future.</span>
        </h2>

        <p>
          Everything students need to learn better, remember longer
          and move closer to their dreams.
        </p>

      </div>

      <div class="features-grid">

        <a class="feature-card" href="https://sahebai-app.vercel.app" target="_blank" rel="noopener">
          <div class="feature-icon">✦</div>
          <span class="feature-number">01 / LEARN</span>
          <h3>Personal AI Teacher</h3>
          <p>
            Learn difficult concepts with your own AI learning companion
            in Gujarati, Hindi and English.
          </p>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="feature-card" href="https://sahebai-app.vercel.app" target="_blank" rel="noopener">
          <div class="feature-icon">◈</div>
          <span class="feature-number">02 / UNDERSTAND</span>
          <h3>Smart Notes</h3>
          <p>
            Transform study material into structured notes,
            summaries, mind maps and flashcards.
          </p>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="feature-card" href="https://sahebai-app.vercel.app" target="_blank" rel="noopener">
          <div class="feature-icon">◎</div>
          <span class="feature-number">03 / PRACTICE</span>
          <h3>AI Practice & Quiz</h3>
          <p>
            Strengthen your knowledge with practice questions,
            quizzes and personalised learning activities.
          </p>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="feature-card" href="https://sahebai-app.vercel.app" target="_blank" rel="noopener">
          <div class="feature-icon">⌁</div>
          <span class="feature-number">04 / IMPROVE</span>
          <h3>Smart Revision</h3>
          <p>
            Identify weak topics and build a smarter revision
            routine to improve learning and retention.
          </p>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="feature-card" href="https://sahebai-app.vercel.app" target="_blank" rel="noopener">
          <div class="feature-icon">✧</div>
          <span class="feature-number">05 / ACHIEVE</span>
          <h3>AI Study Planner</h3>
          <p>
            Create a personalised study plan according to your
            goals, subjects and available time.
          </p>
          <span class="feature-arrow">↗</span>
        </a>

        <a class="feature-card" href="https://sahebai-app.vercel.app" target="_blank" rel="noopener">
          <div class="feature-icon">⌬</div>
          <span class="feature-number">06 / EVALUATE</span>
          <h3>AI Mock Test Evaluator</h3>
          <p>
            Get meaningful feedback on practice answers,
            understand mistakes and identify improvement areas.
          </p>
          <span class="feature-arrow">↗</span>
        </a>

      </div>

    </section>


    <!-- LIVE DEMO -->
    <section class="live-section" id="live">
      <div class="section-heading">
        <span class="section-eyebrow">TRY IT NOW</span>
        <h2>SAHEB AI, <span class="gold-text">Live.</span></h2>
        <p>The full app runs right here in your browser. Sign in and start learning — no download needed.</p>
        <div class="contact-actions" style="margin-top:22px">
          <a class="primary-button" href="https://sahebai-app.vercel.app" target="_blank" rel="noopener">Open Full App <span>↗</span></a>
        </div>
      </div>
      ${window.innerWidth > 900 ? '<div class="phone-frame"><iframe src="https://sahebai-app.vercel.app" title="SAHEB AI app" loading="lazy"></iframe></div>' : ""}
    </section>

    <!-- PLANS SECTION -->
    <section class="plans-section" id="plans">
      <div class="section-heading">
        <span class="section-eyebrow">PLANS</span>
        <h2>Choose Your <span class="gold-text">SAHEB.</span></h2>
        <p>Start free. Upgrade when you want more AI power.</p>
        
      </div>
      <div class="plans-grid" id="plans-grid"></div>
      <p class="plans-note">Tap a plan to buy. Prices include GST.</p>
    </section>

    <!-- ABOUT SECTION -->
    <section class="about-section" id="about">

      <div class="about-glow"></div>

      <div class="about-content">

        <span class="section-eyebrow">OUR VISION</span>

        <h2>
          Every Student<br />
          Deserves a <span class="gold-text">SAHEB.</span>
        </h2>

        <p>
          We envision a future where every student can access
          personalised learning support, understand concepts
          with confidence and pursue their dreams without limits.
        </p>

        <div class="about-tagline">
          શાળાથી સફળતા સુધી
        </div>

      </div>

      <!-- FOUNDER CARD -->
      <div class="founder-card">

        <div class="founder-orbit"></div>

        <span class="founder-label">
          THE VISION BEHIND SAHEB AI
        </span>

        <div class="founder-monogram">HP</div>

        <h3>HIREN POKAR</h3>

        <p>FOUNDER & CEO</p>

        <div class="founder-divider"></div>

        <span class="founder-brand">SAHEB AI</span>

      </div>

    </section>

    <!-- CONTACT SECTION -->
    <section class="contact-section" id="contact">
      <span class="section-eyebrow">CONTACT</span>
      <h2>Let's <span class="gold-text">Talk.</span></h2>
      <p>Questions, schools &amp; institutes, partnerships — write to us.</p>
      <div class="contact-actions">
        <a class="primary-button" href="mailto:sahebaiofficial1@gmail.com">sahebaiofficial1@gmail.com <span>↗</span></a>
        <a class="secondary-button" href="https://www.instagram.com/saheb.ai1" target="_blank" rel="noopener">Instagram</a>
        <a class="secondary-button" href="https://www.facebook.com/share/1EJ4MAGaN6/" target="_blank" rel="noopener">Facebook</a>
        <a class="secondary-button" href="https://x.com/SahebAi1" target="_blank" rel="noopener">X</a>
      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer class="footer">

    <a href="#home" class="footer-brand">SAHEB AI</a>

    <p>શાળાથી સફળતા સુધી</p>

    <div class="footer-links"><a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms</a><a href="#contact">Contact</a></div>
    <span>
      © ${new Date().getFullYear()} SAHEB AI. All rights reserved.
    </span>

  </footer>
`;

// ==========================================
// 3D CINEMATIC SCENE INITIALIZATION
// ==========================================

const globeContainer = document.querySelector("#globe-container");

let sceneController = null;

try {
  sceneController = initCinematicScene(globeContainer);
} catch (error) {
  console.error("SAHEB AI 3D Scene Error:", error);
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMobileMenu() {
  navLinks?.classList.remove("menu-open");
  menuToggle?.classList.remove("menu-active");

  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation menu");
}

function toggleMobileMenu() {
  if (!navLinks || !menuToggle) return;

  const isOpen = navLinks.classList.toggle("menu-open");

  menuToggle.classList.toggle("menu-active", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
}

menuToggle?.addEventListener("click", toggleMobileMenu);

// Close menu after selecting a navigation item.

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Close menu when clicking outside.

document.addEventListener("click", (event) => {
  if (!navLinks || !menuToggle) return;

  const clickedInsideNavigation =
    navLinks.contains(event.target) ||
    menuToggle.contains(event.target);

  if (!clickedInsideNavigation) {
    closeMobileMenu();
  }
});

// Close menu using Escape key.

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileMenu();
  }
});

// ==========================================
// SMOOTH INTERNAL NAVIGATION
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    closeMobileMenu();

    target.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",

      block: "start",
    });

    // Update browser address without jumping.

    if (window.location.hash !== targetId) {
      history.pushState(null, "", targetId);
    }
  });
});

// ==========================================
// ACTIVE NAVIGATION ON SCROLL
// ==========================================

const sections = document.querySelectorAll(
  "main section[id]"
);

const navigationItems = document.querySelectorAll(
  ".nav-links a"
);

function setActiveNavigation(sectionId) {
  navigationItems.forEach((link) => {
    const isActive =
      link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    (entries) => {

      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort(
          (a, b) =>
            b.intersectionRatio - a.intersectionRatio
        );

      if (visibleSections.length > 0) {
        setActiveNavigation(visibleSections[0].target.id);
      }

    },
    {
      root: null,
      threshold: [0.2, 0.35, 0.5, 0.7],
      rootMargin: "-15% 0px -35% 0px",
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

}

// ==========================================
// CINEMATIC SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(
  ".feature-card, .section-heading, .about-content, .founder-card"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("revealed");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    if (element.classList.contains("feature-card")) {
      element.style.setProperty(
        "--reveal-delay",
        `${(index % 3) * 100}ms`
      );
    }

    revealObserver.observe(element);

  });

} else {

  revealElements.forEach((element) => {
    element.classList.add("revealed");
  });

}

// ==========================================
// FEATURE CARD 3D HOVER INTERACTION
// ==========================================

const featureCards = document.querySelectorAll(
  ".feature-card"
);

const supportsFinePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

if (supportsFinePointer) {

  featureCards.forEach((card) => {

    card.addEventListener("pointermove", (event) => {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-5px)
      `;

      card.style.setProperty(
        "--mouse-x",
        `${x}px`
      );

      card.style.setProperty(
        "--mouse-y",
        `${y}px`
      );

    });

    card.addEventListener("pointerleave", () => {

      card.style.transform = "";

    });

  });

}

// ==========================================
// SCROLL INDICATOR
// ==========================================

const scrollIndicator = document.querySelector(
  ".scroll-indicator"
);

window.addEventListener(
  "scroll",
  () => {

    if (!scrollIndicator) return;

    scrollIndicator.style.opacity =
      window.scrollY > 120 ? "0" : "1";

    scrollIndicator.style.pointerEvents =
      window.scrollY > 120 ? "none" : "auto";

  },
  { passive: true }
);

// ==========================================
// WINDOW RESIZE
// ==========================================

window.addEventListener("resize", () => {

  // Prevent mobile navigation from remaining open
  // after switching to desktop layout.

  if (window.innerWidth > 900) {
    closeMobileMenu();
  }

});

// ==========================================
// CLEANUP
// ==========================================

window.addEventListener(
  "beforeunload",
  () => {

    if (
      sceneController &&
      typeof sceneController.dispose === "function"
    ) {
      sceneController.dispose();
    }

  },
  { once: true }
);

console.log(
  "%cSAHEB AI",
  "font-size:24px;font-weight:900;color:#ffd37a;"
);

console.log(
  "%cશાળાથી સફળતા સુધી",
  "font-size:14px;color:#6de1ff;"
);

console.log("SAHEB AI website initialized successfully.");

// ==========================================
// PLANS (monthly / yearly)
// ==========================================
const PLANS = [
  { n: "Free", m: 0, y: 0, f: ["3 questions per day", "1 Quiz / Tools credit", "Friends & Ranks"], tag: "Start here" },
  { n: "Basic", d: 15, m: 149, y: 1699, f: ["25 questions / day", "8 study tools / day", "2 PDF tools / day"] },
  { n: "Plus", d: 21, m: 299, y: 3499, f: ["50 questions / day", "20 study tools / day", "3 PDF + 2 Live Class / day"] },
  { n: "Pro", d: 31, m: 599, y: 7099, f: ["100 questions / day", "45 study tools / day", "6 PDF + 3 Live Class / day"], tag: "Popular" },
  { n: "Pro Max", d: 51, m: 749, y: 8899, f: ["130 questions / day", "55 study tools / day", "8 PDF + 5 Live Class / day"] },
  { n: "Platinum", d: 100, m: 999, y: 11899, f: ["160 questions / day", "70 study tools / day", "11 PDF + 8 Live Class / day", "Friends chat & Battle"], tag: "Best" }
];
// Put your merchant UPI ID here (example: "sahebai@okbiz"). Empty = "coming soon".
const UPI_ID = "";
const PERIODS = [
  { k: "d", label: "1 Day", unit: " / 1 day pass" },
  { k: "m", label: "Month", unit: " / month" },
  { k: "y", label: "Year", unit: " / year" }
];
const rupees = (v) => "₹" + v.toLocaleString("en-IN");

function openPayment(plan, period) {
  const amount = plan[period.k];
  const title = `SAHEB AI ${plan.n} - ${period.label}`;
  const box = document.createElement("dialog");
  box.className = "pay-box";
  const link = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent("SAHEB AI")}&am=${amount}&cu=INR&tn=${encodeURIComponent(title)}`;
  box.innerHTML = `<h3>${plan.n} · ${period.label}</h3>
    <div class="plan-price">${rupees(amount)}</div>
    ${UPI_ID
      ? `<a class="primary-button" href="${link}">Pay with UPI <span>↗</span></a>
         <p>On a computer, send the amount to UPI ID <b>${UPI_ID}</b>.<br>After paying, email the transaction ID and your registered mobile number to sahebaiofficial1@gmail.com to activate your plan.</p>`
      : `<p>Online payment is launching soon.<br>Write to sahebaiofficial1@gmail.com for this plan.</p>`}
    <button type="button" class="pay-close">Close</button>`;
  document.body.appendChild(box);
  box.querySelector(".pay-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("close", () => box.remove());
  box.showModal();
}

(function renderPlans() {
  const grid = document.querySelector("#plans-grid");
  if (!grid) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cards = [];
  // One shared period: every card always shows the same one (1 Day / Month / Year).
  let now = 0, pausedUntil = 0;

  function show(i) {
    now = i;
    cards.forEach(({ plan, track, tabs, buy }) => {
      track.style.transform = `translateX(-${i * 100}%)`;
      tabs.forEach((t, n) => t.classList.toggle("active", n === i));
      buy.textContent = `Buy ${PERIODS[i].label} · ${rupees(plan[PERIODS[i].k])}`;
    });
  }

  PLANS.forEach((plan) => {
    const card = document.createElement("article");
    card.className = "plan-card" + (plan.tag === "Popular" ? " plan-hot" : "") + (plan.m ? " plan-click" : "");
    const price = plan.m
      ? `<div class="price-window"><div class="price-track">${PERIODS.map((x) => `<div class="plan-price">${rupees(plan[x.k])}<small>${x.unit}</small></div>`).join("")}</div></div>
         <div class="period-tabs">${PERIODS.map((x, i) => `<button type="button" data-i="${i}">${x.label}</button>`).join("")}</div>`
      : `<div class="plan-price">Free</div>`;
    card.innerHTML = `${plan.tag ? `<span class="plan-tag">${plan.tag}</span>` : ""}
      <h3>${plan.n}</h3>${price}
      <ul>${plan.f.map((x) => `<li>${x}</li>`).join("")}</ul>
      ${plan.m ? `<button type="button" class="plan-btn"></button>` : `<a class="plan-btn" href="https://sahebai-app.vercel.app">Start free</a>`}`;
    grid.appendChild(card);
    if (!plan.m) return;

    cards.push({
      plan,
      track: card.querySelector(".price-track"),
      tabs: [...card.querySelectorAll(".period-tabs button")],
      buy: card.querySelector("button.plan-btn")
    });
    card.addEventListener("click", (e) => {
      const tab = e.target.closest(".period-tabs button");
      // A manual choice stays for a while before the automatic change starts again.
      if (tab) { show(Number(tab.dataset.i)); pausedUntil = Date.now() + 10000; return; }
      openPayment(plan, PERIODS[now]);
    });
  });
  show(0);

  // Hold still while the visitor is pointing at the plans.
  grid.addEventListener("pointerdown", () => { pausedUntil = Math.max(pausedUntil, Date.now() + 5000); });
  grid.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") pausedUntil = Math.max(pausedUntil, Date.now() + 3000);
  });
  if (!calm) setInterval(() => {
    if (Date.now() > pausedUntil && !document.querySelector(".pay-box")) show((now + 1) % PERIODS.length);
  }, 2500);
})();
