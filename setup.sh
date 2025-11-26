#!/bin/bash

# Script de instalación automatizada para Boostec Conta UI
# Ejecutar con: bash setup.sh o ./setup.sh

set -e  # Detener en caso de error

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${BLUE}================================================${NC}"
echo -e "${BLUE}🚀 Boostec Conta UI - Instalación Automatizada${NC}"
echo -e "${BLUE}================================================${NC}\n"

# 1. Verificar Node.js
echo -e "${CYAN}🔍 Verificando Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js no está instalado${NC}"
    echo -e "${YELLOW}👉 Instala Node.js desde: https://nodejs.org/${NC}"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Se requiere Node.js >= 18.17.0${NC}"
    echo -e "${YELLOW}   Versión actual: $(node -v)${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node -v) - OK${NC}\n"

# 2. Verificar npm
echo -e "${CYAN}🔍 Verificando npm...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm no está instalado${NC}"
    exit 1
fi

echo -e "${GREEN}✅ npm $(npm -v) - OK${NC}\n"

# 3. Ejecutar verificación pre-instalación (opcional)
if [ -f "preinstall-check.js" ]; then
    echo -e "${CYAN}🔍 Ejecutando verificaciones adicionales...${NC}\n"
    node preinstall-check.js || echo -e "${YELLOW}⚠️  Algunas verificaciones fallaron, pero continuaremos...${NC}\n"
fi

# 4. Limpiar instalaciones previas si existen
if [ -d "node_modules" ]; then
    echo -e "${YELLOW}🧹 Limpiando instalación previa...${NC}"
    rm -rf node_modules package-lock.json
    echo -e "${GREEN}✅ Limpieza completada${NC}\n"
fi

# 5. Instalar dependencias
echo -e "${CYAN}📦 Instalando dependencias (esto puede tomar unos minutos)...${NC}\n"
npm install

if [ $? -eq 0 ]; then
    echo -e "\n${GREEN}✅ Dependencias instaladas correctamente${NC}\n"
else
    echo -e "\n${RED}❌ Error al instalar dependencias${NC}"
    echo -e "${YELLOW}Intenta ejecutar manualmente: npm install${NC}"
    exit 1
fi

# 6. Crear archivo .env.local si no existe
if [ ! -f .env.local ]; then
    echo -e "${CYAN}📝 Creando archivo .env.local...${NC}"
    cp .env.example .env.local 2>/dev/null || echo "NEXT_PUBLIC_API_URL=http://localhost:4000/api" > .env.local
    echo -e "${GREEN}✅ Archivo .env.local creado${NC}\n"
else
    echo -e "${GREEN}✅ Archivo .env.local ya existe${NC}\n"
fi

# 7. Verificar que todo esté correcto
echo -e "${CYAN}🔍 Verificando instalación...${NC}"
if [ -d "node_modules" ] && [ -f "package-lock.json" ]; then
    echo -e "${GREEN}✅ Instalación verificada correctamente${NC}\n"
else
    echo -e "${RED}❌ La instalación parece incompleta${NC}\n"
    exit 1
fi

# 8. Mostrar resumen
echo -e "${BLUE}================================================${NC}"
echo -e "${GREEN}✨ ¡Instalación completada exitosamente!${NC}"
echo -e "${BLUE}================================================${NC}\n"

echo -e "${CYAN}📌 Próximos pasos:${NC}\n"
echo -e "${YELLOW}1.${NC} Iniciar servidor de desarrollo:"
echo -e "   ${GREEN}npm run dev${NC}\n"

echo -e "${YELLOW}2.${NC} Abrir en el navegador:"
echo -e "   ${GREEN}http://localhost:3030${NC}\n"

echo -e "${YELLOW}3.${NC} Otros comandos disponibles:"
echo -e "   ${GREEN}npm run build${NC}  - Construir para producción"
echo -e "   ${GREEN}npm run start${NC}  - Ejecutar versión de producción"
echo -e "   ${GREEN}npm run lint${NC}   - Verificar código"
echo -e "   ${GREEN}npm run format${NC} - Formatear código\n"

echo -e "${CYAN}📚 Documentación:${NC}"
echo -e "   • README.md         - Guía completa"
echo -e "   • ARCHITECTURE.md   - Arquitectura del proyecto"
echo -e "   • QUICKSTART.md     - Inicio rápido"
echo -e "   • CONTRIBUTING.md   - Guía de contribución\n"

echo -e "${GREEN}¡Feliz desarrollo! 🎉${NC}\n"
