import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from "@expo/vector-icons";

type EmptyStateProps = {
    message?: string;
    icon?: string;
};

export const EmptyState: React.FC<EmptyStateProps> = ({
                                                          message = 'Aucun produit disponible',
                                                          icon = 'inbox'
                                                      }) => (
    <View style={styles.emptyState} accessible={true} accessibilityLabel={message}>
        <Feather name={icon as any} size={50} color="#aaa" />
        <Text style={styles.emptyStateText}>{message}</Text>
    </View>
);

const styles = StyleSheet.create({
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 50,
    },
    emptyStateText: {
        fontSize: 16,
        color: '#888',
        marginTop: 10,
    },
});

export default EmptyState;
