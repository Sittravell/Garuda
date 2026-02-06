import { useAccounts, useAuthUser, useBalance } from '@data';
import { render } from '@testing-library/react-native';
import React from 'react';
import HomeScreen from '../../../app/(tabs)/index';
import { createWrapper } from '../../test-utils/wrapper';

jest.mock('../../../src/data/account/useAccounts');
jest.mock('../../../src/data/auth/useAuthUser');
jest.mock('../../../src/data/account/useBalance');

jest.mock('@hooks', () => ({
    useTheme: () => ({
        colors: { primary: '#000', white: '#fff', black: '#000', neutral50: '#888' },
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
    usePrivacy: () => ({
        isBalanceVisible: true,
        toggleBalanceVisibility: jest.fn(),
        hideIfPrivacy: (val: any) => val,
    }),
}));

const mockSignOut = jest.fn();
jest.mock('@utils', () => ({
    useSession: () => ({
        signOut: mockSignOut,
        session: 'valid-token',
    }),
}));

describe('Home Screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        (useAuthUser as jest.Mock).mockReturnValue({ data: { name: 'Test User' }, refetch: jest.fn() });
        (useBalance as jest.Mock).mockReturnValue({ data: { total_balance: '100.00' }, refetch: jest.fn() });
    });

    it('renders correctly with user name', () => {
        (useAccounts as jest.Mock).mockReturnValue({ data: { accounts: [] }, refetch: jest.fn() });

        const { getByText } = render(<HomeScreen />, { wrapper: createWrapper() });
        expect(getByText(/Hello, Test User/)).toBeTruthy();
        expect(getByText('Total Balance')).toBeTruthy();
        expect(getByText('Add Fund')).toBeTruthy();
        expect(getByText('Send Fund')).toBeTruthy();
    });

    it('shows empty state with Add Account button when no accounts', () => {
        (useAccounts as jest.Mock).mockReturnValue({ data: { accounts: [] }, refetch: jest.fn() });

        const { getByText, getAllByText } = render(<HomeScreen />, { wrapper: createWrapper() });

        expect(getByText('No accounts found')).toBeTruthy();
        expect(getByText('Add Account')).toBeTruthy();
    });

    it('shows list of accounts and Add Account card when accounts exist', () => {
        const mockAccounts = [
            { id: 1, name: 'Main Account', balance: '50.00' }
        ];
        (useAccounts as jest.Mock).mockReturnValue({ data: { accounts: mockAccounts }, refetch: jest.fn() });

        const { getByText, queryByText } = render(<HomeScreen />, { wrapper: createWrapper() });

        expect(getByText('Main Account')).toBeTruthy();
        expect(getByText('$50.00')).toBeTruthy();

        expect(queryByText('No accounts found')).toBeNull();

        expect(getByText('Add Account')).toBeTruthy();
    });
});
