// ==========================
// HEADER SCROLL (OTIMIZADO)
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    const header = document.querySelector(".header");

    if (!header) return;

    let lastState = false;

    window.addEventListener("scroll", () => {

        const isScrolled = window.scrollY > 50;

        // evita re-render desnecessário
        if (isScrolled === lastState) return;

        header.classList.toggle("scrolled", isScrolled);

        lastState = isScrolled;

    }, { passive: true });

});