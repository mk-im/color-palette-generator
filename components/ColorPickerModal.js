import { ColorUtils } from '../utils/ColorUtils.js';

// Компонент модального окна выбора цвета
export class ColorPickerModal {
    constructor(callbacks = {}) {
        this.callbacks = callbacks;
        this.currentIndex = null;
        this.modal = null;
        this.create();
    }

    // Создание модального окна
    create() {
        this.modal = document.createElement('div');
        this.modal.className = 'color-picker-modal';
        this.modal.innerHTML = `
            <div class="color-picker-content">
                <h3>Выберите новый цвет</h3>
                <input type="color" class="color-picker-input" value="#4a4a4a">
                <div class="color-picker-buttons">
                    <button class="btn btn-cancel">Отмена</button>
                    <button class="btn btn-apply">Применить</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(this.modal);
        
        // Обработчики событий
        const cancelBtn = this.modal.querySelector('.btn-cancel');
        const applyBtn = this.modal.querySelector('.btn-apply');
        const colorInput = this.modal.querySelector('input[type="color"]');
        
        cancelBtn.addEventListener('click', () => this.close());
        
        applyBtn.addEventListener('click', () => {
            const newColor = colorInput.value;
            if (this.currentIndex !== null && this.callbacks.onApply) {
                this.callbacks.onApply(this.currentIndex, ColorUtils.hexToHsl(newColor));
            }
            this.close();
        });
        
        // Закрытие по клику вне модального окна
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
    }

    // Открытие модального окна
    open(index, currentColor) {
        this.currentIndex = index;
        const input = this.modal.querySelector('input[type="color"]');
        const hexColor = ColorUtils.hslToHex(currentColor);
        input.value = hexColor;
        this.modal.classList.add('active');
    }

    // Закрытие модального окна
    close() {
        this.modal.classList.remove('active');
        this.currentIndex = null;
    }
}

