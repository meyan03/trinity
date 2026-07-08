import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Modal, ScrollView, Image } from 'react-native';
import { router } from 'expo-router';

interface ProductDetailsModalProps {
    product: any;
    visible: boolean;
    onClose: () => void;
    screenReaderEnabled: boolean;
    onViewDetails?: () => void;
    onAddToCart?: (productId: string, quantity: number) => void;
}

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
                                                                     product,
                                                                     visible,
                                                                     onClose,
                                                                     screenReaderEnabled,
                                                                     onViewDetails,
                                                                     onAddToCart
                                                                 }) => {

    // Default handler if onViewDetails is not provided
    const handleViewDetails = () => {
        if (onViewDetails) {
            onViewDetails();
        } else {
            // Navigate using barcode as the primary parameter
            router.push(`/(tabs)/products/${product.barcode}?fromScanner=true`);
            onClose(); // Close the modal after navigation
        }
    };

    // Handler for adding the product to cart
    const handleAddToCart = () => {
        if (onAddToCart) {
            onAddToCart(product.id, 1);
        } else {
            // Default fallback if handler not provided
            console.log('Add to cart not implemented');
        }
    };

    // Make sure product exists to avoid rendering issues
    if (!product) {
        return null;
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <ScrollView contentContainerStyle={styles.modalScroll}>
                        <Text style={styles.productTitle}>{product.name || 'Produit'}</Text>
                        <Text style={styles.productBrand}>{product.brand || 'Marque non disponible'}</Text>

                        {product.picture && (
                            <Image
                                source={{ uri: product.picture }}
                                style={styles.productImage}
                                resizeMode="contain"
                                accessible={true}
                                accessibilityLabel={`Image de ${product.name || 'produit'}`}
                            />
                        )}

                        <Text style={styles.productPrice}>
                            {product.price !== undefined && product.price !== null
                                ? `${product.price} €`
                                : 'Prix non disponible'}
                        </Text>

                        {/*{product.available_quantity !== undefined && product.available_quantity !== null && (*/}
                        {/*    <Text style={styles.productDetail}>*/}
                        {/*        Quantité : {product.available_quantity}*/}
                        {/*    </Text>*/}
                        {/*)}*/}

                        <View style={styles.buttonContainer}>
                            {/* Add to Cart Button */}
                            {onAddToCart && (
                                <TouchableOpacity
                                    style={styles.actionButton}
                                    onPress={handleAddToCart}
                                    accessibilityLabel="Ajouter au panier"
                                    accessibilityHint="Ajoute ce produit à votre panier"
                                >
                                    <Text style={styles.actionButtonText}>Ajouter au panier</Text>
                                </TouchableOpacity>
                            )}

                            {/* View Details Button */}
                            <TouchableOpacity
                                style={[styles.actionButton, styles.viewDetailsButton]}
                                onPress={handleViewDetails}
                                accessibilityLabel="Voir les détails"
                                accessibilityHint="Affiche tous les détails de ce produit"
                            >
                                <Text style={styles.actionButtonText}>Voir les détails</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Close Button */}
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={onClose}
                            accessibilityLabel="Fermer"
                            accessibilityHint="Ferme cette fenêtre"
                        >
                            <Text style={styles.closeButtonText}>Fermer</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    // Your existing styles
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    modalScroll: {
        alignItems: 'center',
        width: '100%',
    },
    productTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center'
    },
    productBrand: {
        fontSize: 18,
        color: '#555',
        marginBottom: 15,
    },
    productImage: {
        width: 250,
        height: 250,
        marginVertical: 15,
        borderRadius: 8,
    },
    productPrice: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'black',
        marginVertical: 10,
    },
    productDetail: {
        fontSize: 16,
        marginBottom: 8,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 15,
    },
    actionButton: {
        flex: 1,
        backgroundColor: '#000000',
        padding: 12,
        borderRadius: 8,
        marginHorizontal: 5,
        alignItems: 'center',
    },
    viewDetailsButton: {
        backgroundColor: '#000000',
    },
    actionButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        width: '100%',
    },
    closeButton: {
        backgroundColor: 'black',
        padding: 12,
        borderRadius: 8,
        marginTop: 20,
        width: '100%',
        alignItems: 'center',
    },
    closeButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ProductDetailsModal;
