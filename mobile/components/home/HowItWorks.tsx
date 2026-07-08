import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HowItWorks() {
  return (
    <View style={styles.container} accessible={true} accessibilityLabel="Comment ça marche">
      <Text style={styles.sectionTitle} accessible={true} accessibilityRole="header">
        Comment ça marche ?
      </Text>
      <View style={styles.stepsContainer}>
        <View style={styles.stepItem} accessible={true} accessibilityLabel="Étape 1: Scannez les produits en magasin">
          <Text style={styles.stepNumber}>1.</Text>
          <Text style={styles.stepText}>Scannez les produits en magasin</Text>
        </View>
        <View style={styles.stepItem} accessible={true} accessibilityLabel="Étape 2: Ajoutez-les à votre panier">
          <Text style={styles.stepNumber}>2.</Text>
          <Text style={styles.stepText}>Ajoutez-les à votre panier</Text>
        </View>
        <View style={styles.stepItem} accessible={true} accessibilityLabel="Étape 3: Payez directement depuis l'application">
          <Text style={styles.stepNumber}>3.</Text>
          <Text style={styles.stepText}>Payez directement depuis l'application</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  stepsContainer: {
    marginTop: 5,
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  stepText: {
    fontSize: 16,
    color: '#333',
  },
});