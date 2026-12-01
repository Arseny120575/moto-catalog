import React from 'react';
import { FlatList, View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useAppSelector } from '../../../app/hooks';
import { selectFavoriteIds } from '../model/selectors';
import { useGetTopicsQuery } from '../../posts/api/catalogApi';

export default function FavoritesScreen({ navigation }: any) {
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const { data: topicsData, isLoading, isError } = useGetTopicsQuery();

  if (isLoading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" /></View>;
  if (isError || !topicsData) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Ошибка загрузки каталога</Text></View>;

  const favoritesData = topicsData.filter((item: any) => favoriteIds.includes(item.id));

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('Topic', { topic: item })}
      style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee', backgroundColor: '#fff', marginBottom: 8, borderRadius: 8 }}
    >
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.title}</Text>
      <Text style={{ color: '#666', marginTop: 4 }}>{item.description}</Text>
    </TouchableOpacity>
  );

  if (favoritesData.length === 0) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}><Text style={{ textAlign: 'center', fontSize: 16 }}>Избранное пусто. Добавьте товары в каталог.</Text></View>;
  }

  return <FlatList data={favoritesData} keyExtractor={(item) => item.id} renderItem={renderItem} contentContainerStyle={{ padding: 20 }} />;
}