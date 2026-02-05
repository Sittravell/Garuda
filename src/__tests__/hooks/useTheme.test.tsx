import { renderHook } from '@testing-library/react-native';
import React from 'react';
import useTheme from '../../hooks/useTheme';
import ThemeProvider from '../../theme/ThemeContext';
import theme from '../../theme/theme';

describe('useTheme', () => {
    it('should return the theme object when used within ThemeProvider', () => {
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <ThemeProvider>{children}</ThemeProvider>
        );

        const { result } = renderHook(() => useTheme(), { wrapper });

        expect(result.current).toBe(theme);
        expect(result.current.colors.primary).toBe('#FF9B00');
    });

    it('should return default theme even without provider if context initialized with it', () => {
        const { result } = renderHook(() => useTheme());
        expect(result.current).toBe(theme);
    });
});
