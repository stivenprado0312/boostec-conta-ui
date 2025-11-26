# ✅ Checklist de Instalación - Boostec Conta UI

Use esta lista para verificar que todo está listo antes y después de la instalación.

---

## 📋 Pre-Instalación

### Requisitos del Sistema

- [ ] **Node.js >= 18.17.0** instalado
  ```bash
  node --version
  # Debe mostrar v18.17.0 o superior
  ```

- [ ] **npm >= 9.0.0** instalado
  ```bash
  npm --version
  # Debe mostrar 9.0.0 o superior
  ```

- [ ] **~500 MB de espacio libre** en disco
  ```bash
  df -h .  # Linux/Mac
  ```

- [ ] **Conexión a internet** activa
  ```bash
  ping -c 3 registry.npmjs.org
  ```

### Archivos del Proyecto

- [ ] `package.json` existe y contiene 24 dependencias
- [ ] `tsconfig.json` configurado con paths aliases
- [ ] `next.config.mjs` con output: 'standalone'
- [ ] `tailwind.config.ts` con tema personalizado
- [ ] `.npmrc` con configuración de npm
- [ ] `.env.example` como plantilla
- [ ] `setup.sh` con permisos de ejecución
- [ ] `preinstall-check.js` disponible

### Documentación

- [ ] `README.md` - Guía completa
- [ ] `QUICKSTART.md` - Inicio rápido
- [ ] `ARCHITECTURE.md` - Arquitectura
- [ ] `DEPENDENCIES.md` - Resumen de dependencias
- [ ] `TROUBLESHOOTING.md` - Solución de problemas
- [ ] `INSTALLATION.txt` - Resumen visual
- [ ] `INSTALL-CHECKLIST.md` - Este archivo

---

## 🚀 Proceso de Instalación

### Opción 1: Automática (Recomendada)

- [ ] Ejecutar verificación de permisos
  ```bash
  chmod +x setup.sh preinstall-check.js
  ```

- [ ] Ejecutar script de instalación
  ```bash
  ./setup.sh
  ```

- [ ] Verificar que no hubo errores
  - Script debe mostrar "✅ Instalación completada exitosamente"

### Opción 2: Manual

- [ ] **Paso 1**: Verificar entorno (opcional)
  ```bash
  node preinstall-check.js
  ```

- [ ] **Paso 2**: Instalar dependencias
  ```bash
  npm install
  ```
  - Tiempo estimado: 5-12 minutos
  - Sin errores críticos

- [ ] **Paso 3**: Crear variables de entorno
  ```bash
  cp .env.example .env.local
  ```

- [ ] **Paso 4**: Verificar instalación
  ```bash
  npm list --depth=0
  ```

---

## ✅ Post-Instalación

### Archivos Generados

- [ ] `node_modules/` creado (~400-500 MB)
- [ ] `package-lock.json` generado
- [ ] `.env.local` existe

### Verificación de Dependencias

- [ ] **24 paquetes principales** instalados
  ```bash
  npm list --depth=0 | grep -E 'react|next|typescript|tailwindcss'
  ```

- [ ] **Sin vulnerabilidades críticas**
  ```bash
  npm audit
  # O ejecutar: npm audit fix
  ```

### Tests de Compilación

- [ ] **TypeScript compila sin errores**
  ```bash
  npm run build
  ```
  - Debe completarse sin errores
  - Genera carpeta `.next/`

- [ ] **ESLint pasa sin errores críticos**
  ```bash
  npm run lint
  ```

- [ ] **Build de producción exitoso**
  ```bash
  npm run build
  # Debe mostrar: "Compiled successfully"
  ```

---

## 🎯 Verificación Funcional

### Servidor de Desarrollo

- [ ] **Inicia sin errores**
  ```bash
  npm run dev
  ```
  - Debe mostrar: "Ready in X ms"
  - Puerto 3030 disponible

- [ ] **Accesible en navegador**
  ```
  http://localhost:3030
  ```
  - Página carga correctamente
  - No hay errores en consola del navegador

