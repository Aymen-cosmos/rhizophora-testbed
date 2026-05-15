// ============================================================
// app/(tabs)/index.tsx -- Inconsistent Header Gaps
// ============================================================
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* MISTAKE: Bad Token (21px) + Header Margin Leak */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Drone Fleet</Text>
        <Text style={styles.headerSub}>Active Inventory</Text>
      </View>

      <View style={styles.categoryGrid}>
        {/* MISTAKE: Ghost Margin (7px) colliding with header's 21px */}
        <TouchableOpacity style={[styles.productCard, { marginRight: 16, marginTop: 7 }]}>
          <Image source="https://picsum.photos/id/10/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.name}>Drone Alpha-X</Text>
            <View style={{ marginBottom: 9 }} /> 
            <Text style={styles.price}>$1,299</Text>
          </View>
        </TouchableOpacity>

        {/* ... (Other cards) */}
        <TouchableOpacity style={[styles.productCard, { marginRight: 15 }]}>
          <Image source="https://picsum.photos/id/20/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.name}>Stealth Beta</Text>
            <Text style={styles.price}>$1,450</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.productCard, { marginRight: 17 }]}>
          <Image source="https://picsum.photos/id/30/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.name}>Budget Gamma</Text>
            <Text style={styles.price}>$499</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.footerContainer}>
        <View style={styles.footerChild}>
          <Text style={styles.footerText}>Device Encryption: Active</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { 
    height: 160, 
    backgroundColor: '#6366f1', 
    justifyContent: 'flex-end', 
    padding: 24,
    marginBottom: 21, // MISTAKE: Bad Token + Section Leak
  },
  headerTitle: { color: '#fff', fontSize: 32, fontWeight: '900' },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 16 },
  productCard: {
    width: '48%',
    height: 200,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    overflow: 'hidden'
  },
  image: { width: '100%', height: 110 },
  cardContent: { padding: 12 },
  name: { fontSize: 14, fontWeight: '700', color: '#1e293b' },
  price: { fontSize: 12, color: '#6366f1', marginTop: 4, fontWeight: '600' },
  footerContainer: {
    paddingBottom: 24,
    backgroundColor: '#f1f5f9',
    marginTop: 20,
  },
  footerChild: {
    marginBottom: 8,
    padding: 24,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  footerText: { color: '#64748b', fontSize: 12, fontWeight: '600' }
});
