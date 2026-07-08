import React from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { Tabs, useRouter, usePathname } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Home, Scan, ShoppingCart, User, Grid } from "lucide-react-native";

export default function TabLayout() {
  const router = useRouter();
  const pathname = usePathname();

  // Function to check if a route is active
  const isActive = (route: string) => {
    return pathname === route;
  };

  // Determine active colors for each tab
  const getTabColors = (route: string) => {
    const active = isActive(route);
    return {
      iconColor: active ? "#000" : "#666",
      textStyle: active ? [styles.navText, styles.navTextActive] : styles.navText,
      accessibilityState: { selected: active }
    };
  };

  // Get color properties for each tab
  const homeColors = getTabColors("/(tabs)");
  const productsColors = getTabColors("/(tabs)/products");
  const scannerColors = getTabColors("/scanner");
  const cartColors = getTabColors("/(tabs)/cart");
  const profileColors = getTabColors("/(tabs)/profile");

  return (
      <SafeAreaView style={styles.container}>
        {/* Replace Stack.Screen with Tabs component */}
        <Tabs
            screenOptions={{
              headerShown: false,
              tabBarStyle: { display: 'none' }
            }}
        >
          <Tabs.Screen name="index" options={{ title: "Accueil" }} />
          <Tabs.Screen name="products" options={{ title: "Produits" }} />
          <Tabs.Screen name="cart" options={{ title: "Panier" }} />
          <Tabs.Screen name="profile" options={{ title: "Profil" }} />
          {/* Define other tab screens that exist in your (tabs) folder */}
        </Tabs>

        {/* Custom bottom tab bar */}
        <View
            style={styles.bottomNav}
            accessible={true}
            accessibilityRole="tablist"
            accessibilityLabel="Barre de navigation"
        >
          {/* Home Tab */}
          <TouchableOpacity
              style={styles.navItem}
              accessible={true}
              accessibilityRole="tab"
              accessibilityLabel="Accueil"
              accessibilityHint="Aller à la page d'accueil"
              accessibilityState={homeColors.accessibilityState}
              onPress={() => router.push("/(tabs)")}
          >
            <Home size={24} color={homeColors.iconColor} />
            <Text style={homeColors.textStyle}>Accueil</Text>
          </TouchableOpacity>

          {/* Products Tab */}
          <TouchableOpacity
              style={styles.navItem}
              accessible={true}
              accessibilityRole="tab"
              accessibilityLabel="Produits"
              accessibilityHint="Voir tous les produits"
              accessibilityState={productsColors.accessibilityState}
              onPress={() => router.push("/(tabs)/products")} // Changed from "/(tabs)/products/products"
          >
            <Grid size={24} color={productsColors.iconColor} />
            <Text style={productsColors.textStyle}>Produits</Text>
          </TouchableOpacity>


          {/* Scanner Tab */}
          <TouchableOpacity
              style={styles.navItem}
              accessible={true}
              accessibilityRole="tab"
              accessibilityLabel="Scanner"
              accessibilityHint="Ouvrir le scanner"
              accessibilityState={scannerColors.accessibilityState}
              onPress={() => router.push("/scanner")}
          >
            <Scan size={24} color={scannerColors.iconColor} />
            <Text style={scannerColors.textStyle}>Scanner</Text>
          </TouchableOpacity>

          {/* Cart Tab */}
          <TouchableOpacity
              style={styles.navItem}
              accessible={true}
              accessibilityRole="tab"
              accessibilityLabel="Panier"
              accessibilityHint="Voir le contenu de votre panier"
              accessibilityState={cartColors.accessibilityState}
              onPress={() => router.push("/panier")}
          >
            <ShoppingCart size={24} color={cartColors.iconColor} />
            <Text style={cartColors.textStyle}>Panier</Text>
          </TouchableOpacity>

          {/* Profile Tab */}
          <TouchableOpacity
              style={styles.navItem}
              accessible={true}
              accessibilityRole="tab"
              accessibilityLabel="Profil"
              accessibilityHint="Voir ou modifier votre profil"
              accessibilityState={profileColors.accessibilityState}
              onPress={() => router.push("/(tabs)/profile")}
          >
            <User size={24} color={profileColors.iconColor} />
            <Text style={profileColors.textStyle}>Profil</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  bottomNav: {
    flexDirection: "row",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingVertical: 8,
    paddingHorizontal: 8,
    justifyContent: "space-around",
    zIndex: 1000, // Ensure the tab bar is on top
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    flex: 1,
  },
  navText: {
    fontSize: 10,
    color: "#666",
    marginTop: 4,
    textAlign: "center",
  },
  navTextActive: {
    color: "#000",
    fontWeight: "500",
  },
});
