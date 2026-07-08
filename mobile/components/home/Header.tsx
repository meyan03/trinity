import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, AccessibilityInfo } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header() {
  return (
    <View style={styles.header} accessible={true} accessibilityLabel="En-tête de l'application">
      <Text style={styles.welcomeText} accessible={true} accessibilityRole="header">
        Bienvenue <Text style={{fontSize: 22}} accessible={false}>👋</Text>
      </Text>
      <TouchableOpacity
        accessible={true}
        accessibilityLabel="Notifications"
        accessibilityHint="Afficher les notifications"
        onPress={() => {
          AccessibilityInfo.announceForAccessibility("Ouverture des notifications");
          // Ajouter la logique pour afficher les notifications ici
        }}
      >
        <Ionicons name="notifications-outline" size={24} color="black" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 10,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});