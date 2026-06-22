// ============================================================
// COMPONENT: EventCard
// ============================================================
// Tarjeta reutilizable para mostrar un evento del dominio.
// @qué: Renderiza un evento con imagen, nombre, fecha y ubicación
// @impacto: Componente visual principal de la lista de eventos
// ============================================================

import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
  onPress: (event: Event) => void;
}

const STATUS_LABELS: Record<Event['status'], string> = {
  upcoming: 'Próximo',
  ongoing: 'En curso',
  completed: 'Finalizado',
  cancelled: 'Cancelado',
};

const STATUS_COLORS: Record<Event['status'], string> = {
  upcoming: '#58a6ff',
  ongoing: '#3fb950',
  completed: '#8b949e',
  cancelled: '#f85149',
};

export function EventCard({ event, onPress }: EventCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPress(event)}
    >
      <Image
        source={{ uri: event.imageUri }}
        style={styles.cardImage}
        resizeMode="cover"
      />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{event.name}</Text>
        <Text style={styles.cardDate}>{event.date}</Text>
        <Text style={styles.cardLocation}>{event.location}</Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[event.status] }]}>
            <Text style={styles.statusText}>{STATUS_LABELS[event.status]}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 16,
    gap: 4,
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cardDate: {
    fontSize: 14,
    color: '#8b949e',
  },
  cardLocation: {
    fontSize: 14,
    color: '#8b949e',
  },
  statusRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
