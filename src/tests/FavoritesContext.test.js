import React, { useContext } from 'react';
import { render } from '@testing-library/react-native';
import { FavoritesProvider, FavoritesContext } from '../context/FavoritesContext';

function TestConsumer() {
  const { favorites } = useContext(FavoritesContext);
  return null;
}

test('FavoritesContext mounts', () => {
  render(
    <FavoritesProvider>
      <TestConsumer />
    </FavoritesProvider>
  );
});
