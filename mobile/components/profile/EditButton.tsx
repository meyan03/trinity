import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

interface EditButtonProps {
  onPress: () => void;
  label?: string;
}

const EditButton: React.FC<EditButtonProps> = ({
  onPress,
  label = "Modifier le profil"
}) => {
  return (
    <TouchableOpacity
      style={styles.editButton}
      onPress={onPress}
      accessible={true}
      accessibilityLabel={label}
      accessibilityHint={`Touchez pour ${label.toLowerCase()}`}
    >
      <FontAwesome name="edit" size={20} color="#fff" style={styles.editIcon} />
      <Text style={styles.editButtonText}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  editButton: {
    backgroundColor: "#000",
    borderRadius: 8,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 20,
  },
  editIcon: {
    marginRight: 10,
  },
  editButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default EditButton;
