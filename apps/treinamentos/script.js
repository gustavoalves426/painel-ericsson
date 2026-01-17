// apps/treinamentos/script.js - Lógica de Busca (Filtro)

function filterVideos() {
    const input = document.getElementById('videoSearch');
    // Converte o valor de busca para maiúsculas e remove espaços desnecessários
    const filter = input.value.trim().toUpperCase();
    
    // Seleciona todos os itens de vídeo na lista
    const videoItems = document.getElementById('videosList').getElementsByClassName('video-item');

    // Itera sobre todos os itens de vídeo
    for (let i = 0; i < videoItems.length; i++) {
        // Encontra o elemento H3 dentro do item de vídeo
        const titleElement = videoItems[i].querySelector('.video-title');
        
        if (titleElement) {
            // Pega o texto do título
            const title = titleElement.textContent || titleElement.innerText;
            
            // Verifica se o título (em maiúsculas) inclui o texto digitado
            if (title.toUpperCase().indexOf(filter) > -1) {
                // Se encontrar, mostra o item (display padrão)
                videoItems[i].style.display = ""; 
            } else {
                // Se não encontrar, esconde o item
                videoItems[i].style.display = "none"; 
            }
        }
    }
}