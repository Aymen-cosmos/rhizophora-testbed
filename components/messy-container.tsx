import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const MessyContainer = ({ children, title }: { children: React.ReactNode, title: string }) => {
  return (
    <View style={{
      paddingTop: 19,
      paddingLeft: 23,
      paddingRight: 11,
      backgroundColor: '#FFF4E5',
      borderRadius: 14,
      marginTop: 27,
      marginBottom: 3
    }}>
      <Text style={{
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 14,
        color: '#D35400'
      }}>{title}</Text>
      <View style={styles.inner}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inner: {
    padding: 7,
    backgroundColor: 'white',
    // ghost margin simulation
    margin: 5,
  }
});
