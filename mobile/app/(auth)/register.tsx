// app/(auth)/register.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  AccessibilityInfo
} from "react-native";
import { Link, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../hooks/useAuth";
import RegisterForm from "../../components/auth/RegisterForm";

export default function RegisterScreen() {
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptNewsletter, setAcceptNewsletter] = useState(false);
  const router = useRouter();
  const { register } = useAuth();

  const handleRegister = async () => {
    if (
      !username ||
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !confirmPassword ||
      !phoneNumber ||
      !billingAddress
    ) {
      alert("Veuillez remplir tous les champs");
      AccessibilityInfo.announceForAccessibility("Veuillez remplir tous les champs");
      return;
    }

    if (password !== confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      AccessibilityInfo.announceForAccessibility("Veuillez remplir tous les champs");
      return;
    }

    if (!acceptTerms) {
      alert("Veuillez accepter les conditions générales");
      AccessibilityInfo.announceForAccessibility("Veuillez accepter les conditions générales");
      return;
    }

    const success = await register({
      username,
      email,
      password,
      first_name: firstName,
      last_name: lastName,
      phone_number: phoneNumber,
      billing_address: billingAddress,
    });

    if (success) {
      router.replace("/(auth)/login");
      AccessibilityInfo.announceForAccessibility("Inscription réussie, vous allez être redirigé vers la page de connexion");
    } else {
      alert("Une erreur est survenue lors de l'inscription");
      AccessibilityInfo.announceForAccessibility("Une erreur est survenue lors de l'inscription");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        accessible={true}
        accessibilityLabel="Formulaire d'inscription"
      >
        <Text
          style={styles.title}
          accessible={true}
          accessibilityRole="header"
        >
          Inscription 👋
        </Text>
        <Text style={styles.subtitle} accessible={true}>
          Créer un compte
        </Text>
        <Text
          style={styles.description}
          accessible={true}
          accessibilityHint="Description de la page d'inscription"
        >
          Rejoignez-nous pour profiter d'une expérience d'achat personnalisée
        </Text>

        <RegisterForm
          username={username}
          firstName={firstName}
          lastName={lastName}
          email={email}
          password={password}
          confirmPassword={confirmPassword}
          phoneNumber={phoneNumber}
          billingAddress={billingAddress}
          acceptTerms={acceptTerms}
          acceptNewsletter={acceptNewsletter}
          setUsername={setUsername}
          setFirstName={setFirstName}
          setLastName={setLastName}
          setEmail={setEmail}
          setPassword={setPassword}
          setConfirmPassword={setConfirmPassword}
          setPhoneNumber={setPhoneNumber}
          setBillingAddress={setBillingAddress}
          setAcceptTerms={setAcceptTerms}
          setAcceptNewsletter={setAcceptNewsletter}
          handleRegister={handleRegister}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
  },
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
    paddingHorizontal: 16,
    justifyContent: "space-around",
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
  },
  navText: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  navTextActive: {
    color: "#000",
    fontWeight: "500",
  },
});