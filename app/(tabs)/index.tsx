import React from 'react';
import {
  ScrollView,
  FlatList,
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', name: 'Electronics', icon: 'cpu' },
  { id: '2', name: 'Fashion', icon: 'tag' },
  { id: '3', name: 'Home', icon: 'house' },
  { id: '4', name: 'Beauty', icon: 'sparkles' },
  { id: '5', name: 'Sports', icon: 'figure.run' },
];

const ITEMS = [
  { id: '1', name: 'Hyper-Light Drone', price: '$899', image: 'https://picsum.photos/400/300?random=1' },
  { id: '2', name: 'Quantum Watch', price: '$1,249', image: 'https://picsum.photos/400/300?random=2' },
  { id: '3', name: 'Neural Link Gen 4', price: '$3,499', image: 'https://picsum.photos/400/300?random=3' },
];

export default function HomeFeed() {
  const { dark } = useTheme();
  const colorScheme = dark ? 'dark' : 'light';
  const theme = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      {/* Floating Header Overlay */}
      <View style={[styles.headerOverlay]}>
        <View style={[styles.searchBar, { backgroundColor: theme.background, borderColor: '#EEE', borderWidth: 1 }]}>
          <IconSymbol name="magnifyingglass" size={20} color={theme.icon} />
          <ThemedText style={styles.searchText}>Search marketplace...</ThemedText>
        </View>
        <View style={[styles.badgeContainer, { backgroundColor: theme.background }]}>
           <IconSymbol name="bell" size={24} color={theme.text} />
           <View style={styles.badge}>
              <ThemedText style={styles.badgeText}>3</ThemedText>
           </View>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Horizontal FlatList: Stories/Categories */}
        <View style={styles.categoryContainer}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Featured Categories</ThemedText>
          <FlatList
            horizontal
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.categoryCard}>
                <View style={[styles.iconCircle, { backgroundColor: theme.tint }]}>
                  <IconSymbol name={item.icon as any} size={24} color="#fff" />
                </View>
                <ThemedText style={styles.categoryName}>{item.name}</ThemedText>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Featured Card with Deep Nesting */}
        <View style={styles.featuredContainer}>
          <View style={[styles.featuredCard, { backgroundColor: theme.text }]}>
            <Image 
              source="https://picsum.photos/800/400?random=10" 
              style={styles.featuredImage} 
            />
            <View style={styles.featuredOverlay}>
              <View style={styles.featuredTag}>
                <ThemedText style={styles.featuredTagText}>LIMITED DROP</ThemedText>
              </View>
              <View style={styles.featuredTextContainer}>
                <ThemedText type="title" style={styles.featuredTitle}>Neon Genesis</ThemedText>
                <ThemedText style={styles.featuredSub}>Exclusive assets for the brave.</ThemedText>
                <TouchableOpacity style={[styles.claimButton, { backgroundColor: theme.background }]}>
                  <ThemedText style={styles.claimButtonText}>Claim Access</ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Dense Grid of Items */}
        <View style={styles.gridContainer}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Trending Products</ThemedText>
          <View style={styles.row}>
            {ITEMS.map((item) => (
              <Link key={item.id} href={`/details/${item.id}`} asChild>
                <TouchableOpacity style={[styles.itemCard, { backgroundColor: theme.background }]}>
                  <Image source={item.image} style={styles.itemImage} />
                  <View style={styles.itemInfo}>
                    <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                    <View style={styles.priceRow}>
                      <ThemedText style={[styles.itemPrice, { color: theme.tint }]}>{item.price}</ThemedText>
                      <View style={styles.starBadge}>
                         <IconSymbol name="star.fill" size={10} color="#FFD700" />
                         <ThemedText style={styles.starText}>4.9</ThemedText>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        </View>

        {/* Dummy spacer for ScrollView with inline style */}
        <View style={{ height: 100, backgroundColor: 'transparent', marginVertical: 13 }} />
      </ScrollView>

      {/* Absolute FAB with inline style override */}
      <TouchableOpacity 
        style={[styles.fab, { backgroundColor: theme.text, borderBottomWidth: 3, borderBottomColor: theme.icon }]}
      >
        <IconSymbol name="plus" size={32} color={theme.background} />
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerOverlay: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchBar: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginRight: 15,
    // intentional hardcoded shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchText: {
    marginLeft: 10,
    color: '#999',
    fontSize: 14,
  },
  badgeContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
  },
  badge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#FF3B30',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 110, // Offset for floating header
  },
  categoryContainer: {
    marginTop: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    marginLeft: 22, // Intentional non-standard margin
    marginBottom: 17, // Intentional non-standard margin
  },
  categoryList: {
    paddingLeft: 22,
  },
  categoryCard: {
    alignItems: 'center',
    marginRight: 24,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
  },
  featuredContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  featuredCard: {
    height: 220,
    borderRadius: 24,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    opacity: 0.7,
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 24,
    justifyContent: 'space-between',
  },
  featuredTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  featuredTagText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#000',
  },
  featuredTextContainer: {
    // deep nesting simulation
  },
  featuredTitle: {
    color: '#fff',
    marginBottom: 4,
  },
  featuredSub: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  claimButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  claimButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  gridContainer: {
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  itemCard: {
    width: (width - 60) / 2,
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EEE',
    // non-token shadows
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  itemImage: {
    width: '100%',
    height: 150,
  },
  itemInfo: {
    padding: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '800',
  },
  starBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  starText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 3,
    color: '#000',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
});
