import { ColorUtils } from '../../utils/ColorUtils.js';
import { PaletteStorage } from '../../utils/PaletteStorage.js';
import { Notification } from '../../components/Notification.js';
import { SavedPaletteItem } from '../../components/SavedPaletteItem.js';
import { PalettePreviewModal } from '../../components/PalettePreviewModal.js';
import { themeManager } from '../shared/theme-manager.js';
import { ThemeToggle } from '../../components/ThemeToggle.js';
import { ChatWidget } from '../../components/ChatWidget.js';

// Управление сохранёнными палитрами
class SavedPalettesManager {
    constructor() {
        this.savedPalettes = PaletteStorage.load();
        
        this.initializeElements();
        this.renderSavedPalettes();
    }

    initializeElements() {
        this.savedList = document.getElementById('saved-list');
        // Модальное окно предпросмотра палитры
        this.palettePreviewModal = new PalettePreviewModal();
        
        // Добавляем переключатель темы в header
        const header = document.querySelector('header');
        if (header) {
            new ThemeToggle(header);
        }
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
        // Перенаправляем на страницу случайной палитры с загруженной палитрой
        const colors = palette.colors.map(color => ColorUtils.hexToHsl(color));
        // Сохраняем в sessionStorage для передачи на другую страницу
        sessionStorage.setItem('loadPalette', JSON.stringify(colors));
        // Небольшая задержка для показа уведомления
        Notification.show('Палитра загружена!');
        setTimeout(() => {
            window.location.href = 'random.html';
        }, 500);
    }

    // Удаление палитры
    deletePalette(index) {
        PaletteStorage.delete(index);
        this.savedPalettes = PaletteStorage.load();
        this.renderSavedPalettes();
        Notification.show('Палитра удалена');
    }
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    // Инициализируем менеджер тем
    themeManager.init();
    
    // Инициализируем приложение
    const app = new SavedPalettesManager();
    
    // Инициализируем виджет чата
    new ChatWidget({
        position: 'bottom-right',
        botName: 'Помощник',
        placeholder: 'Задайте вопрос о генераторе палитр...'
    });
});

