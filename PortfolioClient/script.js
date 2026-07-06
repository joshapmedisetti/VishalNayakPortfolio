// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =========================
// Navbar Background on Scroll
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(10,10,12,.92)";
        navbar.style.padding = "12px 0";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    } else {

        navbar.style.background = "rgba(8,8,10,.55)";
        navbar.style.padding = "18px 0";
        navbar.style.boxShadow = "none";

    }

});


// =========================
// Active Navigation
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// =========================
// Reveal Animation
// =========================

const reveals = document.querySelectorAll(
    ".project-card,.info-card,.skill-box,.contact-card,.section-title,.about-image"
);

function revealOnScroll() {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

reveals.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(60px)";
    item.style.transition = ".8s ease";

});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// =========================
// Tilt Effect
// =========================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 12;
        const rotateX = ((y / rect.height) - 0.5) * -12;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

});


// =========================
// Button Ripple
// =========================

const buttons = document.querySelectorAll(".btn-main,.btn-outline-main");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        const radius = diameter / 2;

        circle.style.width = circle.style.height = diameter + "px";

        circle.style.left =
            e.clientX - this.getBoundingClientRect().left - radius + "px";

        circle.style.top =
            e.clientY - this.getBoundingClientRect().top - radius + "px";

        circle.classList.add("ripple");

        const ripple = this.getElementsByClassName("ripple")[0];

        if (ripple) {

            ripple.remove();

        }

        this.appendChild(circle);

    });

});


// =========================
// Mouse Glow
// =========================

const glow = document.createElement("div");

glow.className = "cursor-glow";

document.body.appendChild(glow);

window.addEventListener("mousemove", e => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});


// =========================
// Scroll Progress
// =========================

const progress = document.createElement("div");

progress.className = "scroll-progress";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progressHeight =
        (window.pageYOffset / totalHeight) * 100;

    progress.style.width = progressHeight + "%";

});


// =========================
// Loading Animation
// =========================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


// =========================
// Project Modal
// =========================

const projectCards = document.querySelectorAll('.project-card');
const projectModalImage = document.getElementById('projectModalImage');

document.querySelectorAll('.project-download-btn').forEach(button => {

    button.addEventListener('click', (e) => {

        e.stopPropagation();

    });

});

projectCards.forEach(card => {

    card.addEventListener('click', () => {

        const storyLink = card.getAttribute('data-story');

        if (storyLink) {

            const resolvedStoryUrl = new URL(storyLink, window.location.href).href;

            window.open(resolvedStoryUrl, '_blank', 'noopener,noreferrer');
            return;

        }

        if (projectModalImage) {

            projectModalImage.src = card.getAttribute('data-image') || '';
            projectModalImage.alt = card.getAttribute('data-title') || 'Project preview';

        }

    });

});


// =========================
// Console Signature
// =========================

console.log("%cVishal Nayak Portfolio",
"color:#8B5CF6;font-size:22px;font-weight:bold;");

console.log("%cDesigned with ❤",
"color:#22D3EE;font-size:14px;");

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {

    contactForm.addEventListener('submit', () => {

        const submitButton = contactForm.querySelector('button[type="submit"]');
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
        }

        if (formStatus) {
            formStatus.textContent = 'Your message is being sent...';
            formStatus.style.opacity = '1';
        }

    });

}