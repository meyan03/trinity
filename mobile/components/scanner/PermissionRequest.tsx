import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Camera } from 'expo-camera';

interface PermissionRequestProps {
    hasPermission: boolean | null;
    onRequestPermission: () => void;
}

const PermissionRequest: React.FC<PermissionRequestProps> = ({ hasPermission, onRequestPermission }) => {
    const requestCameraPermission = async () => {
        await Camera.requestCameraPermissionsAsync();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                {hasPermission === null
                    ? "Demande d'autorisation de caméra en cours..."
                    : "Pas d'accès à la caméra"}
            </Text>
            {hasPermission === false && (
                <TouchableOpacity style={styles.button} onPress={requestCameraPermission}>
                    <Text style={styles.buttonText}>Accorder l'autorisation</Text>
                </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.button} onPress={onRequestPermission}>
                <Text style={styles.buttonText}>Retour</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 18,
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        margin: 10,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    buttonText: {
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default PermissionRequest;
