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
    <View style={styles.row}>
      {BRANDS.map((brand) => (
        <Pressable
          key={brand}
          style={[styles.btn, filter === brand && styles.btnOn]}
          onPress={() => onFilterChange(brand)}
        >
          <Text>{brand}</Text>
        </Pressable>
      ))}

      <Pressable style={styles.btn} onPress={() => onReset()}>
        <Text>Сброс</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    flexWrap: 'wrap',
    gap: 8,
  },
  btn: {
    padding: 8,
    backgroundColor: '#ddd',
    borderRadius: 8,
  },
  btnOn: {
    backgroundColor: '#4CAF50',
  },
});