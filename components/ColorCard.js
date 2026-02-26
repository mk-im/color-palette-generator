import { ColorUtils } from '../utils/ColorUtils.js';

// Компонент карточки цвета
export class ColorCard {
    constructor(color, index, callbacks = {}) {
        this.color = color;
        this.index = index;
        this.callbacks = callbacks;
        this.hexColor = ColorUtils.hslToHex(color);
    }

    // Создание DOM элемента
    create() {
        const card = document.createElement('div');
        card.className = 'color-card';
        
        card.innerHTML = `
            <div class="color-display" style="background: ${this.color}" data-index="${this.index}">
                <div class="color-hover-overlay">
                    <div class="color-hover-info">
                        <span class="color-hover-hex">${this.hexColor.toUpperCase()}</span>
                        <span class="color-hover-rgb"></span>
                    </div>
                </div>
            </div>
            <div class="color-info">
                <span class="color-hex">${this.hexColor}</span>
                <button class="color-copy" data-color="${this.hexColor}">
                    <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span>
                    Копировать
                </button>
            </div>
        `;
        
        // Получение RGB значений для отображения
        const colorDisplay = card.querySelector('.color-display');
        const rgbDisplay = card.querySelector('.color-hover-rgb');
        const rgb = this.getRgbFromColor(this.color);
        rgbDisplay.textContent = `RGB(${rgb.r}, ${rgb.g}, ${rgb.b})`;
        
        // Обработчик наведения
        colorDisplay.addEventListener('mouseenter', () => {
            card.classList.add('hovered');
        });
        
        colorDisplay.addEventListener('mouseleave', () => {
            card.classList.remove('hovered');
        });
        
        // Обработчик клика для изменения цвета
        if (this.callbacks.onColorClick) {
            colorDisplay.addEventListener('click', () => {
                this.callbacks.onColorClick(this.index, this.color);
            });
        }
        
        // Обработчик копирования
        const copyBtn = card.querySelector('.color-copy');
        copyBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            await ColorUtils.copyToClipboard(this.hexColor);
            if (this.callbacks.onCopy) {
                this.callbacks.onCopy(this.hexColor);
            }
        });
        
        return card;
    }

    // Получение RGB из HSL
    getRgbFromColor(color) {
        if (typeof color === 'string' && color.startsWith('#')) {
            const hex = color.replace('#', '');
            return {
                r: parseInt(hex.substring(0, 2), 16),
                g: parseInt(hex.substring(2, 4), 16),
                b: parseInt(hex.substring(4, 6), 16)
            };
        }
        
        // Если это HSL массив [h, s, l] или строка "hsl(h, s%, l%)"
        let hslString;
        if (Array.isArray(color)) {
            const [h, s, l] = color;
            hslString = `hsl(${h}, ${s}%, ${l}%)`;
        } else if (typeof color === 'string') {
            hslString = color;
        } else {
            return { r: 0, g: 0, b: 0 };
        }
        
        const hex = ColorUtils.hslToHex(hslString);
        return this.getRgbFromColor(hex);
    }

    // Обновление цвета
    updateColor(newColor) {
        this.color = newColor;
        this.hexColor = ColorUtils.hslToHex(newColor);
    }
}

