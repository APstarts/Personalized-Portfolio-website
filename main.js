// Progressive enhancement marker (keeps content visible if JS fails or for crawlers)
document.documentElement.classList.add("js-enabled");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ==========================================================================
// Mobile Navigation Toggle
// ==========================================================================
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
    const closeNav = () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && primaryNav.classList.contains("open")) {
            closeNav();
            navToggle.focus();
        }
    });
}

// ==========================================================================
// Active Navigation Highlighting on Scroll
// ==========================================================================
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((link) => {
                        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                    });
                }
            });
        },
        {
            rootMargin: "-35% 0px -55% 0px",
            threshold: 0,
        }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
}

// ==========================================================================
// Accessible Contact Modal
// ==========================================================================
const modal = document.querySelector("#contact-modal");
const modalClose = modal ? modal.querySelector(".modal-close") : null;
const contactTriggers = document.querySelectorAll(".contact-trigger");
let lastFocusedElement = null;

function openModal() {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
}

function closeModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

contactTriggers.forEach((btn) => btn.addEventListener("click", openModal));
if (modalClose) modalClose.addEventListener("click", closeModal);

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) {
            closeModal();
        }
    });
}

// ==========================================================================
// Copy Email Utility
// ==========================================================================
document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
        const email = btn.getAttribute("data-email");
        if (!email) return;
        const original = btn.textContent;
        try {
            await navigator.clipboard.writeText(email);
            btn.textContent = "Copied!";
        } catch {
            btn.textContent = email;
        }
        setTimeout(() => {
            btn.textContent = original;
        }, 1800);
    });
});

// ==========================================================================
// Subtle Rotating Focus Line (Static text preserved for crawlers/no-JS)
// ==========================================================================
const typeWriterElement = document.querySelector(".typewriter-text");
const phrases = [
    "Turning broken manual processes into working software",
    "Closing audit & control gaps with custom scripts & tools",
    "Building private local AI agents for sensitive documents",
    "Replacing spreadsheet workarounds with reliable automation",
    "Web, mobile & desktop apps grounded in real operations",
];

if (typeWriterElement && !prefersReducedMotion) {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    const cursor = document.createElement("span");
    cursor.className = "typewriter-cursor";
    cursor.setAttribute("aria-hidden", "true");
    typeWriterElement.after(cursor);

    function tickTypewriter() {
        const current = phrases[phraseIndex];

        if (!isDeleting) {
            charIndex++;
            typeWriterElement.textContent = current.substring(0, charIndex);
            if (charIndex === current.length) {
                isDeleting = true;
                setTimeout(tickTypewriter, 2200);
                return;
            }
            setTimeout(tickTypewriter, 42);
        } else {
            charIndex--;
            typeWriterElement.textContent = current.substring(0, charIndex);
            if (charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(tickTypewriter, 320);
                return;
            }
            setTimeout(tickTypewriter, 20);
        }
    }

    setTimeout(tickTypewriter, 2600);
}

// ==========================================================================
// Scroll Reveal Animations (Graceful IntersectionObserver)
// ==========================================================================
const revealItems = document.querySelectorAll(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
} else {
    const revealObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -30px 0px",
        }
    );

    revealItems.forEach((el, idx) => {
        const stagger = (idx % 4) * 0.06;
        el.style.setProperty("--delay", `${stagger}s`);
        revealObserver.observe(el);
    });
}
