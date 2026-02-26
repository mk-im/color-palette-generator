# Скрипт для загрузки проекта на GitHub
# Использование: .\push-to-github.ps1

param(
    [Parameter(Mandatory=$false)]
    [string]$RepoName = "color-palette-generator",
    
    [Parameter(Mandatory=$false)]
    [string]$GitHubUsername = "mk-im"
)

Write-Host "🚀 Загрузка проекта на GitHub" -ForegroundColor Cyan
Write-Host ""

# Проверка, что мы в git репозитории
if (-not (Test-Path ".git")) {
    Write-Host "❌ Это не git репозиторий!" -ForegroundColor Red
    exit 1
}

# Проверка наличия коммитов
$commits = git log --oneline 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Нет коммитов в репозитории!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Git репозиторий готов" -ForegroundColor Green
Write-Host ""

# Проверка remote
$remote = git remote get-url origin 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "⚠️  Найден существующий remote: $remote" -ForegroundColor Yellow
    $overwrite = Read-Host "Использовать существующий? (y/n)"
    if ($overwrite -ne "y") {
        git remote remove origin
        Write-Host "✅ Старый remote удален" -ForegroundColor Green
    } else {
        Write-Host "Используется существующий remote" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "⬆️  Загрузка на GitHub..." -ForegroundColor Cyan
        git push -u origin main
        if ($LASTEXITCODE -eq 0) {
            Write-Host "✅ Проект успешно загружен!" -ForegroundColor Green
        }
        exit 0
    }
}

# Выбор протокола
Write-Host "Выберите способ подключения:" -ForegroundColor Cyan
Write-Host "1. HTTPS (рекомендуется, проще)" -ForegroundColor Yellow
Write-Host "2. SSH (требует настройки ключей)" -ForegroundColor Yellow
$choice = Read-Host "Ваш выбор (1 или 2)"

if ($choice -eq "2") {
    $repoUrl = "git@github.com:$GitHubUsername/$RepoName.git"
} else {
    $repoUrl = "https://github.com/$GitHubUsername/$RepoName.git"
}

Write-Host ""
Write-Host "📦 Настройка remote: $repoUrl" -ForegroundColor Cyan

git remote add origin $repoUrl
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Ошибка при добавлении remote" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Remote настроен" -ForegroundColor Green
Write-Host ""

# Инструкции по созданию репозитория
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "📝 ИНСТРУКЦИЯ: Создайте репозиторий на GitHub" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Откройте в браузере: https://github.com/new" -ForegroundColor White
Write-Host ""
Write-Host "2. Заполните форму:" -ForegroundColor White
Write-Host "   - Repository name: $RepoName" -ForegroundColor Gray
Write-Host "   - Description: Веб-приложение для генерации цветовых палитр" -ForegroundColor Gray
Write-Host "   - Visibility: Public или Private (на ваш выбор)" -ForegroundColor Gray
Write-Host ""
Write-Host "3. ⚠️  ВАЖНО: НЕ создавайте:" -ForegroundColor Red
Write-Host "   - README file" -ForegroundColor Gray
Write-Host "   - .gitignore" -ForegroundColor Gray
Write-Host "   - License" -ForegroundColor Gray
Write-Host "   (Они уже есть в проекте!)" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Нажмите 'Create repository'" -ForegroundColor White
Write-Host ""
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

$continue = Read-Host "Репозиторий создан на GitHub? (y/n)"
if ($continue -ne "y") {
    Write-Host "❌ Отменено. Создайте репозиторий и запустите скрипт снова." -ForegroundColor Red
    exit 0
}

# Переименование ветки в main (если нужно)
$currentBranch = git branch --show-current
if ($currentBranch -ne "main") {
    Write-Host "🔄 Переименование ветки в main..." -ForegroundColor Cyan
    git branch -M main
}

# Загрузка на GitHub
Write-Host ""
Write-Host "⬆️  Загрузка на GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Проект успешно загружен на GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🔗 Репозиторий: https://github.com/$GitHubUsername/$RepoName" -ForegroundColor Cyan
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "❌ Ошибка при загрузке. Возможные причины:" -ForegroundColor Red
    Write-Host "   1. Репозиторий не создан на GitHub" -ForegroundColor Yellow
    Write-Host "   2. Неправильный username: $GitHubUsername" -ForegroundColor Yellow
    Write-Host "   3. Проблемы с аутентификацией" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Решения:" -ForegroundColor Cyan
    Write-Host "   - Для HTTPS: используйте Personal Access Token вместо пароля" -ForegroundColor White
    Write-Host "   - Для SSH: убедитесь, что ключи настроены" -ForegroundColor White
    Write-Host "   - Создайте токен: https://github.com/settings/tokens" -ForegroundColor White
}

