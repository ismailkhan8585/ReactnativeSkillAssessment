import React from 'react';
import { render } from '@testing-library/react-native';
import ProductCard from '../components/ProductCard';

test('ProductCard renders title and price', () => {
  const item = { id: 1, title: 'Test Product', price: 9.99, image: 'https://via.placeholder.com/150' };
  const { getByText } = render(<ProductCard item={item} onPress={() => {}} onToggleFavorite={() => {}} isFavorite={false} />);
  expect(getByText('Test Product')).toBeTruthy();
  expect(getByText('$9.99')).toBeTruthy();
});
