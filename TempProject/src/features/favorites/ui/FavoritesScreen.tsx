import React, { useRef } from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList, Pressable, View, Alert } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useCatalog } from '../../../hooks/useCatalog';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { toggleFavorite } from '../../../features/favorites/model/favoriteCommand';
import { selectFavoriteIds, selectIsFavorite } from '../../../features/favorites/model/selectors';
import { AnimatedHeart } from '../../../components/AnimatedHeart';

export default function FavoritesScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { allTopics } = useCatalog();
  const favoriteIds = useAppSelector(selectFavoriteIds);

  const favoriteTopics = allTopics?.filter((topic) => favoriteIds.includes(topic.id)) || [];

  const ItemRow = ({ item }: any) => {
    const isFav = useAppSelector((state) => selectIsFavorite(state, item.id));
    const swipeableRef = useRef<any>(null);

    const confirmRemove = () => {
      Alert.alert(
        'Удалить из избранного?',
        `Вы точно хотите убрать «${item.title}» из избранного?`,
        [
          { text: 'Отмена', style: 'cancel' },
          {
            text: 'Удалить',
            style: 'destructive',
            onPress: () => dispatch(toggleFavorite(item.id)),
          },
        ]
      );
    };

    const renderRightActions = () => (
      <Pressable
        style={styles.deleteAction}
        onPress={() => {
          swipeableRef.current?.close();
          confirmRemove();
        }}
        accessibilityRole="button"
        accessibilityLabel={`Убрать ${item.title} из избранного`}
      >
        <Text style={styles.deleteActionText}>Убрать</Text>
      </Pressable>
    );

    return (
      <ReanimatedSwipeable
        ref={swipeableRef}
        renderRightActions={renderRightActions}
        overshootRight={false}
        onSwipeableOpen={() => {}}
      >
        <View style={styles.card}>
          <Pressable
            onPress={() => navigation.navigate('Topic', { topic: item })}
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
          </Pressable>

          <View style={{ alignItems: 'center', justifyContent: 'center', paddingLeft: 10 }}>
            <Pressable
              onPress={confirmRemove}
              android_disableSound={true}
              style={styles.favButton}
              accessibilityRole="button"
              accessibilityLabel={`Убрать ${item.title} из избранного`}
            >
              <AnimatedHeart selected={isFav} size={28} />
            </Pressable>
          </View>
        </View>
      </ReanimatedSwipeable>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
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
  card: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  desc: { fontSize: 14, color: '#666', marginTop: 4 },
  favButton: { padding: 8 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#999', textAlign: 'center' },
  deleteAction: { backgroundColor: '#ff3b30', justifyContent: 'center', alignItems: 'center', width: 90, height: '100%' },
  deleteActionText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});




//верные пути, которые, вроде работают 🤣
//port React from 'react';
//port { SafeAreaView, Text, StyleSheet, FlatList, TouchableOpacity, View } from 'react-native';
//port { useCatalog } from '../../../hooks/useCatalog';
//port { useAppDispatch, useAppSelector } from '../../../app/hooks';
//port { toggleFavorite } from '../../favorites/model/favoriteCommand';
//port { selectFavoriteIds, selectIsFavorite } from '../../favorites/model/selectors';