// theme.js - Lógica de carregamento de tema persistente

function toggleTheme() {
    const selector = document.getElementById('theme-toggle');
    const selectedTheme = selector.value;
    const body = document.body;

    if (selectedTheme === 'dark') {
        body.classList.add('dark-mode');
        // Salva a preferência no navegador
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
}

// Função para carregar o tema preferido ao abrir a página
function loadTheme() {
    // Tenta carregar a preferência salva, padrão é 'light'
    const savedTheme = localStorage.getItem('theme') || 'light';
    const body = document.body;

    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
    }
    
    // Se o seletor existir na página (só na Configurações), atualiza ele
    const selector = document.getElementById('theme-toggle');
    if (selector) {
        selector.value = savedTheme;
    }
}

// Carrega o tema imediatamente quando o script é executado
loadTheme();