/* ==========================
   SIGNUP FORM (FIXO)
========================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#signup-form");

    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const data = Object.fromEntries(new FormData(form));

        const message =
`Nova solicitação de assinatura:

Nome: ${data.name}
Telefone: ${data.phone}
Email: ${data.email}
Plano: ${data.plan}
Mensagem: ${data.message || "nenhuma"}`;

        const whatsappURL =
            `https://wa.me/5541991467194?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

        form.reset();
    });

});