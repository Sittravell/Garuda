import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import useTheme from '../../../hooks/useTheme';

export type CheckboxVariant = 'round' | 'square';

interface CheckboxProps {
    value?: boolean;
    onValueChange?: (value: boolean) => void;
    variant?: CheckboxVariant;
    size?: number;
    style?: ViewStyle;
    disabled?: boolean;
}

export function Checkbox({
    value = false,
    onValueChange,
    variant = 'square',
    size = 24,
    style,
    disabled = false,
}: CheckboxProps) {
    const theme = useTheme();

    const handlePress = () => {
        if (!disabled && onValueChange) {
            onValueChange(!value);
        }
    };

    const borderRadius = variant === 'round' ? theme.borderRadius.round : theme.borderRadius.md;
    const backgroundColor = value ? theme.colors.primary : 'transparent';
    const borderColor = value ? theme.colors.primary : theme.colors.neutral50 || '#ccc';

    return (
        <TouchableOpacity
            style={[
                styles.container,
                {
                    width: size,
                    height: size,
                    borderRadius,
                    backgroundColor,
                    borderColor,
                    opacity: disabled ? 0.6 : 1,
                },
                style,
            ]}
            onPress={handlePress}
            activeOpacity={0.8}
            disabled={disabled}
        >
            {value && (
                <Ionicons
                    name="checkmark"
                    size={size * 0.7}
                    color={theme.colors.white}
                />
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
