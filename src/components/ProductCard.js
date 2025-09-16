import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import CustomButton from './CustomButton';

export default function ProductCard({ item, onPress, onToggleFavorite, isFavorite }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
        <View style={styles.row}>
          <CustomButton title={isFavorite ? 'Unfavorite' : 'Favorite'} onPress={onToggleFavorite} small />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 12, alignItems: 'center', elevation: 2 },
  image: { width: 80, height: 80, marginRight: 12 },
  info: { flex: 1 },
  title: { fontSize: 14, fontWeight: '600' },
  price: { marginTop: 6, fontSize: 13, color: '#0b7285' },
  row: { marginTop: 8, flexDirection: 'row', justifyContent: 'flex-start' },
});
