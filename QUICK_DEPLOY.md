# 🚀 Быстрая загрузка на GitHub

## Шаг 1: Создайте репозиторий на GitHub

1. Откройте https://github.com/new
2. Название: `color-palette-generator`
3. Описание: `Веб-приложение для генерации цветовых палитр с модульной архитектурой`
4. Выберите Public или Private
5. **ВАЖНО:** НЕ создавайте README, .gitignore или лицензию (они уже есть в проекте)
6. Нажмите "Create repository"

## Шаг 2: Загрузите код

Выполните команды в PowerShell (замените `YOUR_USERNAME` на ваш GitHub username):

```powershell
cd C:\Users\Marina\cursor\tools\web\color-palette-generator
git remote add origin https://github.com/YOUR_USERNAME/color-palette-generator.git
git push -u origin main
```

Или используйте готовый скрипт:

```powershell
cd C:\Users\Marina\cursor\tools\web\color-palette-generator
.\deploy.ps1 YOUR_USERNAME
```

## Готово! ✅

Ваш репозиторий будет доступен по адресу:
`https://github.com/YOUR_USERNAME/color-palette-generator`

---

**Примечание:** Если возникнут проблемы с аутентификацией, GitHub может запросить:
- Personal Access Token (вместо пароля)
- Или используйте GitHub Desktop для более простой загрузки

