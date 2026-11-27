
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// Dark and Light Theme
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const lightMode = document.body.classList.contains("light-mode");
    themeBtn.textContent = lightMode ? "🌙" : "☀️";
});

// Typing Animation
const typingElement = document.getElementById("typing");
const words = [
    "Student",
    "Web Developer",
    "Creative Thinker",
    "Programmer"
];

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    if (reduceMotion) {
        typingElement.textContent = words[0];
        return;
    }

    const word = words[wordIndex];

    charIndex += deleting ? -1 : 1;
    typingElement.textContent = word.substring(0, charIndex);

    let delay = deleting ? 55 : 105;

    if (!deleting && charIndex === word.length) {
        deleting = true;
        delay = 1100;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
    }

    setTimeout(typeEffect, delay);
}

typeEffect();

// Skill Bar Animation
const skillBars = document.querySelectorAll(".progress-bar");

function animateSkills() {
    skillBars.forEach(bar => {
        if (bar.getBoundingClientRect().top < window.innerHeight - 50) {
            bar.style.width = bar.dataset.width;
        }
    });
}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".section-heading, .about-profile-card, .about-intro-card, .highlight-card, .skill, .timeline-item, .project-card, .certificate-card, .contact-info, .contact-container form"
);

if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const output = document.getElementById("formMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
        output.textContent = "Please fill in all fields.";
        return;
    }

    if (!emailPattern.test(email)) {
        output.textContent = "Please enter a valid email address.";
        return;
    }

    output.textContent =
        `Thanks, ${name}! Your message has been validated.`;

    event.target.reset();
});

// Footer Year
document.getElementById("year").textContent =
    new Date().getFullYear();
