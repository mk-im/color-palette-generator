// Компонент сохранённой палитры
export class SavedPaletteItem {
    constructor(palette, index, callbacks = {}) {
        this.palette = palette;
        this.index = index;
        this.callbacks = callbacks;
    }

    // Создание DOM элемента
    create() {
        const item = document.createElement('div');
        item.className = 'saved-palette-item';
        
        const colorsHtml = this.palette.colors.map((color, idx) => 
            `<div class="saved-color-box" style="background: ${color}" data-color="${color}" data-index="${idx}">
                <div class="saved-color-hover">
                    <span class="saved-color-hex">${color.toUpperCase()}</span>
                </div>
            </div>`
        ).join('');
        
        item.innerHTML = `
            <div class="saved-palette-colors">${colorsHtml}</div>
            <div class="saved-palette-info">
                <span class="saved-palette-date">${this.palette.date}</span>
                <div class="saved-palette-actions">
                    <button class="preview-palette-btn" data-index="${this.index}">
                        <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></span>
                        Предпросмотр
                    </button>
                    <button class="delete-palette" data-index="${this.index}">
                    <span class="icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span>
                    Удалить
                </button>
                </div>
            </div>
        `;
        
        // Обработчик предпросмотра
        const previewBtn = item.querySelector('.preview-palette-btn');
        previewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.callbacks.onPreview) {
                this.callbacks.onPreview(this.palette);
            }
        });
        
        // Обработчик загрузки палитры (при клике на саму палитру)
        item.addEventListener('click', (e) => {
            if (!e.target.classList.contains('delete-palette') && 
                !e.target.classList.contains('preview-palette-btn') &&
                !e.target.closest('.preview-palette-btn') &&
                !e.target.closest('.delete-palette')) {
                if (this.callbacks.onLoad) {
                    this.callbacks.onLoad(this.palette);
                }
            }
        });
        
        // Обработчик удаления
        const deleteBtn = item.querySelector('.delete-palette');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this.callbacks.onDelete) {
                this.callbacks.onDelete(this.index);
            }
        });
        
        return item;
    }
}

