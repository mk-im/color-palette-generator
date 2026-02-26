/**
 * Theme Toggle Component - переключатель тем
 */
import { themeManager } from '../scripts/shared/theme-manager.js';

export class ThemeToggle {
    constructor(container) {
        this.container = container || document.body;
        this.themeManager = themeManager;
        this.create();
    }

    create() {
        const toggle = document.createElement('button');
        toggle.className = 'theme-toggle btn btn-secondary';
        toggle.setAttribute('aria-label', 'Переключить тему');
        toggle.innerHTML = this.getIcon();
        
        toggle.addEventListener('click', () => {
            const newTheme = this.themeManager.toggleTheme();
            toggle.innerHTML = this.getIcon(newTheme);
        });

        // Обновляем иконку при изменении темы извне
        document.addEventListener('themechange', (e) => {
            toggle.innerHTML = this.getIcon(e.detail.theme);
        });

        // Устанавливаем начальную иконку
        toggle.innerHTML = this.getIcon(this.themeManager.getTheme());

        this.container.appendChild(toggle);
        this.element = toggle;
    }

    getIcon(theme = null) {
        const currentTheme = theme || this.themeManager.getTheme();
        
        if (currentTheme === 'dark') {
            return `
                <span class="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="5"/>
                        <line x1="12" y1="1" x2="12" y2="3"/>
                        <line x1="12" y1="21" x2="12" y2="23"/>
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                        <line x1="1" y1="12" x2="3" y2="12"/>
                        <line x1="21" y1="12" x2="23" y2="12"/>
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                    </svg>
                </span>
                <span>Светлая тема</span>
            `;
        } else {
            return `
                <span class="icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                    </svg>
                </span>
                <span>Тёмная тема</span>
            `;
        }
    }
}

