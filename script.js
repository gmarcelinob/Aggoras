// ======================================================
// 1. DADOS SIMULADOS PARA O CHAT
// ======================================================

const SIMULATED_CHATS = {
    'troca-jaqueta': {
        name: 'Usuário da Troca',
        item: 'Jaqueta Adidas',
        messages: `
            <div class="message received">Olá! Vi seu interesse. A jaqueta está em ótimo estado, poucas vezes usada. O que você oferece em troca?</div>
            <div class="message sent">Tenho um tênis Nike Dunk, tamanho 40, novo! Podemos trocar? Tenho fotos para te mandar.</div>
            <div class="message received">Interessante! Manda as fotos no próximo chat. Onde podemos nos encontrar ou fazer o envio?</div>
        `
    },
    'troca-tenis': {
        name: 'Usuário B',
        item: 'Tênis Nike',
        messages: `
            <div class="message received">Oi! Vi seu anúncio do tênis. Qual o tamanho exato e se tem a caixa?</div>
            <div class="message sent">É tamanho 42, amigo. Infelizmente, a caixa eu perdi. Mas o tênis está zerado.</div>
            <div class="message received">Tamanho 42... vou pensar e te retorno. Obrigado!</div>
        `
    },
    'troca-livro': {
        name: 'Usuário C',
        item: 'Boné da Nike',
        messages: `
            <div class="message received">Bom dia. O boné ainda está disponível para troca?</div>
            <div class="message sent">Sim! Está disponível.</div>
        `
    }
};


// ======================================================
// 2. FUNÇÕES DE LOGIN E AUTENTICAÇÃO
// ======================================================

function simularLogin() {
    // Simulação de credenciais
    const emailInput = document.getElementById('email')?.value;
    const senhaInput = document.getElementById('senha')?.value;

    if (emailInput === 'aluno@senac.br' && senhaInput === '123456') {
        localStorage.setItem('usuarioLogado', 'true');
        // Redirecionamento feito pelo <a> no HTML, mas garantido aqui se houver erros de event.preventDefault()
        window.location.href = 'trocas.html';
    } else {
        alert("Credenciais incorretas! Use: aluno@senac.br e 123456.");
    }
}

function logout() {
    localStorage.removeItem('usuarioLogado');
    // Remove também o estado do botão Seguir e Modo Noturno (opcional)
    localStorage.removeItem('isFollowing_Exemplo');
    localStorage.removeItem('theme');

    alert('Você foi desconectado. O login será solicitado novamente.');
    window.location.href = 'index.html';
}

function connectForExchange() {
    const isUserLoggedIn = localStorage.getItem('usuarioLogado');

    if (isUserLoggedIn === 'true') {
        alert('Sucesso! O dono da peça foi notificado. Redirecionando para o chat de negociação.');
        window.location.href = 'chat.html';
    } else {
        alert('Você precisa estar logado para iniciar uma troca. Redirecionando para o login.');
        window.location.href = 'login.html';
    }
}

function handleAuthLink() {
    const authLink = document.querySelector('.auth-link');
    const isUserLoggedIn = localStorage.getItem('usuarioLogado');

    if (!authLink) return;

    if (isUserLoggedIn === 'true') {
        authLink.href = 'perfil.html';
        authLink.title = 'Meu Perfil / Sair';
        authLink.innerHTML = '😎';

        authLink.removeEventListener('click', authLinkLogoutHandler);
        authLink.addEventListener('click', authLinkLogoutHandler);

    } else {
        authLink.href = 'login.html';
        authLink.title = 'Entrar (Login)';
        authLink.innerHTML = '👤';
        authLink.removeEventListener('click', authLinkLogoutHandler);
    }
}

function authLinkLogoutHandler(e) {
    // Se o usuário estiver na página de perfil, o clique deve deslogar
    if (window.location.pathname.includes('perfil.html')) {
        e.preventDefault();
        logout();
    }
}


// ======================================================
// 3. LÓGICA DO CHAT (chat.html)
// ======================================================

