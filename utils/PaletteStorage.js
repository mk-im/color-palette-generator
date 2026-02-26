// Работа с хранилищем палитр
export class PaletteStorage {
    static STORAGE_KEY = 'savedPalettes';

    // Загрузка сохранённых палитр
    static load() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    }

    // Сохранение палитры
    static save(palette) {
        const palettes = this.load();
        const newPalette = {
            id: Date.now(),
            colors: palette.colors,
            date: new Date().toLocaleString('ru-RU')
        };
        palettes.push(newPalette);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(palettes));
        return newPalette;
    }

    // Удаление палитры
    static delete(index) {
        const palettes = this.load();
        palettes.splice(index, 1);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(palettes));
    }

    // Очистка всех палитр
    static clear() {
        localStorage.removeItem(this.STORAGE_KEY);
    }
}

