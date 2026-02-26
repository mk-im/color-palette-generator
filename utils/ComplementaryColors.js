import { ColorUtils } from './ColorUtils.js';

// Генератор комплементарных цветов
export class ComplementaryColors {
    // Получение комплементарного цвета (180 градусов на цветовом круге)
    static getComplementary(hsl) {
        const match = hsl.match(/\d+/g);
        if (!match) return hsl;
        
        const h = parseInt(match[0]);
        const s = parseInt(match[1]);
        const l = parseInt(match[2]);
        
        // Комплементарный цвет - на 180 градусов от исходного
        const complementaryH = (h + 180) % 360;
        
        return `hsl(${complementaryH}, ${s}%, ${l}%)`;
    }

    // Генерация палитры на основе основного и акцентного цветов
    static generatePalette(primaryColor, accentColor) {
        const palette = [];
        
        // Добавляем основной цвет
        palette.push(primaryColor);
        
        // Добавляем акцентный цвет
        palette.push(accentColor);
        
        // Комплементарный к основному
        const primaryComplementary = this.getComplementary(primaryColor);
        palette.push(primaryComplementary);
        
        // Комплементарный к акцентному
        const accentComplementary = this.getComplementary(accentColor);
        palette.push(accentComplementary);
        
        // Дополнительные гармоничные цвета (триадные - 120 градусов)
        const primaryMatch = primaryColor.match(/\d+/g);
        const accentMatch = accentColor.match(/\d+/g);
        
        if (primaryMatch && accentMatch) {
            const primaryH = parseInt(primaryMatch[0]);
            const primaryS = parseInt(primaryMatch[1]);
            const primaryL = parseInt(primaryMatch[2]);
            
            // Триадные цвета для основного
            const triadic1 = `hsl(${(primaryH + 120) % 360}, ${primaryS}%, ${primaryL}%)`;
            const triadic2 = `hsl(${(primaryH + 240) % 360}, ${primaryS}%, ${primaryL}%)`;
            
            palette.push(triadic1);
            palette.push(triadic2);
        }
        
        return palette;
    }

    // Генерация палитры с вариациями яркости
    static generatePaletteWithVariations(primaryColor, accentColor, count = 6) {
        const palette = [];
        
        const primaryMatch = primaryColor.match(/\d+/g);
        const accentMatch = accentColor.match(/\d+/g);
        
        if (!primaryMatch || !accentMatch) return palette;
        
        const primaryH = parseInt(primaryMatch[0]);
        const primaryS = parseInt(primaryMatch[1]);
        const primaryL = parseInt(primaryMatch[2]);
        
        const accentH = parseInt(accentMatch[0]);
        const accentS = parseInt(accentMatch[1]);
        const accentL = parseInt(accentMatch[2]);
        
        // Основной цвет и его вариации
        palette.push(primaryColor);
        palette.push(`hsl(${primaryH}, ${primaryS}%, ${Math.max(10, primaryL - 20)}%)`); // Темнее
        palette.push(`hsl(${primaryH}, ${primaryS}%, ${Math.min(90, primaryL + 20)}%)`); // Светлее
        
        // Акцентный цвет и его вариации
        palette.push(accentColor);
        palette.push(`hsl(${accentH}, ${accentS}%, ${Math.max(10, accentL - 20)}%)`); // Темнее
        palette.push(`hsl(${accentH}, ${accentS}%, ${Math.min(90, accentL + 20)}%)`); // Светлее
        
        // Комплементарные цвета
        if (count > 6) {
            const primaryComplementary = this.getComplementary(primaryColor);
            palette.push(primaryComplementary);
        }
        
        if (count > 7) {
            const accentComplementary = this.getComplementary(accentColor);
            palette.push(accentComplementary);
        }
        
        return palette.slice(0, count);
    }
}

