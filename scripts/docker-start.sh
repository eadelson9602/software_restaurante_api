#!/bin/bash

# Script para iniciar los servicios de Docker

echo "🚀 Iniciando servicios de Docker..."

# Verificar si Docker está corriendo
if ! docker info > /dev/null 2>&1; then
    echo "❌ Error: Docker no está corriendo. Por favor inicia Docker Desktop."
    exit 1
fi

# Verificar si docker-compose está disponible
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Error: docker-compose no está instalado."
    exit 1
fi

# Preguntar si quiere usar modo desarrollo o producción
read -p "¿Usar modo desarrollo? (solo base de datos) [y/N]: " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "📦 Iniciando en modo desarrollo..."
    docker-compose -f docker-compose.dev.yml up -d
else
    echo "📦 Iniciando en modo producción (base de datos + API)..."
    docker-compose up -d
fi

echo "✅ Servicios iniciados!"
echo ""
echo "📊 Base de datos PostgreSQL disponible en:"
echo "   Host: localhost"
echo "   Puerto: 5432"
echo "   Usuario: postgres"
echo "   Contraseña: postgres"
echo "   Base de datos: restaurante_db"
echo ""
echo "🔍 Ver logs: docker-compose logs -f"
echo "🛑 Detener: docker-compose down"
