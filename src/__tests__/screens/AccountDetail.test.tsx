import { render } from '@testing-library/react-native';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import AccountDetailScreen from '../../../app/account/[id]';
import { usePrivacy } from '../../../src/context/PrivacyContext';
import { useAccount } from '../../../src/data/account/useAccount';
import { useTransactions } from '../../../src/data/transaction/useTransactions';
import { createWrapper } from '../../test-utils/wrapper';

// Mock hooks
jest.mock('expo-router', () => ({
    useLocalSearchParams: jest.fn(),
    router: {
        back: jest.fn(),
    },
    Stack: {
        Screen: jest.fn(() => null),
    },
}));

jest.mock('../../../src/data/account/useAccount');
jest.mock('../../../src/data/transaction/useTransactions');
jest.mock('../../../src/context/PrivacyContext', () => ({
    usePrivacy: jest.fn(),
}));

jest.mock('@shopify/flash-list', () => {
    const React = require('react');
    const { View } = require('react-native');
    return {
        FlashList: ({ data, renderItem, ListFooterComponent }: any) => {
            return (
                <View>
                    {data.map((item: any, index: number) => (
                        <View key={item.id || index}>
                            {renderItem({ item })}
                        </View>
                    ))}
                    {ListFooterComponent && <ListFooterComponent />}
                </View>
            );
        },
    };
});


jest.mock('../../../src/hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: { primary: '#000', white: '#fff', error: 'red', neutral10: '#eee', neutral50: '#888', success: 'green' },
        spacing: { md: 10 },
        fontSizes: {
            xs: 12,
            sm: 14,
            md: 16,
            lg: 18,
            xl: 20,
            xxl: 24,
            body: 16,
        },
        borderRadius: {
            round: 100,
            lg: 12,
            md: 8,
            sm: 4,
        },
    }),
}));

describe('AccountDetailScreen', () => {
    const mockToggleBalanceVisibility = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        (usePrivacy as jest.Mock).mockReturnValue({
            isBalanceVisible: true,
            toggleBalanceVisibility: mockToggleBalanceVisibility,
            hideIfPrivacy: (val: any) => val,
        });
        (useTransactions as jest.Mock).mockReturnValue({
            data: { pages: [{ data: [] }] },
            isLoading: false,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            isFetchingNextPage: false,
        });
    });

    it('renders loading state', () => {
        (useLocalSearchParams as jest.Mock).mockReturnValue({ id: '1' });
        (useAccount as jest.Mock).mockReturnValue({ isLoading: true });

        const { queryByText } = render(<AccountDetailScreen />, { wrapper: createWrapper() });
        expect(queryByText('Total Balance')).toBeNull();
    });

    it('renders account details correctly with balance visible', () => {
        (useLocalSearchParams as jest.Mock).mockReturnValue({ id: '1' });
        const mockAccount = { id: 1, name: 'Main Account', balance: '100.00' };
        (useAccount as jest.Mock).mockReturnValue({ isLoading: false, data: mockAccount });

        const { getByText } = render(<AccountDetailScreen />, { wrapper: createWrapper() });

        expect(getByText('Main Account')).toBeTruthy();
        expect(getByText('Total Balance')).toBeTruthy();
        expect(getByText('$100.00')).toBeTruthy();
        expect(getByText('Add Fund')).toBeTruthy();
        expect(getByText('Send Fund')).toBeTruthy();
        expect(getByText('Transactions')).toBeTruthy();
    });

    it('renders transactions list correctly', () => {
        (useLocalSearchParams as jest.Mock).mockReturnValue({ id: '1' });
        const mockAccount = { id: 1, name: 'Main Account', balance: '100.00' };
        (useAccount as jest.Mock).mockReturnValue({ isLoading: false, data: mockAccount });

        const mockTransactions = [
            {
                id: 1,
                sender_account_id: 2,
                recipient_account_id: 1,
                amount: '50.00',
                type: 'transfer',
                status: 'completed',
                created_at: '2023-10-01T10:00:00Z',
                direction: 'in',
                signed_amount: '+50.00',
                sender_name: 'John Doe',
                sender_id: 1,
                sender_account_name: 'External Account',
                recipient_name: 'Me',
                recipient_id: 1,
                recipient_account_name: 'Main Account'
            }
        ];

        (useTransactions as jest.Mock).mockReturnValue({
            data: { pages: [{ data: mockTransactions }] },
            isLoading: false,
            fetchNextPage: jest.fn(),
            hasNextPage: false,
            isFetchingNextPage: false,
        });

        const { getByText } = render(<AccountDetailScreen />, { wrapper: createWrapper() });

        // Should display sender_account_name for incoming transaction
        expect(getByText('External Account')).toBeTruthy();
        expect(getByText('+$50.00')).toBeTruthy();
        expect(getByText('Received')).toBeTruthy();
    });

    it('hides balance when privacy is enabled', () => {
        (usePrivacy as jest.Mock).mockReturnValue({
            isBalanceVisible: false,
            toggleBalanceVisibility: mockToggleBalanceVisibility,
            hideIfPrivacy: (val: any) => '******',
        });
        (useLocalSearchParams as jest.Mock).mockReturnValue({ id: '1' });
        const mockAccount = { id: 1, name: 'Main Account', balance: '100.00' };
        (useAccount as jest.Mock).mockReturnValue({ isLoading: false, data: mockAccount });

        const { getByText } = render(<AccountDetailScreen />, { wrapper: createWrapper() });

        expect(getByText('******')).toBeTruthy();
    });

    it('displays error state', () => {
        (useLocalSearchParams as jest.Mock).mockReturnValue({ id: '1' });
        (useAccount as jest.Mock).mockReturnValue({ isLoading: false, error: new Error('Failed') });

        const { getByText } = render(<AccountDetailScreen />, { wrapper: createWrapper() });

        expect(getByText('Failed to load account details.')).toBeTruthy();
    });
});
