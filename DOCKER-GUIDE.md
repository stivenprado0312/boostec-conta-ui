# 🐳 Guía Docker Desktop - Boostec Conta UI

Guía paso a paso para ejecutar el proyecto en Docker Desktop.

---

## 📋 Pre-requisitos

### 1. Instalar Docker Desktop

**Windows/Mac:**
- Descarga desde: https://www.docker.com/products/docker-desktop
- Instala y reinicia tu computadora
- Abre Docker Desktop y espera a que inicie

**Linux:**
```bash
# Instalar Docker Engine
sudo apt-get update
sudo apt-get install docker.io docker-compose

# Iniciar servicio
sudo systemctl start docker
sudo systemctl enable docker

# Agregar usuario al grupo docker (evitar sudo)
sudo usermod -aG docker $USER
newgrp docker
```

### 2. Verificar Instalación

```bash
# Verificar Docker
docker --version
# Debe mostrar: Docker version 20.x.x o superior

# Verificar que Docker está corriendo
docker ps
# Debe mostrar una lista vacía (sin errores)

# (Opcional) Verificar Docker Compose
docker-compose --version
```

---

## 🚀 Método 1: Docker Desktop con docker-compose (RECOMENDADO)

### Paso 1: Abrir Docker Desktop

1. Abre **Docker Desktop** en tu computadora
2. Espera a que muestre "Docker Desktop is running" (esquina inferior)
3. El ícono de Docker en la barra de tareas debe estar verde

### Paso 2: Construir y Ejecutar

```bash
# Navegar al directorio del proyecto
cd /home/boostec/Documentos/boostec-conta-ui

# Construir y ejecutar con docker-compose
docker-compose up -d
```

**Esto hará:**
- ✅ Construir la imagen automáticamente
- ✅ Crear el contenedor
- ✅ Iniciarlo en segundo plano (-d = detached)
- ✅ Mapear el puerto 3030

### Paso 3: Ver en Docker Desktop

1. Abre Docker Desktop
2. Ve a la pestaña **"Containers"**
3. Verás el contenedor: `boostec-conta-ui`
4. Estado debe ser: **Running** (verde)

### Paso 4: Acceder a la Aplicación

Abre tu navegador:
```
http://localhost:3030
```

### Paso 5: Ver Logs

**Opción A - Docker Desktop UI:**
1. Click en el contenedor `boostec-conta-ui`
2. Verás los logs en tiempo real

**Opción B - Terminal:**
```bash
docker-compose logs -f
# -f = follow (seguir en tiempo real)
```

### Paso 6: Detener

```bash
# Detener y eliminar contenedor
docker-compose down

# O desde Docker Desktop:
# Click en STOP en el contenedor
```

---

## 🛠️ Método 2: Comandos Docker Manuales

### Paso 1: Construir la Imagen

```bash
cd /home/boostec/Documentos/boostec-conta-ui

# Construir imagen
docker build -t boostec-conta-ui:latest .
```

**Parámetros:**
- `-t boostec-conta-ui:latest` = nombre y tag de la imagen
- `.` = contexto de build (directorio actual)

**Tiempo estimado:** 5-10 minutos (primera vez)

### Paso 2: Verificar la Imagen

```bash
# Listar imágenes
docker images | grep boostec

# Debe mostrar:
# boostec-conta-ui   latest   [IMAGE_ID]   [SIZE]
```

**En Docker Desktop:**
1. Ve a pestaña **"Images"**
2. Busca `boostec-conta-ui`
3. Debe aparecer con tag `latest`

### Paso 3: Ejecutar Contenedor

```bash
# Ejecutar contenedor
docker run -d \
  --name boostec-conta-ui \
  -p 3030:3030 \
  -e NODE_ENV=production \
  boostec-conta-ui:latest
```

**Parámetros:**
- `-d` = modo detached (segundo plano)
- `--name` = nombre del contenedor
- `-p 3030:3030` = mapeo de puertos (host:contenedor)
- `-e NODE_ENV=production` = variable de entorno

### Paso 4: Verificar que Está Corriendo

