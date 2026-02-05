import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';
import React from 'react';
import OnboardingScreen from '../../../app/onboarding';

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
}));

jest.mock('../../hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: {
            primary: '#FF9B00',
            white: '#fff',
        },
        spacing: {
            md: 12,
        },
        fontSizes: {
            lg: 20,
        }
    }),
}));

describe('Onboarding Screen', () => {
    it('renders correctly', () => {
        const { getByText } = render(<OnboardingScreen />);
        expect(getByText('Login')).toBeTruthy();
        expect(getByText('Register')).toBeTruthy();
    });

    it('navigates to login', () => {
        const { getByText } = render(<OnboardingScreen />);
        fireEvent.press(getByText('Login'));
        expect(router.push).toHaveBeenCalledWith('/sign-in');
    });

    it('navigates to register', () => {
        const { getByText } = render(<OnboardingScreen />);
        fireEvent.press(getByText('Register'));
        expect(router.push).toHaveBeenCalledWith('/sign-up');
    });
});
