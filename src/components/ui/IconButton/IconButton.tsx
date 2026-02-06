import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import useTheme from '../../../hooks/useTheme';

export interface IconButtonProps extends TouchableOpacityProps {
    icon: keyof typeof Ionicons.glyphMap;
    size?: number;
    color?: string;
    backgroundColor?: string;
    style?: ViewStyle;
}

export function IconButton({
    icon,
    size = 24,
    color,
    backgroundColor,
    style,
    ...props
}: IconButtonProps) {
    const theme = useTheme();

    const iconColor = color || theme.colors.black;
    const bgColor = backgroundColor || theme.colors.neutral10 || '#F5F5F5';

    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: bgColor, width: size * 2, height: size * 2, borderRadius: size },
                style
            ]}
            {...props}
        >
            <Ionicons name={icon} size={size} color={iconColor} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});
