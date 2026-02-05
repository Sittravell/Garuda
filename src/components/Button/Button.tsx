import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import useTheme from '../../hooks/useTheme';

export type ButtonVariant = 'rounded' | 'squared';
export type ButtonColor = 'primary' | 'secondary' | 'error' | 'success';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: ButtonVariant;
    color?: ButtonColor;
    loading?: boolean;
    style?: ViewStyle;
}

export function Button({ title, variant = 'rounded', color = 'primary', loading = false, style, disabled, ...props }: ButtonProps) {
    const theme = useTheme();

    const backgroundColor = theme.colors[color];
    const borderRadius = variant === 'rounded' ? theme.borderRadius.round : theme.borderRadius.lg;

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor, borderRadius, opacity: disabled ? 0.6 : 1 },
                style
            ]}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={theme.colors.white} />
            ) : (
                <Text style={[styles.text, { color: theme.colors.white }]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 15,
        paddingHorizontal: 30,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 150,
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});