function loadChat(chatId) {
    const chat = SIMULATED_CHATS[chatId];
    if (!chat) return;

    const header = document.getElementById('chatHeaderName');
    if (header) {
        header.innerHTML = `Conversa com: <strong>${chat.name}</strong> (${chat.item})`;
    }

    const messagesContainer = document.getElementById('chatMessages');
    if (messagesContainer) {
        messagesContainer.innerHTML = chat.messages;
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    document.querySelectorAll('.chat-user-item').forEach(item => {
        item.classList.remove('active');
    });

    const clickedItem = document.querySelector(`[data-chat-id="${chatId}"]`);
    if (clickedItem) {
        clickedItem.classList.add('active');
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const messagesContainer = document.getElementById('chatMessages');

    if (!input || !messagesContainer) return;

    const message = input.value.trim();

    if (message) {
        const newMessage = document.createElement('div');
        newMessage.classList.add('message', 'sent');
        newMessage.textContent = message;
        messagesContainer.appendChild(newMessage);

        input.value = '';
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        setTimeout(simularResposta, 1500);
    }
}

function simularResposta() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;

    const response = 'Combinado! Deixe-me só verificar o local de envio e te aviso aqui.';

    const responseMessage = document.createElement('div');
    responseMessage.classList.add('message', 'received');
    responseMessage.textContent = response;

    messagesContainer.appendChild(responseMessage);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}


// ======================================================
// 4. LÓGICA DO CHAT BOX FLUTUANTE E MODAL DE IMAGEM
// ======================================================

function toggleMenu() {
    const nav = document.querySelector('.main-nav');
    if (nav) {
        // Toggle de 'block' e 'none' deve ser feito via CSS (media query) para melhor responsividade
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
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

// NOVO: Função para abrir o modal de imagem
function openImageModal(src) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById("img01");
    if (modal && modalImg) {
        modal.style.display = "block";
        modalImg.src = src;
    }
}

// NOVO: Função para fechar o modal de imagem
function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = "none";
    }
}

// ======================================================
// 5. FUNÇÃO PRINCIPAL DE FILTRAGEM (Produtos/Trocas)
// ======================================================

function aplicarFiltros() {
    const filtroCategoria = document.getElementById('filtro-categoria')?.value || '';
    const filtroPreco = document.getElementById('filtro-preco')?.value || '';
    const filtroAvaliacao = document.getElementById('filtro-avaliacao')?.value || '';

    const produtos = document.querySelectorAll('.card');

    if (produtos.length === 0) return;

    const [minPreco, maxPreco] = filtroPreco
        ? filtroPreco.split('-').map(Number)
        : [0, Infinity];

    const avaliacaoMinima = parseInt(filtroAvaliacao) || 0;


    produtos.forEach(produto => {
        const categoriaProduto = produto.dataset.categoria || '';
        const precoProduto = parseInt(produto.dataset.preco || 0);
        const avaliacaoProduto = parseInt(produto.dataset.avaliacao || 0);

        let mostrarProduto = true;

        // FILTRO POR CATEGORIA
        if (filtroCategoria && categoriaProduto !== filtroCategoria) {
            mostrarProduto = false;
        }

        // FILTRO POR PREÇO
        if (mostrarProduto && (precoProduto < minPreco || precoProduto > maxPreco)) {
            mostrarProduto = false;
        }

        // FILTRO POR AVALIAÇÃO (Mínima)
        if (mostrarProduto && avaliacaoProduto < avaliacaoMinima) {
            mostrarProduto = false;
        }

        produto.style.display = mostrarProduto ? 'block' : 'none';
    });
}


// ======================================================
// 6. LÓGICA DO FEED (Curtir/Comentar/Perfil)
// ======================================================

