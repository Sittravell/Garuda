import { render } from '@testing-library/react-native';
import React from 'react';
import HomeScreen from '../../../app/(tabs)/index';
import { createWrapper } from '../../test-utils/wrapper';

jest.mock('../../../src/hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: { primary: '#000', white: '#fff', black: '#000' },
        spacing: { md: 10 },
        fontSizes: {
            xs: 12,
            sm: 14,
            md: 16,
            lg: 18,
            xl: 20,
            xxl: 24,
        },
        borderRadius: {
            round: 100,
            lg: 12,
            md: 8,
            sm: 4,
        },
    }),
}));

const mockSignOut = jest.fn();
jest.mock('../../../src/ctx', () => ({
    useSession: () => ({
        signOut: mockSignOut,
        session: 'valid-token',
    }),
}));

describe('Home Screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly with user name', () => {

        const { getByText } = render(<HomeScreen />, { wrapper: createWrapper() });
        expect(getByText(/Hello,/)).toBeTruthy();
        expect(getByText('Total Balance')).toBeTruthy();
        expect(getByText('Add')).toBeTruthy();
        expect(getByText('Send')).toBeTruthy();
    });
});
