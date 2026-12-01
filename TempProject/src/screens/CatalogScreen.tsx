import React, { useState, useMemo } from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList, TouchableOpacity, View, ActivityIndicator, TextInput } from 'react-native';
import { useGetTopicsQuery } from '../features/posts/api/catalogApi';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleFavorite } from '../features/favorites/model/favoriteCommand';
import { selectIsFavorite } from '../features/favorites/model/selectors';
import { favoriteDemoService } from '../features/favorites/api/favoriteDemoService';

export default function CatalogScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const dispatch = useAppDispatch();
  const { data: topics = [], isLoading, isError, refetch } = useGetTopicsQuery();

  const filteredTopics = useMemo(() => {
    if (!search) return topics;
    return topics.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
  }, [topics, search]);

  if (isLoading) return <SafeAreaView style={styles.container}><ActivityIndicator size="large" color="#0000ff" /></SafeAreaView>;

  if (isError) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Не удалось загрузить каталог</Text>
        <TouchableOpacity onPress={() => refetch()} style={styles.button}>
          <Text style={styles.buttonText}>Повторить</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <TextInput style={styles.input} placeholder="Поиск..." value={search} onChangeText={setSearch} />
      <FlatList
        data={filteredTopics}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isFav = useAppSelector((state) => selectIsFavorite(state, item.id));
          
          return (
            <View style={styles.card}>
              <TouchableOpacity onPress={() => navigation.navigate('Topic', { topic: item })} style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.desc}>{item.description}</Text>
              </TouchableOpacity>
              
              <View style={{ alignItems: 'center' }}>
                <TouchableOpacity onPress={() => dispatch(toggleFavorite(item.id))} style={styles.favButton}>
                  <Text style={{ fontSize: 24 }}>{isFav ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => favoriteDemoService.failNext(item.id)}>
                  <Text style={{ fontSize: 10, color: 'gray' }}>failNext</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={() => <Text style={styles.empty}>Ничего не найдено</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 16, borderRadius: 8 },
  card: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderColor: '#eee', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: 'bold' },
  desc: { fontSize: 14, color: '#666' },
  favButton: { padding: 8 },
  error: { color: 'red', textAlign: 'center', marginBottom: 16 },
  button: { backgroundColor: 'blue', padding: 10, borderRadius: 8, alignSelf: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 20, color: '#888' },
});