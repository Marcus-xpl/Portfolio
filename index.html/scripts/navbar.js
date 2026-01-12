
// Seleciona o botão/menu mobile no DOM

const mobileMenu = document.querySelector(".mobile-menu");

// Seleciona a lista de navegação (menu principal)
const navMenu = document.querySelector(".nav-list");

// Adiciona um evento de clique ao botão do menu mobile
mobileMenu.addEventListener("click", () => {
    // Alterna a classe "active" no botão do menu (animação do hambúrguer)
    mobileMenu.classList.toggle("active");

    // Alterna a classe "active" na lista de navegação (abre/fecha o menu)
    navMenu.classList.toggle("active");
});

// Seleciona todos os links/menu items dentro do menu
document.querySelectorAll(".item").forEach((n) =>
    n.addEventListener("click", () => {
        // Remove a classe "active" do botão e do menu ao clicar em um item
        // Isso fecha o menu mobile após selecionar um link
        mobileMenu.classList.remove("active");
        navMenu.classList.remove("active");
    })
);



// Evento que dispara sempre que a página é rolada
document.addEventListener("scroll", () => {
    // Seleciona a barra de navegação
    const navbar = document.querySelector(".navbar");

    // Seleciona o título da seção Home ou o elemento .void (fallback)
    const homeTitle = document.querySelector("#home-title, .void");

    // Obtém a distância do topo do título em relação à janela de visualização
    const aboutTop = homeTitle.getBoundingClientRect().top;

    // Se o topo do título ultrapassar o topo da tela (scroll passou de Home)
    if (aboutTop <= 0) {
        // Adiciona a classe "scrolled" à navbar para mudar o estilo (ex.: fundo escuro)
        navbar.classList.add("scrolled");
    } else {
        // Remove a classe "scrolled" se a página estiver no topo
        navbar.classList.remove("scrolled");
    }
});
