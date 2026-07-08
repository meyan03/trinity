import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

interface CheckboxNewsletterProps {
  acceptNewsletter: boolean;
  setAcceptNewsletter: (value: boolean) => void;
}

const CheckboxNewsletter: React.FC<CheckboxNewsletterProps> = ({
  acceptNewsletter,
  setAcceptNewsletter,
}) => {
  return (
    <TouchableOpacity
      style={styles.checkbox}
      onPress={() => setAcceptNewsletter(!acceptNewsletter)}
      activeOpacity={0.7}
      accessible={true}
      accessibilityRole="checkbox"
      accessibilityLabel="Accepter de recevoir la newsletter"
      accessibilityState={{ checked: acceptNewsletter }}
      accessibilityHint="Cochez cette case pour recevoir nos offres par email"
    >
      <View
        style={[
          styles.checkboxBox,
          acceptNewsletter && styles.checkboxChecked,
        ]}
      >
        {acceptNewsletter && <View style={styles.checkmark} />}
      </View>
      <Text style={styles.checkboxText}>
        Je souhaite recevoir les offres promotionnelles et les actualités par
        e-mail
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
});

export default CheckboxNewsletter;