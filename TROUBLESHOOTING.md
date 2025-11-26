# Solución de Problemas Comunes

Esta guía te ayudará a resolver los problemas más frecuentes durante la instalación y uso de Boostec Conta UI.

## 📦 Problemas de Instalación

### Error: "Cannot find module"

**Síntoma**: Errores como `Cannot find module 'react'` o similares.

**Solución**:
```bash
# Limpiar caché de npm
npm cache clean --force

# Eliminar dependencias existentes
rm -rf node_modules package-lock.json

# Reinstalar
npm install
```

### Error: "EACCES: permission denied"

**Síntoma**: Errores de permisos durante `npm install`.

**Solución en Linux/Mac**:
```bash
# Opción 1: Usar sudo (no recomendado para proyectos)
sudo npm install

# Opción 2: Cambiar permisos del directorio npm global (recomendado)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

**Solución en Windows**:
- Ejecutar terminal como Administrador

### Error: "ERESOLVE unable to resolve dependency tree"

**Síntoma**: Conflictos de dependencias durante la instalación.

**Solución**:
```bash
# Instalar con flag legacy peer deps
npm install --legacy-peer-deps

# O forzar la instalación
npm install --force
```

### Error: "Network timeout" o "ETIMEDOUT"

**Síntoma**: Timeouts durante la descarga de paquetes.

**Solución**:
```bash
# Aumentar timeout
npm install --timeout=60000

# O usar un registro alternativo
npm install --registry=https://registry.npmjs.org/

# Verificar configuración de proxy si estás detrás de uno
npm config get proxy
npm config get https-proxy
```

## 🚀 Problemas al Iniciar

### Error: "Port 3030 already in use"

**Síntoma**: El puerto 3030 ya está siendo usado por otra aplicación.

**Solución**:

**Opción 1** - Cambiar puerto:
```bash
# En package.json, modificar el script dev:
"dev": "next dev -p 3031"

# O usar variable de entorno:
PORT=3031 npm run dev
```

**Opción 2** - Liberar el puerto:
```bash
# Linux/Mac - Encontrar proceso usando el puerto
lsof -i :3030

# Matar el proceso (reemplazar PID con el número del proceso)
kill -9 PID

# Windows
netstat -ano | findstr :3030
taskkill /PID [número_PID] /F
```

### Error: "Module not found: Can't resolve '@/...'"

**Síntoma**: Errores de importación con alias `@/`.

**Solución**:
```bash
# Verificar que tsconfig.json tenga los paths correctos
# Reiniciar servidor de desarrollo
npm run dev

# Si persiste, limpiar caché de Next.js
rm -rf .next
npm run dev
```

## 🎨 Problemas de Estilos

### Tailwind CSS no funciona

**Síntoma**: Las clases de Tailwind no aplican estilos.

**Solución**:

1. Verificar que `globals.css` esté importado en `layout.tsx`
2. Verificar configuración de Tailwind:

```bash
# Verificar archivos
ls -la tailwind.config.ts postcss.config.mjs

# Reiniciar servidor
npm run dev
```

3. Si persiste, limpiar caché:
```bash
rm -rf .next node_modules/.cache
npm run dev
```

### Estilos personalizados no se aplican

**Síntoma**: CSS custom en `globals.css` no funciona.

**Solución**:
- Asegurar que usas las directivas de Tailwind correctamente
- Verificar que no haya errores de sintaxis en CSS
- Usar `!important` solo si es necesario

## 🔧 Problemas de TypeScript

### Error: "Cannot find name 'React'"

**Solución**:
```bash
# Reinstalar tipos de React
npm install --save-dev @types/react @types/react-dom

# Limpiar caché de TypeScript
rm -rf node_modules/.cache tsconfig.tsbuildinfo
npm run dev
```

### Errores de tipos en componentes

**Solución**:
```typescript
// Usar tipos explícitos
import { FC } from 'react';

interface Props {
  // ... tus props
}

