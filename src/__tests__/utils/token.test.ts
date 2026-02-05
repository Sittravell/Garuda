import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { getToken, removeToken, setToken } from '../../utils/token';

// Mock SecureStore
jest.mock('expo-secure-store', () => ({
    getItemAsync: jest.fn(),
    setItemAsync: jest.fn(),
    deleteItemAsync: jest.fn(),
}));

describe('Token Utility (SecureStore)', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        Platform.OS = 'ios'; // Default to mobile for these tests
    });

    it('sets token correctly', async () => {
        await setToken('test-token');
        expect(SecureStore.setItemAsync).toHaveBeenCalledWith('auth_token', 'test-token');
    });

    it('gets token correctly', async () => {
        (SecureStore.getItemAsync as jest.Mock).mockResolvedValue('stored-token');
        const token = await getToken();
        expect(SecureStore.getItemAsync).toHaveBeenCalledWith('auth_token');
        expect(token).toBe('stored-token');
    });

    it('removes token correctly', async () => {
        await removeToken();
        expect(SecureStore.deleteItemAsync).toHaveBeenCalledWith('auth_token');
    });
});
