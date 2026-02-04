declare global {
    namespace NodeJS {
        interface ProcessEnv {
            EXPO_PUBLIC_API_URL_AUTH: string;
            EXPO_PUBLIC_API_URL_PAY: string;
            EXPO_PUBLIC_API_KEY: string;
        }
    }
}

import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth_token';

export const getToken = async (): Promise<string | null> => {
    try {
        return await AsyncStorage.getItem(TOKEN_KEY);
    } catch (e) {
        console.error('Failed to get token', e);
        return null;
    }
};

export const setToken = async (token: string): Promise<void> => {
    try {
        await AsyncStorage.setItem(TOKEN_KEY, token);
    } catch (e) {
        console.error('Failed to set token', e);
    }
};

export const removeToken = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(TOKEN_KEY);
    } catch (e) {
        console.error('Failed to remove token', e);
    }
};
