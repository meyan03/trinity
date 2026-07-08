import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from "@expo/vector-icons";

type ErrorViewProps = {
    error: string;
    onRetry: () => void;
};

export const ErrorView: React.FC<ErrorViewProps> = ({ error, onRetry }) => (
    <View style={styles.centered}>
        <Feather name="alert-circle" size={50} color="#ff3b30" />
        <Text style={styles.errorText} accessibilityRole="alert">{error}</Text>
        <TouchableOpacity
            style={styles.retryButton}
            onPress={onRetry}
            accessible={true}
            accessibilityLabel="Réessayer de charger les produits"
            accessibilityRole="button"
        >
            <Text style={styles.retryButtonText}>Réessayer</Text>
        </TouchableOpacity>
    </View>
);

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorText: {
        marginTop: 10,
        fontSize: 16,
        color: '#ff3b30',
        textAlign: 'center',
    },
    retryButton: {
        marginTop: 20,
        backgroundColor: '#000',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 8,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default ErrorView;
