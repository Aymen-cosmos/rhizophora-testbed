// ============================================================
// app/(tabs)/explore.tsx -- Premium Chaos: Illusion of Siblinghood
// BUGS: splitParent isolation wrappers, triple nested .map(), 
//       search width 333px (bad token), header paddingTop 41 / paddingBottom 19
// ============================================================
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      {/* HEADER — MISTAKE: asymmetric padding (41px top / 19px bottom) */}
      <View style={styles.header}>
        <Text style={styles.headerEyebrow}>COMPONENT LIBRARY</Text>
        <Text style={styles.headerTitle}>Discovery</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.content}>

          {/* SEARCH — MISTAKE: width 333px is not a design token */}
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              placeholder="Search components, modules..."
              placeholderTextColor="#94a3b8"
              style={styles.searchInput}
            />
          </View>

          {/* FEATURED TAGS */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagScroll}>
            {['All', 'Imaging', 'Sensors', 'RF Modules', 'Power', 'Optics'].map((t) => (
              <TouchableOpacity key={t} style={[styles.filterTag, t === 'All' && styles.filterTagActive]}>
                <Text style={[styles.filterText, t === 'All' && styles.filterTextActive]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.sectionTitle}>Discovery Highlights</Text>
          <Text style={styles.sectionSub}>Curated for your stack</Text>

          {/* MISTAKE: Illusion of Siblinghood — two identical cards in separate isolation wrappers */}
          <View style={styles.splitParent}>
            <View style={styles.cardIsolationWrapper}>
              <TouchableOpacity style={styles.highlightCard}>
                <View style={styles.highlightLeft}>
                  <View style={[styles.highlightIcon, { backgroundColor: '#fef3c7' }]}>
                    <Text style={styles.highlightEmoji}>🌡️</Text>
                  </View>
                  <View>
                    <Text style={styles.highlightTitle}>Thermal Scanner v4</Text>
                    <Text style={styles.highlightSub}>Priority Hardware · Rev 4.2</Text>
                  </View>
                </View>
                <View style={styles.highlightBadge}><Text style={styles.highlightBadgeText}>HOT</Text></View>
              </TouchableOpacity>
            </View>

            <View style={styles.cardIsolationWrapper}>
              <TouchableOpacity style={styles.highlightCard}>
                <View style={styles.highlightLeft}>
                  <View style={[styles.highlightIcon, { backgroundColor: '#ede9fe' }]}>
                    <Text style={styles.highlightEmoji}>📡</Text>
                  </View>
                  <View>
                    <Text style={styles.highlightTitle}>Lidar Array Pro</Text>
                    <Text style={styles.highlightSub}>Priority Hardware · Rev 2.0</Text>
                  </View>
                </View>
                <View style={[styles.highlightBadge, { backgroundColor: '#6366f1' }]}><Text style={styles.highlightBadgeText}>NEW</Text></View>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Deep Categories</Text>
          <Text style={styles.sectionSub}>Browse by module type</Text>

          {/* MISTAKE: Triple nested .map() — category → module → tag */}
          {[{ id: 'c1', name: 'Imaging', count: 24 }, { id: 'c2', name: 'Sensors', count: 18 }].map((cat) => (
            <View key={cat.id} style={styles.categoryBlock}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryLabel}>{cat.name}</Text>
                <Text style={styles.categoryCount}>{cat.count} modules</Text>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subScroll}>
                {[1, 2, 3].map((i) => (
                  <TouchableOpacity key={i} style={styles.subCard}>
                    <Text style={styles.subCardEmoji}>📦</Text>
                    <Text style={styles.subCardTitle}>Module {i}</Text>
                    <Text style={styles.subCardDesc}>Rev {i}.0 · Stable</Text>
                    <View style={styles.tagRow}>
                      {['v1', 'beta'].map((tag) => (
                        <View key={tag} style={styles.tag}>
                          <Text style={styles.tagText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          ))}

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    paddingTop: 41,       // MISTAKE: bad token (should be 40 or 44)
    paddingBottom: 19,    // MISTAKE: bad token (should be 16 or 24)
    paddingHorizontal: 24,
    backgroundColor: '#0f172a',
  },
  headerEyebrow: { color: '#6366f1', fontSize: 10, fontWeight: '800', letterSpacing: 2, marginBottom: 4 },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '900' },
  scroll: { flex: 1 },
  content: { padding: 24 },
  searchContainer: {
    width: 333,           // MISTAKE: 333px is not a design token
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 11,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: { fontSize: 14, color: '#1e293b', flex: 1 },
  tagScroll: { marginBottom: 28, marginHorizontal: -24, paddingHorizontal: 24 },
  filterTag: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 8,
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0',
  },
  filterTagActive: { backgroundColor: '#0f172a', borderColor: '#0f172a' },
  filterText: { fontSize: 13, fontWeight: '600', color: '#64748b' },
  filterTextActive: { color: '#fff' },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  sectionSub: { fontSize: 12, color: '#94a3b8', fontWeight: '500', marginTop: 2, marginBottom: 16 },
  splitParent: { marginBottom: 8 },
  cardIsolationWrapper: { marginBottom: 12 }, // MISTAKE: isolation wrapper hides sibling relationship
  highlightCard: {
    backgroundColor: '#fff', padding: 16, borderRadius: 20, borderWidth: 1,
    borderColor: '#e2e8f0', flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 1,
  },
  highlightLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  highlightIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  highlightEmoji: { fontSize: 20 },
  highlightTitle: { fontSize: 15, fontWeight: '700', color: '#1e293b' },
  highlightSub: { fontSize: 11, color: '#94a3b8', marginTop: 2 },
  highlightBadge: { backgroundColor: '#f59e0b', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  highlightBadgeText: { color: '#fff', fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
  categoryBlock: { marginBottom: 28 },
  categoryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  categoryLabel: { fontSize: 14, fontWeight: '800', color: '#0f172a' },
  categoryCount: { fontSize: 11, color: '#94a3b8', fontWeight: '600' },
  subScroll: { marginHorizontal: -24, paddingHorizontal: 24 },
  subCard: {
    width: 160, backgroundColor: '#fff', borderRadius: 20, padding: 16,
    marginRight: 12, borderWidth: 1, borderColor: '#f1f5f9',
    shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 6, elevation: 1,
  },
  subCardEmoji: { fontSize: 24, marginBottom: 8 },
  subCardTitle: { fontSize: 14, fontWeight: '700', color: '#1e293b' },
  subCardDesc: { fontSize: 10, color: '#94a3b8', marginTop: 2, marginBottom: 8 },
  tagRow: { flexDirection: 'row', gap: 4 },
  tag: { backgroundColor: '#f1f5f9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  tagText: { fontSize: 9, color: '#64748b', fontWeight: '700' },
});
