// Configurações e Seletores
const urlInput = document.querySelector('#url-input');
const shortenBtn = document.querySelector('#shorten-btn');
const historyList = document.querySelector('#history-list');

// 1. Função para Encurtar a URL via API
const shortenURL = async (longUrl) => {
    try {
        const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`);
        
        if (!response.ok) throw new Error('Falha ao encurtar a URL');
        
        const shortUrl = await response.text();
        saveToHistory(longUrl, shortUrl);
        renderHistory();
    } catch (error) {
        alert("Erro: " + error.message);
    }
};

// 2. Salvar no LocalStorage (Persistência)
const saveToHistory = (original, short) => {
    const history = JSON.parse(localStorage.getItem('urlHistory')) || [];
    history.unshift({ original, short, id: Date.now() }); // Adiciona no início
    localStorage.setItem('urlHistory', JSON.stringify(history.slice(0, 5))); // Mantém os 5 últimos
};

// 3. Renderizar o Histórico na Tela
const renderHistory = () => {
    const history = JSON.parse(localStorage.getItem('urlHistory')) || [];
    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <span>${item.short}</span>
            <button onclick="copyToClipboard('${item.short}')">Copiar</button>
        </div>
    `).join('');
};

// 4. Copiar para a Área de Transferência (Clipboard API)
const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        alert("Link copiado!");
    });
};

// Event Listener do Botão
shortenBtn.addEventListener('click', () => {
    if (urlInput.value) {
        shortenURL(urlInput.value);
        urlInput.value = '';
    }
});

const isValidUrl = (urlString) => {
    const urlPattern = new RegExp(
        '^(https?:\\/\\/)?'+ // protocolo
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|'+ // domínio
        '((\\d{1,3}\\.){3}\\d{1,3}))'+ // ou IP (v4)
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*'+ // porta e caminho
        '(\\?[;&a-z\\d%_.~+=-]*)?'+ // query string
        '(\\#[-a-z\\d_]*)?$','i' // fragmento/âncora
    );
    return !!urlPattern.test(urlString);
};

// Inicialização
renderHistory();

