import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

interface Props {
  title: string;
  description: string;
  imageUrl?: any;
  onPress?: () => void;
}

export function TopicCard({ title, description, imageUrl, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {imageUrl ? (
        <Image
          source={typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.emoji}>🏍️</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
  },
  placeholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
  },
});