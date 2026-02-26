/**
 * Application Configuration
 */
export const AppConfig = {
    // Настройки приложения
    appName: 'Генератор цветовых палитр',
    appVersion: '2.0.0',
    
    // Настройки хранилища
    storage: {
        prefix: 'color-palette-',
        savedPalettesKey: 'saved-palettes',
        themeKey: 'theme'
    },
    
    // Настройки уведомлений
    notifications: {
        defaultDuration: 3000,
        position: 'top-right'
    },
    
    // Настройки палитры
    palette: {
        minColors: 3,
        maxColors: 8,
        defaultColors: 4
    },
    
    // Настройки экспорта
    export: {
        defaultFormat: 'css',
        supportedFormats: ['css', 'json', 'png']
    }
};

