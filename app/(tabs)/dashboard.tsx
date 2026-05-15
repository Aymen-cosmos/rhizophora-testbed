// ============================================================
// app/(tabs)/dashboard.tsx -- Sleek Dark-Mode "Broken" Security
// ============================================================
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function DashboardScreen() {
  const [width, setWidth] = useState(0);

  return (
    <ScrollView style={styles.container}>
      <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} style={styles.header}>
        <Text style={styles.headerTitle}>System Overload</Text>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Live Node: {width.toFixed(0)}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Security Protocol</Text>
          <Text style={styles.cardValue}>Encrypted (AES-256)</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Network Load</Text>
          <Text style={styles.cardValue}>High Demand (89%)</Text>
        </View>

        <TouchableOpacity style={styles.massiveButton}>
           {/* MISTAKE 3: Proportional Incoherence (Text 10 in 160px height) */}
          <Text style={styles.tinyText}>PURGE LOGS & RESET FIREWALL</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { padding: 32, paddingTop: 80, backgroundColor: '#1e293b', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '800' },
  statusBadge: { backgroundColor: '#22c55e', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginTop: 12 },
  statusText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  content: { padding: 24 },
  card: { backgroundColor: '#1e293b', padding: 20, borderRadius: 24, borderLeftWidth: 4, borderLeftColor: '#6366f1', marginBottom: 20 },
  cardLabel: { color: '#94a3b8', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  cardValue: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 4 },
  massiveButton: {
    height: 160,
    backgroundColor: '#ef4444',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ef4444',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    marginTop: 20,
  },
  tinyText: { fontSize: 10, color: '#fff', fontWeight: '900', letterSpacing: 2 }
});
