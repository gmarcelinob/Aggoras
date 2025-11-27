function toggleMenu() {
    const menu = document.getElementById('dropdownMenu');
    // Verifica se o elemento existe antes de tentar manipular classes
    if (menu) { 
        menu.classList.toggle('show');
    }
}

function toggleChatBox() {
    const chatBox = document.getElementById('chatBox');
    if (chatBox) {
        chatBox.style.display = chatBox.style.display === 'none' || chatBox.style.display === '' ? 'block' : 'none';
    }
}

function sendMessage() {
    const input = document.querySelector('.chat-box-footer input');
    const chatBody = document.querySelector('.chat-box-body');
    if (input && chatBody) {
        const message = input.value.trim();
        if (message) {
            chatBody.innerHTML += `<p><strong>Você:</strong> ${message}</p>`;
            input.value = '';
            chatBody.scrollTop = chatBody.scrollHeight;
        }
    }
}

// ======================================================
// LÓGICA PRINCIPAL DE FILTRAGEM (Corrigida e Unificada)
// ======================================================

function aplicarFiltros() {
    // 1. Acessa os valores dos filtros de forma defensiva (usando '?.' e '|| ""')
    const filtroCategoria = document.getElementById('filtro-categoria')?.value || '';
    const filtroPreco = document.getElementById('filtro-preco')?.value || '';
    const filtroAvaliacao = document.getElementById('filtro-avaliacao')?.value || '';

    const produtos = document.querySelectorAll('.card');

    if (produtos.length === 0) return;

    // 2. Prepara o range de preço (Se o filtro de preço estiver vazio, usa [0, Infinito])
    const [minPreco, maxPreco] = filtroPreco 
        ? filtroPreco.split('-').map(Number)
        : [0, Infinity]; 
    
    // Converte a avaliação mínima selecionada para número, ou 0 se não selecionada
    const avaliacaoMinima = parseInt(filtroAvaliacao) || 0;

    // 3. Itera sobre os cartões de produtos
    produtos.forEach(produto => {
        // Extrai os dados do cartão, usando 0/'' como fallback
        const categoriaProduto = produto.dataset.categoria || '';
        const precoProduto = parseInt(produto.dataset.preco || 0);
        const avaliacaoProduto = parseInt(produto.dataset.avaliacao || 0);

        let mostrarProduto = true;

        // Filtro Categoria
        if (filtroCategoria && categoriaProduto !== filtroCategoria) {
            mostrarProduto = false;
        }

        // Filtro Preço
        // Verifica se o produto está fora da faixa de preço
        if (mostrarProduto && (precoProduto < minPreco || precoProduto > maxPreco)) {
            mostrarProduto = false;
        }

        // Filtro Avaliação (Mínima)
        // Verifica se a avaliação do produto é menor que o mínimo exigido
        if (mostrarProduto && avaliacaoProduto < avaliacaoMinima) {
             mostrarProduto = false;
        }

        // Aplica o display
        produto.style.display = mostrarProduto ? 'block' : 'none';
    });
}

// ======================================================
// INICIALIZAÇÃO E EVENT LISTENERS
// Garante que os elementos existem antes de anexar listeners
// ======================================================

document.addEventListener('DOMContentLoaded', () => {
    const filtroCategoria = document.getElementById('filtro-categoria');
    const filtroPreco = document.getElementById('filtro-preco');
    const filtroAvaliacao = document.getElementById('filtro-avaliacao');

    // Anexa os listeners de 'change' para acionar aplicarFiltros()
    if (filtroCategoria) filtroCategoria.addEventListener('change', aplicarFiltros);
    if (filtroPreco) filtroPreco.addEventListener('change', aplicarFiltros);
    if (filtroAvaliacao) filtroAvaliacao.addEventListener('change', aplicarFiltros);
    
    // Aplica os filtros uma vez ao carregar a página para garantir o estado inicial
    aplicarFiltros();
});