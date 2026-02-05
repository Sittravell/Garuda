import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import VerifyScreen from '../../../app/verify';
import { useVerify } from '../../../src/hooks/useVerify';

// Mock hook
jest.mock('../../../src/hooks/useVerify', () => ({
    useVerify: jest.fn(),
}));

// Mock expo-router
jest.mock('expo-router', () => {
    const router = {
        push: jest.fn(),
        replace: jest.fn(),
        back: jest.fn(),
    };
    return {
        useLocalSearchParams: jest.fn(),
        useRouter: () => router,
        router,
    };
});

jest.mock('../../../src/hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: { primary: '#000', white: '#fff', error: 'red' },
        spacing: { md: 10 },
    }),
}));

describe('Verify Screen', () => {
    const mockHandleVerify = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        (useVerify as jest.Mock).mockReturnValue({
            handleVerify: mockHandleVerify,
            loading: false,
            error: null,
        });
        (useLocalSearchParams as jest.Mock).mockReturnValue({ phone: '123456' });
    });

    it('renders correctly with phone from params', () => {
        const { getAllByPlaceholderText, getByText, queryByPlaceholderText } = render(<VerifyScreen />);
        expect(getAllByPlaceholderText('-')).toHaveLength(6);
        expect(queryByPlaceholderText('Phone Number')).toBeNull(); // Should be gone
        expect(getByText('Verify')).toBeTruthy();
    });

    it('calls handleVerify on submit', async () => {
        const { getAllByPlaceholderText, getByText } = render(<VerifyScreen />);
        const inputs = getAllByPlaceholderText('-');

        // Fill OTP "654321"
        fireEvent.changeText(inputs[0], '6');
        fireEvent.changeText(inputs[1], '5');
        fireEvent.changeText(inputs[2], '4');
        fireEvent.changeText(inputs[3], '3');
        fireEvent.changeText(inputs[4], '2');
        fireEvent.changeText(inputs[5], '1');

        fireEvent.press(getByText('Verify'));

        await waitFor(() => {
            expect(mockHandleVerify).toHaveBeenCalledWith('123456', '654321');
        });
    });

    it('displays error', () => {
        (useVerify as jest.Mock).mockReturnValue({
            handleVerify: mockHandleVerify,
            loading: false,
            error: 'Wrong code',
        });

        const { getByText } = render(<VerifyScreen />);
        expect(getByText('Wrong code')).toBeTruthy();
    });

    it('navigates back', () => {
        const { getByText } = render(<VerifyScreen />);
        fireEvent.press(getByText('Back'));
        expect(router.back).toHaveBeenCalled();
    });
});
