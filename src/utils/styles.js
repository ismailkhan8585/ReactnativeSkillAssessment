import { StyleSheet } from 'react-native';

export const COLORS = {
  primary: '#0b7285',
  muted: '#6c757d',
  bg: '#f8f9fa',
  card: '#ffffff',
  danger: '#e03131',
};

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  pagePadding: { padding: 16 },
  card: { backgroundColor: COLORS.card, borderRadius: 12, padding: 12, marginBottom: 12 },
});
