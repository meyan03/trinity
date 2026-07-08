// components/ProductDetailView.tsx
import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, Dimensions } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Package, Euro, Barcode, FileText, Info } from 'lucide-react-native';
import { Product } from '@/services/api';
import ProductImageSection from './ProductImageSection';
import ProductInfoRow from './ProductInfoRow';

const { width } = Dimensions.get('window');
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

interface ProductDetailViewProps {
    product: Product;
    fromScanner: boolean;
    screenReaderEnabled: boolean;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({
                                                                 product,
                                                                 fromScanner,
                                                                 screenReaderEnabled
                                                             }) => {
    const formattedPrice = () => {
        if (product.price === undefined || product.price === null) {
            return 'Price not available';
        }

        try {
            if (typeof product.price === 'number') {
                return `${product.price.toFixed(2)}`;
            }
            return `${String(product.price)}`;
        } catch (e) {
            return 'Price format error';
        }
    };

    // Create comprehensive accessibility labels
    const priceAccessibilityLabel = `Price: ${formattedPrice()} euros`;
    const brandAccessibilityLabel = `Brand: ${product.brand || 'Unknown Brand'}`;
    const fullProductDescription = `${product.name || 'Unnamed product'}, ${brandAccessibilityLabel}, ${priceAccessibilityLabel}${product.description ? `, Description: ${product.description}` : ''}`;

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContentContainer}
            accessible={false}
        >
            <ProductImageSection
                product={product}
                fromScanner={fromScanner}
                screenReaderEnabled={screenReaderEnabled}
            />

            <Animated.View
                entering={FadeInUp.delay(200)}
                style={styles.contentContainer}
                accessible={false}
            >
                {/* Product title */}
                <Text
                    style={styles.title}
                    accessible={true}
                    accessibilityRole="header"
                    accessibilityLabel={`Product name: ${product.name || 'No Name'}`}
                >
                    {product.name || 'No Name'}
                </Text>

                {/* Brand */}
                <View
                    style={styles.brandContainer}
                    accessible={true}
                    accessibilityLabel={brandAccessibilityLabel}
                >
                    <Text style={styles.brand}>{product.brand || 'Unknown Brand'}</Text>
                </View>

                {/* Price */}
                <View
                    style={styles.priceContainer}
                    accessible={true}
                    accessibilityLabel={priceAccessibilityLabel}
                    accessibilityRole="text"
                >
                    <Text style={styles.price}>{formattedPrice()}</Text>
                    <Euro
                        size={24}
                        color="#262626"
                        accessibilityLabel="euros"
                        accessible={screenReaderEnabled ? false : true}
                    />
                </View>

                {/* Barcode */}
                {product.barcode && (
                    <ProductInfoRow
                        icon={<Barcode size={20} color="#525252" />}
                        text={product.barcode}
                        accessibilityLabel={`Barcode: ${product.barcode}`}
                    />
                )}

                {/* Product ID */}
                {product.id !== undefined && (
                    <ProductInfoRow
                        icon={<Info size={20} color="#525252" />}
                        text={`ID: ${String(product.id)}`}
                        accessibilityLabel={`Product ID: ${String(product.id)}`}
                    />
                )}

                {/* Description */}
                {product.description && (
                    <View
                        style={styles.descriptionContainer}
                        accessible={true}
                        accessibilityLabel={`Description: ${product.description}`}
                        accessibilityRole="text"
                    >
                        <View
                            style={styles.descriptionHeader}
                            accessible={false}
                            importantForAccessibility="no-hide-descendants"
                        >
                            <FileText size={20} color="#525252" />
                            <Text style={styles.descriptionTitle}>Description</Text>
                        </View>
                        <Text style={styles.description}>{product.description}</Text>
                    </View>
                )}
            </Animated.View>

            {/* Hidden element for screen readers */}
            {screenReaderEnabled && (
                <View
                    accessible={true}
                    accessibilityLabel={fullProductDescription}
                    accessibilityRole="summary"
                    accessibilityHint="This is a complete summary of the product"
                    style={styles.screenReaderOnly}
                />
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fafafa',
    },
    scrollContentContainer: {
        paddingBottom: 40,
    },
    contentContainer: {
        padding: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#171717',
        marginBottom: 8,
    },
    brandContainer: {
        marginBottom: 16,
    },
    brand: {
        fontSize: 16,
        color: '#525252',
        fontWeight: '500',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 16,
        borderRadius: 12,
        marginBottom: 24,
    },
    price: {
        fontSize: 24,
        fontWeight: '700',
        color: '#262626',
        marginRight: 8,
    },
    descriptionContainer: {
        marginTop: 24,
    },
    descriptionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    descriptionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#171717',
        marginLeft: 8,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        color: '#404040',
    },
    screenReaderOnly: {
        position: 'absolute',
        width: 1,
        height: 1,
        overflow: 'hidden',
        opacity: 0,
    }
});

export default ProductDetailView;
