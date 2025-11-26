# Arquitectura del Proyecto Boostec Conta UI

## Visión General

Este proyecto implementa una arquitectura en capas siguiendo principios de Clean Architecture y SOLID.

## Capas de la Arquitectura

```
┌─────────────────────────────────────────┐
│         Presentación (UI)               │
│  Components, Pages, Views               │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│      Lógica de Aplicación               │
│  Hooks, State Management                │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│      Lógica de Negocio                  │
│  Services, Use Cases                    │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│      Acceso a Datos                     │
│  Repositories, Adapters, API Client     │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│      Fuente de Datos Externa            │
│  REST API, Database, LocalStorage       │
└─────────────────────────────────────────┘
```

## Flujo de Datos

### Lectura (Query)

1. **UI Component** dispara acción
2. **Custom Hook** (useQuery) solicita datos
3. **Repository** obtiene datos
4. **Adapter** transforma datos
5. **Hook** actualiza estado
6. **Component** renderiza

### Escritura (Mutation)

1. **UI Component** envía formulario
2. **Custom Hook** (useMutation) procesa
3. **Repository** envía a API
4. **Adapter** transforma request
5. **Cache** se invalida
6. **UI** se actualiza

## Patrones de Diseño

### Repository Pattern

```typescript
interface IInvoiceRepository {
  getInvoices(): Promise<Invoice[]>;
  getInvoice(id: string): Promise<Invoice>;
  createInvoice(data: CreateDTO): Promise<Invoice>;
}
```

### Adapter Pattern

```typescript
class InvoiceAdapter {
  static toDomain(apiResponse: any): Invoice {
    // Transforma API -> Domain
  }
  
  static toAPI(invoice: Invoice): any {
    // Transforma Domain -> API
  }
}
```

### Custom Hooks Pattern

```typescript
function useInvoices() {
  return useQuery({
    queryKey: ['invoices'],
    queryFn: () => repository.getInvoices()
  });
}
```

## Módulos

Cada módulo es autónomo y contiene:

- **Models**: Tipos, interfaces, DTOs
- **Services**: Repositories y Adapters
- **Hooks**: Lógica de estado
- **Components**: UI presentacional
- **Pages**: Rutas de la aplicación

## Extensibilidad

Para agregar nuevas funcionalidades:

1. **Módulo nuevo**: Copiar estructura de módulo existente
2. **Integración**: Agregar en constantes y rutas
3. **UI**: Crear componentes reutilizando UI base
4. **Lógica**: Implementar repository y hooks

## Dependencias Principales

- **React Query**: Estado asíncrono
- **Zustand**: Estado global
- **Axios**: HTTP client
- **TailwindCSS**: Estilos

## Convenciones

- Componentes en PascalCase
- Hooks empiezan con "use"
- Archivos en camelCase
- Carpetas en lowercase
- Interfaces con "I" prefix (opcional)

## Testing Strategy

- Unit tests: Utilities, adapters
- Integration tests: Hooks, services
- E2E tests: User flows completos

## Performance

- Code splitting por módulo
- Lazy loading de componentes
- React Query caching
- Memoización donde necesario
