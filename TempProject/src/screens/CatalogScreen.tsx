import React from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList, Pressable, View, ActivityIndicator, TextInput } from 'react-native';
import { useCatalog } from '../hooks/useCatalog';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleFavorite } from '../features/favorites/model/favoriteCommand';
import { selectIsFavorite } from '../features/favorites/model/selectors';
import { favoriteDemoService } from '../features/favorites/api/favoriteDemoService';
import { FilterButtons } from '../components/FilterButtons';
import { AnimatedHeart } from '../components/AnimatedHeart';
import { useFavoriteSound } from '../hooks/useFavoriteSound';

export default function CatalogScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { list, loading, error, search, setSearch, filter, setFilter } = useCatalog();
  const { playFavoriteSound } = useFavoriteSound();

  const ItemRow = ({ item }: any) => {
    const isFav = useAppSelector((state) => selectIsFavorite(state, item.id));

    const firstLetter = item.title ? item.title.charAt(0).toUpperCase() : '?';
    const colors = ['#FFB6C1', '#ADD8E6', '#90EE90', '#FFD700', '#DDA0DD'];
    const bgColor = colors[item.title ? item.title.length % colors.length : 0];

    return (
      <Pressable
        onPress={() => navigation.navigate('Topic', { topic: item })}
        style={styles.card}
      >
        <View style={[styles.imagePlaceholder, { backgroundColor: bgColor }]}>
          <Text style={styles.imageText}>{firstLetter}</Text>
        </View>

        <View style={styles.cardBottom}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </View>

          <View style={styles.favContainer}>
            <Pressable
              onPress={() => {
                if (!isFav) {
                  playFavoriteSound();
                }
                dispatch(toggleFavorite(item.id));
              }}
              android_disableSound={true}
            >
              <AnimatedHeart selected={isFav} size={28} />
            </Pressable>
            <Pressable onPress={() => favoriteDemoService.failNext(item.id)}>
              <Text style={{ fontSize: 10, color: 'grey', marginTop: 4 }}>failNext</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
    );
  };

  if (loading) return <SafeAreaView style={styles.container}><ActivityIndicator size="large" color="#0000ff" /></SafeAreaView>;
  if (error) return <SafeAreaView style={styles.container}><Text style={styles.error}>{error}</Text></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        <TextInput
          style={styles.input}
          placeholder="Поиск..."
          value={search}
          onChangeText={setSearch}
        />

        <FilterButtons
          filter={filter}
          onFilterChange={setFilter}
          onReset={() => setFilter('')}
        />

        <Text style={styles.foundCount}>
          Найдено: {list.length} шт.
        </Text>

        <FlatList
          data={list}
          keyExtractor={(item: any, index) => item.id?.toString() || index.toString()}
          renderItem={({ item }) => <ItemRow item={item} />}
          ListEmptyComponent={() => <Text style={styles.empty}>Ничего не найдено</Text>}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  innerContainer: { flex: 1, paddingTop: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 16, borderRadius: 8, color: '#000', marginHorizontal: 16, backgroundColor: '#fff' },
  foundCount: { fontSize: 14, color: '#666', marginHorizontal: 16, marginBottom: 12, fontWeight: '500' },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  imagePlaceholder: { width: '100%', height: 140, justifyContent: 'center', alignItems: 'center', borderBottomWidth: 1, borderColor: '#ccc' },
  imageText: { fontSize: 60, fontWeight: 'bold', color: '#fff' },
  cardBottom: { flexDirection: 'row', padding: 12, alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  desc: { fontSize: 14, color: '#666' },
  favContainer: { alignItems: 'center', justifyContent: 'center', paddingLeft: 10 },
  error: { fontSize: 16, color: 'red', textAlign: 'center', marginBottom: 16 },
  empty: { textAlign: 'center', marginTop: 20, color: '#999' },
});