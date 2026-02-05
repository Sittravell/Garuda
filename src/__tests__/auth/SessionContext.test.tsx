import { act, renderHook } from '@testing-library/react-native';
import * as SecureStore from 'expo-secure-store';
import { SessionProvider, useSession } from '../../ctx';

jest.mock('expo-secure-store', () => ({
    getItemAsync: jest.fn(),
    setItemAsync: jest.fn(),
    deleteItemAsync: jest.fn(),
}));

jest.mock('expo-router', () => ({
    router: {
        replace: jest.fn(),
    },
}));

describe('Session Context', () => {
    beforeEach(() => {
        jest.resetAllMocks();
    });

    it('should provide session state', async () => {
        (SecureStore.getItemAsync as jest.Mock).mockResolvedValue('test-token');

        const { result } = renderHook(() => useSession(), { wrapper: SessionProvider });

        await act(async () => { });

        expect(result.current.session).toBe('test-token');
        expect(result.current.isLoading).toBe(false);
    });

    it('should handle sign in', async () => {
        (SecureStore.getItemAsync as jest.Mock).mockResolvedValue(null);

        const { result } = renderHook(() => useSession(), { wrapper: SessionProvider });

        await act(async () => { });

        await act(async () => {
            result.current.signIn('new-token');
        });

        expect(SecureStore.setItemAsync).toHaveBeenCalledWith('auth_token', 'new-token');
        expect(result.current.session).toBe('new-token');
    });

    it('should handle sign out', async () => {
        (SecureStore.getItemAsync as jest.Mock).mockResolvedValue('existing-token');

        const { result } = renderHook(() => useSession(), { wrapper: SessionProvider });

        await act(async () => { });

        expect(result.current.session).toBe('existing-token');

        await act(async () => {
            result.current.signOut();
        });

        expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith('auth_token');
        expect(result.current.session).toBe(null);
    });
});
