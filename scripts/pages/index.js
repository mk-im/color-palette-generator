import { themeManager } from '../shared/theme-manager.js';
import { ThemeToggle } from '../../components/ThemeToggle.js';
import { ChatWidget } from '../../components/ChatWidget.js';

// Инициализация главной страницы
function initPage() {
    try {
        // Инициализируем менеджер тем
        themeManager.init();
        
        // Добавляем переключатель темы в header
        const header = document.querySelector('header');
        if (header) {
            new ThemeToggle(header);
        }
        
        // Инициализируем виджет чата
        const chatWidget = new ChatWidget({
            position: 'bottom-right',
            botName: 'Помощник',
            placeholder: 'Задайте вопрос о генераторе палитр...'
        });
        
        console.log('Chat widget initialized:', chatWidget);
    } catch (error) {
        console.error('Error initializing page:', error);
    }
}

// Инициализируем сразу, если DOM уже готов, или ждём загрузки
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}
