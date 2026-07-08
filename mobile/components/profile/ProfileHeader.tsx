import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ProfileHeader = () => {
  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityLabel="En-tête de la page de profil"
    >
      <Text style={styles.title} accessible={true} accessibilityRole="header">
        Mon profil 👤
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
});

export default ProfileHeader;
