import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { CameraView } from 'expo-camera';
import { Link } from 'expo-router';
import { AccessibilityInfo } from 'react-native';

interface BarcodeScannerProps {
    onBarcodeScanned: (data: { type: string; data: string }) => void;
    scanned: boolean;
    screenReaderEnabled: boolean;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({
                                                           onBarcodeScanned,
                                                           scanned,
                                                           screenReaderEnabled
                                                       }) => {
    const [torchOn, setTorchOn] = useState(false);

    const toggleTorch = () => {
        setTorchOn(!torchOn);
        AccessibilityInfo.announceForAccessibility(
            torchOn ? 'Flash désactivé' : 'Flash activé'
        );
    };

    return (
        <View style={styles.cameraContainer}>
            <CameraView
                style={styles.camera}
                onBarcodeScanned={scanned ? undefined : onBarcodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: [
                        'qr',
                        'ean13',
                        'ean8',
                        'code39',
                        'code128',
                        'upc_e'
                    ],
                }}
                // @ts-ignore
                flashMode={torchOn ? 'on' : 'off'}
            >
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={toggleTorch}>
                        <Text style={styles.buttonText}>{torchOn ? 'Désactiver Flash' : 'Activer Flash'}</Text>
                    </TouchableOpacity>
                    <Link href="/" asChild>
                        <TouchableOpacity style={styles.button}>
                            <Text style={styles.buttonText}>Annuler</Text>
                        </TouchableOpacity>
                    </Link>
                </View>

                {screenReaderEnabled && (
                    <View style={styles.srInstructions}>
                        <Text style={styles.srText}>
                            Lecteur d'écran détecté. Pointez la caméra vers un code-barres et attendez la détection.
                        </Text>
                    </View>
                )}
            </CameraView>
        </View>
    );
};

const styles = StyleSheet.create({
    cameraContainer: {
        flex: 1,
        width: '100%',
    },
    camera: {
        flex: 1,
        width: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 100,
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    button: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        margin: 10,
    },
    buttonText: {
        color: 'black',
        fontSize: 16,
        fontWeight: 'bold',
    },
    srInstructions: {
        position: 'absolute',
        top: 0,
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: 10,
    },
    srText: {
        color: 'white',
    }
});

export default BarcodeScanner;
