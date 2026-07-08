import { Stack } from 'expo-router';

export default function ProductsLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="products"
                options={{
                    headerTitle: "Produits",
                    headerShown: true
                }}
            />
            <Stack.Screen
                name="[barcode]"
                options={{
                    headerTitle: "Détails du produit",
                    headerShown: true,
                    presentation: 'card'
                }}
            />
        </Stack>
    );
}
