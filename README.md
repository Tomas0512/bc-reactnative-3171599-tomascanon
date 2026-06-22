🏛️ Proyecto Semanal – Estado Global con Zustand
Bootcamp: bc-reactnative
Semana: 04
Estudiante: Tomas Cañón

🎪 Dominio del Proyecto
Sistema de Gestión de Eventos – Productora de Eventos

Este proyecto representa una app móvil con estado global compartido entre pantallas usando Zustand, aplicada al dominio de una productora de eventos.

🎯 Objetivo
Aplicar los fundamentos de estado global con Zustand para:

- Crear un store compartido de eventos guardados
- Agregar, eliminar y limpiar eventos favoritos
- Mostrar badge en tiempo real en la pestaña Guardados
- Compartir estado entre pantallas sin prop drilling

🧩 Entidades del Dominio
🎪 Evento (Event)
Representa un evento producido por la empresa.

Campos: id, name, date, location, description, imageUri, status

🏷️ Tipado del Dominio
- Interfaz Event con type union EventStatus
- SavedStore con items, addItem, removeItem, clearAll, isItemSaved

⚙️ Funcionalidades Implementadas
- Tab Navigator: Eventos + Guardados con badge dinámico
- Stack Navigator anidado: lista → detalle
- Store Zustand con selectores individuales
- Botón Guardar/Quitar en el detalle del evento
- Lista de guardados con opción de limpiar todo
- Contador en tiempo real en el badge del tab

📂 Estructura del Proyecto
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── types/index.ts
    ├── data/mockData.ts
    ├── stores/savedStore.ts
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── types.ts
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── DetailScreen.tsx
    │   └── SavedScreen.tsx
    └── theme/index.ts

▶️ Ejecución del Proyecto
pnpm install
pnpm start
