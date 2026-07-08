// components/auth/LoginForm.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Link } from "expo-router";

interface LoginFormProps {
  email: string;
  password: string;
  isSubmitting: boolean;
  setEmail: (text: string) => void;
  setPassword: (text: string) => void;
  handleLogin: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({
  email,
  password,
  isSubmitting,
  setEmail,
  setPassword,
  handleLogin,
}) => {
  return (
    <View style={styles.form}>
      <View style={styles.inputGroup}>
        <Text style={styles.label} accessible={true} accessibilityRole="text">
          E-mail
        </Text>
        <TextInput
          style={styles.input}
          placeholder="johndoe@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          accessible={true}
          accessibilityLabel="Champ pour l'email"
          accessibilityHint="Entrez votre adresse e-mail"
          importantForAccessibility="yes"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label} accessible={true} accessibilityRole="text">
          Mot de passe
        </Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••••••"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          accessible={true}
          accessibilityLabel="Champ pour le mot de passe"
          accessibilityHint="Entrez votre mot de passe"
          importantForAccessibility="yes"
        />
        <TouchableOpacity
          style={styles.forgotPassword}
          accessible={true}
          accessibilityLabel="Mot de passe oublié"
          accessibilityRole="button"
          accessibilityHint="Touchez pour réinitialiser votre mot de passe"
        >
          <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={isSubmitting}
        accessible={true}
        accessibilityLabel="Se connecter"
        accessibilityRole="button"
        accessibilityState={{ disabled: isSubmitting }}
        accessibilityHint="Touchez pour vous connecter à votre compte"
      >
        {isSubmitting ? (
          <ActivityIndicator
            color="#fff"
            accessibilityLabel="Chargement en cours"
            accessibilityHint="Veuillez patienter pendant la connexion"
          />
        ) : (
          <Text style={styles.buttonText}>Se connecter</Text>
        )}
      </TouchableOpacity>

      <View
        style={styles.registerContainer}
        accessible={true}
        accessibilityRole="text"
      >
        <Text style={styles.registerText}>Pas encore de compte ? </Text>
        <Link href="/(auth)/register" asChild>
          <TouchableOpacity
            accessible={true}
            accessibilityLabel="S'inscrire"
            accessibilityRole="link"
            accessibilityHint="Touchez pour créer un nouveau compte"
          >
            <Text style={styles.registerLink}>S'inscrire</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: "#333",
  },
  input: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: 8,
  },
  forgotPasswordText: {
    color: "#000",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#000",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginBottom: 24,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e0e0e0",
  },
  dividerText: {
    marginHorizontal: 16,
    color: "#666",
    fontSize: 14,
  },
  socialButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginBottom: 24,
  },
  socialButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  socialIcon: {
    width: 24,
    height: 24,
  },
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
  },
  registerText: {
    color: "#666",
  },
  registerLink: {
    color: "#000",
    fontWeight: "600",
    fontSize: 14,
  },
});

export default LoginForm;