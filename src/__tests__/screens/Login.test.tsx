import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import React from 'react';
import LoginScreen from '../../../app/sign-in';
import { useLogin } from '../../../src/hooks/useLogin';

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

jest.mock('../../../src/hooks/useLogin', () => ({
    useLogin: jest.fn(),
}));

jest.mock('../../../src/hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: { primary: '#000', white: '#fff', error: 'red' },
        spacing: { md: 10 },
    }),
}));

describe('Login Screen', () => {
    const mockHandleLogin = jest.fn();

    beforeEach(() => {
        jest.clearAllMocks();
        (useLogin as jest.Mock).mockReturnValue({
            handleLogin: mockHandleLogin,
            loading: false,
            error: null,
        });
    });

    it('renders correctly', () => {
        const { getByPlaceholderText, getByText, queryByPlaceholderText } = render(<LoginScreen />);
        expect(getByPlaceholderText('Phone Number')).toBeTruthy();
        expect(queryByPlaceholderText('Password')).toBeNull();
        expect(getByText('Login')).toBeTruthy();
    });

    it('calls handleLogin on submit', async () => {
        const { getByPlaceholderText, getByText } = render(<LoginScreen />);

        fireEvent.changeText(getByPlaceholderText('Phone Number'), '123456');
        fireEvent.press(getByText('Login'));

        await waitFor(() => {
            expect(mockHandleLogin).toHaveBeenCalledWith('123456');
        });
    });

    it('displays error', () => {
        (useLogin as jest.Mock).mockReturnValue({
            handleLogin: mockHandleLogin,
            loading: false,
            error: 'Custom login error',
        });

        const { getByText } = render(<LoginScreen />);
        expect(getByText('Custom login error')).toBeTruthy();
    });

    it('navigates back', () => {
        const { getByText } = render(<LoginScreen />);
        fireEvent.press(getByText('Back'));
        expect(router.back).toHaveBeenCalled();
    });
});
