/**
 * Palette Generation Configuration
 */
export const PaletteConfig = {
    // Настройки генерации случайных палитр
    random: {
        minHue: 0,
        maxHue: 360,
        minSaturation: 50,
        maxSaturation: 100,
        minLightness: 40,
        maxLightness: 70,
        baseSaturationVariation: 20,
        baseLightnessVariation: 20
    },
    
    // Настройки комплементарных палитр
    complementary: {
        hueShift: 60,
        saturationVariation: 15,
        lightnessVariation: 15,
        minColors: 4,
        maxColors: 8,
        defaultColors: 6
    },
    
    // Настройки цветовых карточек
    colorCard: {
        defaultHeight: 150,
        hoverScale: 1.05
    }
};

