export const Storage = {
    DB_NAME: 'BookstoreDB',
    STORE_NAME: 'books',
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.DB_NAME, 1);
            request.onupgradeneeded = (e) => e.target.result.createObjectStore(this.STORE_NAME, { keyPath: 'id' });
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    },
    async saveBook(book) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.STORE_NAME, 'readwrite');
            tx.objectStore(this.STORE_NAME).put(book);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    },
    async getAllBooks() {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const request = db.transaction(this.STORE_NAME, 'readonly').objectStore(this.STORE_NAME).getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
};