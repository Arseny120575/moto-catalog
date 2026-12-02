  import React from 'react';
  import { SafeAreaView, Text, StyleSheet, FlatList, TouchableOpacity, View } from 'react-native';
  import { useCatalog } from '../../../hooks/useCatalog';
  import { useAppDispatch, useAppSelector } from '../../../app/hooks';
  import { toggleFavorite } from '../../favorites/model/favoriteCommand';
  import { selectFavoriteIds, selectIsFavorite, selectFavoriteCount } from '../../favorites/model/selectors';

  export default function FavoritesScreen({ navigation }: any) {
    const dispatch = useAppDispatch();
    const { allTopics } = useCatalog();
    const favoriteIds = useAppSelector(selectFavoriteIds);
    
    // ПОЛУЧАЕМ КОЛИЧЕСТВО ИЗБРАННЫХ
    const favoriteCount = useAppSelector(selectFavoriteCount);

    const favoriteTopics = allTopics?.filter((topic) => favoriteIds.includes(topic.id)) || [];

    const ItemRow = ({ item }: any) => {
      const isFav = useAppSelector((state) => selectIsFavorite(state, item.id));

      return (
        <View style={styles.card}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Topic', { topic: item })}
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </TouchableOpacity>

          <View style={{ alignItems: 'center', justifyContent: 'center', paddingLeft: 10 }}>
            <TouchableOpacity onPress={() => dispatch(toggleFavorite(item.id))} style={styles.favButton}>
              <Text style={{ fontSize: 24 }}>{isFav ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    };

    return (
      <SafeAreaView style={styles.container}>
        
        //вводим счётчик в заголовке
        <Text style={styles.header}>
          В избранном: {favoriteCount} шт.
        </Text>

        {favoriteTopics.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Избранное пусто. Добавьте товары в каталог.</Text>
          </View>
        ) : (
          <FlatList
            data={favoriteTopics}
            keyExtractor={(item: any, index) => item.id?.toString() || index.toString()}
            renderItem={({ item }) => <ItemRow item={item} />}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </SafeAreaView>
    );
  }

  const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    // Стиль для заголовка со счетчиком
    header: { 
      fontSize: 20,
      fontWeight: 'bold', 
      marginBottom: 16, 
      color: '#666',
    },
    card: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee', alignItems: 'center' },
    title: { fontSize: 16, fontWeight: 'bold', color: '#000' },
    desc: { fontSize: 14, color: '#666', marginTop: 4 },
    favButton: { padding: 8 },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    emptyText: { fontSize: 16, color: '#999', textAlign: 'center' },
  });




//верные пути, которые, вроде работают 🤣
//port React from 'react';
//port { SafeAreaView, Text, StyleSheet, FlatList, TouchableOpacity, View } from 'react-native';
//port { useCatalog } from '../../../hooks/useCatalog';
//port { useAppDispatch, useAppSelector } from '../../../app/hooks';
//port { toggleFavorite } from '../../favorites/model/favoriteCommand';
//port { selectFavoriteIds, selectIsFavorite } from '../../favorites/model/selectors';