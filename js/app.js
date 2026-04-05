import { UI } from './ui.js';
import { Storage } from './storage.js';

const App = {
    books: [],
    async init() {
        this.books = await Storage.getAllBooks();
        this.render();
        document.getElementById('upload-book').addEventListener('change', (e) => this.handleUpload(e));
        document.getElementById('close-reader').addEventListener('click', () => UI.hideReader());
    },
    async handleUpload(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async (event) => {
            const book = { id: Date.now().toString(), title: file.name, data: event.target.result };
            await Storage.saveBook(book);
            this.books.push(book);
            this.render();
        };
        reader.readAsDataURL(file);
    },
    render() {
        UI.renderBooks(this.books, document.getElementById('book-shelf'), (book) => this.openReader(book));
    },
    openReader(book) {
        UI.showReader(book.title);
        const viewer = document.getElementById('pdf-viewer');
        pdfjsLib.getDocument(book.data).promise.then(pdf => {
            for (let i = 1; i <= pdf.numPages; i++) {
                pdf.getPage(i).then(page => {
                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    const viewport = page.getViewport({ scale: 1.5 });
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;
                    canvas.style.display = 'block';
                    canvas.style.margin = '20px auto';
                    viewer.appendChild(canvas);
                    page.render({ canvasContext: context, viewport: viewport });
                });
            }
        });
    }
};
document.addEventListener('DOMContentLoaded', () => App.init());