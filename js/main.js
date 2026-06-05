// ==========================
// MENEGUETI CLUB (BOOT)
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    // garante que o DOM está pronto (mais útil que window.load)
    
    if (typeof window !== "undefined") {
        console.debug("Menegueti Club inicializado.");
    }

});

// Evita que service workers antigos de outros testes no Live Server controlem esta pagina.
if (
    "serviceWorker" in navigator &&
    ["localhost", "127.0.0.1"].includes(window.location.hostname)
) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .getRegistrations()
            .then(registrations => {
                registrations.forEach(registration => {
                    registration.unregister();
                });
            })
            .catch(() => {});
    });
}
