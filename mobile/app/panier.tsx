import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';

const initialCart = [
  {
    id: '1',
    name: 'Nutella - 1 kg',
    price: 6.59,
    quantity: 1,
    image: require('@/assets/images/nutella.png'),
  },
  {
    id: '2',
    name: 'Lightly sea salted crisps - 150g',
    price: 2.34,
    quantity: 2,
    image: require('@/assets/images/crisps.png'),
  },
];

export default function CartScreen() {
  const [cart, setCart] = useState(initialCart);
  const router = useRouter();

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = 2.99;
  const total = subtotal + delivery;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mon panier 🛒</Text>
      <Text style={styles.subheader}>{cart.length} articles</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.image} style={styles.image} />
            <View style={styles.details}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price.toFixed(2)} €</Text>
              <View style={styles.quantityContainer}>
                <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={styles.quantityButton}>
                  <Text style={styles.quantityText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.quantity}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.quantityButton}>
                  <Text style={styles.quantityText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.deleteButton}>
              <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.row}>
          <Text style={styles.label}>Sous-total</Text>
          <Text style={styles.value}>{subtotal.toFixed(2)} €</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Livraison</Text>
          <Text style={styles.value}>{delivery.toFixed(2)} €</Text>
        </View>
        <View style={styles.rowTotal}>
          <Text style={styles.labelTotal}>Total</Text>
          <Text style={styles.valueTotal}>{total.toFixed(2)} €</Text>
        </View>
        <TouchableOpacity style={styles.payButton} onPress={() => router.push('/payment')}>
          <Text style={styles.payText}>Payer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold' },
  subheader: { fontSize: 16, color: 'gray', marginBottom: 20 },

  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, backgroundColor: '#F6F6F6', padding: 10, borderRadius: 10 },
  image: { width: 50, height: 50, borderRadius: 5, marginRight: 10 },
  details: { flex: 1 },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { fontSize: 14, color: 'gray', marginBottom: 5 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center' },
  quantityButton: { backgroundColor: '#ddd', padding: 5, borderRadius: 5, marginHorizontal: 5 },
  quantityText: { fontSize: 16, fontWeight: 'bold' },
  quantity: { fontSize: 16, fontWeight: 'bold' },
  deleteButton: { marginLeft: 10 },
  deleteText: { fontSize: 18, color: 'red' },

  footer: { marginTop: 20, borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  rowTotal: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  label: { fontSize: 16, color: 'gray' },
  value: { fontSize: 16, fontWeight: 'bold' },
  labelTotal: { fontSize: 18, fontWeight: 'bold' },
  valueTotal: { fontSize: 18, fontWeight: 'bold' },

  payButton: { backgroundColor: '#000', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  payText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});