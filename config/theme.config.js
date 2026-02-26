/**
 * Theme Configuration
 */
export const ThemeConfig = {
    // Доступные темы
    themes: {
        dark: {
            name: 'Тёмная',
            icon: 'moon'
        },
        light: {
            name: 'Светлая',
            icon: 'sun'
        }
    },
    
    // Настройки по умолчанию
    default: 'dark',
    
    // Настройки автоматического определения темы
    autoDetect: true,
    
    // Настройки перехода между темами
    transition: {
        duration: 300,
        easing: 'ease-in-out'
    }
};