```bash
# Ver contenedores activos
docker ps

# Debe mostrar:
# CONTAINER ID   IMAGE                  STATUS         PORTS
# [ID]           boostec-conta-ui:...   Up X seconds   0.0.0.0:3030->3030/tcp
```

### Paso 5: Ver Logs

```bash
# Ver logs
docker logs boostec-conta-ui

# Seguir logs en tiempo real
docker logs -f boostec-conta-ui
```

### Paso 6: Acceder a la Aplicación

```
http://localhost:3030
```

---

## 🔧 Comandos Útiles Docker

### Gestión de Contenedores

```bash
# Ver contenedores activos
docker ps

# Ver todos los contenedores (incluidos detenidos)
docker ps -a

# Detener contenedor
docker stop boostec-conta-ui

# Iniciar contenedor detenido
docker start boostec-conta-ui

# Reiniciar contenedor
docker restart boostec-conta-ui

# Eliminar contenedor
docker rm boostec-conta-ui

# Eliminar contenedor en ejecución (forzar)
docker rm -f boostec-conta-ui
```

### Gestión de Imágenes

```bash
# Listar imágenes
docker images

# Eliminar imagen
docker rmi boostec-conta-ui:latest

# Eliminar imágenes sin usar
docker image prune

# Limpiar todo (imágenes, contenedores, volúmenes)
docker system prune -a
```

### Debugging

```bash
# Ejecutar comando dentro del contenedor
docker exec boostec-conta-ui ls -la

# Acceder al shell del contenedor
docker exec -it boostec-conta-ui /bin/sh

# Ver estadísticas de recursos
docker stats boostec-conta-ui

# Inspeccionar contenedor
docker inspect boostec-conta-ui
```

---

## 🐛 Troubleshooting Docker

### Problema 1: "Port 3030 already in use"

**Solución:**

```bash
# Ver qué está usando el puerto
lsof -i :3030  # Mac/Linux
netstat -ano | findstr :3030  # Windows

# Opción 1: Detener el proceso
kill -9 [PID]

# Opción 2: Usar otro puerto
docker run -d -p 3031:3030 boostec-conta-ui
# Acceder en: http://localhost:3031
```

### Problema 2: Build Falla

**Síntomas:**
```
ERROR: failed to solve: process "/bin/sh -c npm install" did not complete
```

**Solución:**

```bash
# Limpiar cache de Docker
docker builder prune -a

# Rebuild sin cache
docker build --no-cache -t boostec-conta-ui .

# Verificar que package.json existe
ls -lh package.json
```

### Problema 3: Contenedor Se Detiene Inmediatamente

**Verificar logs:**
```bash
docker logs boostec-conta-ui
```

**Causas comunes:**
- Error en el código
- Puerto ya en uso
- Falta variable de entorno

**Solución:**
```bash
# Ejecutar en modo interactivo para ver errores
docker run -it --rm -p 3030:3030 boostec-conta-ui
```

### Problema 4: "Cannot connect to Docker daemon"

**Solución:**

**Windows/Mac:**
1. Abre Docker Desktop
2. Espera a que inicie completamente
3. Verifica el ícono en la barra de tareas (debe estar verde)

**Linux:**
```bash
# Iniciar Docker
sudo systemctl start docker

# Verificar estado
sudo systemctl status docker

# Agregar usuario al grupo docker
sudo usermod -aG docker $USER
newgrp docker
```

### Problema 5: Imagen Muy Grande

```bash
# Ver tamaño de imagen
docker images boostec-conta-ui

# Si es > 1GB, rebuild optimizado:
docker build --target runner -t boostec-conta-ui .
```

---

## 🎯 Uso en Docker Desktop (GUI)

### Construir Imagen desde Docker Desktop

1. Abre **Docker Desktop**
2. Ve a **"Images"** → **"Build"**
3. Click en **"Build"**
4. Selecciona el directorio: `/home/boostec/Documentos/boostec-conta-ui`
5. Nombre de imagen: `boostec-conta-ui`
6. Tag: `latest`
7. Click **"Build"**

### Ejecutar Contenedor desde Docker Desktop

