/**
 * Image Export Format - экспорт палитры в изображение
 */
export class ImageExport {
    static export(colors, options = {}) {
        const width = options.width || 800;
        const height = options.height || 200;
        const colorWidth = width / colors.length;
        
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        // Рисуем цвета
        colors.forEach((color, index) => {
            ctx.fillStyle = color;
            ctx.fillRect(index * colorWidth, 0, colorWidth, height);
        });
        
        // Добавляем подписи, если нужно
        if (options.showLabels) {
            ctx.fillStyle = '#ffffff';
            ctx.font = '16px monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            colors.forEach((color, index) => {
                const x = index * colorWidth + colorWidth / 2;
                const y = height / 2;
                ctx.fillText(color, x, y);
            });
        }
        
        // Конвертируем в blob и скачиваем
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = options.filename || `palette-${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 'image/png');
    }
}

