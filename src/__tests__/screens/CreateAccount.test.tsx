import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import React from 'react';
import CreateAccountScreen from '../../../app/account/create';
import { useCreateAccountMutation } from '../../../src/data/account/useCreateAccountMutation';
import { createWrapper } from '../../test-utils/wrapper';

// Mock hooks
jest.mock('expo-router', () => ({
    router: {
        back: jest.fn(),
        replace: jest.fn(),
    },
    Stack: {
        Screen: jest.fn(() => null),
    },
}));

jest.mock('../../../src/data/account/useCreateAccountMutation');
jest.mock('../../../src/hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: { primary: '#000', white: '#fff', error: 'red', neutral10: '#eee' },
        spacing: { md: 10 },
        fontSizes: { lg: 18, body: 16 },
        borderRadius: { md: 8, round: 100 },
    }),
}));

describe('CreateAccountScreen', () => {
    const mockMutate = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        (useCreateAccountMutation as jest.Mock).mockReturnValue({
            mutate: mockMutate,
            isPending: false,
        });
    });

    it('renders correctly', () => {
        const { getByText, getByPlaceholderText, getAllByText } = render(<CreateAccountScreen />, { wrapper: createWrapper() });
        expect(getAllByText('Create Account').length).toBeGreaterThan(0);
        expect(getByPlaceholderText('Enter account name')).toBeTruthy();
    });

    it('shows error when name is too long', async () => {
        const { getByPlaceholderText, getAllByText } = render(<CreateAccountScreen />, { wrapper: createWrapper() });
        const input = getByPlaceholderText('Enter account name');

        fireEvent.changeText(input, 'ValuesTooLongForName');
        await waitFor(() => {
            expect(getAllByText('Name must be at most 10 characters').length).toBeGreaterThan(0);
        });
    });

    it('shows error for invalid characters', async () => {
        const { getByPlaceholderText, getAllByText } = render(<CreateAccountScreen />, { wrapper: createWrapper() });
        const input = getByPlaceholderText('Enter account name');

        fireEvent.changeText(input, 'Name123');
        await waitFor(() => {
            expect(getAllByText('Name must contain only letters').length).toBeGreaterThan(0);
        });
    });

    it('clears error when input becomes valid', async () => {
        const { getByPlaceholderText, getByText, queryByText } = render(<CreateAccountScreen />, { wrapper: createWrapper() });
        const input = getByPlaceholderText('Enter account name');

        // First trigger error
        fireEvent.changeText(input, 'Name123');
        await waitFor(() => {
            expect(getByText('Name must contain only letters')).toBeTruthy();
        });

        // Then fix it
        fireEvent.changeText(input, 'ValidName');
        await waitFor(() => {
            expect(queryByText('Name must contain only letters')).toBeNull();
        }, { timeout: 2000 });
    });

    it('submits form and navigates on success', async () => {
        const { getByPlaceholderText, getByTestId } = render(<CreateAccountScreen />, { wrapper: createWrapper() });
        const input = getByPlaceholderText('Enter account name');
        const button = getByTestId('submit-button');

        fireEvent.changeText(input, 'NewAcct');

        // Wait for validation to pass and button to be enabled
        await waitFor(() => {
            expect(button.props.accessibilityState?.disabled).toBeFalsy();
        });

        fireEvent.press(button);

        await waitFor(() => {
            expect(mockMutate).toHaveBeenCalledWith(
                { name: 'NewAcct' },
                expect.objectContaining({
                    onSuccess: expect.any(Function),
                })
            );
        });

        // Simulate success
        const onSuccess = mockMutate.mock.calls[0][1].onSuccess;
        onSuccess({ id: 123 });

        expect(router.replace).toHaveBeenCalledWith('/account/123');
    });
});
