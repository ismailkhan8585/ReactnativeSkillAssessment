import React, { useEffect, useState, useContext } from 'react';
import { View, FlatList } from 'react-native';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import ErrorView from '../components/ErrorView';
import { getProducts } from '../utils/api';
import { FavoritesContext } from '../context/FavoritesContext';

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);

  const fetchData = async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await getProducts();
      setData(res);
    } catch (e) {
      setError('Failed to load products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const renderItem = ({ item }) => (
    <ProductCard
      item={item}
      onPress={() => navigation.navigate('Detail', { item })}
      onToggleFavorite={() => toggleFavorite(item)}
      isFavorite={isFavorite(item.id)}
    />
  );

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={fetchData} />;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList data={data} keyExtractor={(i) => String(i.id)} renderItem={renderItem} />
    </View>
  );
}
