import { ColorUtils } from '../../utils/ColorUtils.js';
import { PaletteStorage } from '../../utils/PaletteStorage.js';
import { ComplementaryColors } from '../../utils/ComplementaryColors.js';
import { Notification } from '../../components/Notification.js';
import { ColorCard } from '../../components/ColorCard.js';
import { ColorPickerModal } from '../../components/ColorPickerModal.js';
import { PalettePreviewModal } from '../../components/PalettePreviewModal.js';
import { themeManager } from '../shared/theme-manager.js';
import { ThemeToggle } from '../../components/ThemeToggle.js';
import { ChatWidget } from '../../components/ChatWidget.js';

// Генератор комплементарных палитр
class ComplementaryPaletteGenerator {
    constructor() {
        this.complementaryPalette = [];
        
        this.initializeElements();
        this.attachEventListeners();
        this.generateComplementaryPalette();
    }

    initializeElements() {
        // Элементы для комплементарной палитры
        this.primaryColorInput = document.getElementById('primary-color');
        this.accentColorInput = document.getElementById('accent-color');
        this.primaryHexDisplay = document.getElementById('primary-hex');
        this.accentHexDisplay = document.getElementById('accent-hex');
        this.complementaryCountSelect = document.getElementById('complementary-count');
        this.generateComplementaryBtn = document.getElementById('generate-complementary-btn');
        this.previewComplementaryBtn = document.getElementById('preview-complementary-btn');
        this.saveComplementaryBtn = document.getElementById('save-complementary-btn');
        this.complementaryPaletteContainer = document.getElementById('complementary-palette-container');
        
        // Модальное окно для комплементарной палитры
        this.complementaryColorPickerModal = new ColorPickerModal({
            onApply: (index, newColor) => {
                this.complementaryPalette[index] = newColor;
                this.renderComplementaryPalette();
            }
        });
        
        // Модальное окно предпросмотра палитры
        this.palettePreviewModal = new PalettePreviewModal();
        
        // Добавляем переключатель темы в header
        const header = document.querySelector('header');
        if (header) {
            new ThemeToggle(header);
        }
    }

    attachEventListeners() {
        // Обработчики для комплементарной палитры
        this.primaryColorInput.addEventListener('input', (e) => {
            this.primaryHexDisplay.textContent = e.target.value.toUpperCase();
        });
        
        this.accentColorInput.addEventListener('input', (e) => {
            this.accentHexDisplay.textContent = e.target.value.toUpperCase();
        });
        
        this.generateComplementaryBtn.addEventListener('click', () => this.generateComplementaryPalette());
        this.complementaryCountSelect.addEventListener('change', () => this.generateComplementaryPalette());
        this.previewComplementaryBtn.addEventListener('click', () => this.previewComplementaryPalette());
        this.saveComplementaryBtn.addEventListener('click', () => this.saveComplementaryPalette());
    }

    // Генерация комплементарной палитры
    generateComplementaryPalette() {
        const primaryColorHex = this.primaryColorInput.value;
        const accentColorHex = this.accentColorInput.value;
        const count = parseInt(this.complementaryCountSelect.value);
        
        const primaryColorHsl = ColorUtils.hexToHsl(primaryColorHex);
        const accentColorHsl = ColorUtils.hexToHsl(accentColorHex);
        
        this.complementaryPalette = ComplementaryColors.generatePaletteWithVariations(
            primaryColorHsl,
            accentColorHsl,
            count
        );
        
        this.renderComplementaryPalette();
    }
    
    // Отрисовка комплементарной палитры
    renderComplementaryPalette() {
        this.complementaryPaletteContainer.innerHTML = '';
        
        if (this.complementaryPalette.length === 0) {
            return;
        }
        
        this.complementaryPalette.forEach((color, index) => {
            const colorCard = new ColorCard(color, index, {
                onColorClick: (index, color) => {
                    this.complementaryColorPickerModal.open(index, color);
                },
                onCopy: (hexColor) => {
                    Notification.show('Цвет скопирован!');
                }
            });
            
            this.complementaryPaletteContainer.appendChild(colorCard.create());
        });
        
        // Обработчик двойного клика для предпросмотра
        if (!this.complementaryPreviewHandler) {
            this.complementaryPreviewHandler = () => {
                if (this.complementaryPalette.length > 0) {
                    this.previewComplementaryPalette();
                }
            };
            this.complementaryPaletteContainer.addEventListener('dblclick', this.complementaryPreviewHandler);
        }
    }

    // Предпросмотр комплементарной палитры
    previewComplementaryPalette() {
        if (this.complementaryPalette.length === 0) {
            Notification.show('Нет палитры для предпросмотра', 'error');
            return;
        }

        const colors = this.complementaryPalette.map(color => ColorUtils.hslToHex(color));
        this.palettePreviewModal.open(colors);
    }
    
    // Сохранение комплементарной палитры
    saveComplementaryPalette() {
        if (this.complementaryPalette.length === 0) {
            Notification.show('Нет палитры для сохранения', 'error');
            return;
        }

        const palette = {
            colors: this.complementaryPalette.map(color => ColorUtils.hslToHex(color))
        };

        PaletteStorage.save(palette);
        Notification.show('Палитра сохранена!');
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    // Инициализируем менеджер тем
    themeManager.init();
    
    // Инициализируем приложение
    const app = new ComplementaryPaletteGenerator();
    
    // Инициализируем виджет чата
    new ChatWidget({
        position: 'bottom-right',
        botName: 'Помощник',
        placeholder: 'Задайте вопрос о генераторе палитр...'
    });
});

