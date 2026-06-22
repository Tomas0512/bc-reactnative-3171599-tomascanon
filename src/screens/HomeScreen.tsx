// ============================================================
// SCREEN: HomeScreen
// ============================================================
// Pantalla principal: header con nombre del dominio
// y lista de tarjetas de eventos con ScrollView
// @qué: Punto de entrada visual de la app de eventos
// @impacto: Primera impresión del usuario, muestra todos los eventos
// ============================================================

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Event } from '../types';
import { EventCard } from '../components/ItemCard';
import { MOCK_EVENTS } from '../data/mockData';

const DOMAIN_TITLE = 'Productora de Eventos';
const DOMAIN_SUBTITLE = 'Gestión de eventos corporativos y sociales';

export function HomeScreen(): React.JSX.Element {
  /**
   * @qué: Maneja la pulsación en una tarjeta de evento
   * @impacto: Muestra los detalles del evento al usuario
   */
  function handleEventPress(event: Event): void {
    Alert.alert(
      event.name,
      `Fecha: ${event.date}\nUbicación: ${event.location}\n\n${event.description}`,
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0d1117" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>{DOMAIN_TITLE}</Text>
        <Text style={styles.headerSubtitle}>{DOMAIN_SUBTITLE}</Text>
      </View>

      <ScrollView
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {MOCK_EVENTS.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onPress={handleEventPress}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    marginTop: 4,
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
});
