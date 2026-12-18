import "./style.css";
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
      <a href="#getapp">Get App</a>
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

        <div class="visit-badge" id="visit-badge" hidden>
          <span class="visit-eye">👁</span>
          <b id="visit-n">0</b>
          <span class="visit-t">learners visited SAHEB AI</span>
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


    <!-- PROMO VIDEO -->
    <section class="promo-section" id="promo">
      <div class="section-heading">
        <span class="section-eyebrow">WATCH</span>
        <h2>Meet <span class="gold-text">SAHEB AI.</span></h2>
        <p>Your personal AI teacher &mdash; શાળાથી સફળતા સુધી. Watch the 16-second intro.</p>
      </div>
      <div class="promo-frame">
        <video id="promo-video" class="promo-video" src="/sahebai-promo.mp4" poster="/sahebai-promo-poster.jpg" muted loop playsinline preload="metadata" aria-label="SAHEB AI promotional video"></video>
        <button type="button" class="promo-sound" id="promo-sound" aria-pressed="false">Sound on</button>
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
      <div class="phone-frame"><iframe src="https://sahebai-app.vercel.app" title="SAHEB AI app" loading="lazy"></iframe></div>
    </section>

    <!-- GET THE APP -->
    <section class="getapp-section" id="getapp">
      <div class="section-heading">
        <span class="section-eyebrow">GET THE APP</span>
        <h2>Learn on <span class="gold-text">any phone.</span></h2>
        <p>SAHEB AI works on Android and iPhone. Pick your phone and get started in under a minute.</p>
      </div>
      <div class="getapp-grid">
        <div class="getapp-card">
          <div class="getapp-ic">🤖</div>
          <h3>Android</h3>
          <p>The SAHEB AI Android app is coming soon on Google Play. Until then, install it from your browser:</p>
          <ol>
            <li>Open the app in <b>Chrome</b>.</li>
            <li>Tap the <b>⋮ menu</b> (top right).</li>
            <li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li>
          </ol>
          <a class="apk-btn" data-apk hidden download>⬇ Download Android APK</a>
          <span class="getapp-soon">Google Play · Coming Soon 🚀</span>
        </div>
        <div class="getapp-card">
          <div class="getapp-ic">🍎</div>
          <h3>iPhone</h3>
          <p>The App Store version is coming soon. Until then, add SAHEB AI to your Home Screen. It opens like a normal app:</p>
          <ol>
            <li>Open the app in <b>Safari</b>.</li>
            <li>Tap the <b>Share</b> button (square with an arrow).</li>
            <li>Tap <b>Add to Home Screen</b>, then <b>Add</b>.</li>
          </ol>
          <span class="getapp-soon">App Store · Coming Soon 🚀</span>
        </div>
      </div>
    </section>

    <!-- PLANS SECTION -->
    <section class="plans-section" id="plans">
      <div class="section-heading">
        <span class="section-eyebrow">PLANS</span>
        <h2>Choose Your <span class="gold-text">SAHEB.</span></h2>
        <p>Start free. Upgrade when you want more AI power.</p>
        <div class="plan-toggle" role="tablist" aria-label="Billing period">
          <span class="pt-pill" id="pt-pill"></span>
          <button type="button" class="pt-btn" data-per="d">Day pass</button>
          <button type="button" class="pt-btn active" data-per="m">Monthly</button>
          <button type="button" class="pt-btn" data-per="y">Yearly</button>
        </div>
      </div>
      <div class="plans-grid" id="plans-grid"></div>
      <p class="plans-note">Day passes: Basic ₹15 · Plus ₹21 · Pro ₹31 · Pro Max ₹51 · Platinum ₹100. Prices are in INR. Pay securely with UPI, cards or netbanking.</p>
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

    <!-- LEAD SECTION -->
    <section class="lead-section" id="updates">
      <span class="section-eyebrow">STAY UPDATED</span>
      <h2>Get <span class="gold-text">launch updates.</span></h2>
      <p>Leave your name and WhatsApp number. We will tell you when SAHEB AI is ready.</p>
      <form class="lead-form" id="lead-form" novalidate>
        <input type="text" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" class="lead-hp">
        <input type="text" id="lead-name" placeholder="Your name" autocomplete="name" maxlength="60">
        <input type="tel" id="lead-phone" placeholder="Mobile number (10 digits)" inputmode="numeric" autocomplete="tel" maxlength="14">
        <select id="lead-who"><option value="student">I am a Student</option><option value="parent">I am a Parent</option><option value="teacher">I am a Teacher</option><option value="school">School / Institute</option><option value="other">Other</option></select>
        <label class="lead-consent"><input type="checkbox" id="lead-ok"> <span>I agree that SAHEB AI may contact me on WhatsApp / phone about launch and offers. See <a href="/privacy.html">Privacy Policy</a>.</span></label>
        <button type="submit" class="primary-button" id="lead-go">Notify me</button>
        <div class="lead-msg" id="lead-msg"></div>
      </form>
    </section>

    <!-- CONTACT SECTION -->
    <section class="contact-section" id="contact">
      <span class="section-eyebrow">CONTACT</span>
      <h2>Let's <span class="gold-text">Talk.</span></h2>
      <p>Questions, schools &amp; institutes, partnerships — write to us.</p>
      <div class="contact-actions">
        <a class="primary-button" href="mailto:sahebaiofficial1@gmail.com">sahebaiofficial1@gmail.com <span>↗</span></a>
        <a class="secondary-button" href="https://www.instagram.com/saheb.ai1" target="_blank" rel="noopener">Instagram</a>
        <a class="secondary-button" href="https://www.facebook.com/share/18bmZdmiVF/" target="_blank" rel="noopener">Facebook</a>
        <a class="secondary-button" href="https://x.com/SahebAi1" target="_blank" rel="noopener">X</a>
      </div>
    </section>

  </main>

  <!-- FOOTER -->
  <footer class="footer">

    <a href="#home" class="footer-brand">SAHEB AI</a>

    <p>શાળાથી સફળતા સુધી</p>

    <div class="footer-social">
      <a href="https://www.instagram.com/saheb.ai1" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
      <a href="https://www.facebook.com/share/18bmZdmiVF/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21z"/></svg></a>
      <a href="https://x.com/SahebAi1" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3l-6.6 7.5L22 21h-6l-4.7-6.1L5.9 21h-3l7-8L2.4 3h6.2l4.3 5.6zm-1 16.2h1.7L7.6 4.7H5.8z"/></svg></a>
    </div>
    <div class="footer-links"><a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms</a><a href="/refund.html">Refund &amp; Cancellation</a><a href="/shipping.html">Delivery</a><a href="/contact.html">Contact</a></div>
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
  { n: "Free", d: 0, m: 0, y: 0, f: ["3 questions per day", "1 Quiz / Tools credit", "Friends & Ranks"], tag: "Start here" },
  { n: "Basic", d: 15, m: 149, y: 1699, f: ["25 questions / day", "8 study tools / day", "2 PDF tools / day"] },
  { n: "Plus", d: 21, m: 299, y: 3499, f: ["50 questions / day", "20 study tools / day", "3 PDF + 2 Live Class / day"] },
  { n: "Pro", d: 31, m: 599, y: 7099, f: ["100 questions / day", "45 study tools / day", "6 PDF + 3 Live Class / day"], tag: "Popular" },
  { n: "Pro Max", d: 51, m: 749, y: 8899, f: ["130 questions / day", "55 study tools / day", "8 PDF + 5 Live Class / day"] },
  { n: "Platinum", d: 100, m: 999, y: 11899, f: ["160 questions / day", "70 study tools / day", "11 PDF + 8 Live Class / day", "Friends chat & Battle"], tag: "Best" }
];
const PER_ORDER = ["d", "m", "y"];
const PER_LABEL = { d: " / day", m: " / month", y: " / year" };
let curPer = "m", autoTimer = null, userTouched = false;
function movePill() {
  const pill = document.querySelector("#pt-pill"), act = document.querySelector(".pt-btn.active");
  if (!pill || !act) return;
  pill.style.width = act.offsetWidth + "px";
  pill.style.transform = "translateX(" + act.offsetLeft + "px)";
}
function renderPlans(per, dir) {
  const g = document.querySelector("#plans-grid");
  if (!g) return;
  curPer = per;
  document.querySelectorAll(".pt-btn").forEach((x) => x.classList.toggle("active", x.dataset.per === per));
  movePill();
  g.innerHTML = PLANS.map((p, i) => {
    const price = p[per];
    return `<article class="plan-card${p.tag === "Popular" ? " plan-hot" : ""}" style="animation-delay:${i * 60}ms">
      ${p.tag ? `<span class="plan-tag">${p.tag}</span>` : ""}
      <h3>${p.n}</h3>
      <div class="plan-price">${price ? "₹" + price.toLocaleString("en-IN") : "Free"}<small>${price ? PER_LABEL[per] : ""}</small></div>
      <ul>${p.f.map((x) => `<li>${x}</li>`).join("")}</ul>
      ${p.m ? `<button type="button" class="plan-btn" data-buy="${p.n.toLowerCase().replace(" ", "")}_${per}" data-name="${p.n}">Buy ${p.n}</button>` : `<a class="plan-btn" href="https://sahebai-app.vercel.app">Start free</a>`}
    </article>`;
  }).join("");
  g.classList.remove("slide-l", "slide-r"); void g.offsetWidth; g.classList.add(dir === "back" ? "slide-r" : "slide-l");
}
renderPlans("m");
document.querySelectorAll(".pt-btn").forEach((b) => {
  b.addEventListener("click", () => {
    userTouched = true; clearInterval(autoTimer);
    renderPlans(b.dataset.per, PER_ORDER.indexOf(b.dataset.per) < PER_ORDER.indexOf(curPer) ? "back" : "fwd");
  });
});
// Day -> Monthly -> Yearly auto-slide (stops once the visitor taps)
const plansEl = document.querySelector("#plans");
if (plansEl && "IntersectionObserver" in window) {
  new IntersectionObserver((es) => {
    es.forEach((e) => {
      clearInterval(autoTimer);
      if (e.isIntersecting && !userTouched) {
        autoTimer = setInterval(() => renderPlans(PER_ORDER[(PER_ORDER.indexOf(curPer) + 1) % 3], "fwd"), 3500);
      }
    });
  }, { threshold: 0.35 }).observe(plansEl);
}
window.addEventListener("resize", movePill);
setTimeout(movePill, 300);


