// Lógica JavaScript para Conversão de Coordenadas

/**
 * Função para extrair Graus, Minutos e Segundos (DMS) de uma string.
 * @param {string} dmsString - A string de coordenada GMS (ex: "23° 30' 10,19").
 * @returns {{degrees: number, minutes: number, seconds: number} | null} Os componentes DMS.
 */
function parseDMS(dmsString) {
    // Remove o sinal de grau (°) e troca a vírgula do segundo por ponto
    let cleanedString = dmsString.replace('°', ' ').replace(/'/g, ' ').replace('"', ' ').replace(/,/g, '.').trim();
    
    // Regex para extrair os números (Graus, Minutos, Segundos)
    const parts = cleanedString.match(/(\d+)\s+(\d+)\s+([\d.]+)/);

    if (!parts || parts.length !== 4) {
        // Tenta extrair apenas números separados por espaço/sinal (caso o formato seja simples)
        const simpleParts = cleanedString.match(/([\d.]+)/g);
        if (simpleParts && simpleParts.length >= 3) {
            const [D, M, S] = simpleParts.map(Number);
            return { degrees: D, minutes: M, seconds: S };
        }
        return null;
    }

    // parts[1] = Graus, parts[2] = Minutos, parts[3] = Segundos
    const D = parseFloat(parts[1]);
    const M = parseFloat(parts[2]);
    const S = parseFloat(parts[3]);

    return { degrees: D, minutes: M, seconds: S };
}

/**
 * Converte componentes DMS para Graus Decimais (DD).
 * @param {{degrees: number, minutes: number, seconds: number}} dmsData - Os componentes DMS.
 * @returns {number | null} O valor em Graus Decimais.
 */
function dmsToDecimal(dmsData) {
    if (!dmsData) return null;
    
    const decimal = dmsData.degrees + (dmsData.minutes / 60) + (dmsData.seconds / 3600);
    return decimal;
}

/**
 * Função principal chamada pelo botão para converter e exibir o resultado.
 */
function converterCoordenadas() {
    const latGMS = document.getElementById('latitudeGMS').value.trim();
    const lonGMS = document.getElementById('longitudeGMS').value.trim();
    const resultadoDiv = document.getElementById('resultado');
    const mapFrame = document.getElementById('mapFrame');
    const resultadoCard = document.getElementById('resultadoCard');

    // 1. Limpa e oculta o resultado anterior
    resultadoDiv.innerHTML = '';
    mapFrame.src = ''; // Limpa o src do iframe
    resultadoCard.style.display = 'none';

    // 2. Parse das Coordenadas GMS
    const latDMS = parseDMS(latGMS);
    const lonDMS = parseDMS(lonGMS);

    if (!latDMS || !lonDMS) {
        resultadoDiv.innerHTML = '<p style="color: red;">Erro: Formato de coordenada inválido. Certifique-se de que a entrada contenha Graus, Minutos e Segundos.</p>';
        resultadoCard.style.display = 'block';
        return;
    }

    // 3. Conversão e Sinalização
    let latDD_pos = dmsToDecimal(latDMS);
    let lonDD_pos = dmsToDecimal(lonDMS);

    let latDD = latDD_pos * (latGMS.toUpperCase().includes('N') ? 1 : -1); 
    let lonDD = lonDD_pos * (lonGMS.toUpperCase().includes('E') ? 1 : -1); 
    
    // 4. Formatação do Resultado
    const latFormatada = latDD.toFixed(6);
    const lonFormatada = lonDD.toFixed(6);
    const coordenadasDD = `${latFormatada}, ${lonFormatada}`;

    // 5. Geração do Link e Iframe do Google Maps
    const mapsLink = `https://maps.google.com/?q=${coordenadasDD}`;
    
    // **MUDANÇA AQUI:** Uso do domínio e formato de embed padrão do Google Maps
    // A query 'q' é a maneira mais simples e robusta de carregar uma coordenada
    // O parâmetro 'output=embed' e o domínio 'maps.google.com' são cruciais.
    const mapsEmbedLink = `https://maps.google.com/maps?q=${coordenadasDD}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

    // 6. Apresentação na Tela
    resultadoDiv.innerHTML = `
        <p>Latitude Decimal (DD): <strong>${latFormatada}</strong></p>
        <p>Longitude Decimal (DD): <strong>${lonFormatada}</strong></p>
        <p>Coordenada Completa: <strong>${coordenadasDD}</strong></p>
        <p>Link para o Google Maps: <a id="linkMaps" href="${mapsLink}" target="_blank">${mapsLink}</a></p>
    `;
    
    // **Ajuste para garantir o carregamento:** Atribui o novo SRC
    mapFrame.src = mapsEmbedLink;
    resultadoCard.style.display = 'block';
}