// ============================================================
// ProfileScreen.tsx -- Rhizophora Testbed Screen
//
// Embedded mistakes (Rhizophora-detectable):
//   1. Bridge Crossing -- useState inside onLayout callback.
//   2. Render Trap -- Inline function prop on Memoized component.
//   3. Proportional Incoherence -- fontSize: 10 in height: 120 container.
//   4. Ghost Margin -- Last item marginBottom + parent paddingBottom.
// ============================================================

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const MemoizedCard = React.memo(({ onPress }: { onPress: () => void }) => (
  <View style={styles.card}>
    <TouchableOpacity onPress={onPress}>
      <Text>User Profile Card</Text>
    </TouchableOpacity>
  </View>
));

const ProfileScreen = () => {
  const [layoutWidth, setLayoutWidth] = useState(0);

  return (
    <View style={styles.container}>
      {/* MISTAKE 1: Bridge Crossing (State update in Layout) */}
      <View 
        onLayout={(e) => {
          const { width } = e.nativeEvent.layout;
          setLayoutWidth(width); 
        }}
        style={styles.header}
      >
        <Text>Width: {layoutWidth}</Text>
      </View>

      {/* MISTAKE 2: Render Trap (Inline function on Memo) */}
      <MemoizedCard onPress={() => console.log('Pressed!')} />

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Username</Text>
          <View style={styles.input} />
        </View>

        {/* MISTAKE 4: Ghost Margin (marginBottom 16 + parent paddingBottom 32) */}
        <View style={[styles.field, { marginBottom: 16 }]}>
          <Text style={styles.label}>Bio</Text>
          <View style={styles.input} />
        </View>
      </View>

      {/* MISTAKE 3: Proportional Incoherence (Text 10px in 120px Button) */}
      <TouchableOpacity style={styles.massiveButton}>
        <Text style={styles.tinyText}>DELETE ACCOUNT</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingBottom: 32 },
  header: { height: 100, backgroundColor: '#eee' },
  card: { padding: 16, backgroundColor: '#fff', borderBottomWidth: 1 },
  form: { padding: 24 },
  field: { marginBottom: 12 },
  label: { fontSize: 12, color: '#666' },
  input: { height: 40, backgroundColor: '#f0f0f0', borderRadius: 8 },
  massiveButton: {
    height: 120,
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 24,
  },
  tinyText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
  }
});

export default ProfileScreen;