function initializeFeedLogic() {
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        button.textContent = button.getAttribute('data-liked') === 'true' ? '❤️' : '🤍';

        button.addEventListener('click', () => {
            const isLiked = button.getAttribute('data-liked') === 'true';
            const postCard = button.closest('.post-card');
            const likesCountSpan = postCard.querySelector('.likes-count');

            let currentLikes = parseInt(postCard.getAttribute('data-curtidas') || 0);

            if (isLiked) {
                button.setAttribute('data-liked', 'false');
                button.textContent = '🤍';
                currentLikes = Math.max(0, currentLikes - 1);
            } else {
                button.setAttribute('data-liked', 'true');
                button.textContent = '❤️';
                currentLikes += 1;
            }

            likesCountSpan.textContent = currentLikes;
            postCard.setAttribute('data-curtidas', currentLikes);
        });
    });

    const filtersDiv = document.querySelector('.filters');
    const sidebar = document.querySelector('.sidebar');
    const feedContainer = document.querySelector('.container');

    if (document.getElementById('feed-posts')) {
        if (filtersDiv) {
            filtersDiv.style.display = 'none';
        }
        if (sidebar) {
            sidebar.style.display = 'none';
        }
        if (feedContainer) {
            feedContainer.style.justifyContent = 'center';
            feedContainer.style.margin = '0';
        }
    }
}


// ======================================================
// 7. LÓGICA DE COMENTÁRIOS (POSTS)
// ======================================================

function toggleCommentSection(postId) {
    const section = document.getElementById(`comment-section-post-${postId}`);
    if (section) {
        section.style.display = section.style.display === 'block' ? 'none' : 'block';
        if (section.style.display === 'block') {
            loadComments(postId);
        }
    }
}

function loadComments(postId) {
    const commentsList = document.getElementById(`comments-list-post-${postId}`);
    if (!commentsList) return;

    const storedComments = JSON.parse(localStorage.getItem(`comments-post-${postId}`) || '[]');

    let initialComment = '';
    if (postId === '1') {
        initialComment = `<div class="comment"><strong>Usuário Fixo:</strong> Linda demais! Onde posso ver mais fotos?</div>`;
    }

    let commentsHTML = initialComment;

    storedComments.forEach((comment, index) => {
        const isUserComment = localStorage.getItem('usuarioLogado') === 'true' && comment.user === 'Eu';

        const deleteButton = isUserComment
            ? `<a href="#" onclick="deleteComment('${postId}', ${index}); return false;" class="delete-comment-btn" title="Apagar Comentário">🗑️</a>`
            : '';

        commentsHTML += `
            <div class="comment">
                <strong>${comment.user}:</strong> ${comment.text}
                ${deleteButton}
            </div>
        `;
    });

    commentsList.innerHTML = commentsHTML;
    commentsList.scrollTop = commentsList.scrollHeight;
}

function postComment(postId) {
    const isUserLoggedIn = localStorage.getItem('usuarioLogado') === 'true';

    if (!isUserLoggedIn) {
        alert('Você precisa estar logado para comentar! Redirecionando para o login.');
        window.location.href = 'login.html';
        return;
    }

    const input = document.getElementById(`comment-input-post-${postId}`);
    if (!input) return;

    const commentText = input.value.trim();
    const username = 'Eu';

    if (commentText) {
        const newComment = {
            user: username,
            text: commentText
        };

        const storedComments = JSON.parse(localStorage.getItem(`comments-post-${postId}`) || '[]');
        storedComments.push(newComment);
        localStorage.setItem(`comments-post-${postId}`, JSON.stringify(storedComments));

        input.value = '';
        loadComments(postId);
    }
}

function deleteComment(postId, commentIndex) {
    if (!confirm('Tem certeza que deseja apagar este comentário? Esta ação é permanente.')) {
        return;
    }

    const storedComments = JSON.parse(localStorage.getItem(`comments-post-${postId}`) || '[]');

    if (commentIndex >= 0 && commentIndex < storedComments.length) {
        storedComments.splice(commentIndex, 1);
        localStorage.setItem(`comments-post-${postId}`, JSON.stringify(storedComments));
        loadComments(postId);
    }
}


// ======================================================
// 8. FORMULÁRIO (contato.html)
// ======================================================

// O uso de '?' (optional chaining) garante que o código só tente adicionar o listener se o elemento existir.
document.getElementById('form-contato')?.addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('resposta-contato').style.display = 'block';
    this.reset();
});


// ======================================================
// 9. NOVAS FUNCIONALIDADES (DARK MODE, PESQUISA, SEGUIR)
// ======================================================

/**
 * Lógica do Modo Noturno (Dark Mode)
 */
