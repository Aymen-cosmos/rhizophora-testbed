// ============================================================
// app/(tabs)/explore.tsx -- Premium-Styled "Broken" Carousel
// ============================================================
import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

const SECTIONS = [
  { id: '1', title: 'New Hardware', items: ['Neural Link', 'Drone Pro'] },
  { id: '2', title: 'Beta Access', items: ['Sky Mesh', 'Cloud Core'] },
];

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      {/* MISTAKE 2: Absolute Overlap (Skip button covers title area) */}
      <TouchableOpacity style={styles.skipButton}>
        <Text style={styles.skipText}>SKIP TOUR</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingTop: 80 }}>
        <Text style={styles.title}>Feature Exploration</Text>

        {/* MISTAKE 1: Nested Lists (Map inside Map) */}
        {SECTIONS.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {section.items.map((item) => (
                <View 
                  key={item} 
                  style={[styles.card, { backgroundColor: '#1e293b' }]}
                >
                  <Text style={styles.cardText}>{item}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  skipButton: {
    position: 'absolute',
    top: 70,
    right: 20,
    zIndex: 99,
    backgroundColor: '#000',
    padding: 11, // MISTAKE 3: Token Pollution (11)
    borderRadius: 30,
  },
  skipText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  scroll: { flex: 1, padding: 20 },
  title: { fontSize: 32, fontWeight: '900', color: '#0f172a', marginBottom: 24, letterSpacing: -1 },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: '#64748b', textTransform: 'uppercase', marginBottom: 16, letterSpacing: 1 },
  card: { 
    width: 333, // MISTAKE 3: Token Pollution (333)
    height: 160, 
    borderRadius: 24, 
    marginRight: 16, 
    justifyContent: 'center', 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  cardText: { color: '#fff', fontSize: 20, fontWeight: '700' }
});