// ==========================================
// BUY (Razorpay Checkout) - amount is decided on the server
// ==========================================
(function () {
  const PRICE = {};
  PLANS.forEach((p) => { if (p.m) ["d", "m", "y"].forEach((k) => { PRICE[p.n.toLowerCase().replace(" ", "") + "_" + k] = p[k]; }); });
  const LBL = { d: "1 day", m: "1 month", y: "1 year" };
  let box = null, rzLoading = null;
  function loadRz() {
    if (window.Razorpay) return Promise.resolve();
    if (rzLoading) return rzLoading;
    rzLoading = new Promise((ok, no) => {
      const sc = document.createElement("script"); sc.src = "https://checkout.razorpay.com/v1/checkout.js";
      sc.onload = ok; sc.onerror = () => { rzLoading = null; no(new Error("Could not load payment window")); };
      document.head.appendChild(sc);
    });
    return rzLoading;
  }
  function post(u, b) {
    return fetch(u, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) })
      .then((r) => r.json().then((j) => { if (!r.ok) throw new Error(j.error || "Error"); return j; }));
  }
  function close() { if (box) { box.remove(); box = null; document.body.style.overflow = ""; } }
  function open(id, name) {
    close();
    const per = id.split("_")[1], price = PRICE[id];
    box = document.createElement("div");
    box.className = "buy-back";
    box.innerHTML = `<div class="buy-card" role="dialog" aria-modal="true">
      <button class="buy-x" type="button" aria-label="Close">×</button>
      <h3>${name} · ${LBL[per]}</h3>
      <div class="buy-price">₹${price.toLocaleString("en-IN")}</div>
      <label for="buy-email">Email you use to log in to the SAHEB AI app</label>
      <input id="buy-email" type="email" inputmode="email" autocomplete="email" placeholder="you@gmail.com">
      <p class="buy-hint">Your plan is activated on this email. Use the same email in the app. If you have no account yet, create one with this email and your plan will start automatically.</p>
      <button class="buy-go" type="button">Pay securely</button>
      <div class="buy-msg" id="buy-msg"></div>
      <p class="buy-fine">Payments by Razorpay (UPI, cards, netbanking). See <a href="/refund.html">Refund policy</a> and <a href="/terms.html">Terms</a>.</p>
    </div>`;
    document.body.appendChild(box); document.body.style.overflow = "hidden";
    const msg = box.querySelector("#buy-msg"), go = box.querySelector(".buy-go"), em = box.querySelector("#buy-email");
    const say = (t, c) => { msg.className = "buy-msg " + (c || ""); msg.textContent = t; };
    box.querySelector(".buy-x").onclick = close;
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    go.onclick = () => {
      const email = em.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say("Please enter a valid email.", "err"); em.focus(); return; }
      go.disabled = true; say("Opening payment…");
      Promise.all([loadRz(), post("/api/create-order", { plan: id, email })]).then((rs) => {
        const o = rs[1];
        const rz = new window.Razorpay({
          key: o.key_id, amount: o.amount, currency: o.currency, order_id: o.order_id,
          name: "SAHEB AI", description: name + " · " + LBL[per], prefill: { email }, theme: { color: "#ffd37a" },
          handler: (r) => {
            say("Confirming your payment…");
            post("/api/verify-payment", { razorpay_order_id: r.razorpay_order_id, razorpay_payment_id: r.razorpay_payment_id, razorpay_signature: r.razorpay_signature })
              .then((v) => {
                const ok = v.status === "granted";
                box.querySelector(".buy-card").innerHTML = `<h3>${ok ? "✅ Plan activated!" : "✅ Payment received"}</h3>
                  <p class="buy-hint">${ok ? "Open the SAHEB AI app and log in with <b>" + email + "</b>. Your " + name + " plan is active."
                    : v.status === "pending" ? "Create / log in to your SAHEB AI app account with <b>" + email + "</b>. Your " + name + " plan will start automatically."
                    : "We received your payment. If your plan does not start within a few minutes, contact us with this payment ID."}</p>
                  <p class="buy-fine">Payment ID: ${v.payment_id}</p><button class="buy-go" type="button" id="buy-done">Close</button>`;
                box.querySelector("#buy-done").onclick = close;
              })
              .catch(() => { say("Payment done, but confirmation failed. Contact us with payment ID " + r.razorpay_payment_id, "err"); });
          },
          modal: { ondismiss: () => { go.disabled = false; say("Payment cancelled."); } }
        });
        rz.on("payment.failed", (r) => { go.disabled = false; say("Payment failed: " + ((r.error && r.error.description) || "Try again"), "err"); });
        rz.open();
      }).catch((e) => { go.disabled = false; say(e.message || "Something went wrong. Try again.", "err"); });
    };
    setTimeout(() => em.focus(), 50);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-buy]");
    if (b) { userTouched = true; clearInterval(autoTimer); open(b.dataset.buy, b.dataset.name); }
  });
})();


