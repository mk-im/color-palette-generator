/**
 * Theme Manager - управление темами приложения
 */
export class ThemeManager {
    constructor() {
        this.currentTheme = null;
        this.initialized = false;
        this.systemThemeListener = null;
        this.mediaQuery = null;
    }

    init() {
        if (this.initialized) {
            return;
        }
        
        // Определяем начальную тему: сохранённая > системная > тёмная по умолчанию
        const storedTheme = this.getStoredTheme();
        if (storedTheme) {
            this.currentTheme = storedTheme;
        } else {
            // Определяем системную тему
            this.currentTheme = this.getSystemTheme();
        }
        
        // Применяем тему
        this.applyTheme(this.currentTheme, false); // false = не сохраняем, если это системная тема
        
        // Сохраняем системную тему, если пользователь её не менял
        if (!storedTheme) {
            this.setStoredTheme(this.currentTheme);
        }
        
        // Слушаем изменения системной темы (только если пользователь не выбрал тему вручную)
        this.setupSystemThemeListener();
        
        this.initialized = true;
    }

    getSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }

    setupSystemThemeListener() {
        if (!window.matchMedia) {
            return;
        }
        
        // Удаляем предыдущий слушатель, если есть
        if (this.systemThemeListener && this.mediaQuery) {
            this.mediaQuery.removeEventListener('change', this.systemThemeListener);
        }
        
        this.mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        this.systemThemeListener = (e) => {
            // Обновляем тему только если пользователь не выбрал тему вручную
            if (!this.getStoredTheme()) {
                const newTheme = e.matches ? 'dark' : 'light';
                this.applyTheme(newTheme, false);
                this.setStoredTheme(newTheme);
            }
        };
        
        this.mediaQuery.addEventListener('change', this.systemThemeListener);
    }

    getStoredTheme() {
        return localStorage.getItem('theme');
    }

    setStoredTheme(theme) {
        localStorage.setItem('theme', theme);
    }

    applyTheme(theme, save = true) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        
        if (save) {
            this.setStoredTheme(theme);
        }
        
        this.dispatchThemeChange(theme);
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.applyTheme(newTheme);
        return newTheme;
    }

    setTheme(theme) {
        if (theme === 'dark' || theme === 'light') {
            this.applyTheme(theme);
        }
    }

    getTheme() {
        return this.currentTheme;
    }

    dispatchThemeChange(theme) {
        const event = new CustomEvent('themechange', {
            detail: { theme }
        });
        document.dispatchEvent(event);
    }
}

// Создаём глобальный экземпляр
export const themeManager = new ThemeManager();

