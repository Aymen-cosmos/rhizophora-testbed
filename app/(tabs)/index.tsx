// ============================================================
// app/(tabs)/index.tsx -- Premium-Styled "Broken" Grid
// ============================================================
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={[styles.hero, { backgroundColor: '#6366f1' }]}>
        <Text style={styles.heroTitle}>Premium Drones</Text>
        <Text style={styles.heroSub}>High-performance aerial tech</Text>
      </View>

      <View style={styles.categoryGrid}>
        {/* MISTAKE 1: Dimension Inconsistency (200 vs 180) */}
        <TouchableOpacity style={[styles.productCard, { height: 200, width: '48%' }]}>
          <Image source="https://picsum.photos/id/10/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.name}>Drone Alpha-X</Text>
            <Text style={styles.price}>$1,299</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.productCard, { height: 200, width: '48%' }]}>
          <Image source="https://picsum.photos/id/20/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.name}>Stealth Beta</Text>
            <Text style={styles.price}>$1,450</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.productCard, { height: 180, width: '48%' }]}>
          <Image source="https://picsum.photos/id/30/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.name}>Budget Gamma</Text>
            <Text style={styles.price}>$499</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  hero: { padding: 40, paddingTop: 80, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  heroTitle: { color: '#fff', fontSize: 32, fontWeight: '900', letterSpacing: -1 },
  heroSub: { color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 4 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 16 },
  productCard: {
    marginRight: 13, // MISTAKE 2 & 3: Margin Stacking + Token Pollution
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
    overflow: 'hidden'
  },
  image: { width: '100%', height: 110 },
  cardContent: { padding: 12 },
  name: { fontSize: 14, fontWeight: '700', color: '#1e293b' },
  price: { fontSize: 12, color: '#6366f1', marginTop: 4, fontWeight: '600' }
});
