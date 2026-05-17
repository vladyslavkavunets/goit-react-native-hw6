import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Switch } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem } from '../store/cartSlice';
import { ThemeContext } from '../context/ThemeContext';

export const CartScreen = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const { isDarkTheme, toggleTheme, colors } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.themeToggle}>
        <Text style={{ color: colors.textMain, fontSize: 18 }}>
          {isDarkTheme ? '🌙 Темна тема' : '☀️ Світла тема'}
        </Text>
        <Switch value={isDarkTheme} onValueChange={toggleTheme} />
      </View>

      <Text style={[styles.title, { color: colors.textMain }]}>Ваш кошик ({cartItems.length})</Text>

      {cartItems.length === 0 ? (
        <Text style={{ color: colors.textSecondary, marginTop: 20 }}>Кошик порожній.</Text>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.cartItem, { borderBottomColor: colors.border }]}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.textMain, fontSize: 16, fontWeight: 'bold' }}>{item.title}</Text>
                <Text style={{ color: colors.primary, marginTop: 4 }}>{item.price}</Text>
              </View>
              <TouchableOpacity 
                style={styles.deleteButton} 
                onPress={() => dispatch(removeItem(item.id))}
              >
                <Text style={styles.deleteText}>Видалити</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  themeToggle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, marginTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  cartItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1 },
  deleteButton: { backgroundColor: '#FF4444', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6 },
  deleteText: { color: 'white', fontWeight: 'bold' }
});