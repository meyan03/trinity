import React from 'react';
import { View, TextInput, StyleSheet, AccessibilityInfo } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar() {
  return (
    <View style={styles.searchContainer} accessible={true} accessibilityLabel="Barre de recherche">
      <Ionicons name="search-outline" size={20} color="#999" style={styles.searchIcon} accessible={false}/>
      <TextInput
        style={styles.searchInput}
        placeholder="Rechercher un produit..."
        placeholderTextColor="#999"
        accessible={true}
        accessibilityLabel="Rechercher"
        accessibilityHint="Entrez le nom du produit à rechercher"
        onChangeText={(text) => AccessibilityInfo.announceForAccessibility(`Recherche en cours pour ${text}`)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    height: 45,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
  },
});