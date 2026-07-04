// Script de Interatividade da Apresentação do Instituto Os 300

document.addEventListener('DOMContentLoaded', () => {
    // 1. Animação de Contagem dos Números Estatísticos
    const statsSection = document.getElementById('dados');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const animateNumbers = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const suffix = stat.getAttribute('data-suffix') || '';
            let current = 0;
            const increment = target / 50; // Velocidade da contagem
            
            const updateCount = () => {
                if (current < target) {
                    current += increment;
                    if (current > target) current = target;
                    stat.innerText = Math.floor(current) + suffix;
                    setTimeout(updateCount, 25);
                } else {
                    stat.innerText = target + suffix;
                }
            };
            
            updateCount();
        });
    };

    // Usar Intersection Observer para ativar a animação de números apenas quando visível
    if ('IntersectionObserver' in window && statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateNumbers();
                    animated = true;
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(statsSection);
    } else {
        // Fallback se não suportado
        animateNumbers();
    }

    // 2. Sistema de Embed de Vídeo do Instagram
    const btnAddEmbed = document.getElementById('btn-add-embed');
    const inputInstaUrl = document.getElementById('insta-url');
    const embedsGrid = document.getElementById('embeds-display-grid');

    let embedCounter = 3; // Contador de ID para novos embeds

    if (btnAddEmbed && inputInstaUrl && embedsGrid) {
        btnAddEmbed.addEventListener('click', () => {
            const urlValue = inputInstaUrl.value.trim();
            if (!urlValue) {
                alert('Por favor, insira uma URL do Instagram.');
                return;
            }

            // Expressão regular para extrair o shortcode do Instagram (post ou reel)
            // Exemplos válidos:
            // https://www.instagram.com/p/C62_Jp_us30/
            // https://www.instagram.com/reel/C8P0l-zOs30/?igsh=...
            // https://instagram.com/p/C62_Jp_us30
            const regex = /(?:https?:\/\/)?(?:www\.)?instagram\.com\/(?:p|reel|tv)\/([a-zA-Z0-9_\-]+)/i;
            const match = urlValue.match(regex);

            if (!match || !match[1]) {
                alert('URL do Instagram inválida. Certifique-se de que é um link de publicação ou Reel (ex: https://www.instagram.com/reel/xxxxx/).');
                return;
            }

            const shortcode = match[1];
            const isReel = urlValue.includes('/reel/');
            const typeLabel = isReel ? 'Reel do Instagram' : 'Publicação do Instagram';
            const embedId = `embed-card-${embedCounter++}`;

            // Criar o card do iframe de forma dinâmica
            const card = document.createElement('div');
            card.className = 'embed-card';
            card.id = embedId;
            card.innerHTML = `
                <div class="embed-card-header">
                    <span class="embed-tag">${typeLabel}</span>
                    <button class="btn-remove-embed" onclick="removeEmbed('${embedId}')">×</button>
                </div>
                <div class="embed-container">
                    <iframe src="https://www.instagram.com/p/${shortcode}/embed" width="100%" height="450" frameborder="0" scrolling="no" allowtransparency="true"></iframe>
                </div>
                <div class="embed-card-footer">
                    <p class="embed-desc">Vídeo importado: /p/${shortcode}</p>
                </div>
            `;

            // Adicionar ao topo do grid
            embedsGrid.insertBefore(card, embedsGrid.firstChild);
            
            // Limpar campo
            inputInstaUrl.value = '';
            
            // Rolar suavemente para o novo card
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        // Permitir adicionar apertando Enter no input
        inputInstaUrl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                btnAddEmbed.click();
            }
        });
    }
});

// Função global para remover embed
function removeEmbed(id) {
    const card = document.getElementById(id);
    if (card) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        setTimeout(() => {
            card.remove();
        }, 400);
    }
}
