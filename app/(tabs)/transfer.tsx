import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import useTheme from '../../src/hooks/useTheme';

export default function TransferScreen() {
    const theme = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.white }]}>
            <Text style={[styles.text, { color: theme.colors.black }]}>Transfer</Text>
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
