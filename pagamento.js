// Seleciona todos os botões de pagamento
const buttons = document.querySelectorAll(".payment-btn");

// Seleciona todas as seções de pagamento
const sections = document.querySelectorAll(".payment-section");

// Evento de clique para alternar métodos
buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        // Remove estado "active" de todos os botões
        buttons.forEach(b => b.classList.remove("active"));
        // Marca o botão clicado como ativo
        btn.classList.add("active");

        // Esconde todas as seções
        sections.forEach(sec => sec.classList.remove("active"));

        // Mostra a seção correspondente
        const target = btn.getAttribute("data-target");
        document.getElementById(target).classList.add("active");
    });
});

// Finalizar compra
document.getElementById("btnFinalizar").addEventListener("click", () => {
    alert("Compra finalizada 🎉! Método selecionado: " + document.querySelector(".payment-btn.active").innerText);
    
});
