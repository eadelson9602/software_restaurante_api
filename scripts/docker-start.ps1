# Script PowerShell para iniciar los servicios de Docker

Write-Host "🚀 Iniciando servicios de Docker..." -ForegroundColor Cyan

# Verificar si Docker está corriendo
try {
    docker info | Out-Null
} catch {
    Write-Host "❌ Error: Docker no está corriendo. Por favor inicia Docker Desktop." -ForegroundColor Red
    exit 1
}

# Preguntar si quiere usar modo desarrollo o producción
$response = Read-Host "¿Usar modo desarrollo? (solo base de datos) [y/N]"
if ($response -eq "y" -or $response -eq "Y") {
    Write-Host "📦 Iniciando en modo desarrollo..." -ForegroundColor Yellow
    docker-compose -f docker-compose.dev.yml up -d
} else {
    Write-Host "📦 Iniciando en modo producción (base de datos + API)..." -ForegroundColor Yellow
    docker-compose up -d
}

Write-Host "✅ Servicios iniciados!" -ForegroundColor Green
Write-Host ""
Write-Host "📊 Base de datos PostgreSQL disponible en:" -ForegroundColor Cyan
Write-Host "   Host: localhost"
Write-Host "   Puerto: 5432"
Write-Host "   Usuario: postgres"
Write-Host "   Contraseña: postgres"
Write-Host "   Base de datos: restaurante_db"
Write-Host ""
Write-Host "🔍 Ver logs: docker-compose logs -f" -ForegroundColor Yellow
Write-Host "🛑 Detener: docker-compose down" -ForegroundColor Yellow