function toggleDarkMode() {
    const body = document.body;
    const darkModeToggle = document.getElementById('dark-mode-toggle');

    body.classList.toggle('dark-mode');

    const isDark = body.classList.contains('dark-mode');

    // Salva a preferência do usuário e atualiza o ícone
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (darkModeToggle) {
        darkModeToggle.textContent = isDark ? '☀️' : '🌙';
        darkModeToggle.title = isDark ? 'Alternar para Modo Claro' : 'Alternar para Modo Noturno';
    }
}

/**
 * Lógica da Barra de Pesquisa de Usuários (Simulação)
 */
function handleUserSearch() {
    const input = document.getElementById('user-search');
    const searchTerm = input?.value.trim();

    if (searchTerm) {
        alert(`Simulando pesquisa por usuário: "${searchTerm}".`);
        // Em um projeto real, você faria uma requisição AJAX para um endpoint de busca.
    } else {
        alert('Por favor, digite um nome de usuário para pesquisar.');
    }
}

/**
 * Lógica do Botão "Seguir" (Simulação com estado)
 */
function toggleFollow(button) {
    // Usa 'data-user-id' ou o texto do strong para garantir um ID único para o LocalStorage
    // O ID é necessário para armazenar o estado de cada botão individualmente.
    const targetUserId = button.getAttribute('data-user-id');

    if (!targetUserId) {
        console.error("Botão de seguir sem atributo 'data-user-id'.");
        return;
    }

    // Obtém o estado de "seguindo" do localStorage
    let isFollowing = localStorage.getItem(`isFollowing_${targetUserId}`) === 'true';

    isFollowing = !isFollowing; // Inverte o estado

    // Salva o novo estado
    localStorage.setItem(`isFollowing_${targetUserId}`, isFollowing);

    // Atualiza a aparência do botão
    if (isFollowing) {
        button.textContent = '✔️ Seguindo';
        button.classList.add('following');
        // Opcional: alert(`Você começou a seguir o(a) ${targetUserId}.`);
    } else {
        button.textContent = '➕ Seguir';
        button.classList.remove('following');
        // Opcional: alert(`Você parou de seguir o(a) ${targetUserId}.`);
    }
}

/**
 * Inicializa o estado de um único botão de seguir.
 * @param {HTMLElement} button - O elemento do botão.
 */
function initializeFollowButton(button) {
    const targetUserId = button.getAttribute('data-user-id');

    if (!targetUserId) {
        // Se faltar o data-user-id, tenta pegá-lo do nome do usuário ao lado
        const usernameElement = button.closest('.online-item')?.querySelector('strong');
        if (usernameElement) {
            // Usa o texto do strong como fallback ID
            button.setAttribute('data-user-id', usernameElement.textContent.replace('@', ''));
        }
    }

    const finalUserId = button.getAttribute('data-user-id');

    if (finalUserId) {
        const isFollowing = localStorage.getItem(`isFollowing_${finalUserId}`) === 'true';

        if (isFollowing) {
            button.textContent = '✔️ Seguindo';
            button.classList.add('following');
        } else {
            button.textContent = '➕ Seguir';
            button.classList.remove('following');
        }
        button.addEventListener('click', () => toggleFollow(button));
    }
}


