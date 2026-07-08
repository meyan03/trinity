import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PaymentScreen() {
  const router = useRouter();
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const handlePayment = () => {
    router.push('/success');

    // try {
    //   console.log("Total before payment:", total, typeof total);
  
    //   const amount = (Number(total) || 0) * 100; 
  
    //   const response = await fetch("http://127.0.0.1:8000/api/api/payment/", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify({ amount }) // Stripe attend des centimes
    //   });
  
    //   const data = await response.json();
    //   console.log("Réponse API :", data); // voir la réponse

    //   if (data.checkout_url) {
    //     router.push(data.checkout_url);  // Ouvrir Stripe Checkout
    //   } else {
    //     alert("Erreur de paiement : " + data.error);
    //   }
    // } catch (error) {
    //   console.error("Erreur fetch :", error); //  voir l'erreur
    //   alert("Échec du paiement.");
    // }

  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Paiement sécurisé via Stripe</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Récapitulatif</Text>
        <Text style={styles.amount}>Total <Text style={styles.price}>11,92 €</Text></Text>
      </View>

      <Text style={styles.secureText}>
        <Feather name="lock" size={16} color="green" /> Paiement sécurisé
      </Text>

      {/* Nom sur la carte */}
      <Text style={styles.label}>Nom sur la carte</Text>
      <TextInput
        style={styles.input}
        placeholder="JEAN DUPONT"
        value={cardholderName}
        onChangeText={setCardholderName}
      />

      {/* Numéro de carte */}
      <Text style={styles.label}>Numéro de carte</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="4242 4242 4242 4242"
          keyboardType="numeric"
          value={cardNumber}
          onChangeText={setCardNumber}
        />
        <FontAwesome name="credit-card" size={20} color="#999" style={styles.icon} />
      </View>

      {/* Date d'expiration et CVV */}
      <View style={styles.row}>
        <TextInput
          style={[styles.input, styles.smallInput]}
          placeholder="MM/AA"
          keyboardType="numeric"
          value={expiryDate}
          onChangeText={setExpiryDate}
        />
        <TextInput
          style={[styles.input, styles.smallInput]}
          placeholder="CVV"
          keyboardType="numeric"
          value={cvv}
          onChangeText={setCvv}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handlePayment}>
        <Text style={styles.buttonText}>Payer</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>Vos données de paiement sont sécurisées et cryptées</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  card: { backgroundColor: '#f5f5f5', padding: 15, borderRadius: 10, marginBottom: 10 },
  subtitle: { fontWeight: 'bold', fontSize: 16 },
  amount: { fontSize: 16, marginTop: 5 },
  price: { fontWeight: 'bold' },
  secureText: { color: 'green', fontWeight: 'bold', marginBottom: 10 },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  input: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  inputContainer: { position: 'relative' },
  icon: { position: 'absolute', right: 15, top: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  smallInput: { width: '48%' },
  button: { backgroundColor: '#000', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18 },
  footerText: { fontSize: 12, color: '#999', textAlign: 'center', marginTop: 10 },
});