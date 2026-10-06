import React from 'react';
import { SafeAreaView, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { TopicCard } from './src/components/TopicCard';
import { FilterButtons } from './src/components/FilterButtons';
import { useCatalog } from './src/hooks/useCatalog';

export default function App() {
  const { search, setSearch, filter, setFilter, selected, toggle, list, resetAll } = useCatalog();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🏍️ MotoGuide</Text>

      <TextInput
        style={styles.input}
        placeholder="Поиск..."
        value={search}
        onChangeText={setSearch}
      />

      <FilterButtons
        filter={filter}
        onFilterChange={setFilter}
        onReset={resetAll}
      />

      <Text style={styles.counter}>Выбрано: {selected.length}</Text>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TopicCard
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
            onPress={() => {
              alert('Нажат: ' + item.title);
              toggle(item.id);
            }}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 16,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  input: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 12,
    borderRadius: 8,
  },
  counter: {
    padding: 16,
    fontWeight: 'bold',
  },
});