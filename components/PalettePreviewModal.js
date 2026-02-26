import { ColorUtils } from '../utils/ColorUtils.js';

// Модальное окно для предпросмотра палитры
export class PalettePreviewModal {
    constructor() {
        this.modal = null;
        this.createModal();
    }

    createModal() {
        this.modal = document.createElement('div');
        this.modal.className = 'palette-preview-modal';
        
        this.modal.innerHTML = `
            <div class="palette-preview-content">
                <div class="palette-preview-header">
                    <h2>Предпросмотр палитры</h2>
                    <div class="palette-preview-actions">
                        <button class="export-csv-btn" aria-label="Экспорт в CSV">
                            <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></span>
                            Экспорт CSV
                        </button>
                        <button class="close-preview-btn" aria-label="Закрыть">
                            <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></span>
                        </button>
                    </div>
                </div>
                <div class="palette-preview-stripes" id="palette-preview-stripes">
                    <!-- Цвета будут добавлены динамически -->
                </div>
            </div>
        `;

        // Обработчик закрытия
        const closeBtn = this.modal.querySelector('.close-preview-btn');
        closeBtn.addEventListener('click', () => this.close());

        // Обработчик экспорта в CSV (добавляем один раз)
        const exportBtn = this.modal.querySelector('.export-csv-btn');
        exportBtn.addEventListener('click', () => {
            if (this.currentColors) {
                this.exportToCSV(this.currentColors);
            }
        });

        // Закрытие при клике вне модального окна
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });

        // Закрытие по Escape
        this.escapeHandler = (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.close();
            }
        };
        document.addEventListener('keydown', this.escapeHandler);

        document.body.appendChild(this.modal);
    }

    open(colors) {
        this.currentColors = colors;
        const stripesContainer = this.modal.querySelector('#palette-preview-stripes');
        stripesContainer.innerHTML = '';

        colors.forEach((color, index) => {
            const hexColor = typeof color === 'string' ? color : ColorUtils.hslToHex(color);
            const colorStripe = document.createElement('div');
            colorStripe.className = 'preview-color-stripe';
            colorStripe.style.background = hexColor;
            
            // Определяем, нужен ли светлый или темный текст для контраста
            const textColor = this.getContrastColor(hexColor);
            
            // Определяем цвет фона кнопки в зависимости от контраста
            const buttonBgColor = textColor === '#ffffff' 
                ? 'rgba(0, 0, 0, 0.3)' 
                : 'rgba(255, 255, 255, 0.3)';
            
            colorStripe.innerHTML = `
                <div class="preview-stripe-content">
                    <div class="preview-stripe-hex" style="color: ${textColor}">${hexColor.toUpperCase()}</div>
                    <button class="preview-stripe-copy" data-color="${hexColor}" style="color: ${textColor}; border-color: ${textColor}; background: ${buttonBgColor};">
                        <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span>
                        Копировать
                    </button>
                </div>
            `;

            // Обработчик копирования
            const copyBtn = colorStripe.querySelector('.preview-stripe-copy');
            copyBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                await ColorUtils.copyToClipboard(hexColor);
                const icon = copyBtn.querySelector('.icon');
                copyBtn.innerHTML = `<span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span> Скопировано!`;
                setTimeout(() => {
                    copyBtn.innerHTML = `<span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span> Копировать`;
                }, 2000);
            });

            stripesContainer.appendChild(colorStripe);
        });

        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Получение контрастного цвета (светлый или темный текст)
    // Использует алгоритм WCAG для определения относительной яркости
    getContrastColor(hexColor) {
        const hex = hexColor.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        
        // Нормализуем значения RGB (0-1)
        const [rNorm, gNorm, bNorm] = [r, g, b].map(val => {
            val = val / 255;
            return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
        });
        
        // Вычисляем относительную яркость по формуле WCAG
        const luminance = 0.2126 * rNorm + 0.7152 * gNorm + 0.0722 * bNorm;
        
        // Если яркость больше 0.5, используем темный текст, иначе светлый
        // Добавляем небольшой запас для лучшей читаемости
        return luminance > 0.5 ? '#000000' : '#ffffff';
    }

    // Экспорт палитры в CSV
    exportToCSV(colors) {
        const csvRows = [];
        
        // Заголовок
        csvRows.push('Цвет,HEX,RGB,HSL');
        
        // Данные
        colors.forEach((color) => {
            const hexColor = typeof color === 'string' ? color : ColorUtils.hslToHex(color);
            const rgb = this.hexToRgb(hexColor);
            const hsl = typeof color === 'string' ? this.hexToHsl(hexColor) : color;
            
            const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
            const hslStr = Array.isArray(hsl) 
                ? `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`
                : hsl;
            
            csvRows.push(`"${hexColor.toUpperCase()}",${hexColor.toUpperCase()},"${rgbStr}","${hslStr}"`);
        });
        
        const csvContent = csvRows.join('\n');
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `palette_${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    // Конвертация HEX в RGB
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, g: 0, b: 0 };
    }

    // Конвертация HEX в HSL
    hexToHsl(hex) {
        const rgb = this.hexToRgb(hex);
        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }

        return [
            Math.round(h * 360),
            Math.round(s * 100),
            Math.round(l * 100)
        ];
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
        this.currentColors = null;
    }
}

