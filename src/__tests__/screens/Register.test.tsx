import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import React from 'react';
import RegisterScreen from '../../../app/sign-up';
import { useRegister } from '../../../src/hooks/useRegister';

jest.mock('expo-router', () => {
    const router = {
        push: jest.fn(),
        replace: jest.fn(),
        back: jest.fn(),
    };
    return {
        useRouter: () => router,
        router,
    };
});

jest.mock('../../../src/hooks/useRegister', () => ({
    useRegister: jest.fn(),
}));

jest.mock('../../../src/hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: { primary: '#000', white: '#fff', error: 'red' },
        spacing: { md: 10 },
    }),
}));

describe('Register Screen', () => {
    const mockHandleRegister = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        (useRegister as jest.Mock).mockReturnValue({
            handleRegister: mockHandleRegister,
            loading: false,
            error: null,
        });
    });

    it('renders correctly', () => {
        const { getByPlaceholderText, getByText, queryByPlaceholderText } = render(<RegisterScreen />);
        expect(getByPlaceholderText('Full Name')).toBeTruthy();
        expect(getByPlaceholderText('Phone Number')).toBeTruthy();
        expect(queryByPlaceholderText('Email')).toBeNull();
        expect(queryByPlaceholderText('Password')).toBeNull();
        expect(getByText('Register')).toBeTruthy();
    });

    it('calls handleRegister on submit', async () => {
        const { getByPlaceholderText, getByText } = render(<RegisterScreen />);

        fireEvent.changeText(getByPlaceholderText('Full Name'), 'John Doe');
        fireEvent.changeText(getByPlaceholderText('Phone Number'), '123456');
        fireEvent.press(getByText('Register'));

        await waitFor(() => {
            expect(mockHandleRegister).toHaveBeenCalledWith('John Doe', '123456');
        });
    });

    it('displays error', () => {
        (useRegister as jest.Mock).mockReturnValue({
            handleRegister: mockHandleRegister,
            loading: false,
            error: 'Custom error',
        });

        const { getByText } = render(<RegisterScreen />);
        expect(getByText('Custom error')).toBeTruthy();
    });

    it('navigates back', () => {
        const { getByText } = render(<RegisterScreen />);
        fireEvent.press(getByText('Back'));
        expect(router.back).toHaveBeenCalled();
    });
});
