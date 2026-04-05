export const UI = {
    renderBooks(books, container, onRead) {
        if (books.length === 0) {
            container.innerHTML = `<div class="empty-state"><i data-lucide="library"></i><p>Rak kosong.</p></div>`;
            lucide.createIcons();
            return;
        }
        container.innerHTML = books.map(book => `
            <div class="book-card" data-id="${book.id}">
                <div class="book-cover"><i data-lucide="book" style="width: 48px; height: 48px; opacity: 0.3;"></i></div>
                <div class="book-info"><h3>${book.title}</h3><p>Muhammad Aiman</p></div>
            </div>
        `).join('');
        lucide.createIcons();
        container.querySelectorAll('.book-card').forEach(card => {
            card.addEventListener('click', () => onRead(books.find(b => b.id === card.dataset.id)));
        });
    },
    showReader(title) {
        document.getElementById('reader-title').textContent = title;
        document.getElementById('reader-modal').classList.remove('hidden');
    },
    hideReader() {
        document.getElementById('reader-modal').classList.add('hidden');
        document.getElementById('pdf-viewer').innerHTML = '';
    }
};