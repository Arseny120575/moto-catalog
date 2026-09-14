import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { topics } from './src/fixtures/topics';
import { TopicCard } from './src/components/TopicCard';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🏍️ MotoGuide</Text>

      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TopicCard
            title={item.title}
            description={item.description}
            imageUrl={item.imageUrl}
            onPress={() => alert('Нажат: ' + item.title)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 23,
    fontWeight: 'bold',
    padding: 16,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
});