import React, { useEffect, useState } from 'react';
import { SafeAreaView, Text, StyleSheet, View, Pressable, ScrollView, Image } from 'react-native';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleFavorite } from '../features/favorites/model/favoriteCommand';
import { selectIsFavorite } from '../features/favorites/model/selectors';
import { shareMotorcycle } from '../utils/shareUtils';
import { useCatalog } from '../hooks/useCatalog';
import { useFavoriteSound } from '../hooks/useFavoriteSound';

export default function TopicScreen({ route, navigation }: any) {
  const initialTopic = route.params?.topic;
  const id = route.params?.id ?? initialTopic?.id;

  const [topic, setTopic] = useState(initialTopic);
  const { list } = useCatalog();

  useEffect(() => {
    if (!topic && id && list.length > 0) {
      const found = list.find((m: any) => m.id === String(id));
      setTopic(found ?? null);
    }
  }, [id, topic, list]);

  const dispatch = useAppDispatch();
  const isFav = useAppSelector((state) => selectIsFavorite(state, topic?.id));
  const { playFavoriteSound } = useFavoriteSound();

  if (!topic) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ padding: 24 }}>Загрузка...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {topic.imageUrl && (
          <Image source={{ uri: topic.imageUrl }} style={styles.heroImage} resizeMode="cover" />
        )}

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

          <Pressable style={styles.shareButton} onPress={() => shareMotorcycle(topic)}>
            <Text style={styles.shareButtonText}>Поделиться карточкой</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              if (!isFav) {
                playFavoriteSound();
              }
              dispatch(toggleFavorite(topic.id));
            }}
            android_disableSound={true}
            style={[styles.favButton, { backgroundColor: isFav ? '#ffcccc' : '#e0e0e0' }]}
          >
            <Text style={styles.favButtonText}>
              {isFav ? 'Убрать из избранного' : 'Добавить в избранное'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  heroImage: { width: '100%', height: 220, backgroundColor: '#e0e0e0' },
  content: { padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, color: '#000' },
  description: { fontSize: 16, lineHeight: 24, color: '#333', marginBottom: 24 },
  specsContainer: { backgroundColor: '#f9f9f9', padding: 16, borderRadius: 8, marginBottom: 24 },
  specsTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#000' },
  specRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  bullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#007bff', marginRight: 8, marginTop: 6 },
  specText: { fontSize: 15, color: '#333', flex: 1, lineHeight: 20 },
  shareButton: { backgroundColor: '#2196F3', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  shareButtonText: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  favButton: { padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 40 },
  favButtonText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
});