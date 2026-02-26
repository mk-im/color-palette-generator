import { ColorUtils } from './utils/ColorUtils.js';
import { PaletteGenerator } from './utils/PaletteGenerator.js';
import { PaletteStorage } from './utils/PaletteStorage.js';
import { ComplementaryColors } from './utils/ComplementaryColors.js';
import { Notification } from './components/Notification.js';
import { ColorCard } from './components/ColorCard.js';
import { ColorPickerModal } from './components/ColorPickerModal.js';
import { SavedPaletteItem } from './components/SavedPaletteItem.js';
import { PalettePreviewModal } from './components/PalettePreviewModal.js';

// Генератор цветовых палитр
class ColorPaletteGenerator {
    constructor() {
        this.currentPalette = [];
        this.complementaryPalette = [];
        this.savedPalettes = PaletteStorage.load();
        this.currentEditingIndex = null;
        
        this.initializeElements();
        this.attachEventListeners();
        this.generatePalette();
        this.generateComplementaryPalette();
    }

    initializeElements() {
        this.paletteSizeSelect = document.getElementById('palette-size');
        this.generateBtn = document.getElementById('generate-btn');
        this.saveBtn = document.getElementById('save-btn');
        this.previewBtn = document.getElementById('preview-btn');
        this.paletteContainer = document.getElementById('palette-container');
        this.savedList = document.getElementById('saved-list');
        
        // Элементы для комплементарной палитры
        this.primaryColorInput = document.getElementById('primary-color');
        this.accentColorInput = document.getElementById('accent-color');
        this.primaryHexDisplay = document.getElementById('primary-hex');
        this.accentHexDisplay = document.getElementById('accent-hex');
        this.complementaryCountSelect = document.getElementById('complementary-count');
        this.generateComplementaryBtn = document.getElementById('generate-complementary-btn');
        this.saveComplementaryBtn = document.getElementById('save-complementary-btn');
        this.previewComplementaryBtn = document.getElementById('preview-complementary-btn');
        this.complementaryPaletteContainer = document.getElementById('complementary-palette-container');
        
        // Создаём модальное окно выбора цвета
        this.colorPickerModal = new ColorPickerModal({
            onApply: (index, newColor) => {
                this.currentPalette[index] = newColor;
                this.renderPalette();
            }
        });
        
        // Модальное окно для комплементарной палитры
        this.complementaryColorPickerModal = new ColorPickerModal({
            onApply: (index, newColor) => {
                this.complementaryPalette[index] = newColor;
                this.renderComplementaryPalette();
            }
        });
        
        // Модальное окно предпросмотра палитры
        this.palettePreviewModal = new PalettePreviewModal();
    }

    attachEventListeners() {
        this.generateBtn.addEventListener('click', () => this.generatePalette());
        this.saveBtn.addEventListener('click', () => this.saveCurrentPalette());
        if (this.previewBtn) {
            this.previewBtn.addEventListener('click', () => this.previewCurrentPalette());
        }
        this.paletteSizeSelect.addEventListener('change', () => this.generatePalette());
        
        // Обработчики для комплементарной палитры
        this.primaryColorInput.addEventListener('input', (e) => {
            this.primaryHexDisplay.textContent = e.target.value.toUpperCase();
        });
        
        this.accentColorInput.addEventListener('input', (e) => {
            this.accentHexDisplay.textContent = e.target.value.toUpperCase();
        });
        
        this.generateComplementaryBtn.addEventListener('click', () => this.generateComplementaryPalette());
        this.complementaryCountSelect.addEventListener('change', () => this.generateComplementaryPalette());
        this.saveComplementaryBtn.addEventListener('click', () => this.saveComplementaryPalette());
        if (this.previewComplementaryBtn) {
            this.previewComplementaryBtn.addEventListener('click', () => this.previewComplementaryPalette());
        }
        
        // Обработчики навигации
        this.setupNavigation();
    }
    
    // Настройка навигации
    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Удаляем активный класс со всех ссылок
                    navLinks.forEach(l => l.classList.remove('active'));
                    // Добавляем активный класс к текущей ссылке
                    link.classList.add('active');
                    
                    // Плавная прокрутка
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Отслеживание активной секции при прокрутке
        this.setupScrollSpy();
    }
    
    // Отслеживание активной секции при прокрутке
    setupScrollSpy() {
        const sections = document.querySelectorAll('section[id], .complementary-section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        const updateActiveLink = () => {
            const scrollPosition = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };
        
        window.addEventListener('scroll', updateActiveLink);
        updateActiveLink(); // Вызываем сразу для установки начального состояния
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
        
        // Обработчик двойного клика для предпросмотра (добавляем один раз)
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
        this.savedPalettes = PaletteStorage.load();
        this.renderSavedPalettes();
        Notification.show('Палитра сохранена!');
    }

    // Отрисовка сохранённых палитр
    renderSavedPalettes() {
        if (this.savedPalettes.length === 0) {
            this.savedList.innerHTML = '<div class="empty-state"><p>Нет сохранённых палитр</p></div>';
            return;
        }

        this.savedList.innerHTML = '';
        
        this.savedPalettes.forEach((palette, index) => {
            const item = new SavedPaletteItem(palette, index, {
                onLoad: (palette) => {
                    this.loadPalette(palette);
                },
                onPreview: (palette) => {
                    this.palettePreviewModal.open(palette.colors);
                },
                onDelete: (index) => {
                    this.deletePalette(index);
                }
            });
            
            this.savedList.appendChild(item.create());
        });
    }

    // Загрузка палитры
    loadPalette(palette) {
        this.currentPalette = palette.colors.map(color => ColorUtils.hexToHsl(color));
        this.renderPalette();
        Notification.show('Палитра загружена!');
    }

    // Удаление палитры
    deletePalette(index) {
        PaletteStorage.delete(index);
        this.savedPalettes = PaletteStorage.load();
        this.renderSavedPalettes();
        Notification.show('Палитра удалена');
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
        
        // Обработчик двойного клика для предпросмотра (добавляем один раз)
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
        this.savedPalettes = PaletteStorage.load();
        this.renderSavedPalettes();
        Notification.show('Палитра сохранена!');
    }

    // Инициализация при загрузке
    init() {
        this.renderSavedPalettes();
    }
}

// Добавление CSS анимаций для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    const app = new ColorPaletteGenerator();
    app.init();
});