// ======================================================
// 10. INICIALIZAÇÃO E EVENT LISTENERS
// ======================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Inicializa a gestão de Login/Logout/Perfil
    handleAuthLink();

    // 2. Lógica do Modo Noturno: Aplica o tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme');
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    if (darkModeToggle) {
        // Atualiza o ícone inicial e adiciona o listener
        darkModeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
        darkModeToggle.title = document.body.classList.contains('dark-mode') ? 'Alternar para Modo Claro' : 'Alternar para Modo Noturno';
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }


    // 3. Lógica da Pesquisa: Adiciona listener ao botão de pesquisa
    const searchButton = document.getElementById('search-button');
    if (searchButton) {
        searchButton.addEventListener('click', handleUserSearch);
    }
    // Adiciona a funcionalidade de pesquisar com a tecla Enter
    const searchInput = document.getElementById('user-search');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleUserSearch();
            }
        });
    }

    // 4. Lógica do Botão Seguir: Inicializa o estado e o listener em TODOS os botões
    const followButtons = document.querySelectorAll('.follow-button');
    followButtons.forEach(button => {
        initializeFollowButton(button);
    });


    // 5. Adiciona listeners para os filtros
    const filtroCategoria = document.getElementById('filtro-categoria');
    const filtroPreco = document.getElementById('filtro-preco');
    const filtroAvaliacao = document.getElementById('filtro-avaliacao');

    if (filtroCategoria) filtroCategoria.addEventListener('change', aplicarFiltros);
    if (filtroPreco) filtroPreco.addEventListener('change', aplicarFiltros);
    if (filtroAvaliacao) filtroAvaliacao.addEventListener('change', aplicarFiltros);

    // Roda o filtro na inicialização
    if (document.querySelector('.products') && !document.getElementById('feed-posts')) {
        aplicarFiltros();
    }

    // 6. NOVO: Adiciona listener para abrir modal de imagem
    const productImages = document.querySelectorAll('.products .card img');
    productImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function () {
            openImageModal(this.src);
        });
    });

    // 7. Adiciona listener para fechar o modal clicando fora (no fundo)
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeImageModal();
            }
        });
    }


    // 8. Inicializa a lógica do Feed 
    if (document.getElementById('feed-posts')) {
        initializeFeedLogic();
    }

    // 9. Inicializa a primeira conversa ao carregar a página de chat
    if (document.querySelector('.main-chat-layout')) {
        loadChat('troca-jaqueta');
    }
});

// ===============================
//     SISTEMA DE CARRINHO
// ===============================

// Recupera carrinho salvo
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Salva carrinho
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Atualiza o contador no ícone 🛒
function updateCartCount() {
    const cart = getCart();
    const countEl = document.getElementById("cart-count");

    countEl.textContent = cart.length;
    countEl.style.display = cart.length > 0 ? "inline-block" : "none";
}

// Carrega os itens no menu lateral
function loadCart() {
    const cart = getCart();
    const cartList = document.getElementById("cart-list");
    const totalEl = document.getElementById("cart-total");

    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += Number(item.price);

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - R$ ${Number(item.price).toFixed(2)}
            <button class="remove-item" onclick="removeItem(${index})">❌</button>
        `;

        cartList.appendChild(li);
    });

    totalEl.textContent = total.toFixed(2);
    updateCartCount();
}

// Adiciona item ao carrinho
function addToCart(name, price) {
    const cart = getCart();
    cart.push({ name, price });

    saveCart(cart);
    loadCart();

    alert(`${name} foi adicionado ao carrinho!`);
}

// Remove item do carrinho
function removeItem(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);

    loadCart();
}

// ===============================
//     CONTROLE DO MENU LATERAL
// ===============================
document.getElementById("cart-btn").addEventListener("click", () => {
    document.getElementById("cart-menu").classList.add("open");
});

document.getElementById("close-cart").addEventListener("click", () => {
    document.getElementById("cart-menu").classList.remove("open");
});

// ===============================
//  BOTÕES DE ADICIONAR AO CARRINHO
// ===============================
document.querySelectorAll(".add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        const name = btn.dataset.name;
        const price = btn.dataset.price;

        addToCart(name, price);
    });
});

// ===============================
//        FILTRO DE CATEGORIAS
// ===============================
document.getElementById("filtro-categoria").addEventListener("change", function () {
    const categoria = this.value;
    const produtos = document.querySelectorAll(".card");

    produtos.forEach(produto => {
        if (!categoria || produto.dataset.categoria === categoria) {
            produto.style.display = "block";
        } else {
            produto.style.display = "none";
        }
    });
});

// ===============================
//      MODAL DE IMAGEM
// ===============================
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("img01");

document.querySelectorAll(".card img").forEach(img => {
    img.addEventListener("click", function () {
        modal.style.display = "block";
        modalImg.src = this.src;
    });
});

function closeImageModal() {
    modal.style.display = "none";
}

// ===============================
// Modo Noturno
// ===============================
document.getElementById("dark-mode-toggle").addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// ===============================
//     INICIALIZAÇÃO
// ===============================
loadCart();
updateCartCount();


// =======================
// 📌 Botão Finalizar Compra
// =======================

document.addEventListener("click", function (e) {
    if (e.target.id === "finish-buy") {
        window.location.href = "pagamento.html";
    }
});
