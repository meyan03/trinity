import React from "react";
import { View, StyleSheet } from "react-native";
import { User } from "lucide-react-native";

const ProfileIcon: React.FC = () => {
  return (
    <View
      style={styles.profileIconContainer}
      accessible={true}
      accessibilityLabel="Icône de profil"
    >
      <View style={styles.profileIcon}>
        <User size={50} color="#aaa" strokeWidth={1.5} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  profileIconContainer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  profileIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ProfileIcon;
