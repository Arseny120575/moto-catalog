import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const BRANDS = ['Yamaha', 'BMW', 'Honda', 'Kawasaki'];

interface Props {
  filter: string;
  onFilterChange: (brand: string) => void;
  onReset: () => void;
}

export function FilterButtons({ filter, onFilterChange, onReset }: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.btn, filter === '' && styles.btnOn]}
        onPress={onReset}
      >
        <Text style={[styles.btnText, filter === '' && styles.btnTextOn]}>Все</Text>
      </Pressable>

      {BRANDS.map((brand) => (
        <Pressable
          key={brand}
          style={[styles.btn, filter === brand && styles.btnOn]}
          onPress={() => onFilterChange(brand)}
        >
          <Text style={[styles.btnText, filter === brand && styles.btnTextOn]}>
            {brand}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 6,
  },
  btn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  btnOn: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  btnText: {
    fontSize: 14.5,
    color: '#333',
    fontWeight: '500',
  },
  btnTextOn: {
    color: '#fff',
  },
});