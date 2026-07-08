import React, { useEffect, useState } from 'react';
import { View, StyleSheet, AccessibilityInfo, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { apiService, Product } from '@/services/api';
import { ArrowLeft } from 'lucide-react-native';

// Import components
import ProductLoadingState from '@/components/product/ProductLoadingState';
import ProductErrorState from '@/components/product/ProductErrorState';
import ProductDetailView from '@/components/product/ProductDetailView';

export default function ProductBarcodeScreen() {
    const router = useRouter(); // Add this to use router.back()
    const { barcode, fromScanner } = useLocalSearchParams<{ barcode: string, fromScanner: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [screenReaderEnabled, setScreenReaderEnabled] = useState(false);

    // Check if screen reader is enabled
    useEffect(() => {
        const checkScreenReader = async () => {
            const isEnabled = await AccessibilityInfo.isScreenReaderEnabled();
            setScreenReaderEnabled(isEnabled);
        };

        checkScreenReader();

        // Listen for screen reader status changes
        const subscription = AccessibilityInfo.addEventListener(
            'screenReaderChanged',
            (isEnabled) => {
                setScreenReaderEnabled(isEnabled);
            }
        );

        return () => {
            // Clean up subscription
            subscription.remove();
        };
    }, []);

    useEffect(() => {
        async function loadProduct() {
            if (!barcode) return;

            try {
                setLoading(true);
                const productData = await apiService.getProductByBarcode(barcode);
                setProduct(productData);
                setError(null);
            } catch (err) {
                setError('Failed to load product details');
                console.error('Error fetching product:', err);
            } finally {
                setLoading(false);
            }
        }

        loadProduct();
    }, [barcode]);

    // Custom back handler
    const handleBack = () => {
        router.back();
    };

    return (
        <>
            {/* Add Stack.Screen component to customize the header */}
            <Stack.Screen
                options={{
                    // Set the title dynamically based on product data
                    title: loading ? 'Loading Product' : (product?.name || 'Product Details'),
                    // Add a custom back button to ensure proper navigation
                    headerLeft: () => (
                        <TouchableOpacity
                            onPress={handleBack}
                            accessibilityLabel="Go back to product list"
                            accessibilityHint="Double tap to navigate back to the list of products"
                            style={{ padding: 8, marginLeft: 8 }}
                        >
                            <ArrowLeft size={24} color="#000" />
                        </TouchableOpacity>
                    ),
                }}
            />

            {/* Your existing conditional rendering */}
            {loading ? (
                <ProductLoadingState />
            ) : error ? (
                <ProductErrorState error={error} />
            ) : !product ? (
                <ProductErrorState error="Product not found" />
            ) : (
                <ProductDetailView
                    product={product}
                    fromScanner={fromScanner === 'true'}
                    screenReaderEnabled={screenReaderEnabled}
                />
            )}
        </>
    );
}
