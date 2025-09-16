import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [customItems, setCustomItems] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const f = await AsyncStorage.getItem('@favorites');
        const c = await AsyncStorage.getItem('@customItems');
        if (f) setFavorites(JSON.parse(f));
        if (c) setCustomItems(JSON.parse(c));
      } catch (e) {
        console.log('Failed to load persisted state', e);
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('@favorites', JSON.stringify(favorites)).catch(() => {});
  }, [favorites]);

  useEffect(() => {
    AsyncStorage.setItem('@customItems', JSON.stringify(customItems)).catch(() => {});
  }, [customItems]);

  const isFavorite = (id) => favorites.some((f) => f.id === id);
  const addFavorite = (item) => {
    if (!isFavorite(item.id)) setFavorites((p) => [item, ...p]);
  };
  const removeFavorite = (id) => setFavorites((p) => p.filter((x) => x.id !== id));
  const toggleFavorite = (item) => (isFavorite(item.id) ? removeFavorite(item.id) : addFavorite(item));

  const addCustomItem = (item) => setCustomItems((p) => [item, ...p]);

  return (
    <FavoritesContext.Provider value={{ favorites, customItems, isFavorite, addFavorite, removeFavorite, toggleFavorite, addCustomItem }}>
      {children}
    </FavoritesContext.Provider>
  );
}