// ==========================================
// VISITOR COUNTER (one number, no personal data)
// ==========================================
(function () {
  const box = document.querySelector("#visit-badge"), out = document.querySelector("#visit-n");
  if (!box || !out) return;
  let first = true, today = "";
  try { today = new Date().toISOString().slice(0, 10); first = localStorage.getItem("sa_visit") !== today; } catch (e) {}
  const q = new URLSearchParams(location.search), src = q.get("s") || q.get("utm_source") || q.get("ref") || "";
  try {
    const L = JSON.parse(localStorage.getItem("sa_land") || "null");
    if (!L || Date.now() - L.t > 7 * 864e5 || src) localStorage.setItem("sa_land", JSON.stringify({ s: src, r: document.referrer || "", t: Date.now() }));
  } catch (e) {}
  fetch("/api/visit", first ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ s: src, r: document.referrer || "" }) } : { method: "GET" })
    .then((r) => r.json())
    .then((d) => {
      if (!d || typeof d.n !== "number") return;
      try { if (first) localStorage.setItem("sa_visit", today); } catch (e) {}
      box.hidden = false;
      const end = d.n, t0 = performance.now(), dur = 1200;
      (function tick(t) {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        out.textContent = Math.round(end * e).toLocaleString("en-IN");
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    })
    .catch(() => {});
})();


