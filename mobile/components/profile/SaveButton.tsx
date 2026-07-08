import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Save } from "lucide-react-native";

interface SaveButtonProps {
  onPress: () => void;
  loading: boolean;
  label?: string;
}

const SaveButton: React.FC<SaveButtonProps> = ({
  onPress,
  loading,
  label = "Enregistrer"
}) => {
  return (
    <TouchableOpacity
      style={styles.saveButton}
      onPress={onPress}
      disabled={loading}
      accessible={true}
      accessibilityLabel={`${label} les modifications`}
      accessibilityHint={`${label} les modifications apportées au profil`}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <>
          <Save
            size={20}
            color="#fff"
            strokeWidth={2}
            style={styles.saveIcon}
          />
          <Text style={styles.saveButtonText}>{label}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  saveButton: {
    backgroundColor: "#000",
    borderRadius: 8,
    padding: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
  },
  saveIcon: {
    marginRight: 10,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default SaveButton;
