import React from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text
} from "react-native";
import { Link } from "expo-router";
import InputGroup from "./InputGroup";
import CheckboxWithTerms from "./CheckboxWithTerms";
import CheckboxNewsletter from "./CheckboxNewsletter";

interface RegisterFormProps {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  billingAddress: string;
  acceptTerms: boolean;
  acceptNewsletter: boolean;
  setUsername: (text: string) => void;
  setFirstName: (text: string) => void;
  setLastName: (text: string) => void;
  setEmail: (text: string) => void;
  setPassword: (text: string) => void;
  setConfirmPassword: (text: string) => void;
  setPhoneNumber: (text: string) => void;
  setBillingAddress: (text: string) => void;
  setAcceptTerms: (value: boolean) => void;
  setAcceptNewsletter: (value: boolean) => void;
  handleRegister: () => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({
  username,
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
  phoneNumber,
  billingAddress,
  acceptTerms,
  acceptNewsletter,
  setUsername,
  setFirstName,
  setLastName,
  setEmail,
  setPassword,
  setConfirmPassword,
  setPhoneNumber,
  setBillingAddress,
  setAcceptTerms,
  setAcceptNewsletter,
  handleRegister,
}) => {
  return (
    <View style={styles.form}>
      <View style={styles.nameContainer}>
        <View style={[styles.inputGroup, styles.nameInput]}>
          <InputGroup
            label="Nom"
            placeholder="Doe"
            value={lastName}
            onChangeText={setLastName}
            accessibilityLabel="Champ pour le nom"
            accessibilityHint="Entrez votre nom de famille"
          />
        </View>

        <View style={[styles.inputGroup, styles.nameInput]}>
          <InputGroup
            label="Prénom"
            placeholder="John"
            value={firstName}
            onChangeText={setFirstName}
            accessibilityLabel="Champ pour le prénom"
            accessibilityHint="Entrez votre prénom"
          />
        </View>
      </View>

      <InputGroup
        label="E-mail"
        placeholder="johndoe@example.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        accessibilityLabel="Champ pour l'email"
        accessibilityHint="Entrez votre adresse e-mail"
      />

      <InputGroup
        label="Créer un mot de passe"
        placeholder="••••••••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        accessibilityLabel="Champ pour créer un mot de passe"
        accessibilityHint="Créez un mot de passe sécurisé"
      />

      <InputGroup
        label="Confirmer le mot de passe"
        placeholder="••••••••••••"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry={true}
        accessibilityLabel="Champ pour confirmer le mot de passe"
        accessibilityHint="Confirmez votre mot de passe en le saisissant à nouveau"
      />

      <InputGroup
        label="Nom d'utilisateur"
        placeholder="johndoe"
        value={username}
        onChangeText={setUsername}
        accessibilityLabel="Champ pour le nom d'utilisateur"
        accessibilityHint="Entrez un nom d'utilisateur unique"
      />

      <InputGroup
        label="Téléphone"
        placeholder="+33 6 12 34 56 78"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
        accessibilityLabel="Champ pour le numéro de téléphone"
        accessibilityHint="Entrez votre numéro de téléphone"
      />

      <InputGroup
        label="Adresse"
        placeholder="123 rue Example, 75000 Paris"
        value={billingAddress}
        onChangeText={setBillingAddress}
        multiline={true}
        accessibilityLabel="Champ pour l'adresse"
        accessibilityHint="Entrez votre adresse complète"
      />

      <CheckboxWithTerms
        acceptTerms={acceptTerms}
        setAcceptTerms={setAcceptTerms}
      />

      <CheckboxNewsletter
        acceptNewsletter={acceptNewsletter}
        setAcceptNewsletter={setAcceptNewsletter}
      />

      <TouchableOpacity
        style={[styles.button, !acceptTerms && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={!acceptTerms}
        activeOpacity={0.8}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel="Bouton d'inscription"
        accessibilityState={{ disabled: !acceptTerms }}
        accessibilityHint="Touchez pour finaliser votre inscription"
      >
        <Text style={styles.buttonText}>S'inscrire</Text>
      </TouchableOpacity>

      <View style={styles.loginContainer} accessible={true} accessibilityRole="text">
        <Text style={styles.loginText}>Déjà un compte ? </Text>
        <Link href="/(auth)/login" asChild>
          <TouchableOpacity
            accessible={true}
            accessibilityRole="link"
            accessibilityLabel="Se connecter"
            accessibilityHint="Touchez pour aller à la page de connexion"
          >
            <Text style={styles.loginLink}>Se connecter</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    gap: 16,
  },
  nameContainer: {
    flexDirection: "row",
    gap: 12,
  },
  nameInput: {
    flex: 1,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
    marginLeft: 2,
  },
  input: {
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: "#333",
  },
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
  button: {
    backgroundColor: "#000",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 16,
    paddingVertical: 4,
  },
  loginText: {
    color: "#666",
    fontSize: 14,
  },
  loginLink: {
    color: "#000",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default RegisterForm;