import React from 'react';
import { SafeAreaView, View, Text, TextInput, FlatList, Pressable, StyleSheet } from 'react-native';
import { TopicCard } from './src/components/TopicCard';
import { useCatalog } from './src/hooks/useCatalog';

export default function App() {
  const { search, setSearch, filter, setFilter, selected, toggle, list } = useCatalog();
  return (
    <SafeAreaView style={s.container}>
      <Text style={s.header}>🏍️ MotoGuide</Text>

      <TextInput
        style={s.input}
        placeholder="Поиск..."
        value={search}
        onChangeText={setSearch}
      />

      <View style={s.row}>
        <Pressable
          style={[s.btn, filter === 'Yamaha' && s.btnOn]}
          onPress={() => setFilter('Yamaha')}
        >
          <Text>Yamaha</Text>
        </Pressable>

        <Pressable
          style={[s.btn, filter === 'BMW' && s.btnOn]}
          onPress={() => setFilter('BMW')}
        >
          <Text>BMW</Text>
        </Pressable>

        <Pressable
           style={[s.btn, filter === 'Honda' && s.btnOn]}
           onPress={() => setFilter('Honda')}
        >
          <Text>Honda</Text>
        </Pressable>

        <Pressable
           style={[s.btn, filter === 'Kawasaki' && s.btnOn]}
           onPress={() => setFilter('Kawasaki')}
        >
          <Text>Kawasaki</Text>
        </Pressable>

        <Pressable style={s.btn} onPress={() => setFilter('')}>
          <Text>Сброс</Text>
        </Pressable>
      </View>

      <Text style={s.counter}>Выбрано (задел под гараж): {selected.length}</Text>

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

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { fontSize: 24, fontWeight: 'bold', padding: 16, paddingTop: 40, backgroundColor: '#fff' },
  input: { backgroundColor: '#fff', margin: 16, padding: 12, borderRadius: 8 },
  row: { flexDirection: 'row', paddingHorizontal: 16 },
  btn: { padding: 8, backgroundColor: '#ddd', borderRadius: 8, marginRight: 8 },
  btnOn: { backgroundColor: '#4CAF50' },
  counter: { padding: 16, fontWeight: 'bold' },
});