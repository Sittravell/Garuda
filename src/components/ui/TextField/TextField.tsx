import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import useTheme from '../../../hooks/useTheme';
import { Typography } from '../Typography/Typography';

export interface TextFieldProps extends TextInputProps {
    leftIcon?: keyof typeof Ionicons.glyphMap;
    rightIcon?: keyof typeof Ionicons.glyphMap;
    onRightIconPress?: () => void;
    error?: string;
    helperText?: string;
    containerStyle?: ViewStyle;
}

export function TextField({
    leftIcon,
    rightIcon,
    onRightIconPress,
    error,
    containerStyle,
    style,
    ...props
}: TextFieldProps) {
    const theme = useTheme();

    return (
        <View style={[styles.container, containerStyle]}>
            <View style={[
                styles.inputContainer,
                {
                    backgroundColor: theme.colors.white,
                    borderColor: error ? theme.colors.error : theme.colors.neutral50 || '#E0E0E0',
                    borderRadius: theme.borderRadius.lg,
                }
            ]}>
                {leftIcon && (
                    <Ionicons
                        name={leftIcon}
                        size={20}
                        color={theme.colors.neutral100 || '#333'}
                        style={styles.leftIcon}
                    />
                )}
                <TextInput
                    style={[
                        styles.input,
                        { color: theme.colors.black },
                        style
                    ]}
                    placeholderTextColor={theme.colors.neutral50 || '#999'}
                    {...props}
                />
                {rightIcon && (
                    <Ionicons
                        name={rightIcon}
                        size={20}
                        color={theme.colors.neutral100 || '#333'}
                        style={styles.rightIcon}
                        onPress={onRightIconPress}
                    />
                )}
            </View>
            {
                (error || props.helperText) && (
                    <Typography
                        variant="xs"
                        color={error ? 'error' : 'neutral50'}
                        style={{ marginTop: 4, marginLeft: 4 }}
                    >
                        {error || props.helperText}
                    </Typography>
                )
            }
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        paddingHorizontal: 12,
        height: 50,
    },
    input: {
        flex: 1,
        fontSize: 16,
        height: '100%',
    },
    leftIcon: {
        marginRight: 8,
    },
    rightIcon: {
        marginLeft: 8,
    },
});
