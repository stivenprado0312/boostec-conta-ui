# Guía de Contribución

## 🤝 Cómo Contribuir

Gracias por tu interés en contribuir a Boostec Conta UI. Este documento proporciona pautas para contribuir al proyecto.

## 📋 Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [Cómo Empezar](#cómo-empezar)
- [Proceso de Desarrollo](#proceso-de-desarrollo)
- [Estándares de Código](#estándares-de-código)
- [Commits](#commits)
- [Pull Requests](#pull-requests)

## 📜 Código de Conducta

- Sé respetuoso y constructivo
- Acepta críticas constructivas
- Enfócate en lo mejor para el proyecto
- Muestra empatía hacia otros contribuidores

## 🚀 Cómo Empezar

1. **Fork el Repositorio**
   ```bash
   # Clonar tu fork
   git clone https://github.com/tu-usuario/boostec-conta-ui.git
   cd boostec-conta-ui
   ```

2. **Instalar Dependencias**
   ```bash
   npm install
   ```

3. **Crear Rama**
   ```bash
   git checkout -b feature/mi-nueva-caracteristica
   ```

## 💻 Proceso de Desarrollo

### 1. Configurar Entorno

```bash
# Copiar variables de entorno
cp .env.example .env.local

# Iniciar servidor de desarrollo
npm run dev
```

### 2. Hacer Cambios

- Sigue la estructura de carpetas existente
- Mantén los componentes pequeños y enfocados
- Escribe código limpio y legible
- Agrega comentarios donde sea necesario

### 3. Probar Cambios

```bash
# Lint
npm run lint

# Format
npm run format

# Build
npm run build
```

## 📝 Estándares de Código

### TypeScript

```typescript
// ✅ Bueno: Tipos explícitos
interface User {
  id: string;
  name: string;
  email: string;
}

const getUser = (id: string): Promise<User> => {
  // ...
};

// ❌ Malo: any types
const getUser = (id: any): any => {
  // ...
};
```

### Componentes

```typescript
// ✅ Bueno: Componente funcional con tipos
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export const Button: FC<ButtonProps> = ({ children, onClick, variant = "primary" }) => {
  return <button onClick={onClick}>{children}</button>;
};

// ❌ Malo: Sin tipos
export const Button = ({ children, onClick }) => {
  return <button onClick={onClick}>{children}</button>;
};
```

### Hooks

```typescript
// ✅ Bueno: Hook personalizado tipado
export function useInvoices(filters: InvoiceFilters) {
  return useQuery({
    queryKey: ["invoices", filters],
    queryFn: () => repository.getInvoices(filters),
  });
}

// ❌ Malo: Sin tipar parámetros
export function useInvoices(filters) {
  // ...
}
```

### Estilos

```typescript
// ✅ Bueno: Usar clases de Tailwind
<div className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-card">

// ❌ Malo: Estilos inline
<div style={{ display: 'flex', padding: '24px' }}>
```

## 💬 Commits

### Formato de Commit

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
tipo(scope): descripción corta

Descripción más detallada (opcional)

Footer (opcional)
```

### Tipos

- `feat`: Nueva característica
- `fix`: Corrección de bug
- `docs`: Cambios en documentación
- `style`: Formato, punto y coma, etc
- `refactor`: Refactorización de código
- `test`: Agregar o modificar tests
- `chore`: Tareas de mantenimiento

### Ejemplos

```bash
feat(invoices): agregar filtro por fecha

fix(dashboard): corregir cálculo de KPI balance

docs(readme): actualizar instrucciones de instalación

refactor(components): simplificar lógica de Button
```

## 🔄 Pull Requests

### Antes de Crear PR

1. ✅ Tu código compila sin errores
2. ✅ Pasa todos los lints
3. ✅ Formato correcto (Prettier)
4. ✅ Cambios funcionan correctamente
5. ✅ Documentación actualizada si es necesario

### Proceso de PR

1. **Título Descriptivo**
   ```
   feat: Agregar módulo de reportes
   ```

2. **Descripción Clara**
   ```markdown
   ## Cambios
   - Agrega módulo de reportes
   - Implementa gráficos personalizables
   - Añade exportación a PDF

   ## Testing
   - Probado en Chrome, Firefox, Safari
   - Responsive en mobile y desktop

   ## Screenshots
   [Adjuntar capturas de pantalla]
   ```

3. **Revisión de Código**
   - Espera feedback de mantenedores
   - Responde a comentarios
   - Realiza cambios solicitados

4. **Merge**
   - Solo mantenedores pueden hacer merge
   - Se usará squash merge

## 🏗️ Estructura de Nuevos Módulos

Al crear un nuevo módulo, seguir esta estructura:

```
src/app/nuevo-modulo/
├── components/          # Componentes específicos
│   └── ComponenteX.tsx
├── hooks/              # Hooks personalizados
│   └── useModulo.ts
├── services/           # Lógica de negocio
│   ├── repository.ts
│   └── adapters.ts
├── models/             # Tipos e interfaces
│   └── index.ts
├── create/             # Página de creación
│   └── page.tsx
├── [id]/               # Página de detalle
│   └── page.tsx
└── page.tsx            # Página de listado
```

## 📖 Documentación

- Documenta funciones complejas
- Usa JSDoc para funciones públicas
- Mantén README actualizado
- Actualiza CHANGELOG con cambios significativos

## ❓ Preguntas

Si tienes preguntas:

1. Revisa la documentación existente
2. Busca en issues cerrados
3. Abre un nuevo issue con la etiqueta `question`

## 🎯 Áreas que Necesitan Ayuda

- [ ] Tests unitarios
- [ ] Tests de integración
- [ ] Documentación de APIs
- [ ] Traducción (i18n)
- [ ] Optimización de performance
- [ ] Accesibilidad (a11y)

¡Gracias por contribuir! 🚀
