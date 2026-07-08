// components/ProductInfoRow.tsx
import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ProductInfoRowProps {
    icon: ReactNode;
    text: string;
    accessibilityLabel: string;
}

const ProductInfoRow: React.FC<ProductInfoRowProps> = ({
                                                           icon,
                                                           text,
                                                           accessibilityLabel
                                                       }) => {
    return (
        <View
            style={styles.infoRow}
            accessible={true}
            accessibilityLabel={accessibilityLabel}
        >
            <View accessible={false}>
                {icon}
            </View>
            <Text style={styles.infoText}>{text}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e5e5',
    },
    infoText: {
        fontSize: 16,
        color: '#525252',
        marginLeft: 12,
        flex: 1,
    },
});

export default ProductInfoRow;
