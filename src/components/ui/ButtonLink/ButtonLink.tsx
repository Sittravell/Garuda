import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import useTheme from '../../../hooks/useTheme';

export type ButtonLinkColor = 'primary' | 'secondary' | 'error' | 'success' | 'info' | 'neutral100';

interface ButtonLinkProps extends TouchableOpacityProps {
    title: string;
    color?: ButtonLinkColor;
    loading?: boolean;
    style?: ViewStyle;
}

export function ButtonLink({ title, color = 'primary', loading = false, style, disabled, ...props }: ButtonLinkProps) {
    const theme = useTheme();
    const textColor = theme.colors[color];

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { opacity: disabled ? 0.6 : 1 },
                style
            ]}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={textColor} size="small" />
            ) : (
                <Text style={[
                    styles.text,
                    { color: textColor }
                ]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 10,
        paddingHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 16,
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
});
