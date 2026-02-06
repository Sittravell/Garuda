import React from 'react';
import { StyleSheet, Text, TextProps, TextStyle } from 'react-native';
import useTheme from '../../../hooks/useTheme';
import theme from '../../../theme/theme';

export type TypographyVariant = keyof typeof theme.fontSizes;
export type TypographyColor = keyof typeof theme.colors;

export interface TypographyProps extends TextProps {
    variant?: TypographyVariant;
    color?: TypographyColor | string;
    align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
    bold?: boolean;
    style?: TextStyle;
}

export function Typography({
    variant = 'body',
    color,
    align = 'left',
    bold = false,
    style,
    children,
    ...props
}: TypographyProps) {
    const { colors, fontSizes } = useTheme();

    const themeColor = color && (color in colors) ? colors[color as TypographyColor] : (color || colors.black);

    const fontSize = fontSizes[variant];
    const fontWeight = bold ? 'bold' : 'normal';

    return (
        <Text
            style={[
                styles.text,
                {
                    fontSize,
                    fontWeight,
                    color: themeColor,
                    textAlign: align,
                    fontFamily: theme.fonts.main,
                },
                style,
            ]}
            {...props}
        >
            {children}
        </Text>
    );
}

const styles = StyleSheet.create({
    text: {
    },
});
