🏛️ Proyecto Semanal – Listas, Inputs y Estilos
Bootcamp: bc-reactnative
Semana: 02
Estudiante: Tomas Cañón

🎪 Dominio del Proyecto
Sistema de Gestión de Eventos – Productora de Eventos

Este proyecto representa una app móvil para la gestión de clientes de una productora de eventos, desarrollada con React Native + Expo y TypeScript. Su propósito es listar y filtrar clientes usando FlatList y TextInput, aplicando temas visuales consistentes.

🎯 Objetivo
Aplicar los fundamentos de React Native para:

- Renderizar listas eficientes con FlatList
- Filtrar en tiempo real con TextInput y useMemo
- Optimizar renderizado con useCallback
- Manejar el teclado con KeyboardAvoidingView
- Aplicar temas visuales con constantes de estilo

🧩 Entidades del Dominio
👤 Cliente (Client)
Representa un cliente de la productora de eventos.

Campos: id, name, email, phone, company, eventType

🏷️ Tipado del Dominio
Se usa la interfaz Client con tipos explícitos.

⚙️ Funcionalidades Implementadas
- FlatList con 10 clientes reales
- Búsqueda en tiempo real por nombre, empresa o tipo de evento
- Estado vacío personalizado cuando no hay resultados
- Separador visual entre tarjetas
- KeyboardAvoidingView para evitar que el teclado tape el contenido
- Constantes de tema (COLORS, TYPOGRAPHY, SPACING, RADIUS)
- useMemo para filtrado eficiente
- useCallback para renderItem y ListEmptyComponent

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
    ├── screens/HomeScreen.tsx
    └── theme/index.ts

▶️ Ejecución del Proyecto
pnpm install
pnpm start
