import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SuccessScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Feather name="check-circle" size={80} color="green" />

      <Text style={styles.title}>Paiement réussi !</Text>
      <Text style={styles.subtitle}>Votre commande a été confirmée et sera bientôt prête</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>Numéro de commande</Text>
        <Text style={styles.orderNumber}>#126974</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/')}>
        <Feather name="home" size={20} color="white" />
        <Text style={styles.buttonText}>Retour à l'accueil</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginTop: 10 },
  subtitle: { fontSize: 16, textAlign: 'center', marginTop: 5, color: '#777' },
  card: { backgroundColor: '#f5f5f5', padding: 15, borderRadius: 10, marginVertical: 20, width: '100%', alignItems: 'center' },
  cardText: { fontSize: 14, color: '#777' },
  orderNumber: { fontSize: 18, fontWeight: 'bold' },
  button: { flexDirection: 'row', backgroundColor: '#000', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 20, width: '80%', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16, marginLeft: 8 },
});