import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [expanded, setExpanded] = useState(true);
  const { dark } = useTheme();
  const colorScheme = dark ? 'dark' : 'light';
  const theme = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      {/* Floating Back Button */}
      <TouchableOpacity 
        style={[styles.backButton, { backgroundColor: theme.background + 'EE' }]}
        onPress={() => router.back()}
      >
        <IconSymbol name="chevron.left" size={24} color={theme.text} />
      </TouchableOpacity>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.heroContainer}>
          <Image 
            source={`https://picsum.photos/800/800?random=${id}`} 
            style={styles.heroImage} 
          />
          <View style={styles.heroOverlay}>
             <View style={[styles.ratingBadge, { backgroundColor: theme.background + 'EE' }]}>
                <IconSymbol name="star.fill" size={12} color="#FFD700" />
                <ThemedText style={styles.ratingText}>4.9 (1.2k reviews)</ThemedText>
             </View>
          </View>
        </View>

        {/* Info Section */}
        <View style={[styles.infoContainer, { backgroundColor: theme.background }]}>
          <View style={styles.titleRow}>
            <ThemedText type="title" style={styles.title}>Model Identifier #{id}</ThemedText>
            <ThemedText type="subtitle" style={[styles.price, { color: theme.tint }]}>$2,499.00</ThemedText>
          </View>
          
          <ThemedText style={styles.description}>
            Professional grade hardware with integrated neural pathways and a quantum-stabilized core. Designed for high-performance computing and complex data modeling in decentralized environments.
          </ThemedText>

          {/* Accordion Section */}
          <View style={[styles.accordionContainer, { borderColor: theme.icon + '20' }]}>
            <TouchableOpacity 
              style={[styles.accordionHeader, { backgroundColor: theme.icon + '10' }]}
              onPress={() => setExpanded(!expanded)}
            >
              <ThemedText style={styles.accordionTitle}>Technical Specifications</ThemedText>
              <IconSymbol 
                name={expanded ? "chevron.up" : "chevron.down"} 
                size={20} 
                color={theme.icon} 
              />
            </TouchableOpacity>
            
            {expanded && (
              <View style={styles.accordionContent}>
                <View style={styles.specRow}>
                  <ThemedText style={styles.specLabel}>Material</ThemedText>
                  <ThemedText style={styles.specValue}>Obsidian-Polymer</ThemedText>
                </View>
                <View style={styles.specRow}>
                  <ThemedText style={styles.specLabel}>Net Weight</ThemedText>
                  <ThemedText style={styles.specValue}>450g</ThemedText>
                </View>
                <View style={styles.specRow}>
                  <ThemedText style={styles.specLabel}>Source Type</ThemedText>
                  <ThemedText style={styles.specValue}>Micro-Fission Cell</ThemedText>
                </View>
              </View>
            )}
          </View>

          {/* Grid of Related Items */}
          <View style={styles.relatedSection}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Recommended Hardware</ThemedText>
            <View style={styles.relatedGrid}>
              {[1, 2, 3, 4].map((item) => (
                <View key={item} style={styles.relatedCard}>
                  <Image 
                    source={`https://picsum.photos/200/200?random=${item + 20}`} 
                    style={styles.relatedImage} 
                  />
                  <ThemedText style={styles.relatedName}>Module {item}</ThemedText>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Sticky Footer */}
      <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.icon + '20' }]}>
        <TouchableOpacity style={[styles.wishlistBtn, { backgroundColor: theme.icon + '10' }]}>
          <IconSymbol name="heart" size={24} color={theme.text} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.buyBtn, { backgroundColor: theme.text }]}>
          <ThemedText style={[styles.buyBtnText, { color: theme.background }]}>Add to Inventory</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroContainer: {
    width: width,
    height: width, // Square hero
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: 20,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 5,
  },
  infoContainer: {
    padding: 24,
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    flex: 1,
    marginRight: 10,
  },
  price: {
    fontWeight: '800',
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 30,
  },
  accordionContainer: {
    borderWidth: 1,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 30,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18,
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  accordionContent: {
    padding: 18,
    gap: 12,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  specLabel: {
    color: '#999',
    fontSize: 14,
  },
  specValue: {
    fontWeight: '600',
    fontSize: 14,
  },
  relatedSection: {
    marginTop: 10,
  },
  sectionTitle: {
    marginBottom: 20,
  },
  relatedGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15, // standard gap
  },
  relatedCard: {
    width: (width - 63) / 2, // manual calculation to trigger warning?
    marginBottom: 15,
  },
  relatedImage: {
    width: '100%',
    height: 120,
    borderRadius: 16,
    marginBottom: 8,
  },
  relatedName: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingTop: 15,
    borderTopWidth: 1,
    gap: 15,
  },
  wishlistBtn: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtn: {
    flex: 1,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyBtnText: {
    fontSize: 16,
    fontWeight: '800',
  },
});
