// components/ProductLoadingState.tsx
import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

const ProductLoadingState = () => {
    return (
        <View
            style={styles.centered}
            accessible={true}
            accessibilityLabel="Loading product details"
            accessibilityHint="Please wait while we retrieve the product information"
            accessibilityLiveRegion="polite"
        >
            <ActivityIndicator size="large" color="#404040" />
            <Animated.Text
                entering={FadeInUp.delay(200)}
                style={styles.loadingText}
            >
                Loading product details...
            </Animated.Text>
        </View>
    );
};

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fafafa',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#404040',
        fontWeight: '500',
    },
});

export default ProductLoadingState;
