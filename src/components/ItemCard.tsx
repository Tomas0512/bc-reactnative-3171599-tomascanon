// ============================================================
// COMPONENT: ClientCard
// ============================================================
// @qué: Tarjeta reutilizable para mostrar un cliente
// @impacto: Componente visual de cada item en la FlatList
// ============================================================

import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Client } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../theme';

interface ClientCardProps {
  client: Client;
  onPress: (client: Client) => void;
}

export function ClientCard({ client, onPress }: ClientCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPress(client)}
      accessibilityRole="button"
      accessibilityLabel={client.name}
    >
      <Text style={styles.clientName}>{client.name}</Text>
      <Text style={styles.fieldText}>{client.email}</Text>
      <Text style={styles.fieldText}>Tel: {client.phone}</Text>
      <Text style={styles.fieldText}>Empresa: {client.company}</Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{client.eventType}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    marginHorizontal: SPACING.base,
    marginVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
  },
  clientName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  fieldText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.accentDim,
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.accent,
    textTransform: 'capitalize',
  },
});
