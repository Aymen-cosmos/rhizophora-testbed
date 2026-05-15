// ============================================================
// app/(tabs)/explore.tsx -- The Illusion of Siblinghood
// ============================================================
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discovery</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.content}>
          <View style={styles.searchContainer}>
            <TextInput 
              placeholder="Search components..." 
              placeholderTextColor="#94a3b8"
              style={styles.searchInput}
            />
          </View>

          <Text style={styles.sectionTitle}>Discovery Highlights</Text>

          {/* MISTAKE: Illusion of Siblinghood (Split Containers) */}
          {/* These two cards look like a list, but they are architecturally disconnected */}
          <View style={styles.splitParent}>
            <View style={styles.cardIsolationWrapper}>
              <TouchableOpacity style={styles.highlightCard}>
                <Text style={styles.highlightTitle}>Thermal Scanner v4</Text>
                <Text style={styles.highlightSub}>Priority Hardware</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.cardIsolationWrapper}>
              <TouchableOpacity style={styles.highlightCard}>
                <Text style={styles.highlightTitle}>Lidar Array Pro</Text>
                <Text style={styles.highlightSub}>Priority Hardware</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 32 }]}>Deep Categories</Text>

          {/* MISTAKE: Triple Nested Lists (Map in Map in Map) */}
          {[{ id: 'c1', name: 'Imaging' }].map((cat) => (
            <View key={cat.id} style={styles.categoryBlock}>
              <Text style={styles.categoryLabel}>{cat.name}</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subScroll}>
                {[1, 2, 3].map((i) => (
                  <View key={i} style={styles.subCard}>
                    <Text style={styles.subCardTitle}>Module {i}</Text>
                    <View style={styles.tagRow}>
                      {['v1', 'beta'].map((tag) => (
                        <View key={tag} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>
                      ))}
                    </View>
                  </View>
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
    paddingTop: 41,
    paddingBottom: 19,
    paddingHorizontal: 24,
    backgroundColor: '#0f172a', 
    justifyContent: 'flex-end', 
  },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '900' },
  scroll: { flex: 1 },
  content: { padding: 24 },
  searchContainer: {
    width: 333,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 11,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#e2e8f0'
  },
  searchInput: { fontSize: 14, color: '#1e293b' },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: '#0f172a', marginBottom: 16 },
  splitParent: { marginBottom: 24 },
  cardIsolationWrapper: { 
    // This wrapper is unnecessary and hides the sibling relationship
    marginBottom: 16 
  },
  highlightCard: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  highlightTitle: { fontSize: 18, fontWeight: '800', color: '#1e293b' },
  highlightSub: { fontSize: 12, color: '#64748b', marginTop: 4 },
  categoryBlock: { marginBottom: 32 },
  categoryLabel: { fontSize: 14, fontWeight: '800', color: '#64748b', textTransform: 'uppercase', marginBottom: 16 },
  subScroll: { marginLeft: -24, paddingLeft: 24 },
  subCard: { 
    width: 200, 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 16, 
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9'
  },
  subCardTitle: { fontSize: 16, fontWeight: '700', color: '#1e293b' },
  tagRow: { flexDirection: 'row', gap: 6, marginTop: 12 },
  tag: { backgroundColor: '#f1f5f9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  tagText: { fontSize: 10, color: '#64748b', fontWeight: '600' }
});
