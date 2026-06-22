// ============================================================
// SCREEN: HomeScreen
// ============================================================
// @qué: Lista de eventos con navegación al detalle
// @impacto: Pantalla principal desde donde se guardan eventos
// ============================================================

import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { EVENTS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Event } from '../types';
import type { HomeStackParamList } from '../navigation/types';

type HomeScreenNavProp = NativeStackNavigationProp<HomeStackParamList, 'HomeList'>;

const STATUS_LABELS: Record<Event['status'], string> = {
  upcoming: 'Próximo',
  ongoing: 'En curso',
  completed: 'Finalizado',
  cancelled: 'Cancelado',
};

interface EventCardProps {
  event: Event;
  onPress: () => void;
}

function EventCard({ event, onPress }: EventCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      testID={`item-card-${event.id}`}
    >
      <View style={styles.thumbnail}>
        <Text style={styles.thumbnailText}>{event.name.charAt(0)}</Text>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {event.name}
        </Text>
        <Text style={styles.cardDate}>{event.date}</Text>
        <Text style={styles.cardLocation}>{event.location}</Text>
        <View style={[styles.statusBadge, { backgroundColor: COLORS.info }]}>
          <Text style={styles.statusText}>{STATUS_LABELS[event.status]}</Text>
        </View>
      </View>

      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation<HomeScreenNavProp>();

  const renderItem: ListRenderItem<Event> = ({ item }) => (
    <EventCard
      event={item}
      onPress={() =>
        navigation.navigate('HomeDetail', {
          id: item.id,
          name: item.name,
          date: item.date,
          location: item.location,
          description: item.description,
          imageUri: item.imageUri,
          status: item.status,
        })
      }
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={EVENTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <Text style={styles.sectionLabel}>
            {EVENTS.length} eventos disponibles
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No hay eventos disponibles.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  separator: {
    height: SPACING.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  cardPressed: {
    opacity: 0.7,
  },
  thumbnail: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.accent,
  },
  cardContent: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  cardDate: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  cardLocation: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginTop: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ffffff',
  },
  chevron: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 48,
    color: COLORS.textSecondary,
  },
});
