// ==========================
// REVEAL ON SCROLL (ROBUSTO)
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".plan-card, .services-grid article, .clients-grid img, .section-title"
    );

    if (!revealElements.length) return;

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const el = entry.target;

                el.classList.add("show");

                // evita re-trigger (melhora performance)
                observer.unobserve(el);

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {

        element.classList.add("hidden");

        revealObserver.observe(element);

    });

});