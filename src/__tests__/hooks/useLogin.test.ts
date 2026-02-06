import { act, renderHook } from '@testing-library/react-native';
import { router } from 'expo-router';
import { AuthService } from '../../api/auth';
import { useLogin } from '../../hooks/useLogin';
import { createWrapper } from '../../test-utils/wrapper';

jest.mock('../../api/auth', () => ({
    AuthService: {
        login: jest.fn(),
    },
}));

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
}));

describe('useLogin Hook', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle successful login', async () => {
        (AuthService.login as jest.Mock).mockResolvedValue({ status: 'success' });

        const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.handleLogin('123456');
        });

        expect(AuthService.login).toHaveBeenCalledWith({ phone: '123456' });
        expect(router.push).toHaveBeenCalledWith({ pathname: '/verify', params: { phone: '123456' } });
        expect(result.current.loading).toBe(false);
    });

    it('should handle login error', async () => {
        (AuthService.login as jest.Mock).mockRejectedValue(new Error('Login failed'));

        const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.handleLogin('123456');
        });

        expect(result.current.error).toBe('Login failed');
        expect(router.push).not.toHaveBeenCalled();
        expect(result.current.loading).toBe(false);
    });
});
