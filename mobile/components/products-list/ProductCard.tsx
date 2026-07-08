import React from 'react';
import { StyleSheet, View, Text, Image, Pressable, Dimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Product } from '@/services/api';
import { Package } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const CARD_DELAY = 50;

type ProductCardProps = {
    product: Product;
    onPress: (product: Product) => void;
    index: number;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, index }) => {
    const formattedPrice = () => {
        if (product.price === undefined || product.price === null) {
            return 'Price not available';
        }

        try {
            if (typeof product.price === 'number') {
                return `${product.price.toFixed(2)}€`;
            }
            return `${String(product.price)}€`;
        } catch (e) {
            return 'Price format error';
        }
    };

    return (
        <AnimatedPressable
            style={styles.card}
            entering={FadeInDown.delay(index * CARD_DELAY).duration(400)}
            onPress={() => onPress(product)}
        >
            <View style={styles.imageContainer}>
                {product.picture ? (
                    <Image
                        source={{ uri: product.picture }}
                        style={styles.image}
                        resizeMode="cover"
                    />
                ) : (
                    <View style={styles.placeholderImage}>
                        <Package size={20} color="#a3a3a3" />
                    </View>
                )}
            </View>

            <View style={styles.content}>
                <View style={styles.mainInfo}>
                    <Text
                        style={styles.name}
                        numberOfLines={1}
                    >
                        {product.name}
                    </Text>
                    <Text style={styles.price}>
                        {formattedPrice()}
                    </Text>
                </View>

                <Text style={styles.brand} numberOfLines={1}>
                    {product.brand || 'Unknown Brand'}
                </Text>
            </View>
        </AnimatedPressable>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        flexDirection: 'row',
        height: 72,
        paddingRight: 16,
        marginBottom: 8, // Increased from 1 to create more space between cards
        marginHorizontal: 8, // Added horizontal margin
        borderRadius: 12, // Added rounded corners to the entire card
        borderBottomWidth: 0, // Removed border bottom
        shadowColor: '#000', // Added shadow
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2, // For Android shadow
        overflow: 'hidden', // Ensures the image respects the border radius
    },
    imageContainer: {
        width: 72,
        height: '100%',
        backgroundColor: '#f5f5f5',
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
        overflow: 'hidden', // Ensures the image respects the border radius
    },
    image: {
        width: '100%',
        height: '100%',
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
    },
    placeholderImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
    },
    content: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'center',
        paddingVertical: 8, // Added vertical padding for better spacing
    },
    mainInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 4, // Slightly increased from 2
    },
    name: {
        fontSize: 15,
        fontWeight: '600',
        color: '#171717',
        flex: 1,
        marginRight: 12,
    },
    brand: {
        fontSize: 13,
        color: '#525252',
    },
    price: {
        fontSize: 15,
        fontWeight: '600',
        color: '#262626',
    },
});

export default ProductCard;
