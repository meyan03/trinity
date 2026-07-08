import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";

interface ProfileInfoCardProps {
  name: string;
  email: string;
}

const ProfileInfoCard: React.FC<ProfileInfoCardProps> = ({ name, email }) => {
  const router = useRouter();

  const handlePress = () => {
    router.push("/(profile)/details");
  };

  return (
    <TouchableOpacity
      style={styles.card}
      accessible={true}
      accessibilityLabel={`Informations du profil: Nom ${name}, Email ${email}`}
      accessibilityHint="Touchez pour voir les détails de votre profil"
      onPress={handlePress}
    >
      <View style={styles.iconContainer}>
        <Feather name="user" size={30} color="#333" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
      <Feather name="chevron-right" size={24} color="#999" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    marginHorizontal: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  iconContainer: {
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  email: {
    fontSize: 14,
    color: "#666",
  },
});

export default ProfileInfoCard;