1. Ve a **"Images"**
2. Encuentra `boostec-conta-ui:latest`
3. Click en **"Run"** (▶️)
4. Configurar:
   - **Container name:** boostec-conta-ui
   - **Ports:** Local: `3030` → Container: `3030`
   - **Environment variables:** (opcional)
     - `NODE_ENV` = `production`
5. Click **"Run"**

### Monitorear Contenedor

1. Ve a **"Containers"**
2. Click en `boostec-conta-ui`
3. Pestañas disponibles:
   - **Logs:** Ver logs en tiempo real
   - **Inspect:** Ver configuración
   - **Stats:** Ver uso de CPU/RAM
   - **Files:** Explorar archivos del contenedor

### Acciones Rápidas

- **Stop:** Detener contenedor
- **Start:** Iniciar contenedor
- **Restart:** Reiniciar contenedor
- **Delete:** Eliminar contenedor
- **Open in browser:** Abrir en navegador

---

## 📦 Variables de Entorno en Docker

### Método 1: En docker-compose.yml

Ya está configurado en el archivo:

```yaml
environment:
  - NODE_ENV=production
  - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL:-http://localhost:4000/api}
```

### Método 2: Archivo .env

Crea `.env` en la raíz del proyecto:

```bash
NODE_ENV=production
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Luego ejecuta:
```bash
docker-compose --env-file .env up -d
```

### Método 3: Comando Docker Run

```bash
docker run -d \
  -p 3030:3030 \
  -e NODE_ENV=production \
  -e NEXT_PUBLIC_API_URL=http://api.example.com/api \
  boostec-conta-ui
```

---

## 🚀 Comandos Completos (Copiar y Pegar)

### Setup Completo con Docker Compose

```bash
# 1. Navegar al proyecto
cd /home/boostec/Documentos/boostec-conta-ui

# 2. Construir y ejecutar
docker-compose up -d

# 3. Ver logs
docker-compose logs -f

# 4. Abrir navegador
# http://localhost:3030

# 5. Detener cuando termines
docker-compose down
```

### Setup Completo con Docker Manual

```bash
# 1. Navegar al proyecto
cd /home/boostec/Documentos/boostec-conta-ui

# 2. Construir imagen
docker build -t boostec-conta-ui:latest .

# 3. Ejecutar contenedor
docker run -d \
  --name boostec-conta-ui \
  -p 3030:3030 \
  -e NODE_ENV=production \
  boostec-conta-ui:latest

# 4. Ver logs
docker logs -f boostec-conta-ui

# 5. Abrir navegador
# http://localhost:3030

# 6. Detener cuando termines
docker stop boostec-conta-ui
docker rm boostec-conta-ui
```

---

## 🔄 Actualizar Aplicación en Docker

Cuando hagas cambios en el código:

```bash
# 1. Detener contenedor actual
docker-compose down

# 2. Rebuild imagen
docker-compose build

# 3. Iniciar nuevo contenedor
docker-compose up -d
```

O en un solo comando:
```bash
docker-compose up -d --build
```

---

## 📊 Comparación de Métodos

| Característica | docker-compose | Docker Manual | Docker Desktop GUI |
|---------------|----------------|---------------|-------------------|
| Facilidad | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Control | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Automatización | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| Recomendado para | Desarrollo | DevOps | Principiantes |

---

## ✅ Checklist de Docker

Antes de ejecutar:

- [ ] Docker Desktop instalado y corriendo
- [ ] Proyecto en: `/home/boostec/Documentos/boostec-conta-ui`
- [ ] Puerto 3030 disponible
- [ ] `Dockerfile` existe en el proyecto
- [ ] `docker-compose.yml` existe
- [ ] `.dockerignore` configurado

Después de ejecutar:

- [ ] Contenedor en estado "Running"
- [ ] Accesible en http://localhost:3030
- [ ] Sin errores en los logs
- [ ] Dashboard carga correctamente

---

## 🎓 Aprende Más

```bash
# Ver ayuda de Docker
docker --help

# Ver ayuda de un comando específico
docker run --help
docker-compose --help

# Tutorial interactivo
docker run -it docker/whalesay cowsay "Hello Docker!"
```

---

**¿Necesitas ayuda?** Consulta `TROUBLESHOOTING.md` para más soluciones.

**Última actualización:** 25 de noviembre de 2025
