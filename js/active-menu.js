// ==========================
// ACTIVE MENU (ROBUSTO)
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav a[href^='#']");

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const id = entry.target.id;

            navLinks.forEach(link => {

                const isActive = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("active", isActive);

            });

        });

    }, {
        root: null,

        // mantém lógica visual estável (evita “pulo”)
        rootMargin: "-45% 0px -45% 0px",

        threshold: 0.1
    });

    sections.forEach(section => observer.observe(section));

});