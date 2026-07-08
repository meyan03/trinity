import React from 'react';
import { FlatList, StyleSheet, View, Text, SafeAreaView } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Product } from '@/services/api';
import ProductCard from './ProductCard';
import EmptyState from '@/components/common/EmptyState';
import { Package } from 'lucide-react-native';

type ProductListProps = {
    products: Product[];
    onProductSelect: (product: Product) => void;
    loading: boolean;
    onRefresh: () => void;
};

// Specify the generic type for the AnimatedFlatList
const AnimatedFlatList = Animated.createAnimatedComponent<React.ComponentProps<typeof FlatList<Product>>>(FlatList);

export const ProductList: React.FC<ProductListProps> = ({
                                                            products,
                                                            onProductSelect,
                                                            loading,
                                                            onRefresh
                                                        }) => {
    const renderHeader = () => (
        <Animated.View
            entering={FadeInDown.duration(600)}
            style={styles.header}
        >
            <View style={styles.headerContent}>
                <Text style={styles.heading} accessibilityRole="header">
                    All Products
                </Text>
                <View style={styles.statsContainer}>
                    <Package size={16} color="#525252" />
                    <Text style={styles.productCount} accessibilityLabel={`${products.length} products available`}>
                        {products.length} items
                    </Text>
                </View>
            </View>
        </Animated.View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {renderHeader()}
            <AnimatedFlatList
                data={products}
                renderItem={({ item, index }) => (
                    <ProductCard
                        product={item}
                        onPress={onProductSelect}
                        index={index}
                    />
                )}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.productList}
                showsVerticalScrollIndicator={false}
                accessibilityLabel="Product list"
                refreshing={loading}
                onRefresh={onRefresh}
                ListEmptyComponent={<EmptyState />}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fafafa',
    },
    header: {
        backgroundColor: '#fff',
        paddingTop: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    headerContent: {
        paddingHorizontal: 20,
    },
    heading: {
        fontSize: 28,
        fontWeight: '700',
        color: '#171717',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    statsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    productCount: {
        fontSize: 14,
        color: '#525252',
        fontWeight: '500',
    },
    productList: {
        backgroundColor: '#fff',
    },
});

export default ProductList;
