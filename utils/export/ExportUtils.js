/**
 * Export Utilities - базовые утилиты для экспорта палитр
 */
export class ExportUtils {
    /**
     * Экспорт палитры в CSS переменные
     */
    static exportToCSS(colors, options = {}) {
        const prefix = options.prefix || 'color';
        const format = options.format || 'hex';
        
        let css = `:root {\n`;
        
        colors.forEach((color, index) => {
            const varName = `${prefix}-${index + 1}`;
            let colorValue = color;
            
            if (format === 'rgb' && color.startsWith('#')) {
                const rgb = this.hexToRgb(color);
                colorValue = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
            }
            
            css += `    --${varName}: ${colorValue};\n`;
        });
        
        css += `}\n`;
        
        return css;
    }
    
    /**
     * Экспорт палитры в JSON
     */
    static exportToJSON(colors, options = {}) {
        const data = {
            palette: colors.map((color, index) => ({
                index: index + 1,
                hex: color,
                rgb: this.hexToRgb(color),
                hsl: this.hexToHsl(color)
            })),
            metadata: {
                count: colors.length,
                exportedAt: new Date().toISOString(),
                ...options.metadata
            }
        };
        
        return JSON.stringify(data, null, 2);
    }
    
    /**
     * Скачать файл
     */
    static downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
    
    /**
     * Конвертация HEX в RGB
     */
    static hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
    
    /**
     * Конвертация HEX в HSL
     */
    static hexToHsl(hex) {
        const rgb = this.hexToRgb(hex);
        if (!rgb) return null;
        
        const r = rgb.r / 255;
        const g = rgb.g / 255;
        const b = rgb.b / 255;
        
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        
        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }
        
        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    }
}

