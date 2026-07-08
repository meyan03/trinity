import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View, AccessibilityInfo } from 'react-native';
import { useRouter } from "expo-router";
import Header from './Header';
import SearchBar from './SearchBar';
import QuickActions from './QuickActions';
import HowItWorks from './HowItWorks';
import QuickActionCard from './QuickActionCard';
import { useAuth } from "@/hooks/useAuth";


export default function HomePage() {
    const router = useRouter();
    const { logout } = useAuth();

    const handleLogout = async () => {
        AccessibilityInfo.announceForAccessibility("Déconnexion en cours...");
        await logout();
        router.replace("/(auth)/login");
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            <View style={styles.container}>
                <View style={styles.headerContainer}>
                    <Header />
                    <SearchBar />
                </View>

                <ScrollView
                    style={styles.scrollContainer}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={true}
                    accessibilityLabel="Écran d'accueil"
                >
                    <QuickActions />
                    <HowItWorks />

                    {/* New Product List Button with accessibility */}
                    <View
                        style={styles.productButtonContainer}
                        accessible={false} // Container shouldn't be focusable
                    >
                        <QuickActionCard
                            icon="log-out"
                            title="Déconnexion"
                            subtitle="Se déconnecter de l'application"
                            onPress={handleLogout}
                            darkMode
                        />
                    </View>

                    <View style={styles.bottomSpacer} />
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
    },
    headerContainer: {
        // Fixed content at top
        backgroundColor: '#fff',
        zIndex: 1, // Ensure it stays on top
    },
    scrollContainer: {
        flex: 1,
    },
    scrollContent: {
        // Do NOT use flex: 1 here
        paddingBottom: 60, // Account for tab bar height
    },
    productButtonContainer: {
        paddingHorizontal: 20,
        marginTop: 20,
        marginBottom: 10,
    },
    bottomSpacer: {
        height: 60, // Ensure enough padding at the bottom for tab navigation
    }
});


