🏛️ Proyecto Semanal – Core Components y Flexbox
Bootcamp: bc-reactnative
Semana: 01
Estudiante: Tomas Cañón

🎪 Dominio del Proyecto
Sistema de Gestión de Eventos – Productora de Eventos

Este proyecto representa una app móvil para la gestión de eventos corporativos y sociales, desarrollada con React Native + Expo y TypeScript. Su propósito es modelar las entidades del dominio de una productora de eventos aplicando Core Components y Flexbox.

🎯 Objetivo
Aplicar los fundamentos de React Native para:

- Modelar la entidad Event con TypeScript
- Renderizar tarjetas visuales con Image, Text y Pressable
- Maquetar con Flexbox y StyleSheet.create
- Mostrar datos mock del dominio

🧩 Entidades del Dominio
🎪 Evento (Event)
Representa un evento producido por la empresa.

Campos: id, name, date, location, imageUri, status, description

🏷️ Tipado del Dominio
Se usa la interfaz Event con tipos explícitos.
El campo status es un type union con valores:
- upcoming | ongoing | completed | cancelled

⚙️ Funcionalidades Implementadas
- Visualización de 4 eventos en tarjetas
- Imagen representativa por evento
- Indicador visual de estado (próximo, finalizado, etc.)
- Alerta con detalle del evento al pulsar la tarjeta

📂 Estructura del Proyecto
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── types/index.ts
    ├── data/mockData.ts
    ├── components/ItemCard.tsx
    └── screens/HomeScreen.tsx

▶️ Ejecución del Proyecto
pnpm install
pnpm start
