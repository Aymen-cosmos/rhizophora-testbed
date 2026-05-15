// ============================================================
// ProductGridScreen.tsx -- Rhizophora Testbed Screen
//
// Embedded mistakes (Rhizophora-detectable):
//   1. Dimension Inconsistency -- Majority cards at 200, outlier at 180 (LITERAL SIBLINGS).
//   2. Margin Stacking -- Children use marginRight: 13 instead of parent gap.
//   3. Token Pollution -- padding: 9 (non-token).
//   4. Section Merge Opportunity -- Unary CategoryHeader adjacent to CategoryGrid.
//   5. Opaque Dimensions -- width: '50%' inside flexWrap.
// ============================================================

import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

const ProductGridScreen = () => {
  return (
    <ScrollView style={styles.container}>
      {/* MISTAKE 4: Unary Section (Header) + Semantic Prefix 'Category' */}
      <View style={styles.categoryHeader}>
        <Text style={styles.headerText}>Electronics</Text>
      </View>

      {/* MISTAKE 2: Missing gap. MISTAKE 5: flexWrap + Opaque width */}
      <View style={styles.categoryGrid}>
        
        {/* Card 1: Majority Height (200) */}
        <TouchableOpacity style={[styles.productCard, { height: 200, width: '50%' }]}>
          <Text>Standard Drone</Text>
        </TouchableOpacity>

        {/* Card 2: Majority Height (200) */}
        <TouchableOpacity style={[styles.productCard, { height: 200, width: '50%' }]}>
          <Text>Quantum Watch</Text>
        </TouchableOpacity>

        {/* Card 3: OUTLIER Height (180) - This should trigger Dimension Inconsistency */}
        <TouchableOpacity style={[styles.productCard, { height: 180, width: '50%' }]}>
          <Text>Budget Drone</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  categoryHeader: {
    padding: 9, // MISTAKE 3: Token Pollution (9)
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // MISTAKE 2: Missing gap
  },
  productCard: {
    marginRight: 13, // MISTAKE 2: Margin Stacking + MISTAKE 3: Token Pollution (13)
    backgroundColor: '#eee',
    marginBottom: 16,
  },
});

export default ProductGridScreen;
