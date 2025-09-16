import React, { useContext } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import CustomButton from '../components/CustomButton';
import { FavoritesContext } from '../context/FavoritesContext';

export default function AddItemScreen({ navigation }) {
  const { addCustomItem } = useContext(FavoritesContext);
  const { control, handleSubmit, formState: { errors } } = useForm({ defaultValues: { title: '', price: '', image: '', description: '' } });

  const onSubmit = (values) => {
    const id = Date.now();
    const price = parseFloat(values.price) || 0;
    const newItem = { id, title: values.title, price, image: values.image || 'https://via.placeholder.com/150', description: values.description };
    addCustomItem(newItem);
    navigation.navigate('Favorites');
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <View style={{ marginBottom: 12 }}>
        <Text>Title</Text>
        <Controller control={control} name="title" rules={{ required: true }} render={({ field: { onChange, value } }) => (
          <TextInput style={styles.input} onChangeText={onChange} value={value} />
        )} />
        {errors.title && <Text style={{ color: 'red' }}>Required</Text>}
      </View>

      <View style={{ marginBottom: 12 }}>
        <Text>Price</Text>
        <Controller control={control} name="price" rules={{ required: true, pattern: /^[0-9]+(\.[0-9]{1,2})?$/ }} render={({ field: { onChange, value } }) => (
          <TextInput keyboardType="numeric" style={styles.input} onChangeText={onChange} value={value} />
        )} />
        {errors.price && <Text style={{ color: 'red' }}>Invalid price</Text>}
      </View>

      <View style={{ marginBottom: 12 }}>
        <Text>Image URL</Text>
        <Controller control={control} name="image" render={({ field: { onChange, value } }) => (
          <TextInput style={styles.input} onChangeText={onChange} value={value} />
        )} />
      </View>

      <View style={{ marginBottom: 12 }}>
        <Text>Description</Text>
        <Controller control={control} name="description" rules={{ required: true, minLength: 10 }} render={({ field: { onChange, value } }) => (
          <TextInput style={[styles.input, { height: 100 }]} multiline onChangeText={onChange} value={value} />
        )} />
        {errors.description && <Text style={{ color: 'red' }}>At least 10 characters</Text>}
      </View>

      <CustomButton title="Add Item" onPress={handleSubmit(onSubmit)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginTop: 6 },
});
