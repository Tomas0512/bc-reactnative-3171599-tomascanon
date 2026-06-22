🏛️ Proyecto Semanal – Networking y TanStack Query v5
Bootcamp: bc-reactnative
Semana: 05
Estudiante: Tomas Cañón

🎪 Dominio del Proyecto
Sistema de Gestión de Eventos – Productora de Eventos

Este proyecto representa una app móvil que consume una API REST real usando Axios y TanStack Query v5, aplicada al dominio de proveedores de una productora de eventos.

🎯 Objetivo
Aplicar los fundamentos de networking en React Native para:

- Consumir una API REST con Axios
- Obtener datos con useQuery
- Crear registros con useMutation
- Manejar estados de carga, error y vacío
- Implementar pull-to-refresh
- Invalidar caché automáticamente

🧩 Entidades del Dominio
🛠️ Proveedor (Vendor)
Representa un proveedor de servicios para la productora de eventos.

Campos: id, name, service, phone, email, price

🏷️ Tipado del Dominio
- Interfaz Vendor con tipos explícitos
- CreateVendorPayload sin campo id

⚙️ Funcionalidades Implementadas
- useVendors: lista con useQuery desde JSONPlaceholder
- useVendorById: detalle individual con useQuery
- useCreateVendor: creación con useMutation e invalidación
- Loading state con ActivityIndicator
- Error state con mensaje y botón Reintentar
- Pull-to-refresh en la lista
- Empty state cuando no hay datos
- Navegación Stack: Home → Detail, Create (modal)

📂 Estructura del Proyecto
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── types/index.ts
    ├── services/api.ts
    ├── hooks/useItems.ts
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── types.ts
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── DetailScreen.tsx
    │   └── CreateScreen.tsx
    └── theme/index.ts

▶️ Ejecución del Proyecto
pnpm install
pnpm start
