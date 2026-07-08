// components/ProductImageSection.tsx
import React from 'react';
import { View, Image, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Package } from 'lucide-react-native';
import { Product } from '@/services/api';

const { width } = Dimensions.get('window');
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

interface ProductImageSectionProps {
    product: Product;
    fromScanner: boolean;
    screenReaderEnabled: boolean;
}

const ProductImageSection: React.FC<ProductImageSectionProps> = ({
                                                                     product,
                                                                     fromScanner,
                                                                     screenReaderEnabled
                                                                 }) => {
    const productImageLabel = product.picture
        ? `Product image of ${product.name || 'product'}`
        : 'No product image available';

    return (
        <Animated.View
            entering={FadeInDown.duration(600)}
            style={styles.imageWrapper}
            accessible={true}
            accessibilityLabel={productImageLabel}
            accessibilityRole="image"
        >
            {product.picture ? (
                <Image
                    source={{ uri: product.picture }}
                    style={styles.productImage}
                    resizeMode="cover"
                    accessible={false}
                />
            ) : (
                <View style={[styles.productImage, styles.noImage]}>
                    <Package size={64} color="#737373" />
                </View>
            )}
            {fromScanner && (
                <AnimatedBlurView
                    entering={FadeInUp.delay(300)}
                    intensity={80}
                    style={styles.badgeContainer}
                    accessible={true}
                    accessibilityLabel="This product was scanned"
                    importantForAccessibility={screenReaderEnabled ? 'yes' : 'auto'}
                >
                    <Text style={styles.badge}>Scanned</Text>
                </AnimatedBlurView>
            )}
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    imageWrapper: {
        width: width,
        height: width * 0.8,
        backgroundColor: '#fff',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    noImage: {
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeContainer: {
        position: 'absolute',
        top: 16,
        right: 16,
        borderRadius: 20,
        overflow: 'hidden',
    },
    badge: {
        backgroundColor: 'rgba(38, 38, 38, 0.9)',
        color: 'white',
        paddingHorizontal: 12,
        paddingVertical: 6,
        fontSize: 12,
        fontWeight: '600',
    },
});

export default ProductImageSection;
