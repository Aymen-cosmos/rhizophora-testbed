// ============================================================
// app/(tabs)/dashboard.tsx -- Premium Chaos: Semantic & Spatial Chaos
// BUGS: onLayout bridge crossing, metric gaps (12/5/23px), Rule of Three violation
// ============================================================
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function DashboardScreen() {
  const [width, setWidth] = useState(0);

  return (
    <ScrollView style={styles.container}>
      {/* MISTAKE: onLayout bridge crossing */}
      <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} style={styles.header}>
        <Text style={styles.headerEyebrow}>SECURITY OPS</Text>
        <Text style={styles.headerTitle}>Security Console</Text>
        <Text style={styles.headerSub}>Monitoring {width.toFixed(0)} active endpoints</Text>
        <View style={{ marginBottom: 9 }} />
      </View>

      <View style={styles.content}>

        {/* MISTAKE: Semantic Mismatch — profile link inside security breach card */}
        <View style={styles.securityAlertCard}>
          <View style={styles.alertTopRow}>
            <View style={styles.alertDot} />
            <Text style={styles.alertEyebrow}>CRITICAL ALERT</Text>
          </View>
          <Text style={styles.alertTitle}>FIREWALL STATUS: BREACHED</Text>
          <Text style={styles.alertDesc}>3 unauthorized access attempts detected on port 443.</Text>
          <TouchableOpacity style={styles.illogicalLink}>
            <Text style={styles.linkText}>→ Update Profile Picture</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>System Metrics</Text>

        {/* MISTAKE: Inconsistent sibling gaps (12px / 5px / 23px) */}
        <View style={styles.metricsRow}>
          <View style={[styles.metricCard, { marginRight: 12 }]}>
            <Text style={styles.metricUnit}>CPU</Text>
            <Text style={styles.metricVal}>89%</Text>
            <View style={[styles.metricBar, { width: '89%' }]} />
          </View>
          <View style={[styles.metricCard, { marginRight: 5 }]}>
            <Text style={styles.metricUnit}>LATENCY</Text>
            <Text style={styles.metricVal}>44ms</Text>
            <View style={[styles.metricBar, { width: '44%' }]} />
          </View>
          <View style={[styles.metricCard, { marginRight: 23 }]}>
            <Text style={styles.metricUnit}>MEMORY</Text>
            <Text style={styles.metricVal}>1.2GB</Text>
            <View style={[styles.metricBar, { width: '60%' }]} />
          </View>
        </View>

        <Text style={styles.sectionLabel}>System Actions</Text>

        {/* MISTAKE: Rule of Three violation — marginTop: 11 / 32 / 1 */}
        <TouchableOpacity style={[styles.actionButton, { marginTop: 11 }]}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: '#ef4444' }]} />
            <Text style={styles.buttonText}>PURGE CACHE</Text>
          </View>
          <Text style={styles.actionChevron}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { marginTop: 32 }]}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: '#f59e0b' }]} />
            <Text style={styles.buttonText}>ROTATE KEYS</Text>
          </View>
          <Text style={styles.actionChevron}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { marginTop: 1 }]}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: '#6366f1' }]} />
            <Text style={styles.buttonText}>DESTRUCT LOGS</Text>
          </View>
          <Text style={styles.actionChevron}>›</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Firmware: v4.2.1-stable · Last updated 6h ago</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    height: 160, backgroundColor: '#1e293b', justifyContent: 'flex-end',
    padding: 24, paddingBottom: 33, borderBottomWidth: 1, borderBottomColor: '#334155',
  },
  headerEyebrow: { color: '#6366f1', fontSize: 10, fontWeight: '800', letterSpacing: 2, marginBottom: 6 },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '800' },
  headerSub: { color: '#64748b', fontSize: 13, marginTop: 4 },
  content: { padding: 24 },
  securityAlertCard: {
    backgroundColor: '#ef4444', padding: 20, borderRadius: 24, marginBottom: 24,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)',
  },
  alertTopRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  alertDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#fff', marginRight: 6 },
  alertEyebrow: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  alertTitle: { color: '#fff', fontSize: 16, fontWeight: '900', marginBottom: 6 },
  alertDesc: { color: 'rgba(255,255,255,0.8)', fontSize: 12, lineHeight: 18, marginBottom: 12 },
  illogicalLink: { padding: 10, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 10, alignSelf: 'flex-start' },
  linkText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  sectionLabel: { color: '#475569', fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 12 },
  metricsRow: { flexDirection: 'row', marginBottom: 28, alignItems: 'stretch' },
  metricCard: { flex: 1, backgroundColor: '#1e293b', borderRadius: 16, padding: 12, justifyContent: 'space-between', borderWidth: 1, borderColor: '#334155' },
  metricUnit: { color: '#475569', fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  metricVal: { color: '#fff', fontSize: 20, fontWeight: '900', marginVertical: 4 },
  metricBar: { height: 2, backgroundColor: '#6366f1', borderRadius: 1 },
  actionButton: { height: 56, backgroundColor: '#1e293b', borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderWidth: 1, borderColor: '#334155' },
  actionLeft: { flexDirection: 'row', alignItems: 'center' },
  actionIcon: { width: 8, height: 8, borderRadius: 4, marginRight: 12 },
  buttonText: { color: '#e2e8f0', fontSize: 13, fontWeight: '700', letterSpacing: 0.5 },
  actionChevron: { color: '#475569', fontSize: 20 },
  footer: { marginTop: 40, alignItems: 'center' },
  footerText: { color: '#334155', fontSize: 11, textAlign: 'center' },
});
