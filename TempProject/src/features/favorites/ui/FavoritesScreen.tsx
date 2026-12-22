import React, { useRef } from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList, Pressable, View, Alert, Image } from 'react-native';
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
          <Image
            source={require('../../../assets/images/empty-favorites.png')}
            style={styles.emptyImage}
            resizeMode="cover"
          />
          <Text style={styles.emptyText}>
            Избранное пусто. Добавьте мотоциклы в каталог.
          </Text>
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
  container: { flex: 1, backgroundColor: '#fff' },
  card: { flexDirection: 'row', paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderColor: '#eee', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  desc: { fontSize: 14, color: '#666', marginTop: 4 },
  favButton: { padding: 8 },

  emptyContainer: {
    flex: 1,
    position: 'relative',
  },
  emptyImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 'auto',
    height: 'auto',
    opacity: 0.70,
    borderRadius: 0,
  },
  emptyText: {
    position: 'absolute',
    top: 80,
    left: 24,
    right: 24,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'center',
    zIndex: 1,
  },

  deleteAction: { backgroundColor: '#ff3b30', justifyContent: 'center', alignItems: 'center', width: 90, height: '100%' },
  deleteActionText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});