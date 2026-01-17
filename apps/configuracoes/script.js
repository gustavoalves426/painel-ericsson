// apps/configuracoes/script.js - Lógica para Tema Escuro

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
    const selector = document.getElementById('theme-toggle');

    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        if (selector) {
            selector.value = 'dark';
        }
    } else {
        body.classList.remove('dark-mode');
        if (selector) {
            selector.value = 'light';
        }
    }
}

// Carrega o tema quando a página terminar de carregar
document.addEventListener('DOMContentLoaded', loadTheme);