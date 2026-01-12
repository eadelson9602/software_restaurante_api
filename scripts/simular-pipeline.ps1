# Script para simular la ejecución del pipeline CI/CD usando act

param(
    [string]$Proyecto = "backend",
    [switch]$ListOnly = $false,
    [switch]$DryRun = $false
)

$actPath = "C:\Users\eadel\AppData\Local\Temp\act\act.exe"

if (-not (Test-Path $actPath)) {
    Write-Host "❌ act no encontrado en: $actPath" -ForegroundColor Red
    Write-Host "Por favor, descarga act desde: https://github.com/nektos/act/releases" -ForegroundColor Yellow
    exit 1
}

# Verificar Docker
try {
    docker --version | Out-Null
} catch {
    Write-Host "❌ Docker no está disponible. Por favor inicia Docker Desktop." -ForegroundColor Red
    exit 1
}

if ($Proyecto -eq "backend") {
    $workflowDir = "c:\Users\eadel\OneDrive\Documents\projects\pruebas_tecnicas\software_restaurante_api"
    $workflowFile = ".github\workflows\ci.yml"
} else {
    $workflowDir = "C:\Users\eadel\OneDrive\Documents\universidad\Gestion del software\sistema base\software_restaurante"
    $workflowFile = ".github\workflows\ci.yml"
}

Set-Location $workflowDir

Write-Host "`n🚀 Simulando Pipeline CI/CD - $Proyecto" -ForegroundColor Cyan
Write-Host "Directorio: $workflowDir" -ForegroundColor Gray
Write-Host "Workflow: $workflowFile`n" -ForegroundColor Gray

if ($ListOnly) {
    Write-Host "📋 Listando workflows disponibles...`n" -ForegroundColor Yellow
    & $actPath -P ubuntu-latest=ghcr.io/catthehacker/ubuntu:act-latest --list
    exit 0
}

if ($DryRun) {
    Write-Host "🔍 Modo dry-run (simulación sin ejecutar)...`n" -ForegroundColor Yellow
    & $actPath -P ubuntu-latest=ghcr.io/catthehacker/ubuntu:act-latest -W $workflowFile --dryrun
    exit 0
}

Write-Host "▶️  Ejecutando pipeline completo...`n" -ForegroundColor Green
Write-Host "Nota: Esto puede tardar varios minutos ya que descarga imágenes y ejecuta todos los pasos.`n" -ForegroundColor Yellow

& $actPath -P ubuntu-latest=ghcr.io/catthehacker/ubuntu:act-latest -W $workflowFile push

Write-Host "`n✅ Simulación completada" -ForegroundColor Green
