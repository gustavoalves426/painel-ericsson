// apps/map_viewer/script.js - Lógica para Visualizador de Mapas

function buscarNoMapa() {
    const localizacao = document.getElementById('localizacao').value.trim();
    const mapViewer = document.getElementById('mapViewer');
    
    if (!localizacao) {
        alert("Por favor, insira um endereço ou coordenadas.");
        return;
    }
    
    // 1. Codifica a string para ser usada na URL (necessário para endereços com espaços)
    const query = encodeURIComponent(localizacao);
    
    // 2. Constrói a URL de embed do Google Maps. O 'q=' aceita tanto endereço quanto coordenadas.
    // O domínio https://maps.google.com/maps?q=$0 e 'output=embed' são cruciais para iframe.
    const mapsEmbedLink = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    
    // 3. Atribui o novo SRC para carregar o mapa
    mapViewer.src = mapsEmbedLink;
}

// Carrega o mapa padrão ao iniciar a página (usando o valor inicial do input)
document.addEventListener('DOMContentLoaded', () => {
    // Dá um pequeno atraso para garantir que o iframe já esteja na DOM
    setTimeout(buscarNoMapa, 100); 
});