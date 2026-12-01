import React from 'react';
import { ScrollView, Text, StyleSheet, Image, View, TouchableOpacity } from 'react-native';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleFavorite } from '../features/favorites/model/favoriteCommand';
import { selectIsFavorite } from '../features/favorites/model/selectors';

export default function TopicScreen({ route, navigation }: any) {
  const { topic } = route.params;
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((state) => selectIsFavorite(state, topic.id));

  return (
    <ScrollView style={styles.container}>
      {topic.imageUrl && <Image source={{ uri: topic.imageUrl }} style={styles.image} />}
      <View style={styles.content}>
        <Text style={styles.title}>{topic.title}</Text>
        <Text style={styles.description}>{topic.description}</Text>
        
        <TouchableOpacity 
          onPress={() => dispatch(toggleFavorite(topic.id))}
          style={[styles.favButton, { backgroundColor: isFav ? '#ffcccc' : '#e0e0e0' }]}
        >
          <Text style={styles.favButtonText}>{isFav ? 'Убрать из избранного' : 'Добавить в избранное'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 220, resizeMode: 'cover' },
  content: { padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  description: { fontSize: 16, lineHeight: 24, color: '#333', marginBottom: 24 },
  favButton: { padding: 16, borderRadius: 8, alignItems: 'center' },
  favButtonText: { fontSize: 16, fontWeight: 'bold' },
});