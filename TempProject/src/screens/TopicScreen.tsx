import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleFavorite } from '../features/favorites/model/favoriteCommand';
import { selectIsFavorite } from '../features/favorites/model/selectors';

export default function TopicScreen({ route, navigation }: any) {
  const { topic } = route.params;
  const dispatch = useAppDispatch();
  const isFav = useAppSelector((state) => selectIsFavorite(state, topic.id));

  const firstLetter = topic.title ? topic.title.charAt(0).toUpperCase() : '?';
  const colors = ['#FFB6C1', '#ADD8E6', '#90EE90', '#FFD700', '#DDA0DD'];
  const bgColor = colors[topic.title ? topic.title.length % colors.length : 0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* БОЛЬШАЯ ЗАГЛУШКА ВМЕСТО КАРТИНКИ */}
        <View style={[styles.heroPlaceholder, { backgroundColor: bgColor }]}>
          <Text style={styles.heroText}>{firstLetter}</Text>
        </View>
        
        <View style={styles.content}>
          <Text style={styles.title}>{topic.title}</Text>
          <Text style={styles.description}>{topic.description}</Text>

          {topic.specs && topic.specs.length > 0 && (
            <View style={styles.specsContainer}>
              <Text style={styles.specsTitle}>Характеристики:</Text>
              {topic.specs.map((spec: string, index: number) => (
                <View key={index} style={styles.specRow}>
                  <View style={styles.bullet} />
                  <Text style={styles.specText}>{spec}</Text>
                </View>
              ))}
            </View>
          )}

          <TouchableOpacity
            onPress={() => dispatch(toggleFavorite(topic.id))}
            style={[styles.favButton, { backgroundColor: isFav ? '#ffcccc' : '#e0e0e0' }]}
          >
            <Text style={styles.favButtonText}>
              {isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  // Стили для большой заглушки
  heroPlaceholder: { 
    width: '100%',  
    height: 200, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  heroText: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#fff',
    opacity: 0.7
  },
  content: { padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#000' },
  description: { fontSize: 16, lineHeight: 24, color: '#333', marginBottom: 24 },
  specsContainer: { backgroundColor: '#f9f9f9', padding: 16, borderRadius: 8, marginBottom: 24 },
  specsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#000' },
  specRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  bullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#007bff', marginRight: 8, marginTop: 6 },
  specText: { fontSize: 15, color: '#333', flex: 1, lineHeight: 20 },
  favButton: { padding: 16, borderRadius: 8, alignItems: 'center' },
  favButtonText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
});