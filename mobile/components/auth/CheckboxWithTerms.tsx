import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface CheckboxWithTermsProps {
  acceptTerms: boolean;
  setAcceptTerms: (value: boolean) => void;
}

const CheckboxWithTerms: React.FC<CheckboxWithTermsProps> = ({
  acceptTerms,
  setAcceptTerms,
}) => {
  return (
    <TouchableOpacity
      style={styles.checkbox}
      onPress={() => setAcceptTerms(!acceptTerms)}
      activeOpacity={0.7}
      accessible={true}
      accessibilityRole="checkbox"
      accessibilityLabel="Accepter les conditions générales d'utilisation"
      accessibilityState={{ checked: acceptTerms }}
      accessibilityHint="Cochez cette case pour accepter les conditions générales"
    >
      <View
        style={[styles.checkboxBox, acceptTerms && styles.checkboxChecked]}
      >
        {acceptTerms && <View style={styles.checkmark} />}
      </View>
      <Text style={styles.checkboxText}>
        J'accepte les{" "}
        <Text style={styles.textLink}>
          conditions générales d'utilisation
        </Text>{" "}
        et la{" "}
        <Text style={styles.textLink}>politique de confidentialité</Text>
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  checkbox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginVertical: 2,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#333",
    marginTop: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  checkmark: {
    width: 10,
    height: 10,
    backgroundColor: "#fff",
    borderRadius: 1,
  },
  checkboxText: {
    flex: 1,
    fontSize: 13,
    color: "#444",
    lineHeight: 18,
  },
  textLink: {
    color: "#000",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

export default CheckboxWithTerms;