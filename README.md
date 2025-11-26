# Boostec Conta UI - Plataforma Contable

Sistema de gestión contable moderno desarrollado con Next.js 14, TypeScript y TailwindCSS.

## 🚀 Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: TailwindCSS
- **Estado**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **HTTP Client**: Axios
- **Iconos**: Lucide React
- **Gráficos**: Recharts
- **Arquitectura**: Clean Architecture + SOLID + Repository Pattern

## 📁 Estructura del Proyecto

```
src/
├── app/                      # App Router de Next.js
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Página de inicio
│   ├── dashboard/           # Módulo Dashboard
│   ├── invoices/            # Módulo Facturas
│   └── expenses/            # Módulo Gastos
├── components/              # Componentes compartidos
│   ├── ui/                  # Componentes UI base
│   └── layout/              # Componentes de layout
├── core/                    # Configuración central
│   ├── api/                 # Cliente API y configuración
│   ├── config/              # Configuración global
│   ├── constants/           # Constantes
│   └── utils/               # Utilidades
└── styles/                  # Estilos globales
```

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar en producción
npm start
```

## 🐳 Docker

```bash
# Construir imagen
docker build -t boostec-conta-ui .

# Ejecutar contenedor
docker run -p 3030:3030 boostec-conta-ui
```

## 🌐 Acceso

- **Desarrollo**: http://localhost:3030
- **Producción**: Puerto 3030

## 📝 Módulos Implementados

### Dashboard
- KPIs financieros (Ingresos, Gastos, Balance, Flujo)
- Gráficos interactivos
- Vista resumida de actividad reciente

### Facturas (Invoices)
- Listado de facturas
- Crear nueva factura
- Ver detalle de factura
- Filtros y búsqueda

### Gastos (Expenses)
- Listado de gastos
- Crear nuevo gasto
- Ver detalle de gasto
- Categorización

## 🏗️ Arquitectura

El proyecto sigue principios de Clean Architecture y SOLID:

- **Repository Pattern**: Abstracción del acceso a datos
- **Adapter Pattern**: Normalización de respuestas de API
- **Separation of Concerns**: UI, lógica y datos separados
- **Single Responsibility**: Cada módulo tiene una responsabilidad única

## 🔮 Extensiones Futuras

El código está preparado para integrar:

- 📊 Contabilidad completa (libros contables, asientos)
- 💼 Nómina y gestión de empleados
- 🏦 Integración bancaria
- 📄 Facturación electrónica
- 📈 Reportes avanzados y analytics
- 🔐 Autenticación y roles de usuario

## 📄 Licencia

Proyecto privado - Boostec © 2025
