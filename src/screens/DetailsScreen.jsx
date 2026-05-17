import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';
import { ThemeContext } from '../context/ThemeContext';
import { CustomButton } from '../components/CustomButton';

export const DetailsScreen = ({ route }) => {
  const course = route.params?.course || {};
  const dispatch = useDispatch();
  const { colors } = useContext(ThemeContext);

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Image source={{ uri: course.imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.textMain }]}>{course.title || 'Невідомий курс'}</Text>
        <Text style={styles.price}>{course.price || 'Безкоштовно'}</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>{course.description || 'Опис відсутній.'}</Text>
        
        <View style={styles.buttonContainer}>
          <CustomButton 
            title="Купити зараз" 
            onPress={() => {
              dispatch(addItem(course));
              alert('Успішно додано в кошик! 🛒');
            }} 
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: 250 },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  price: { fontSize: 20, fontWeight: '700', color: '#1E90FF', marginBottom: 16 },
  description: { fontSize: 16, lineHeight: 24 },
  buttonContainer: { marginTop: 30 }
});