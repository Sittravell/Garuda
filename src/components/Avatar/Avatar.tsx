import { Ionicons } from '@expo/vector-icons';
import { Image, ImageSource } from 'expo-image';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import useTheme from '../../hooks/useTheme';

interface AvatarProps {
    source?: ImageSource | string;
    size?: number;
    style?: ViewStyle;
    placeholderIcon?: keyof typeof Ionicons.glyphMap;
}

export function Avatar({ source, size = 50, style, placeholderIcon = 'person' }: AvatarProps) {
    const theme = useTheme();
    const borderRadius = size / 2;

    return (
        <View style={[
            styles.container,
            { width: size, height: size, borderRadius, backgroundColor: theme.colors.neutral10 || '#E0E0E0' },
            style
        ]}>
            {source ? (
                <Image
                    source={source}
                    style={{ width: size, height: size, borderRadius }}
                    contentFit="cover"
                    transition={200}
                />
            ) : (
                <Ionicons name={placeholderIcon} size={size * 0.5} color={theme.colors.neutral50 || '#999'} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
});