// ==========================================
// LEAD FORM
// ==========================================
(function () {
  const f = document.querySelector("#lead-form");
  if (!f) return;
  const msg = document.querySelector("#lead-msg"), go = document.querySelector("#lead-go");
  const say = (t, c) => { msg.className = "lead-msg " + (c || ""); msg.textContent = t; };
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.querySelector("#lead-name").value.trim(), phone = document.querySelector("#lead-phone").value.trim();
    const digits = phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    if (name.length < 2) return say("Please enter your name.", "err");
    if (!/^[6-9]\d{9}$/.test(digits)) return say("Please enter a valid 10-digit mobile number.", "err");
    if (!document.querySelector("#lead-ok").checked) return say("Please tick the consent box.", "err");
    let L = {}; try { L = JSON.parse(localStorage.getItem("sa_land") || "{}") || {}; } catch (er) {}
    go.disabled = true; say("Saving…");
    fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
      name, phone: digits, who: document.querySelector("#lead-who").value, consent: true, hp: f.elements.hp.value, s: L.s || "", r: L.r || ""
    }) }).then((r) => r.json().then((j) => { if (!r.ok) throw new Error(j.error || "Error"); return j; }))
      .then(() => { f.reset(); say("Thank you! We will update you soon. 🙏", "ok"); })
      .catch((er) => say(er.message || "Something went wrong. Try again.", "err"))
      .finally(() => { go.disabled = false; });
  });
})();


