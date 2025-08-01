function createArticleCard(article) {
    return `
        <a href="${article.url}" class="card" target="_blank" rel="noopener">
            <div class="circle-content">
                ${article.cover_image ? 
                    `<img src="${article.cover_image}" alt="${article.title}">` : 
                    `<div style="height: 100%; background: linear-gradient(45deg, #FF7BAC, #8A4FFF)"></div>`}
            </div>
            <div class="card-content">
                <div class="tag">${article.tag_list[0] || 'Uncategorized'}</div>
                <h3 class="card-title">${article.title}</h3>
                <p>By ${article.user.name}</p>
                <small>${new Date(article.published_at).toLocaleDateString()}</small>
            </div>
        </a>
    `;
}

function loadArticles() {
    const grid = document.getElementById('articles-grid');
    const loadingMessage = document.querySelector('.loading');
    const errorMessage = document.querySelector('.error-message');

    fetch('https://dev.to/api/articles?tag=wecoded&per_page=12')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            loadingMessage.style.display = 'none'; 
            if (data.length === 0) {
                grid.innerHTML = `<p class="error-message">No stories found. Check back soon!</p>`;
                return;
            }
            
            grid.innerHTML = data.map(createArticleCard).join('');
            
            setTimeout(() => {
                document.querySelectorAll('.card').forEach(card => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                });
            }, 100);
        })
        .catch(error => {
            console.error('Fetch error:', error);
            loadingMessage.style.display = 'none'; 
            errorMessage.style.display = 'block'; 
            errorMessage.innerHTML = `
                <p class="error-message">
                    Couldn't load stories 😢<br>
                    <small>${error.message}</small>
                </p>
            `;
        });
}

document.addEventListener('DOMContentLoaded', () => {
    loadArticles();

    // Theme Toggling
    const themeToggleBtn = document.getElementById('theme-toggle');
    let isDarkMode = false;

    themeToggleBtn.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light'); 
        themeToggleBtn.textContent = isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });

    const scrollToTopBtn = document.getElementById('scrollToTop');
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});