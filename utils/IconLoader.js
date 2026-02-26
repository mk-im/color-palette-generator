// Утилита для загрузки и отображения SVG иконок
export class IconLoader {
    /**
     * Загружает SVG иконку и возвращает её как строку
     * @param {string} iconName - Имя иконки без расширения
     * @returns {Promise<string>} SVG содержимое
     */
    static async loadIcon(iconName) {
        try {
            const response = await fetch(`assets/icons/${iconName}.svg`);
            if (!response.ok) {
                throw new Error(`Иконка ${iconName} не найдена`);
            }
            return await response.text();
        } catch (error) {
            console.error(`Ошибка загрузки иконки ${iconName}:`, error);
            return '';
        }
    }

    /**
     * Создаёт HTML элемент с иконкой
     * @param {string} iconName - Имя иконки без расширения
     * @param {Object} options - Опции для иконки
     * @param {string} options.className - CSS класс
     * @param {number} options.size - Размер иконки (по умолчанию 24)
     * @param {string} options.color - Цвет иконки (по умолчанию currentColor)
     * @returns {Promise<HTMLElement>} Элемент с иконкой
     */
    static async createIconElement(iconName, options = {}) {
        const { className = 'icon', size = 24, color = 'currentColor' } = options;
        
        const svgContent = await this.loadIcon(iconName);
        if (!svgContent) {
            return document.createElement('span');
        }

        const wrapper = document.createElement('span');
        wrapper.className = className;
        wrapper.innerHTML = svgContent;
        
        const svg = wrapper.querySelector('svg');
        if (svg) {
            svg.setAttribute('width', size);
            svg.setAttribute('height', size);
            svg.style.color = color;
        }

        return wrapper;
    }

    /**
     * Встраивает SVG иконку в существующий элемент
     * @param {HTMLElement} element - Элемент для встраивания
     * @param {string} iconName - Имя иконки
     * @param {Object} options - Опции
     */
    static async embedIcon(element, iconName, options = {}) {
        const { size = 24, position = 'before' } = options;
        
        const iconElement = await this.createIconElement(iconName, { size, ...options });
        
        if (position === 'before') {
            element.insertBefore(iconElement, element.firstChild);
        } else {
            element.appendChild(iconElement);
        }
    }

    /**
     * Синхронная версия для встраивания SVG напрямую (если SVG уже известен)
     * @param {string} iconName - Имя иконки
     * @param {Object} options - Опции
     * @returns {string} HTML строка с SVG
     */
    static getIconHTML(iconName, options = {}) {
        const { size = 24, className = 'icon' } = options;
        
        // Кэш иконок для быстрого доступа
        const iconCache = {
            palette: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.437-.652-.437-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
            dice: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/><circle cx="16.5" cy="7.5" r="1" fill="currentColor"/><circle cx="7.5" cy="16.5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="16.5" cy="16.5" r="1" fill="currentColor"/></svg>`,
            target: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
            save: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
            sparkles: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><path d="M12 2L13.09 8.26L19 9L13.09 9.74L12 16L10.91 9.74L5 9L10.91 8.26L12 2Z"/><path d="M19 2L19.5 4.5L22 5L19.5 5.5L19 8L18.5 5.5L16 5L18.5 4.5L19 2Z"/><path d="M5 16L5.5 18.5L8 19L5.5 19.5L5 22L4.5 19.5L2 19L4.5 18.5L5 16Z"/></svg>`,
            copy: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
            trash: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
            check: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><polyline points="20 6 9 17 4 12"/></svg>`,
            x: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
            eye: `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
        };

        return iconCache[iconName] || '';
    }
}

