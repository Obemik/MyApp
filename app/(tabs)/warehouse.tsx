import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";

const shelves = [
  {
    id: 'shelf-a',
    name: 'Полиця А',
    items: [
      { id: 'item-1', name: 'Еспресо бленд', quantity: 16, status: 'OK', statusColor: '#86efac' },
      { id: 'item-2', name: 'Фільтр бленд', quantity: 8, status: 'LOW', statusColor: '#fde047' },
    ],
  },
  {
    id: 'shelf-b',
    name: 'Полиця В',
    items: [
      { id: 'item-3', name: 'Крафт-пакети', quantity: 44, status: 'OK', statusColor: '#86efac' },
      { id: 'item-4', name: 'Термо-бокси', quantity: 5, status: 'CRITICAL', statusColor: '#fecaca' },
    ],
  },
];

const checkinScenarios = [
  {
    id: 'scenario-1',
    title: 'Скан тікета від постачальника',
    desc: 'Зчитати QR і створити нову вхідну поставку у локальному state.',
    icon: 'qr-code-outline',
    iconBg: '#dbeafe',
  },
  {
    id: 'scenario-2',
    title: 'Контроль температури',
    desc: 'Змоделювати підключення сенсора і показати діапазон на графіку.',
    icon: 'thermometer-outline',
    iconBg: '#dbeafe',
  },
  {
    id: 'scenario-3',
    title: 'Фото стану складу',
    desc: 'Зробити превю з expo-image та дозволити залишати нотатку.',
    icon: 'camera-outline',
    iconBg: '#dbeafe',
  },
];

const automationIdeas = [
  {
    id: 'auto-1',
    title: 'Напиши функцію автопереобліку, що синхронізується при стабільному Wi-Fi.',
    icon: 'sparkles-outline',
    iconColor: '#a78bfa',
  },
  {
    id: 'auto-2',
    title: 'Зроби push-нагадування у разі status === critical.',
    icon: 'sparkles-outline',
    iconColor: '#a78bfa',
  },
  {
    id: 'auto-3',
    title: 'Додай режим сортування та пошуку, щоб тренувати роботу з FlatList.',
    icon: 'sparkles-outline',
    iconColor: '#a78bfa',
  },
];

export default function WarehouseScreen() {
  const [expandedShelf, setExpandedShelf] = useState<string | null>(null);

  const handleShelfPress = async (shelfId: string) => {
    await Haptics.selectionAsync();
    setExpandedShelf(expandedShelf === shelfId ? null : shelfId);
  };

  const handleScenarioPress = async (title: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>NEXTDROP DEPOT</Text>
          <Text style={styles.heroTitle}>Симулятор складу</Text>
          <Text style={styles.heroSubtitle}>
            Відпрацьовуй прийом і зберігання відправлень: від швидких сканів до розумної автоматизації.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Полички та статуси</Text>
          {shelves.map((shelf) => (
            <View key={shelf.id} style={styles.shelfCard}>
              <Pressable
                style={styles.shelfHeader}
                onPress={() => handleShelfPress(shelf.id)}
              >
                <Text style={styles.shelfName}>{shelf.name}</Text>
                <Ionicons name="cube-outline" size={20} color="#64748b" />
              </Pressable>

              {shelf.items.map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <View style={styles.itemRight}>
                    <Text style={styles.itemQuantity}>{item.quantity} шт.</Text>
                    <View style={[styles.statusBadge, { backgroundColor: item.statusColor }]}>
                      <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Чек-ін сценарії</Text>
          {checkinScenarios.map((scenario) => (
            <Pressable
              key={scenario.id}
              style={styles.scenarioCard}
              onPress={() => handleScenarioPress(scenario.title)}
            >
              <View style={[styles.scenarioIcon, { backgroundColor: scenario.iconBg }]}>
                <Ionicons
                  name={scenario.icon as keyof typeof Ionicons.glyphMap}
                  size={24}
                  color="#1e40af"
                />
              </View>
              <View style={styles.scenarioContent}>
                <Text style={styles.scenarioTitle}>{scenario.title}</Text>
                <Text style={styles.scenarioDesc}>{scenario.desc}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ідеї автоматизації</Text>
          {automationIdeas.map((idea) => (
            <Pressable
              key={idea.id}
              style={styles.ideaCard}
              onPress={() => handleScenarioPress(idea.title)}
            >
              <View style={styles.ideaIcon}>
                <Ionicons
                  name={idea.icon as keyof typeof Ionicons.glyphMap}
                  size={20}
                  color={idea.iconColor}
                />
              </View>
              <Text style={styles.ideaText}>{idea.title}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f6f8fb",
  },
  container: {
    padding: 20,
    paddingBottom: 32,
    gap: 24,
  },
  heroCard: {
    backgroundColor: "#1e293b",
    borderRadius: 24,
    padding: 24,
    gap: 12,
  },
  heroLabel: {
    color: "#93c5fd",
    fontSize: 13,
    letterSpacing: 1.5,
    fontWeight: "600",
  },
  heroTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
  },
  heroSubtitle: {
    color: "#cbd5e1",
    fontSize: 15,
    lineHeight: 22,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4,
  },
  shelfCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    gap: 14,
    marginBottom: 12,
  },
  shelfHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  shelfName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  itemName: {
    fontSize: 15,
    color: "#334155",
  },
  itemRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  itemQuantity: {
    fontSize: 14,
    fontWeight: "600",
    color: "#64748b",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0f172a",
  },
  scenarioCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  scenarioIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  scenarioContent: {
    flex: 1,
    gap: 4,
  },
  scenarioTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
  },
  scenarioDesc: {
    fontSize: 14,
    color: "#64748b",
    lineHeight: 20,
  },
  ideaCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  ideaIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  ideaText: {
    flex: 1,
    fontSize: 14,
    color: "#0f172a",
    lineHeight: 20,
  },
});