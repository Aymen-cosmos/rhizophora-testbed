// ============================================================
// app/(tabs)/dashboard.tsx -- Semantic & Spatial Chaos
// ============================================================
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function DashboardScreen() {
  const [width, setWidth] = useState(0);

  return (
    <ScrollView style={styles.container}>
      <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} style={styles.header}>
        <Text style={styles.headerTitle}>Security Console</Text>
        <Text style={styles.headerSub}>Monitoring {width.toFixed(0)} units</Text>
        <View style={{ marginBottom: 9 }} />
      </View>

      <View style={styles.content}>
        {/* MISTAKE: Semantic Mismatch (Avatar settings inside a Security Alert card) */}
        <View style={styles.securityAlertCard}>
          <Text style={styles.alertTitle}>FIREWALL STATUS: BREACHED</Text>
          <TouchableOpacity style={styles.illogicalLink}>
            <Text style={styles.linkText}>→ Update Profile Picture</Text>
          </TouchableOpacity>
        </View>

        {/* MISTAKE: Inconsistent Sibling Gaps (12, 5, 23) */}
        <View style={styles.metricsRow}>
          <View style={[styles.metricCard, { marginRight: 12 }]}><Text style={styles.metricVal}>89%</Text></View>
          <View style={[styles.metricCard, { marginRight: 5 }]}><Text style={styles.metricVal}>44ms</Text></View>
          <View style={[styles.metricCard, { marginRight: 23 }]}><Text style={styles.metricVal}>1.2GB</Text></View>
        </View>

        <Text style={styles.sectionLabel}>System Actions</Text>
        
        {/* MISTAKE: Rule of Three Violation (Ungrouped consecutive buttons) */}
        {/* These should be in a shared View container with a gap */}
        <TouchableOpacity style={[styles.actionButton, { marginTop: 11 }]}>
          <Text style={styles.buttonText}>PURGE CACHE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { marginTop: 32 }]}>
          <Text style={styles.buttonText}>ROTATE KEYS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { marginTop: 1 }]}>
          <Text style={styles.buttonText}>DESTRUCT LOGS</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Firmware: v4.2.1-stable</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { 
    height: 160, 
    backgroundColor: '#1e293b', 
    justifyContent: 'flex-end', 
    padding: 24,
    paddingBottom: 33,
    borderBottomWidth: 1,
    borderBottomColor: '#334155'
  },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '800' },
  headerSub: { color: '#64748b', fontSize: 14, marginTop: 4 },
  content: { padding: 24 },
  securityAlertCard: { 
    backgroundColor: '#ef4444', 
    padding: 20, 
    borderRadius: 24, 
    marginBottom: 24,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)'
  },
  alertTitle: { color: '#fff', fontSize: 16, fontWeight: '900' },
  illogicalLink: { marginTop: 12, padding: 8, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 8 },
  linkText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  metricsRow: { flexDirection: 'row', marginBottom: 32, alignItems: 'flex-end' },
  metricCard: { flex: 1, backgroundColor: '#1e293b', height: 100, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 2, borderBottomColor: '#6366f1' },
  metricVal: { color: '#fff', fontSize: 20, fontWeight: '800' },
  sectionLabel: { color: '#64748b', fontSize: 12, fontWeight: '800', textTransform: 'uppercase', marginBottom: 16 },
  actionButton: {
    height: 56,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#334155'
  },
  buttonText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  footer: { marginTop: 40, padding: 20 },
  footerText: { color: '#475569', fontSize: 10, textAlign: 'center' }
});