const MyComponent: FC<Props> = ({ ...props }) => {
  // ...
};
```

## 🐳 Problemas con Docker

### Error: "Cannot connect to Docker daemon"

**Síntoma**: Docker no responde.

**Solución**:
```bash
# Verificar que Docker esté corriendo
docker --version
sudo systemctl start docker  # Linux
# o abrir Docker Desktop en Windows/Mac

# Dar permisos al usuario
sudo usermod -aG docker $USER
newgrp docker
```

### Build de Docker falla

**Solución**:
```bash
# Limpiar cache de Docker
docker system prune -a

# Rebuild sin cache
docker build --no-cache -t boostec-conta-ui .

# Verificar .dockerignore
cat .dockerignore
```

### Contenedor no inicia

**Solución**:
```bash
# Ver logs del contenedor
docker logs [container_id]

# Ejecutar en modo interactivo para debug
docker run -it --entrypoint /bin/sh boostec-conta-ui

# Verificar variables de entorno
docker run -e NODE_ENV=production -p 3030:3030 boostec-conta-ui
```

## 📊 Problemas con React Query

### Datos no se actualizan

**Síntoma**: Los datos en cache no se refrescan.

**Solución**:
```typescript
// Invalidar queries manualmente
import { useQueryClient } from '@tanstack/react-query';

const queryClient = useQueryClient();
queryClient.invalidateQueries({ queryKey: ['invoices'] });

// O configurar refetch automático
useQuery({
  queryKey: ['data'],
  queryFn: fetchData,
  refetchOnWindowFocus: true,
  staleTime: 0, // Siempre refetch
});
```

## 🌐 Problemas de API

### Error: "Network Error" o "CORS"

**Síntoma**: Requests a API fallan con errores CORS.

**Solución**:

1. Verificar que el backend permita CORS:
```javascript
// Backend (Express ejemplo)
app.use(cors({
  origin: 'http://localhost:3030',
  credentials: true
}));
```

2. En desarrollo, usar proxy en `next.config.mjs`:
```javascript
async rewrites() {
  return [
    {
      source: '/api/:path*',
      destination: 'http://localhost:4000/api/:path*',
    },
  ];
}
```

### Timeout en requests

**Solución**:
```typescript
// Aumentar timeout en client.ts
const apiClient = axios.create({
  baseURL: config.apiUrl,
  timeout: 30000, // 30 segundos
});
```

## 🔍 Debug General

### Herramientas útiles

```bash
# Ver versiones instaladas
npm list --depth=0

# Verificar integridad de dependencias
npm audit

# Corregir vulnerabilidades
npm audit fix

# Ver configuración de npm
npm config list

# Limpiar todo y empezar de cero
rm -rf node_modules package-lock.json .next
npm cache clean --force
npm install
```

### Logs útiles

```bash
# Ver logs detallados durante instalación
npm install --verbose

# Logs de Next.js en desarrollo
npm run dev

# Build con información detallada
npm run build -- --debug
```

## 📝 Checklist de Verificación

Antes de reportar un problema, verifica:

- [ ] Node.js >= 18.17.0 instalado
- [ ] npm >= 9.0.0 instalado
- [ ] Todas las dependencias instaladas (`npm install`)
- [ ] No hay errores en `npm run build`
- [ ] El archivo `.env.local` existe
- [ ] No hay otros procesos usando el puerto 3030
- [ ] Cache limpio (`.next` eliminado)
- [ ] Última versión del código

## 🆘 ¿Necesitas más ayuda?

Si ninguna de estas soluciones funciona:

1. **Revisa los Issues**: Busca en GitHub si alguien más tuvo el problema
2. **Crea un Issue**: Incluye:
   - Versión de Node.js y npm
   - Sistema operativo
   - Error completo (con stack trace)
   - Pasos para reproducir
   - Lo que ya intentaste

3. **Información útil para debug**:
```bash
# Genera reporte completo
node --version > debug-info.txt
npm --version >> debug-info.txt
npm list --depth=0 >> debug-info.txt
cat package.json >> debug-info.txt
```

---

**Última actualización**: 25 de noviembre de 2025  
**Versión**: 1.0.0
