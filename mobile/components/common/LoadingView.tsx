import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

type LoadingViewProps = {
    message?: string;
};

export const LoadingView: React.FC<LoadingViewProps> = ({
                                                            message = 'Chargement des produits...'
                                                        }) => (
    <View style={styles.centered} accessible={true} accessibilityLabel="Chargement des produits">
        <ActivityIndicator size="large" color="#000" />
        <Text style={styles.loadingText}>{message}</Text>
    </View>
);

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#666',
    },
});

export default LoadingView;
