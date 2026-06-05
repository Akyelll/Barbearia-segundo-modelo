// ==========================
// FAQ (ACCORDION CONTROLADO)
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    const details = document.querySelectorAll("details");

    if (!details.length) return;

    details.forEach(item => {

        item.addEventListener("toggle", () => {

            // só age quando abre (evita loop desnecessário)
            if (!item.open) return;

            details.forEach(other => {

                if (other !== item) {
                    other.open = false; // mais seguro que removeAttribute
                }

            });

        });

    });

});