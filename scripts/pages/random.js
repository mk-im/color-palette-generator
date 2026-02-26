import { ColorUtils } from '../../utils/ColorUtils.js';
import { PaletteGenerator } from '../../utils/PaletteGenerator.js';
import { PaletteStorage } from '../../utils/PaletteStorage.js';
import { Notification } from '../../components/Notification.js';
import { ColorCard } from '../../components/ColorCard.js';
import { ColorPickerModal } from '../../components/ColorPickerModal.js';
import { PalettePreviewModal } from '../../components/PalettePreviewModal.js';
import { themeManager } from '../shared/theme-manager.js';
import { ThemeToggle } from '../../components/ThemeToggle.js';
import { ChatWidget } from '../../components/ChatWidget.js';

// Генератор случайных палитр
class RandomPaletteGenerator {
    constructor() {
        this.currentPalette = [];
        
        this.initializeElements();
        this.attachEventListeners();
        // Пытаемся загрузить палитру из sessionStorage, иначе генерируем новую
        if (!this.loadPaletteFromStorage()) {
            this.generatePalette();
        }
    }

    initializeElements() {
        this.paletteSizeSelect = document.getElementById('palette-size');
        this.generateBtn = document.getElementById('generate-btn');
        this.previewBtn = document.getElementById('preview-btn');
        this.saveBtn = document.getElementById('save-btn');
        this.paletteContainer = document.getElementById('palette-container');
        
        // Создаём модальное окно выбора цвета
        this.colorPickerModal = new ColorPickerModal({
            onApply: (index, newColor) => {
                this.currentPalette[index] = newColor;
                this.renderPalette();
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
        this.generateBtn.addEventListener('click', () => this.generatePalette());
        this.previewBtn.addEventListener('click', () => this.previewCurrentPalette());
        this.saveBtn.addEventListener('click', () => this.saveCurrentPalette());
        this.paletteSizeSelect.addEventListener('change', () => this.generatePalette());
    }

    // Проверка наличия палитры в sessionStorage
    loadPaletteFromStorage() {
        const savedPalette = sessionStorage.getItem('loadPalette');
        if (savedPalette) {
            this.currentPalette = JSON.parse(savedPalette);
            this.renderPalette();
            sessionStorage.removeItem('loadPalette');
            return true;
        }
        return false;
    }

    // Генерация палитры
    generatePalette() {
        const size = parseInt(this.paletteSizeSelect.value);
        this.currentPalette = PaletteGenerator.generatePalette(size);
        this.renderPalette();
    }

    // Отрисовка текущей палитры
    renderPalette() {
        this.paletteContainer.innerHTML = '';
        
        this.currentPalette.forEach((color, index) => {
            const colorCard = new ColorCard(color, index, {
                onColorClick: (index, color) => {
                    this.colorPickerModal.open(index, color);
                },
                onCopy: (hexColor) => {
                    Notification.show('Цвет скопирован!');
                }
            });
            
            this.paletteContainer.appendChild(colorCard.create());
        });
        
        // Обработчик двойного клика для предпросмотра
        if (!this.palettePreviewHandler) {
            this.palettePreviewHandler = () => {
                if (this.currentPalette.length > 0) {
                    this.previewCurrentPalette();
                }
            };
            this.paletteContainer.addEventListener('dblclick', this.palettePreviewHandler);
        }
    }

    // Предпросмотр текущей палитры
    previewCurrentPalette() {
        if (this.currentPalette.length === 0) {
            Notification.show('Нет палитры для предпросмотра', 'error');
            return;
        }

        const colors = this.currentPalette.map(color => ColorUtils.hslToHex(color));
        this.palettePreviewModal.open(colors);
    }

    // Сохранение текущей палитры
    saveCurrentPalette() {
        if (this.currentPalette.length === 0) {
            Notification.show('Нет палитры для сохранения', 'error');
            return;
        }

        const palette = {
            colors: this.currentPalette.map(color => ColorUtils.hslToHex(color))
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
    const app = new RandomPaletteGenerator();
    
    // Инициализируем виджет чата
    new ChatWidget({
        position: 'bottom-right',
        botName: 'Помощник',
        placeholder: 'Задайте вопрос о генераторе палитр...'
    });
});

