import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
} from "react-native";

interface ProfileEditFormProps {
  formData: {
    username: string;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    billing_address: string;
  };
  handleFormDataChange: (field: string, value: string) => void;
}

const ProfileEditForm: React.FC<ProfileEditFormProps> = ({
  formData,
  handleFormDataChange,
}) => {
  return (
    <View style={styles.formContainer}>
      <View style={styles.inputGroup}>
        <Text
          style={styles.label}
          accessible={true}
          accessibilityRole="text"
        >
          Nom d'utilisateur *
        </Text>
        <TextInput
          style={styles.input}
          value={formData.username}
          onChangeText={(text) => handleFormDataChange("username", text)}
          placeholder="Nom d'utilisateur"
          accessible={true}
          accessibilityLabel="Champ pour le nom d'utilisateur"
          accessibilityHint="Entrez votre nom d'utilisateur"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text
          style={styles.label}
          accessible={true}
          accessibilityRole="text"
        >
          Prénom *
        </Text>
        <TextInput
          style={styles.input}
          value={formData.first_name}
          onChangeText={(text) => handleFormDataChange("first_name", text)}
          placeholder="Prénom"
          accessible={true}
          accessibilityLabel="Champ pour le prénom"
          accessibilityHint="Entrez votre prénom"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text
          style={styles.label}
          accessible={true}
          accessibilityRole="text"
        >
          Nom *
        </Text>
        <TextInput
          style={styles.input}
          value={formData.last_name}
          onChangeText={(text) => handleFormDataChange("last_name", text)}
          placeholder="Nom"
          accessible={true}
          accessibilityLabel="Champ pour le nom"
          accessibilityHint="Entrez votre nom"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text
          style={styles.label}
          accessible={true}
          accessibilityRole="text"
        >
          Email *
        </Text>
        <TextInput
          style={styles.input}
          value={formData.email}
          onChangeText={(text) => handleFormDataChange("email", text)}
          placeholder="Email"
          keyboardType="email-address"
          accessible={true}
          accessibilityLabel="Champ pour l'email"
          accessibilityHint="Entrez votre adresse email"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text
          style={styles.label}
          accessible={true}
          accessibilityRole="text"
        >
          Numéro de téléphone
        </Text>
        <TextInput
          style={styles.input}
          value={formData.phone_number}
          onChangeText={(text) => handleFormDataChange("phone_number", text)}
          placeholder="Numéro de téléphone"
          keyboardType="phone-pad"
          accessible={true}
          accessibilityLabel="Champ pour le numéro de téléphone"
          accessibilityHint="Entrez votre numéro de téléphone"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text
          style={styles.label}
          accessible={true}
          accessibilityRole="text"
        >
          Adresse de facturation
        </Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={formData.billing_address}
          onChangeText={(text) => handleFormDataChange("billing_address", text)}
          placeholder="Adresse de facturation"
          multiline
          numberOfLines={4}
          accessible={true}
          accessibilityLabel="Champ pour l'adresse de facturation"
          accessibilityHint="Entrez votre adresse de facturation"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 10,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  inputGroup: {
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: "#666",
  },
  input: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
});

export default ProfileEditForm;
