import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CustomButton({ title, onPress, disabled = false, small = false }) {
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled} style={[styles.button, small && styles.small, disabled && styles.disabled]}>
      <Text style={[styles.text, small && styles.smallText]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0b7285',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  text: { color: 'white', fontWeight: '600' },
  small: { paddingVertical: 6, paddingHorizontal: 8, borderRadius: 8 },
  smallText: { fontSize: 12 },
  disabled: { opacity: 0.6 },
});