/* ---- Android: "Open App" dabavta sidhi APK download ---- */
(function () {
  const APK_URL = "/SahebAi.apk";
  const ua = navigator.userAgent || "";
  const plat = (navigator.userAgentData && navigator.userAgentData.platform) || "";
  // "Desktop site" mode ma pan Android ne pakde: touch + Linux (CrOS/Mac/Windows/iPhone nahi)
  const isAndroid = /Android/i.test(ua) || /Android/i.test(plat) ||
    ((navigator.maxTouchPoints || 0) > 0 && /Linux|X11/.test(ua) && !/CrOS|Macintosh|Windows|iPhone|iPad/.test(ua));
  document.querySelectorAll("[data-apk]").forEach((a) => { a.href = APK_URL; a.hidden = false; });
  if (!isAndroid) return;
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="https://sahebai-app.vercel.app"]');
    if (!a || a.closest(".phone-frame")) return;
    if (!(a.classList.contains("nav-cta") || a.classList.contains("primary-button"))) return;
    e.preventDefault();
    const d = document.createElement("a");
    d.href = APK_URL; d.download = "SahebAi.apk";
    document.body.appendChild(d); d.click(); d.remove();
  });
})();

// ==========================================
// PROMO VIDEO (plays when visible, sound toggle)
// ==========================================
(() => {
  const v = document.getElementById("promo-video");
  const b = document.getElementById("promo-sound");
  if (!v) return;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
      });
    }, { threshold: 0.4 }).observe(v);
  } else {
    v.play().catch(() => {});
  }
  if (b) {
    b.addEventListener("click", () => {
      v.muted = !v.muted;
      b.setAttribute("aria-pressed", String(!v.muted));
      b.textContent = v.muted ? "Sound on" : "Sound off";
      if (v.paused) v.play().catch(() => {});
    });
  }
})();
