import React, { useState, useEffect } from 'react';
import { AccessibilityInfo, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { apiService, Product } from '@/services/api';
import ProductList from '@/components/products-list/ProductList';
import LoadingView from '@/components/common/LoadingView';
import ErrorView from '@/components/common/ErrorView';

export default function ProductsScreen() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await apiService.getAllProducts();
            setProducts(data);
            AccessibilityInfo.announceForAccessibility(
                `${data.length} produits chargés avec succès`
            );
        } catch (err) {
            console.error('Error fetching products:', err);
            const errorMessage = 'Impossible de charger les produits. Veuillez réessayer.';
            setError(errorMessage);
            AccessibilityInfo.announceForAccessibility(errorMessage);
            Alert.alert('Erreur', errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleProductSelect = (product: Product) => {
        AccessibilityInfo.announceForAccessibility(`Produit sélectionné: ${product.name}`);

        router.push(`/(tabs)/products/${product.barcode}`);
    };

    const handleRetry = () => {
        AccessibilityInfo.announceForAccessibility("Tentative de rechargement des produits");
        fetchProducts();
    };

    if (loading) {
        return <LoadingView />;
    }

    if (error) {
        return <ErrorView error={error} onRetry={handleRetry} />;
    }

    return (
        <ProductList
            products={products}
            onProductSelect={handleProductSelect}
            loading={loading}
            onRefresh={fetchProducts}
        />
    );
}
