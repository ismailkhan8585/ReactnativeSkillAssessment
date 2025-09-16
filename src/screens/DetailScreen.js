import React, { useContext } from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import CustomButton from '../components/CustomButton';
import { FavoritesContext } from '../context/FavoritesContext';

export default function DetailScreen({ route }) {
  const { item } = route.params;
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.price}>${item.price}</Text>
      <Text style={styles.desc}>{item.description}</Text>
      <View style={{ marginTop: 16 }}>
        <CustomButton title={isFavorite(item.id) ? 'Remove from favorites' : 'Add to favorites'} onPress={() => toggleFavorite(item)} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  image: { width: 200, height: 200, marginVertical: 12 },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  price: { marginTop: 8, fontSize: 16, color: '#0b7285' },
  desc: { marginTop: 12, fontSize: 14, textAlign: 'left' },
});
