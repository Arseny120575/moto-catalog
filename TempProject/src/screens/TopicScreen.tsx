import React from 'react';
import { SafeAreaView, Text, StyleSheet, Pressable, Image, View } from 'react-native';

export default function TopicScreen({ route, navigation }: any) {
  // Получаем все переданные данные
  const { title, description, imageUrl, brand } = route.params || {
    title: 'Ошибка',
    description: 'Данные не переданы'
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Если картинка есть, показываем её */}
      {imageUrl && <Image source={imageUrl} style={styles.image} />}

      <View style={styles.content}>
        {/* Если передан бренд, показываем его */}
        {brand && (
          <Text style={styles.brand}>
            Марка: {brand}
          </Text>
        )}

        <Text style={styles.title}>{title}</Text>

        {/* Блок с описанием */}
        <View style={styles.infoBlock}>
          <Text style={styles.text}>{description}</Text>
        </View>
      </View>

      <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.link}>← Назад в каталог</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 24 },
  image: { width: '100%', height: 220, resizeMode: 'cover' },
  brand: {
    fontSize: 14,
    color: '#666',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4
  },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  infoBlock: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24
  },
  text: { fontSize: 16, lineHeight: 24, color: '#333' },
  backButton: { paddingHorizontal: 24, paddingBottom: 24 },
  link: { color: '#4CAF50', fontSize: 16, fontWeight: 'bold' },
});