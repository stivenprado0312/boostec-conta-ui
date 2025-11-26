# Guía de Inicio Rápido

## 🚀 Instalación Rápida

### Opción 1: Automática (Recomendada)

```bash
# Dar permisos de ejecución al script
chmod +x setup.sh

# Ejecutar script de instalación
./setup.sh
```

### Opción 2: Manual

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno (opcional)
cp .env.example .env.local

# 3. Iniciar servidor de desarrollo
npm run dev
```

## 🌐 Acceso

Abre tu navegador en: **http://localhost:3030**

## 📱 Navegación

Una vez iniciado, podrás acceder a:

- **Dashboard**: `/dashboard` - Vista general con KPIs y gráficos
- **Facturas**: `/invoices` - Gestión de facturas
- **Gastos**: `/expenses` - Control de gastos

## 🐳 Docker (Alternativa)

```bash
# Construir imagen
docker build -t boostec-conta-ui .

# Ejecutar contenedor
docker run -p 3030:3030 boostec-conta-ui

# O con docker-compose
docker-compose up -d
```

## ⚡ Comandos Útiles

```bash
npm run dev      # Desarrollo (puerto 3030)
npm run build    # Construir para producción
npm run start    # Servidor de producción
npm run lint     # Verificar código
npm run format   # Formatear código
```

## 🎯 Primeros Pasos

1. **Explorar Dashboard**
   - Ve a `/dashboard`
   - Observa los KPIs y gráficos de ejemplo

2. **Crear una Factura**
   - Ve a `/invoices`
   - Clic en "Nueva Factura"
   - Completa el formulario

3. **Registrar un Gasto**
   - Ve a `/expenses`
   - Clic en "Nuevo Gasto"
   - Completa los datos

## 🔧 Solución de Problemas

### Error: "Cannot find module"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 3030 already in use"

```bash
# Cambiar puerto en package.json
"dev": "next dev -p 3031"
```

### Error al construir

```bash
# Limpiar cache de Next.js
rm -rf .next
npm run build
```

## 📚 Recursos

- **README.md**: Documentación completa
- **ARCHITECTURE.md**: Detalles de arquitectura
- **CONTRIBUTING.md**: Guía de contribución
- **CHANGELOG.md**: Historial de cambios

## 🆘 Soporte

Si encuentras problemas:

1. Revisa los logs en la consola
2. Verifica que Node.js sea v18+
3. Asegúrate de que todas las dependencias estén instaladas
4. Revisa la documentación en README.md

## 🎉 ¡Listo para Empezar!

Tu aplicación está lista para usarse. Explora los módulos y comienza a personalizar según tus necesidades.

---

**Versión**: 1.0.0  
**Última actualización**: 25 de noviembre de 2025
