import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import HomeScreen from '../../../app/index';

jest.mock('../../../src/hooks/useTheme', () => ({
    __esModule: true,
    default: () => ({
        colors: { primary: '#000', white: '#fff' },
        spacing: { md: 10 },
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

        const { getByText } = render(<HomeScreen />);
        expect(getByText(/Hi,/)).toBeTruthy();
        expect(getByText('Logout')).toBeTruthy();
    });

    it('handles logout', () => {
        const { getByText } = render(<HomeScreen />);
        fireEvent.press(getByText('Logout'));
        expect(mockSignOut).toHaveBeenCalled();
    });
});
