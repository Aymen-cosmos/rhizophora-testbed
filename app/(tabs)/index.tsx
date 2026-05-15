// ============================================================
// app/(tabs)/index.tsx -- Premium Chaos: Spacing Minefield
// BUGS: marginBottom: 21 (bad token), asymmetric marginRight (15/16/17),
//       ghost wall: ScrollView(40) + content(24) = 64px, marginTop: 7 drift
// ============================================================
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* HEADER — MISTAKE: marginBottom 21px (bad token, should be 16 or 24) */}
      <View style={styles.header}>
        <View style={styles.headerBadge}>
          <Text style={styles.badgeText}>LIVE</Text>
        </View>
        <Text style={styles.headerTitle}>Drone Fleet</Text>
        <Text style={styles.headerSub}>12 units · Active inventory</Text>
      </View>

      {/* STATS ROW */}
      <View style={styles.statsRow}>
        <View style={styles.statPill}>
          <Text style={styles.statNum}>3</Text>
          <Text style={styles.statLabel}>In Flight</Text>
        </View>
        <View style={styles.statPill}>
          <Text style={styles.statNum}>$3.2k</Text>
          <Text style={styles.statLabel}>Fleet Value</Text>
        </View>
        <View style={styles.statPill}>
          <Text style={styles.statNum}>98%</Text>
          <Text style={styles.statLabel}>Uptime</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Units</Text>
        <TouchableOpacity><Text style={styles.seeAll}>See all →</Text></TouchableOpacity>
      </View>

      {/* PRODUCT GRID — MISTAKE: asymmetric marginBottom (15 / 16 / 17) + marginTop: 7 drift */}
      <View style={styles.categoryGrid}>
        <TouchableOpacity style={[styles.productCard, { marginBottom: 16, marginTop: 7 }]}>
          <Image source="https://picsum.photos/id/10/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <View style={styles.cardBadge}><Text style={styles.cardBadgeText}>PRO</Text></View>
            <Text style={styles.name}>Drone Alpha-X</Text>
            <View style={{ marginBottom: 9 }} />
            <Text style={styles.spec}>4K · 45min · 500g</Text>
            <Text style={styles.price}>$1,299</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.productCard, { marginBottom: 15 }]}>
          <Image source="https://picsum.photos/id/20/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <View style={styles.cardBadge}><Text style={styles.cardBadgeText}>NEW</Text></View>
            <Text style={styles.name}>Stealth Beta</Text>
            <Text style={styles.spec}>6K · 60min · 380g</Text>
            <Text style={styles.price}>$1,450</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.productCard, { marginBottom: 17 }]}>
          <Image source="https://picsum.photos/id/30/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <Text style={styles.name}>Budget Gamma</Text>
            <Text style={styles.spec}>1080p · 20min · 200g</Text>
            <Text style={styles.price}>$499</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.productCard, { marginBottom: 16 }]}>
          <Image source="https://picsum.photos/id/40/400/400" style={styles.image} />
          <View style={styles.cardContent}>
            <View style={[styles.cardBadge, { backgroundColor: '#fbbf24' }]}><Text style={styles.cardBadgeText}>SALE</Text></View>
            <Text style={styles.name}>Echo Lite</Text>
            <Text style={styles.spec}>2K · 30min · 150g</Text>
            <Text style={styles.price}>$299</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* GHOST WALL: footerContainer paddingBottom: 24 + child padding: 24 = 48px stacked */}
      <View style={styles.footerContainer}>
        <View style={styles.footerChild}>
          <Text style={styles.footerLabel}>Fleet Status</Text>
          <Text style={styles.footerText}>🔒 Device Encryption: Active · Last sync 2m ago</Text>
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
    marginBottom: 21, // MISTAKE: bad token (should be 16 or 24)
  },
  headerBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  headerTitle: { color: '#fff', fontSize: 32, fontWeight: '900' },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600', marginTop: 4 },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 24,
  },
  statPill: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  statNum: { fontSize: 18, fontWeight: '900', color: '#1e293b' },
  statLabel: { fontSize: 10, color: '#94a3b8', fontWeight: '600', marginTop: 2 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1e293b' },
  seeAll: { fontSize: 13, color: '#6366f1', fontWeight: '600' },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 8 },
  productCard: {
    width: '47%',
    height: 200,
    backgroundColor: '#fff',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    overflow: 'hidden',
  },
  image: { width: '100%', height: 110 },
  cardContent: { padding: 10 },
  cardBadge: {
    backgroundColor: '#6366f1',
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  cardBadgeText: { color: '#fff', fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  name: { fontSize: 13, fontWeight: '700', color: '#1e293b' },
  spec: { fontSize: 10, color: '#94a3b8', marginTop: 2, fontWeight: '500' },
  price: { fontSize: 13, color: '#6366f1', marginTop: 4, fontWeight: '800' },
  footerContainer: {
    paddingBottom: 24, // MISTAKE: ghost wall collision with ScrollView paddingBottom: 40
    backgroundColor: '#f1f5f9',
    marginTop: 20,
  },
  footerChild: {
    marginBottom: 8, // MISTAKE: terminal ghost margin
    padding: 24,     // MISTAKE: stacks with parent paddingBottom
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  footerLabel: { fontSize: 11, fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 6, letterSpacing: 0.5 },
  footerText: { color: '#475569', fontSize: 13, fontWeight: '500' },
});
