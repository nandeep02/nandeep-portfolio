// Portfolio JavaScript

console.log("Welcome to Nandeep's Portfolio!");


// Contact Form Functionality

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const recipient = "nandeep378@gmail.com";

    const body = `
Name: ${name}
Email: ${email}

Message:
${message}
    `;

    const mailtoLink =
        `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;

});


// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".section-heading, .about-container, .education-card, .skill-card, .project-card, .contact-container"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


/* Back To Top Functionality */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// Active Navigation Functionality

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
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

// Back to Top Button
(() => {
    const backToTopButton = document.getElementById("backToTop");

    if (!backToTopButton) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
})();

// Mobile Navigation Toggle
(() => {
    const mobileMenuToggle = document.getElementById("menuToggle");
    const mobileNavLinks = document.querySelector(".nav-links");

    if (mobileMenuToggle && mobileNavLinks) {

        mobileMenuToggle.addEventListener("click", () => {
            mobileNavLinks.classList.toggle("active");
        });

        mobileNavLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobileNavLinks.classList.remove("active");
            });
        });
    }
})();