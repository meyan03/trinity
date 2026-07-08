import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAuth } from "../../hooks/useAuth";
import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileInfoCard from "../../components/profile/ProfileInfoCard";
import ProfileMenuItem from "../../components/profile/ProfileMenuItem";
import { apiService } from "../../services/api";
import { Feather } from "@expo/vector-icons";

interface UserData {
  id: number;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  billing_address: string;
}

interface ProfileScreenProps {}

export default function ProfileScreen({}: ProfileScreenProps) {
  const { token, userId, logout, refreshTokenFn, checkAuth } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      if (userId && token) {
        try {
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
        }
      }
    };

    fetchUserData();
  }, [userId, token, refreshTokenFn, checkAuth]);

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  if (!userData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text>Chargement des informations du profil...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={styles.container}
      accessible={true}
      accessibilityLabel="Page de profil"
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ProfileHeader />
        <ProfileInfoCard
          name={`${userData.first_name} ${userData.last_name}`}
          email={userData.email}
        />

        <ProfileMenuItem
          title="Voir les détails du profil"
          icon="user"
          onPress={() => router.push("/(profile)/details")}
        />
        <ProfileMenuItem
          title="Modifier le profil"
          icon="edit"
          onPress={() => router.push("/(profile)/edit")}
        />
        <ProfileMenuItem
          title="Historique des commandes"
          icon="clock"
          onPress={() => {
            /* Ajouter la navigation vers l'historique des commandes */
          }}
        />
        <ProfileMenuItem
          title="Moyens de paiement"
          icon="credit-card"
          onPress={() => {
            /* Ajouter la navigation vers les moyens de paiement */
          }}
        />
        <ProfileMenuItem
          title="Adresses de livraison"
          icon="map-pin"
          onPress={() => {
            /* Ajouter la navigation vers les adresses de livraison */
          }}
        />
        <ProfileMenuItem
          title="Notifications"
          icon="bell"
          onPress={() => {
            /* Ajouter la navigation vers les notifications */
          }}
        />
        <ProfileMenuItem
          title="Aide & Support"
          icon="help-circle"
          onPress={() => {
            /* Ajouter la navigation vers l'aide et le support */
          }}
        />

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          accessible={true}
          accessibilityLabel="Se déconnecter"
          accessibilityHint="Déconnectez-vous de votre compte"
        >
          <View style={styles.logoutButtonContent}>
            <Feather name="log-out" size={20} color="red" />
            <Text style={styles.logoutButtonText}>Se déconnecter</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },
  scrollContent: {
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  logoutButton: {
    marginTop: 20,
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: "#ffebee",
    marginHorizontal: 20,
    borderRadius: 12,
  },
  logoutButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutButtonText: {
    color: "red",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  version: {
    textAlign: "center",
    marginTop: 20,
    color: "#999",
  },
  scrollContentWithMargins: {
    paddingTop: 20,
    flexGrow: 1,
    justifyContent: "flex-start",
  },
});
