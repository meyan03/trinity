import React from "react";
import { View, Text, StyleSheet, AccessibilityInfo } from "react-native";
import { useRouter } from "expo-router";
import QuickActionCard from "./QuickActionCard";

export default function QuickActions() {
  const router = useRouter();

  const handleProductsView = () => {
    // Announce the navigation for screen readers
    AccessibilityInfo.announceForAccessibility("Ouverture du catalogue de produits");
    router.push('/(tabs)/products/products'); // Your products route
  };

  const handleBarcodeScanner = () => {
    router.replace("/(tabs)/scanner");
  };

  const handleMyprofile = () => {
    router.replace("/(tabs)/profile");
  };

  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityLabel="Actions rapides"
    >
      <Text
        style={styles.sectionTitle}
        accessible={true}
        accessibilityRole="header"
      >
        Actions rapides
      </Text>
      <QuickActionCard
        icon="maximize"
        title="Scanner un produit"
        subtitle="Scannez le code-barres d'un produit"
        onPress={handleBarcodeScanner}
        darkMode
      />
      <QuickActionCard
        icon="shopping-cart"
        title="Mon panier"
        subtitle="Voir les produits sélectionnés"
      />
      <QuickActionCard
        icon="user"
        title="Mon profil"
        subtitle="Voir toutes mes informations"
        onPress={handleMyprofile}
      />

      <QuickActionCard
          icon="grid" // A grid icon represents a list of products well
          title="Voir tous les produits"
          subtitle="Parcourir le catalogue complet"
          onPress={handleProductsView}
          darkMode={true} // Assuming you want the dark style like your scanner button
          // Your QuickActionCard already handles accessibility internally
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
});
