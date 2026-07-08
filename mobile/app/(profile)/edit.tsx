import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Text,
  Alert,
  AccessibilityInfo,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../hooks/useAuth";
import { apiService } from "../../services/api";
import type { UserData } from "../../services/api";

// Composants
import PageHeader from "../../components/profile/PageHeader";
import ProfileIcon from "../../components/profile/ProfileIcon";
import ProfileEditForm from "../../components/profile/ProfileEditForm";
import SaveButton from "../../components/profile/SaveButton";
import PasswordConfirmModal from "../../components/profile/PasswordConfirmModal";

export default function EditProfileScreen() {
  const { token, userId, refreshTokenFn, checkAuth } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    billing_address: "",
  });
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      if (userId && token) {
        try {
          setLoading(true);
          const response = await apiService.getUserProfile(userId, token);
          setUserData(response);
          setFormData({
            username: response.username || "",
            first_name: response.first_name || "",
            last_name: response.last_name || "",
            email: response.email || "",
            phone_number: response.phone_number || "",
            billing_address: response.billing_address || "",
          });
        } catch (error: any) {
          console.error(
            "Erreur lors de la récupération des informations de l'utilisateur:",
            error
          );
          if (error.message === "HTTP error! status: 401") {
            const success = await refreshTokenFn();

            if (success) {
              fetchUserData();
            } else {
              console.warn("Le refresh token est invalide, déconnexion.");
              checkAuth();
            }
          } else {
            console.warn("Erreur inconnue, déconnexion.");
            checkAuth();
          }
        } finally {
          setLoading(false);
        }
      }
    };

    fetchUserData();
  }, [userId, token, refreshTokenFn, checkAuth]);

  const handleFormDataChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBack = () => {
    router.back();
  };

  const handleSave = async () => {
    if (!userData || !token || !userId) return;

    // Validation basique
    if (!formData.username || !formData.email || !formData.first_name || !formData.last_name) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs obligatoires");
      AccessibilityInfo.announceForAccessibility("Veuillez remplir tous les champs obligatoires");
      return;
    }

    // Afficher la modal pour demander le mot de passe
    setPasswordModalVisible(true);
  };

  const handleConfirmUpdate = async () => {
    if (!password || !userId || !token) {
      Alert.alert("Erreur", "Veuillez entrer votre mot de passe");
      return;
    }

    try {
      setSaving(true);
      setPasswordModalVisible(false);

      // Préparation des données à envoyer au backend
      const dataToUpdate = {
        username: formData.username,
        email: formData.email,
        first_name: formData.first_name,
        last_name: formData.last_name,
        phone_number: formData.phone_number || "",
        billing_address: formData.billing_address || "",
        password: password, // Inclure le mot de passe dans la requête
      };

      const response = await apiService.updateUserProfile(
        userId,
        dataToUpdate
      );

      // Mise à jour des données locales
      setUserData(response);

      Alert.alert("Succès", "Profil mis à jour avec succès");
      AccessibilityInfo.announceForAccessibility("Profil mis à jour avec succès");
      router.back();
    } catch (error: any) {
      console.error("Erreur lors de la mise à jour du profil:", error);
      Alert.alert(
        "Erreur",
        error.message || "Une erreur est survenue lors de la mise à jour du profil"
      );
      AccessibilityInfo.announceForAccessibility("Une erreur est survenue lors de la mise à jour du profil");
    } finally {
      setSaving(false);
      setPassword("");
    }
  };

  const handleCancelModal = () => {
    setPasswordModalVisible(false);
    setPassword("");
  };

  if (loading) {
    return (
      <SafeAreaView
        style={styles.container}
        accessible={true}
        accessibilityLabel="Chargement des informations du profil"
      >
        <View style={styles.content}>
          <ActivityIndicator size="large" color="#000" />
          <Text
            style={styles.loadingText}
            accessible={true}
            accessibilityRole="text"
          >
            Chargement des informations...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!userData) {
    return (
      <SafeAreaView
        style={styles.container}
        accessible={true}
        accessibilityLabel="Erreur de chargement du profil"
      >
        <View style={styles.content}>
          <Text
            accessible={true}
            accessibilityRole="text"
          >
            Impossible de charger les informations du profil.
          </Text>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleBack}
            accessible={true}
            accessibilityLabel="Retour"
            accessibilityHint="Retourner à la page précédente"
          >
            <Text style={styles.buttonText}>Retour</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      accessible={true}
      accessibilityLabel="Modifier le profil"
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <PageHeader title="Modifier le profil" onBack={handleBack} />
        <ProfileIcon />
        <ProfileEditForm
          formData={formData}
          handleFormDataChange={handleFormDataChange}
        />
        <View style={{ marginBottom: 20 }} />
        <SaveButton
          onPress={handleSave}
          loading={saving}
        />
      </ScrollView>

      <PasswordConfirmModal
        visible={passwordModalVisible}
        password={password}
        setPassword={setPassword}
        onCancel={handleCancelModal}
        onConfirm={handleConfirmUpdate}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  scrollContent: {
    paddingBottom: 30,
  },
  actionButton: {
    backgroundColor: "#000",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    marginTop: 20,
    width: 200,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
