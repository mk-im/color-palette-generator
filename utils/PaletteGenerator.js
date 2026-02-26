// Генератор цветовых палитр
export class PaletteGenerator {
    // Генерация случайного цвета
    static generateRandomColor() {
        const hue = Math.floor(Math.random() * 360);
        const saturation = 50 + Math.floor(Math.random() * 50);
        const lightness = 40 + Math.floor(Math.random() * 30);
        return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    }

    // Генерация гармоничной палитры
    static generatePalette(size) {
        const palette = [];
        
        // Генерируем базовый цвет
        const baseHue = Math.floor(Math.random() * 360);
        const baseSaturation = 50 + Math.floor(Math.random() * 30);
        const baseLightness = 40 + Math.floor(Math.random() * 20);

        // Генерируем гармоничные цвета на основе базового
        for (let i = 0; i < size; i++) {
            const hue = (baseHue + (i * 60 / size)) % 360;
            const saturation = baseSaturation + (Math.random() * 20 - 10);
            const lightness = baseLightness + (Math.random() * 20 - 10);
            
            const color = `hsl(${Math.round(hue)}, ${Math.round(Math.max(30, Math.min(100, saturation)))}%, ${Math.round(Math.max(20, Math.min(80, lightness)))}%)`;
            palette.push(color);
        }

        return palette;
    }
}

