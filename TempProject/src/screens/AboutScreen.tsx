import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.text}>MotoGuide - справочник мотоциклов.</Text>
      <Text style={styles.text}>Источник: API Ninjas.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#f5f5f5' },
  text: { fontSize: 16, color: '#333', marginBottom: 8 },
});