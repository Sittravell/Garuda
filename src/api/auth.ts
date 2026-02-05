import { authClient } from './client';
import { ApiResponse, AuthResponse, LoginParams, RegisterParams, User, VerifyParams } from './types';

export const AuthService = {
    register: async (params: RegisterParams): Promise<ApiResponse> => {
        const response = await authClient.post('/register', params);
        return response.data;
    },

    login: async (params: LoginParams): Promise<ApiResponse> => {
        const response = await authClient.post('/login', params);
        console.log(response);
        return response.data;
    },

    verify: async (params: VerifyParams): Promise<AuthResponse> => {
        const response = await authClient.post('/verify', params);
        return response.data;
    },

    getUser: async (): Promise<User> => {
        const response = await authClient.get('/user');
        return response.data;
    },
};
