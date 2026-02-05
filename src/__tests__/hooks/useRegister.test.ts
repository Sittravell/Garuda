import { act, renderHook } from '@testing-library/react-native';
import { router } from 'expo-router';
import { AuthService } from '../../api/auth';
import { useRegister } from '../../hooks/useRegister';

jest.mock('../../api/auth', () => ({
    AuthService: {
        register: jest.fn(),
    },
}));

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
}));

describe('useRegister Hook', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle successful registration', async () => {
        (AuthService.register as jest.Mock).mockResolvedValue({ success: true });

        const { result } = renderHook(() => useRegister());

        await act(async () => {
            await result.current.handleRegister('John Doe', '123456');
        });

        expect(AuthService.register).toHaveBeenCalledWith({ name: 'John Doe', phone: '123456' });
        expect(router.push).toHaveBeenCalledWith({ pathname: '/verify', params: { phone: '123456' } });
        expect(result.current.loading).toBe(false);
    });

    it('should handle registration error', async () => {
        const mockError = {
            response: {
                data: {
                    message: 'Registration failed'
                }
            }
        };
        (AuthService.register as jest.Mock).mockRejectedValue(mockError);

        const { result } = renderHook(() => useRegister());

        await act(async () => {
            await result.current.handleRegister('John Doe', '123456');
        });

        expect(result.current.error).toBe('Registration failed');
        expect(result.current.loading).toBe(false);
    });
});
