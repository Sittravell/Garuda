import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSession } from '../src/ctx';
import useTheme from '../src/hooks/useTheme';

export default function HomeScreen() {
    const { signOut } = useSession();
    const theme = useTheme();
    const [user, setUser] = useState<{ name: string } | null>({ name: 'User' });

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <Text style={[styles.text, { color: theme.colors.black }]}>
                Hi, {user?.name}
            </Text>

            <TouchableOpacity
                style={[styles.button, { backgroundColor: theme.colors.primary }]}
                onPress={signOut}>
                <Text style={{ color: theme.colors.white, fontWeight: 'bold' }}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    text: {
        fontSize: 24,
        marginBottom: 20,
    },
    button: {
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        minWidth: 150,
    },
});
