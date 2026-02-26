# Скрипт для загрузки проекта на GitHub
# Использование: .\deploy.ps1 YOUR_USERNAME REPO_NAME

param(
    [Parameter(Mandatory=$true)]
    [string]$GitHubUsername,
    
    [Parameter(Mandatory=$false)]
    [string]$RepoName = "color-palette-generator"
)

Write-Host "🚀 Подготовка к загрузке на GitHub..." -ForegroundColor Cyan

# Проверка, что мы в правильной директории
if (-not (Test-Path ".git")) {
    Write-Host "❌ Git репозиторий не найден!" -ForegroundColor Red
    exit 1
}

# Проверка наличия коммитов
$commits = git log --oneline 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Нет коммитов в репозитории!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Git репозиторий готов" -ForegroundColor Green

# Проверка remote
$remote = git remote get-url origin 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "⚠️  Remote уже настроен: $remote" -ForegroundColor Yellow
    $overwrite = Read-Host "Перезаписать? (y/n)"
    if ($overwrite -eq "y") {
        git remote remove origin
    } else {
        Write-Host "Используется существующий remote" -ForegroundColor Yellow
        git push -u origin main
        exit 0
    }
}

# Настройка remote
$repoUrl = "https://github.com/$GitHubUsername/$RepoName.git"
Write-Host "📦 Настройка remote: $repoUrl" -ForegroundColor Cyan

git remote add origin $repoUrl
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Ошибка при добавлении remote" -ForegroundColor Red
    exit 1
}

# Переименование ветки в main (если нужно)
$currentBranch = git branch --show-current
if ($currentBranch -ne "main") {
    Write-Host "🔄 Переименование ветки в main..." -ForegroundColor Cyan
    git branch -M main
}

# Загрузка на GitHub
Write-Host "⬆️  Загрузка на GitHub..." -ForegroundColor Cyan
Write-Host "⚠️  Убедитесь, что репозиторий создан на GitHub!" -ForegroundColor Yellow
Write-Host "   Создайте репозиторий здесь: https://github.com/new" -ForegroundColor Yellow
Write-Host "   Название: $RepoName" -ForegroundColor Yellow
Write-Host "   НЕ создавайте README, .gitignore или лицензию" -ForegroundColor Yellow

$continue = Read-Host "Репозиторий создан? (y/n)"
if ($continue -ne "y") {
    Write-Host "❌ Отменено" -ForegroundColor Red
    exit 0
}

git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Проект успешно загружен на GitHub!" -ForegroundColor Green
    Write-Host "🔗 Репозиторий: https://github.com/$GitHubUsername/$RepoName" -ForegroundColor Cyan
} else {
    Write-Host "❌ Ошибка при загрузке. Проверьте:" -ForegroundColor Red
    Write-Host "   1. Репозиторий создан на GitHub" -ForegroundColor Yellow
    Write-Host "   2. У вас есть права на запись" -ForegroundColor Yellow
    Write-Host "   3. Правильный username: $GitHubUsername" -ForegroundColor Yellow
}

