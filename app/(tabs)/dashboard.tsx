import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const STATS = [
  { label: 'Total Revenue', value: '$45,290', change: '+12.5%', icon: 'dollarsign.circle' },
  { label: 'Active Users', value: '1,204', change: '-2.1%', icon: 'person.2' },
  { label: 'System Uptime', value: '99.4%', change: '+0.5%', icon: 'waveform.path.ecg' },
  { label: 'Safety Score', value: 'Level 4', change: 'Stable', icon: 'shield.checkered' },
];

export default function DashboardScreen() {
  const { dark } = useTheme();
  const colorScheme = dark ? 'dark' : 'light';
  const theme = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      {/* Sticky Dashboard Header */}
      <View style={[styles.header, { borderBottomColor: theme.icon + '20' }]}>
        <ThemedText type="title" style={styles.headerTitle}>Analytics</ThemedText>
        <TouchableOpacity style={[styles.profileBtn, { backgroundColor: theme.icon + '10' }]}>
          <View style={styles.profileIndicator} />
          <IconSymbol name="person.crop.circle" size={28} color={theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Horizontal Mini Cards */}
        <View style={styles.statGrid}>
          {STATS.map((stat, idx) => (
            /* @ts-ignore */
            <React.Fragment key={`stat-${idx}`}>
              <View 
                style={[styles.statCard, { backgroundColor: theme.background, borderColor: theme.icon + '30' } as any]}
              >
                <View style={styles.statHeader}>
                  <View style={[styles.iconBox, { backgroundColor: theme.tint + '10' }]}>
                    <IconSymbol name={stat.icon as any} size={20} color={theme.tint} />
                  </View>
                  <ThemedText style={styles.changeText}>{stat.change}</ThemedText>
                </View>
                <ThemedText type="subtitle" style={styles.statValue}>{stat.value}</ThemedText>
                <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
              </View>
            </React.Fragment>
          ))}
        </View>

        {/* Large Data Section with Complex Nesting */}
        <View style={styles.dataSection}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Performance Delta</ThemedText>
            <View style={styles.tagRow}>
              <View style={[styles.tag, { backgroundColor: theme.text }]}><ThemedText style={[styles.tagText, { color: theme.background }]}>LIVE</ThemedText></View>
              <View style={[styles.tag, { backgroundColor: theme.tint + '20' }]}><ThemedText style={[styles.tagText, { color: theme.tint }]}>SYNCED</ThemedText></View>
            </View>
          </View>

          <View style={[styles.chartMock, { backgroundColor: theme.icon + '10' }]}>
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              /* @ts-ignore */
              <React.Fragment key={`bar-${i}`}>
                <View 
                  style={[styles.chartBar, { height: Math.random() * 80 + 20, backgroundColor: theme.tint } as any]} 
                />
              </React.Fragment>
            ))}
          </View>

          <View style={styles.nestedMetrics}>
            <View style={styles.metricRow}>
              <View style={[styles.metricBox, { backgroundColor: theme.icon + '10' }]}>
                <ThemedText style={styles.metricLabel}>Daily Uptime</ThemedText>
                <ThemedText style={styles.metricValue}>99.99%</ThemedText>
              </View>
              <View style={[styles.metricBox, { backgroundColor: theme.icon + '10' }]}>
                <ThemedText style={styles.metricLabel}>Peak Latency</ThemedText>
                <ThemedText style={styles.metricValue}>14ms</ThemedText>
              </View>
            </View>
            
            {/* Intentional deep nesting */}
            <View style={[styles.deepContainer, { backgroundColor: theme.text }]}>
              <View style={[styles.deepInner, { backgroundColor: theme.text + 'CC' }]}>
                <View style={styles.deepDeepInner}>
                  <ThemedText style={[styles.deepText, { color: theme.background }]}>Security Protocol: Active</ThemedText>
                  <View style={styles.progressBar}>
                    <View style={[styles.progressFill, { backgroundColor: theme.tint }]} />
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Dense Action Buttons */}
        <View style={styles.actionGrid}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Quick Actions</ThemedText>
          <View style={styles.btnRow}>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.icon + '10', borderRadius: 12, paddingVertical: 10 }]}><IconSymbol name="arrow.up.circle" size={24} color={theme.text} /><ThemedText style={styles.btnText}>Deposit</ThemedText></TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.icon + '10', borderRadius: 12, paddingVertical: 10 }]}><IconSymbol name="arrow.down.circle" size={24} color={theme.text} /><ThemedText style={styles.btnText}>Withdraw</ThemedText></TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.icon + '10', borderRadius: 12, paddingVertical: 10 }]}><IconSymbol name="arrow.left.arrow.right" size={24} color={theme.text} /><ThemedText style={styles.btnText}>Swap</ThemedText></TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.icon + '10', borderRadius: 12, paddingVertical: 10 }]}><IconSymbol name="ellipsis.circle" size={24} color={theme.text} /><ThemedText style={styles.btnText}>More</ThemedText></TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 100,
    paddingTop: 50,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontWeight: '900',
  },
  profileBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIndicator: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#34C759',
    zIndex: 1,
    borderWidth: 2,
    borderColor: '#fff',
  },
  content: {
    flex: 1,
  },
  statGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 18, // non-standard
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - 50) / 2,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14, // magic number
    borderWidth: 1,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  changeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#34C759',
  },
  statValue: {
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  dataSection: {
    paddingHorizontal: 24,
    marginTop: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 9,
    fontWeight: '900',
  },
  chartMock: {
    height: 120,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 15,
    marginBottom: 25,
  },
  chartBar: {
    width: 12,
    borderRadius: 6,
  },
  nestedMetrics: {
    gap: 15,
  },
  metricRow: {
    flexDirection: 'row',
    gap: 15,
  },
  metricBox: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
  },
  metricLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  deepContainer: {
    borderRadius: 20,
    padding: 2, // outer shell
  },
  deepInner: {
    borderRadius: 18,
    padding: 20,
  },
  deepDeepInner: {
    // deep nesting for Rhizophora test
  },
  deepText: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    width: '85%',
    height: '100%',
  },
  actionGrid: {
    marginTop: 40,
    paddingHorizontal: 24,
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  actionBtn: {
    alignItems: 'center',
    width: (width - 48) / 4,
  },
  btnText: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 8,
  },
});
