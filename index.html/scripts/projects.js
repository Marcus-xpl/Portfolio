
// Seleciona todos os botões que abrem popovers (cards)

const openButtons = document.querySelectorAll(".card-link");

document.addEventListener("DOMContentLoaded", () => {
    openButtons.forEach((openButton) => {
        // Pega o ID do popover que o botão deve abrir
        const popoverId = openButton.getAttribute("popovertarget");
        const popover = document.getElementById(popoverId);

        if (!popover) {
            console.warn(`Popover com ID "${popoverId}" não encontrado.`);
            return;
        }

        // Seleciona o botão de fechar dentro do popover
        const closeButton = popover.querySelector(".icon");
        if (!closeButton) {
            console.warn(`Botão de fechamento não encontrado no popover "${popoverId}".`);
            return;
        }

        // Abre o popover e bloqueia scroll no fundo
        const openPopover = (event) => {
            event.preventDefault();
            popover.showModal();
            document.body.classList.add("modal-open");
        };

        // Fecha o popover e libera scroll
        const closeModal = () => {
            popover.close();
            document.body.classList.remove("modal-open");
        };

        // Eventos de abrir e fechar
        openButton.addEventListener("click", openPopover);
        closeButton.addEventListener("click", closeModal);

        // Fecha ao clicar fora da área do popover
        popover.addEventListener("click", (event) => {
            if (event.target === popover) {
                closeModal();
            }
        });
    });

    // Fecha todos os popovers ao pressionar Escape
    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            document.querySelectorAll(".popover[open]").forEach((popover) => {
                popover.close();
            });
            document.body.classList.remove("modal-open");
        }
    });
});
