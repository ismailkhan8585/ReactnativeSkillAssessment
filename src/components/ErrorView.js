import React from 'react';
import { View, Text } from 'react-native';
import CustomButton from './CustomButton';

export default function ErrorView({ message = 'Something went wrong', onRetry }) {
  return (
    <View style={{ padding: 16, alignItems: 'center' }}>
      <Text style={{ marginBottom: 12 }}>{message}</Text>
      <CustomButton title="Retry" onPress={onRetry} />
    </View>
  );
}
