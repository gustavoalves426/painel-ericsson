// script.js (Raiz) - Lógica de Roteamento (SPA)

const appContent = document.getElementById('appContent');
const mainAppTitle = document.getElementById('mainAppTitle');

/**
 * Função para carregar dinamicamente o HTML e o JS de um app.
 * @param {string} appPath - O nome da pasta do app (ex: 'conversao_de_coordenadas').
 */
async function loadApp(appPath) {
    if (!appPath) return;

    // 1. Limpa o conteúdo anterior
    appContent.innerHTML = '<p style="text-align: center; color: #999;">Carregando...</p>';
    mainAppTitle.textContent = 'Carregando...';

    // 2. Remove qualquer script JS carregado anteriormente (para evitar conflitos)
    const oldScript = document.getElementById('appScript');
    if (oldScript) {
        oldScript.remove();
    }

    try {
        // 3. Carrega o HTML do app
        const htmlResponse = await fetch(`./apps/${appPath}/index.html`);
        if (!htmlResponse.ok) {
            throw new Error('Erro ao carregar HTML do app.');
        }
        const html = await htmlResponse.text();
        appContent.innerHTML = html;

        // Tenta obter o título do app (usaremos o <h3 class="app-title"> do HTML do app)
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        const titleElement = tempDiv.querySelector('.app-title');
        mainAppTitle.textContent = titleElement ? titleElement.textContent : 'Projeto Ericsson';

        // 4. Carrega o JavaScript do app
        const script = document.createElement('script');
        script.id = 'appScript';
        script.src = `./apps/${appPath}/script.js`;
        document.body.appendChild(script);

    } catch (error) {
        appContent.innerHTML = `<p style="color: red; text-align: center;">Não foi possível carregar o projeto ${appPath}: ${error.message}</p>`;
        mainAppTitle.textContent = 'Erro de Carregamento';
        console.error(error);
    }
}

// 5. Configura os Listeners de Navegação
document.querySelectorAll('.sidebar-nav .nav-item a').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault(); // Evita que a página recarregue
        const path = e.currentTarget.dataset.appPath;
        
        // Atualiza a classe 'active'
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(li => li.classList.remove('active'));
        e.currentTarget.parentElement.classList.add('active');
        
        loadApp(path);
    });
});

// 6. Carrega o app inicial ao iniciar o dashboard
document.addEventListener('DOMContentLoaded', () => {
    const initialPath = document.querySelector('.nav-item.active').dataset.appPath;
    if (initialPath) {
        loadApp(initialPath);
    }
});