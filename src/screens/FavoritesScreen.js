import React, { useContext } from 'react';
import { View, FlatList, Text } from 'react-native';
import { FavoritesContext } from '../context/FavoritesContext';
import ProductCard from '../components/ProductCard';

export default function FavoritesScreen({ navigation }) {
  const { favorites, customItems, toggleFavorite, isFavorite } = useContext(FavoritesContext);

  const data = [...customItems, ...favorites];

  if (data.length === 0) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>No favorites yet — add some!
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList data={data} keyExtractor={(i) => String(i.id)} renderItem={({ item }) => (
        <ProductCard
          item={item}
          onPress={() => navigation.navigate('Detail', { item })}
          onToggleFavorite={() => toggleFavorite(item)}
          isFavorite={isFavorite(item.id)}
        />
      )} />
    </View>
  );
}
