import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import useTheme from '../src/hooks/useTheme';

export default function OnboardingScreen() {
    const theme = useTheme();
    const [isNavigating, setIsNavigating] = useState(false);

    const handleNavigation = (route: '/sign-in' | '/sign-up') => {
        if (isNavigating) return;
        setIsNavigating(true);
        router.push(route);
        setTimeout(() => setIsNavigating(false), 1000);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.primary }]}>
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.colors.white, opacity: isNavigating ? 0.7 : 1 }]}
                    onPress={() => handleNavigation('/sign-in')}
                    disabled={isNavigating}>
                    <Text style={[styles.buttonText, { color: theme.colors.primary }]}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: theme.colors.white, marginTop: theme.spacing.md, opacity: isNavigating ? 0.7 : 1 }]}
                    onPress={() => handleNavigation('/sign-up')}
                    disabled={isNavigating}>
                    <Text style={[styles.buttonText, { color: theme.colors.primary }]}>Register</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 20,
    },
    buttonContainer: {
        marginBottom: 40,
    },
    button: {
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
});
