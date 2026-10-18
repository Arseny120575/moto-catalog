import React from 'react';
import {
  SafeAreaView, Text, TextInput, FlatList, Pressable,
  StyleSheet, ActivityIndicator
} from 'react-native';
import { TopicCard } from '../components/TopicCard';
import { FilterButtons } from '../components/FilterButtons';
import { useCatalog } from '../hooks/useCatalog';

export default function CatalogScreen({ navigation }: any) {
  const {
    search, setSearch, filter, setFilter, selected, toggle,
    list, resetAll, loading, error, useDemo, enableDemo,
  } = useCatalog();

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Загрузка...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.demoBtn} onPress={enableDemo}>
          <Text style={styles.demoBtnText}>Включить демо-данные</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🏍️ MotoGuide</Text>

      {useDemo && <Text style={styles.demoLabel}>ДЕМО-ДАННЫЕ</Text>}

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

      {list.length === 0 ? (
        <Text style={styles.empty}>Ничего не найдено</Text>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TopicCard
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl}
              onPress={() => {
                // Передаем все нужные данные для карточки
                navigation.navigate('Topic', {
                  title: item.title,
                  description: item.description,
                  imageUrl: item.imageUrl,
                  brand: item.authorId // В наших данных authorId хранит марку (Yamaha, BMW и т.д.)
                });
              }}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  header: { fontSize: 24, fontWeight: 'bold', padding: 16, paddingTop: 40, backgroundColor: '#fff' },
  input: { backgroundColor: '#fff', margin: 16, padding: 12, borderRadius: 8 },
  counter: { paddingHorizontal: 16, paddingBottom: 8, fontWeight: 'bold' },
  loadingText: { marginTop: 12, fontSize: 16, color: '#555' },
  errorText: { fontSize: 16, color: 'red', marginBottom: 16, textAlign: 'center' },
  demoBtn: { padding: 12, backgroundColor: '#4CAF50', borderRadius: 8 },
  demoBtnText: { color: '#fff', fontWeight: 'bold' },
  demoLabel: { backgroundColor: '#FFF0F7', padding: 8, textAlign: 'center', fontWeight: 'bold' },
  empty: { textAlign: 'center', padding: 32, color: '#888', fontSize: 16 },
});