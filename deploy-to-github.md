# Инструкция по загрузке проекта на GitHub

## Вариант 1: Через веб-интерфейс GitHub (рекомендуется)

1. **Создайте новый репозиторий на GitHub:**
   - Перейдите на https://github.com/new
   - Название репозитория: `color-palette-generator` (или любое другое)
   - Выберите Public или Private
   - НЕ создавайте README, .gitignore или лицензию (они уже есть)
   - Нажмите "Create repository"

2. **Загрузите код в репозиторий:**
   Выполните следующие команды в терминале (уже выполнено: git init, git add, git commit):

   ```bash
   cd C:\Users\Marina\cursor\tools\web\color-palette-generator
   git remote add origin https://github.com/YOUR_USERNAME/color-palette-generator.git
   git branch -M main
   git push -u origin main
   ```

   Замените `YOUR_USERNAME` на ваш GitHub username.

## Вариант 2: Через GitHub Desktop

1. Установите GitHub Desktop: https://desktop.github.com/
2. Откройте GitHub Desktop
3. File → Add Local Repository
4. Выберите папку: `C:\Users\Marina\cursor\tools\web\color-palette-generator`
5. Publish repository → Создайте новый репозиторий на GitHub

## Вариант 3: Через командную строку (если настроен SSH)

```bash
cd C:\Users\Marina\cursor\tools\web\color-palette-generator
git remote add origin git@github.com:YOUR_USERNAME/color-palette-generator.git
git branch -M main
git push -u origin main
```

## Проверка

После загрузки ваш репозиторий будет доступен по адресу:
`https://github.com/YOUR_USERNAME/color-palette-generator`

