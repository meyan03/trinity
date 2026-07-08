// components/ProductErrorState.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

interface ProductErrorStateProps {
    error: string;
}

const ProductErrorState: React.FC<ProductErrorStateProps> = ({ error }) => {
    return (
        <View
            style={styles.centered}
            accessible={true}
            accessibilityLabel={`Error: ${error}`}
            accessibilityLiveRegion="assertive"
        >
            <Animated.Text
                entering={FadeInDown}
                style={styles.errorText}
            >
                {error}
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
    errorText: {
        color: '#525252',
        fontSize: 16,
        fontWeight: '500',
    },
});

export default ProductErrorState;
