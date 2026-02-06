import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import useTheme from '../../../hooks/useTheme';
import { Avatar } from '../../ui/Avatar/Avatar';

interface TransactionAvatarProps {
    direction: 'in' | 'out';
    size?: number;
    type?: string;
}

export function TransactionAvatar({ direction, size = 50, initials }: TransactionAvatarProps & { initials?: string }) {
    const theme = useTheme();

    const iconName = direction === 'in' ? 'arrow-down' : 'arrow-up';
    const iconColor = direction === 'in' ? (theme.colors.success || '#4CAF50') : (theme.colors.error || '#F44336');
    const badgeBg = theme.colors.white;

    return (
        <View style={{ width: size, height: size }}>
            <Avatar size={size} placeholderIcon="person" initials={initials} />
            <View style={[styles.badge, { backgroundColor: badgeBg }]}>
                <Ionicons name={iconName} size={12} color={iconColor} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 18,
        height: 18,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
    }
});
