document.addEventListener("DOMContentLoaded", () => {

    const modal = document.querySelector(".plan-modal");
    const modalContent = document.getElementById("modal-content");
    const closeBtn = document.querySelector(".modal-close");

    const signupSection = document.querySelector("#signup-form");

    const plans = {
        simples: {
            title: "Cabelo Ilimitado",
            desc: "Cortes ilimitados com mensalidade fixa.",
            price: "R$ 89/mês"
        },
        executivo: {
            title: "Executivo",
            desc: "Plano intermediário com barba inclusa.",
            price: "R$ 104,90/mês"
        },
        completo: {
            title: "Combo Completo",
            desc: "Plano completo com todos os serviços.",
            price: "R$ 169/mês"
        }
    };

    // ABRIR MODAL
    document.querySelectorAll(".plan-open").forEach(btn => {
        btn.addEventListener("click", () => {

            const planKey = btn.dataset.plan;
            const plan = plans[planKey];

            modalContent.innerHTML = `
                <h2>${plan.title}</h2>
                <p>${plan.desc}</p>
                <p><strong>${plan.price}</strong></p>

                <button class="btn-primary" id="goToSignup">
                    Assinar este plano
                </button>
            `;

            modal.classList.add("active");

            // clique do botão interno
            setTimeout(() => {

                const goBtn = document.getElementById("goToSignup");

                goBtn.addEventListener("click", () => {

                    // 1. fecha modal
                    modal.classList.remove("active");

                    // 2. seta plano no select
                    const select = document.querySelector('select[name="plan"]');
                    if (select) select.value = plan.title;

                    // 3. scroll até formulário
                    const section = document.querySelector(".signup-section");
                    if (section) {
                        section.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }

                });

            }, 50);
        });
    });

    // FECHAR MODAL
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    // FECHAR CLICANDO FORA
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

});