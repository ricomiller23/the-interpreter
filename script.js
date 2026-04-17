document.addEventListener('DOMContentLoaded', () => {
    const topTickers = [
        { symbol: 'KSHB', count: 223 },
        { symbol: 'IMUN', count: 148 },
        { symbol: 'AFTM', count: 136 },
        { symbol: 'CURR', count: 127 },
        { symbol: 'FUSZ', count: 122 },
        { symbol: 'SAGD', count: 119 },
        { symbol: 'LVVV', count: 110 },
        { symbol: 'HEMP', count: 94 },
        { symbol: 'AATV', count: 93 },
        { symbol: 'ADAC', count: 76 },
        { symbol: 'MYLI', count: 68 },
        { symbol: 'MYHI', count: 66 }
    ];

    const tickerList = document.getElementById('ticker-list');
    
    topTickers.forEach(ticker => {
        const row = document.createElement('div');
        row.className = 'ticker-row';
        row.innerHTML = `
            <span class="symbol">${ticker.symbol}</span>
            <span class="count">${ticker.count} Docs</span>
        `;
        tickerList.appendChild(row);
    });

    // Add some subtle entry animations
    const cards = document.querySelectorAll('.glass');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
});
