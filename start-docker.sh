#!/bin/bash

# Script para iniciar Diario Ciudadano con Docker Compose

echo "🚀 Iniciando Diario Ciudadano..."
echo "=================================="

# Verificar si Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker no está instalado. Por favor instala Docker desde https://www.docker.com"
    exit 1
fi

# Verificar si Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose no está instalado. Por favor instala Docker Compose"
    exit 1
fi

echo "✓ Docker encontrado"
echo "✓ Docker Compose encontrado"
echo ""

# Construir y ejecutar contenedores
echo "📦 Construyendo imágenes..."
docker-compose build

echo ""
echo "🔥 Iniciando servicios..."
docker-compose up -d

# Esperar a que los servicios estén listos
echo ""
echo "⏳ Esperando a que los servicios estén listos..."
sleep 10

# Verificar estado
echo ""
echo "📊 Estado de los servicios:"
docker-compose ps

echo ""
echo "✅ ¡Diario Ciudadano está corriendo!"
echo ""
echo "🌐 URLs:"
echo "  • Frontend:  http://localhost"
echo "  • Backend:   http://localhost:8088"
echo "  • Database:  localhost:1433"
echo ""
echo "💡 Comandos útiles:"
echo "  • Ver logs:         docker-compose logs -f"
echo "  • Detener:          docker-compose down"
echo "  • Reiniciar:        docker-compose restart"
echo ""
