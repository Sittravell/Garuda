import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSession } from '@utils';
import { useTheme } from '@hooks';
import { Button } from '@ui';

export default function MeScreen() {
    const theme = useTheme();
    const { signOut } = useSession();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <Text style={[styles.text, { color: theme.colors.black, marginBottom: 20 }]}>Me</Text>
            <Button title="Logout" onPress={signOut} color="error" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});
