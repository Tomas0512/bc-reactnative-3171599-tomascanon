🏛️ Proyecto Semanal – React Navigation 7
Bootcamp: bc-reactnative
Semana: 03
Estudiante: Tomas Cañón

🎪 Dominio del Proyecto
Sistema de Gestión de Eventos – Productora de Eventos

Este proyecto representa una app móvil con navegación completa entre pantallas usando React Navigation 7, aplicada al dominio de una productora de eventos.

🎯 Objetivo
Aplicar los fundamentos de navegación en React Native para:

- Configurar un Tab Navigator con dos pestañas
- Anidar un Stack Navigator dentro de la pestaña principal
- Tipar correctamente los parámetros de navegación
- Navegar de lista a detalle con datos del evento
- Usar iconos en la barra de pestañas

🧩 Entidades del Dominio
🎪 Evento (Event)
Representa un evento producido por la empresa.

Campos: id, name, date, location, description, imageUri, status

🏷️ Tipado del Dominio
- RootTabParamList: define las pestañas Home y Favorites
- HomeStackParamList: define HomeList y HomeDetail con todos los campos del evento

⚙️ Funcionalidades Implementadas
- Tab Navigator con pestañas: Eventos y Favoritos
- Stack Navigator anidado en Eventos: lista → detalle
- Parámetros tipados con todos los campos del evento
- Iconos Ionicons en la barra de pestañas (calendar / heart)
- Pantalla de detalle con fecha, ubicación, estado y descripción
- Pantalla de favoritos con 3 eventos destacados

📂 Estructura del Proyecto
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── types/index.ts
    ├── data/mockData.ts
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── types.ts
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── DetailScreen.tsx
    │   └── FavoritesScreen.tsx
    └── theme/index.ts

▶️ Ejecución del Proyecto
pnpm install
pnpm start