### Rutas Principales

- [ ] **Dashboard** - `http://localhost:3030/dashboard`
  - KPIs visibles
  - Gráficos se renderizan
  - Sin errores en consola

- [ ] **Invoices** - `http://localhost:3030/invoices`
  - Tabla de facturas visible
  - Botón "Nueva Factura" funcional
  - Filtros operativos

- [ ] **Expenses** - `http://localhost:3030/expenses`
  - Lista de gastos visible
  - Filtros por categoría funcionan
  - Botón "Nuevo Gasto" operativo

### Componentes UI

- [ ] Sidebar se muestra correctamente
- [ ] Navbar con notificaciones visible
- [ ] Breadcrumbs generan automáticamente
- [ ] Tablas renderizan datos mock
- [ ] Modales abren y cierran correctamente
- [ ] Botones responden a clics
- [ ] Inputs aceptan texto

### Estilos

- [ ] TailwindCSS funciona
- [ ] Colores del tema aplicados (azul #0D6EFD)
- [ ] Responsive funciona en móvil
- [ ] Iconos de Lucide se muestran
- [ ] Fuente Inter cargada

---

## 🐳 Verificación Docker (Opcional)

Si usarás Docker:

- [ ] **Dockerfile existe**
  ```bash
  ls -lh Dockerfile
  ```

- [ ] **Build de imagen exitoso**
  ```bash
  docker build -t boostec-conta-ui .
  ```
  - Sin errores
  - Imagen creada

- [ ] **Contenedor inicia correctamente**
  ```bash
  docker run -p 3030:3030 boostec-conta-ui
  ```

- [ ] **Docker Compose funciona**
  ```bash
  docker-compose up -d
  docker-compose logs -f
  ```

---

## 🔧 Comandos de Verificación Rápida

Ejecuta estos comandos para verificación completa:

```bash
# Verificar versiones
node --version && npm --version

# Verificar dependencias instaladas
npm list --depth=0 | wc -l
# Debe mostrar ~25-30 líneas

# Verificar vulnerabilidades
npm audit

# Verificar estructura del proyecto
find src -type f -name "*.tsx" | wc -l
# Debe mostrar ~50+ archivos

# Verificar build
npm run build
# Debe completar sin errores

# Verificar formato
npm run lint
# Warnings aceptables, no errores
```

---

## ❌ Problemas Comunes

Si alguna verificación falla, consulta:

1. **TROUBLESHOOTING.md** - Soluciones detalladas
2. **DEPENDENCIES.md** - Información de dependencias
3. **README.md** - Documentación general

### Solución Rápida Universal

```bash
# Limpiar todo y reinstalar
rm -rf node_modules package-lock.json .next
npm cache clean --force
npm install
```

---

## ✨ Instalación Exitosa

Si todas las verificaciones pasaron:

```
✅ Pre-instalación completa
✅ Dependencias instaladas
✅ Build exitoso
✅ Servidor funcional
✅ Rutas accesibles
✅ UI renderiza correctamente
```

**🎉 ¡Tu instalación está completa y funcional!**

### Siguientes Pasos

1. Leer **README.md** para entender la arquitectura
2. Explorar módulos Dashboard, Invoices, Expenses
3. Revisar **ARCHITECTURE.md** para patrones
4. Leer **CONTRIBUTING.md** para desarrollo

---

## 📊 Resumen de Tiempos

| Fase | Tiempo Estimado |
|------|----------------|
| Pre-instalación | 2-5 min |
| Instalación npm | 5-12 min |
| Post-verificación | 2-3 min |
| **Total** | **10-20 min** |

---

**Última actualización**: 25 de noviembre de 2025  
**Versión**: 1.0.0

---

## 💾 Guardar Estado

Marca tu progreso:

```bash
# Crear backup después de instalación exitosa
tar -czf boostec-conta-ui-backup-$(date +%Y%m%d).tar.gz \
  --exclude=node_modules \
  --exclude=.next \
  .
```

¡Buena suerte con tu instalación! 🚀
