import { useState, useEffect } from 'react';
import { AccessibilityInfo } from 'react-native';

export default function AccessibilityManager() {
    const [screenReaderEnabled, setScreenReaderEnabled] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const checkScreenReader = async () => {
            const isEnabled = await AccessibilityInfo.isScreenReaderEnabled();
            if (isMounted) {
                setScreenReaderEnabled(isEnabled);
            }
        };

        // Check initially
        checkScreenReader();

        // Listen for changes
        const subscription = AccessibilityInfo.addEventListener(
            'screenReaderChanged',
            (isEnabled) => {
                if (isMounted) {
                    setScreenReaderEnabled(isEnabled);
                }
            }
        );

        return () => {
            isMounted = false;
            subscription.remove();
        };
    }, []);

    const announceForAccessibility = (message: string) => {
        if (screenReaderEnabled) {
            AccessibilityInfo.announceForAccessibility(message);
        }
    };

    return {
        screenReaderEnabled,
        announceForAccessibility
    };
}
