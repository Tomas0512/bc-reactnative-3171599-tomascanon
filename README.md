🏛️ Proyecto Semanal – Formularios con React Hook Form + Zod
Bootcamp: bc-reactnative
Semana: 06
Estudiante: Tomas Cañón

🎪 Dominio del Proyecto
Sistema de Gestión de Eventos – Productora de Eventos

Este proyecto representa una app móvil con formularios Create y Edit validados con Zod, aplicada al dominio de proveedores de una productora de eventos.

🎯 Objetivo
Aplicar los fundamentos de formularios en React Native para:

- Crear formularios con React Hook Form + Zod
- Validar campos con mensajes de error personalizados
- Implementar FormField genérico reutilizable
- Precargar datos en Edit con reset() + useEffect
- Conectar formularios con mutations de TanStack Query

🧩 Entidades del Dominio
🛠️ Proveedor (Vendor)
Representa un proveedor de servicios para la productora de eventos.

Campos: id, name, service

🏷️ Tipado del Dominio
- VendorFormData inferido del schema Zod
- CreateVendorPayload y UpdateVendorPayload

⚙️ Funcionalidades Implementadas
- FormField genérico con Controller + TextInput + error
- CreateScreen con validación Zod y useForm
- EditScreen con datos precargados vía reset() + useEffect
- useCreateVendor y useUpdateVendor con invalidación de caché
- Botón deshabilitado y spinner durante envío

📂 Estructura del Proyecto
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── types/index.ts
    ├── schemas/itemSchema.ts
    ├── components/FormField.tsx
    ├── hooks/useItems.ts
    ├── services/api.ts
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── types.ts
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── CreateScreen.tsx
    │   └── EditScreen.tsx
    └── theme/index.ts

▶️ Ejecución del Proyecto
pnpm install
pnpm start
