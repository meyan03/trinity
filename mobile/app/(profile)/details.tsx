import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../hooks/useAuth";
import { apiService } from "../../services/api";
import type { UserData } from "../../services/api";
import { ChevronLeft } from "lucide-react-native";

import ProfileIcon from "../../components/profile/ProfileIcon";
import ProfileInfoItem from "../../components/profile/ProfileInfoItem";
import EditButton from "../../components/profile/EditButton";

export default function ProfileDetailsScreen() {
  const { token, userId, refreshTokenFn, checkAuth } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      if (userId && token) {
        try {
          setLoading(true);
          const response = await apiService.getUserProfile(userId, token);
          setUserData(response);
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

  const handleEditProfile = () => {
    router.push("/edit");
  };

  const handleBack = () => {
    router.back();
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
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      accessible={true}
      accessibilityLabel="Détails du profil"
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          accessible={true}
          accessibilityLabel="Retour"
          accessibilityHint="Retourner à la page précédente"
          accessibilityRole="button"
        >
          <ChevronLeft size={24} color="#000" strokeWidth={1.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mon Profil</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ProfileIcon />

        <View style={styles.infoContainer}>
          <ProfileInfoItem
            label="Nom d'utilisateur"
            value={userData.username || "Non défini"}
            icon="user"
          />
          <ProfileInfoItem
            label="Prénom"
            value={userData.first_name || "Non défini"}
            icon="user"
          />
          <ProfileInfoItem
            label="Nom"
            value={userData.last_name || "Non défini"}
            icon="user"
          />
          <ProfileInfoItem
            label="Email"
            value={userData.email || "Non défini"}
            icon="envelope"
          />
          <ProfileInfoItem
            label="Téléphone"
            value={userData.phone_number || "Non défini"}
            icon="phone"
          />
          <ProfileInfoItem
            label="Adresse de facturation"
            value={userData.billing_address || "Non définie"}
            icon="map-marker"
            isLast={true}
          />
        </View>

        <EditButton onPress={handleEditProfile} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40, // Pour équilibrer le header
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
  infoContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
});
