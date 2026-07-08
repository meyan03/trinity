import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert, ActivityIndicator, Vibration } from 'react-native';
import { Camera } from 'expo-camera';
import { router } from 'expo-router';
import { apiService } from '@/services/api';
import BarcodeScanner from '@/components/scanner/BarcodeScanner';
import ProductDetailsModal from '@/components/scanner/ProductDetailsModal';
import AccessibilityManager from '@/components/scanner/AccessibilityManager';
import * as Haptics from 'expo-haptics';

export default function BarcodeScannerScreen() {
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);
    const [scanned, setScanned] = useState(false);
    const [loading, setLoading] = useState(false);
    const [product, setProduct] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [scanHistory, setScanHistory] = useState<string[]>([]);

    // Get access to screen reader state from our AccessibilityManager
    const { screenReaderEnabled, announceForAccessibility } = AccessibilityManager();

    // Request camera permission as soon as the component mounts
    useEffect(() => {
        const getCameraPermission = async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');

            if (status !== 'granted') {
                Alert.alert(
                    "Autorisation Requise",
                    "L'accès à la caméra est nécessaire pour scanner les codes-barres",
                    [
                        {
                            text: "Paramètres",
                            onPress: () => {
                                // This would ideally open settings, but we'll just go back for now
                                router.back();
                            }
                        },
                        {
                            text: "Retour",
                            onPress: () => router.back()
                        }
                    ]
                );
            }
        };

        getCameraPermission();

        // Load scan history from storage (mock implementation)
        const loadScanHistory = async () => {
            // In a real app, you would use AsyncStorage or another persistence solution
            // const storedHistory = await AsyncStorage.getItem('scanHistory');
            // if (storedHistory) setScanHistory(JSON.parse(storedHistory));
        };

        loadScanHistory();
    }, []);

    const fetchProductDetails = async (barcode: string) => {
        try {
            setLoading(true);
            // Add timeout for API calls
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Délai d\'attente dépassé')), 10000)
            );

            const productData = await Promise.race([
                apiService.getProductByBarcode(barcode),
                timeoutPromise
            ]) as any;

            setProduct(productData);
            setLoading(false);
            setModalVisible(true);

            // Add to scan history if not already present
            if (!scanHistory.includes(barcode)) {
                const newHistory = [barcode, ...scanHistory].slice(0, 10); // Keep last 10 only
                setScanHistory(newHistory);
                // In a real app: await AsyncStorage.setItem('scanHistory', JSON.stringify(newHistory));
            }

            if (screenReaderEnabled) {
                announceForAccessibility(
                    `Produit trouvé. ${productData.name} par ${productData.brand}, au prix de ${productData.price} euros`
                );
            } else {
                // Provide haptic feedback for successful scan
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
        } catch (error: any) {
            setLoading(false);
            setError(error.message);

            // Provide haptic feedback for error
            if (!screenReaderEnabled) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            }

            Alert.alert(
                'Produit Non Trouvé',
                `Impossible de trouver le produit avec le code-barres: ${barcode}`,
                [
                    { text: 'Réessayer', onPress: () => setScanned(false) },
                    {
                        text: 'Rechercher manuellement',
                        onPress: () => {
                            router.push({
                                pathname: '/(tabs)/products/products',
                                params: { searchTerm: barcode }
                            });
                        }
                    }
                ]
            );
        }
    };

    const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
        if (scanned) return;

        setScanned(true);

        // Provide haptic feedback when barcode is detected
        if (!screenReaderEnabled) {
            Vibration.vibrate(100);
        }

        if (screenReaderEnabled) {
            announceForAccessibility(`Code-barres détecté. Type: ${type}. Données: ${data}`);
        }

        fetchProductDetails(data);
    };

    const handleCloseModal = () => {
        setModalVisible(false);
        setScanned(false);
    };

    const handleAddToCart = (productId: string, quantity: number = 1) => {
        // Implementation for adding product to cart
        try {
            // Mock implementation - in a real app, you would call your API
            // await apiService.addToCart(productId, quantity);

            if (screenReaderEnabled) {
                announceForAccessibility(`Produit ajouté au panier. Quantité: ${quantity}`);
            } else {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }

            Alert.alert('Succès', 'Produit ajouté au panier');
            setModalVisible(false);
            setScanned(false);
        } catch (error) {
            Alert.alert('Erreur', 'Impossible d\'ajouter le produit au panier');
        }
    };

    const handleViewProductDetails = (productId: string) => {
        // Navigate to the detailed product page
        setModalVisible(false);
        router.push({
            pathname: '/(tabs)/product/[id]',
            params: { id: productId }
        });
    };

    if (hasPermission === null) {
        // Still loading permission state
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text style={styles.text}>Demande d'autorisation de caméra en cours...</Text>
            </View>
        );
    }

    if (hasPermission === false) {
        // Permission denied
        return (
            <View style={styles.container}>
                <Text style={styles.text}>Pas d'accès à la caméra</Text>
                <Text style={styles.subText}>L'accès à la caméra est nécessaire pour scanner les codes-barres.</Text>
                <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                    <Text style={styles.buttonText}>Retour</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Permission granted, show scanner
    return (
        <View style={styles.container}>
            <BarcodeScanner
                onBarcodeScanned={handleBarCodeScanned}
                scanned={scanned}
                screenReaderEnabled={screenReaderEnabled}
            />

            {loading && (
                <View style={styles.loadingOverlay}>
                    <ActivityIndicator size="large" color="#0000ff" />
                    <Text style={styles.loadingText}>Recherche du produit en cours...</Text>
                </View>
            )}

            {error && <Text style={styles.errorText}>{error}</Text>}

            {product && (
                <ProductDetailsModal
                    product={product}
                    visible={modalVisible}
                    onClose={handleCloseModal}
                    screenReaderEnabled={screenReaderEnabled}
                    // In scanner.tsx
                    onViewDetails={() => {
                        // Close modal first
                        setModalVisible(false);

                        // Use barcode for navigation
                        router.push(`/(tabs)/products/${product.barcode}?fromScanner=true`);
                    }}

                    onAddToCart={handleAddToCart}
                />
            )}

            {/* Scanner guide overlay */}
            {!scanned && !loading && (
                <View style={styles.scanGuideOverlay}>
                    <View style={styles.scanFrame} />
                    <Text style={styles.scanInstructionText}>
                        Placez le code-barres dans le cadre
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 18,
        marginBottom: 10,
        textAlign: 'center',
    },
    subText: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
        color: '#666',
    },
    button: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        margin: 10,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    buttonText: {
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold',
    },
    errorText: {
        color: 'red',
        marginTop: 10,
        padding: 10,
        backgroundColor: 'rgba(255,255,255,0.7)',
        borderRadius: 5,
        position: 'absolute',
        bottom: 20,
        alignSelf: 'center',
    },
    loadingOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        color: 'white',
        marginTop: 10,
    },
    recentScanContainer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 10,
        padding: 15,
    },
    recentScanTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    scanGuideOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    scanFrame: {
        width: 250,
        height: 250,
        borderWidth: 2,
        borderColor: '#fff',
        borderRadius: 20,
        backgroundColor: 'transparent',
    },
    scanInstructionText: {
        color: '#fff',
        fontSize: 16,
        marginTop: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    }
});
