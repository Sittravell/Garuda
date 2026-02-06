import { act, renderHook } from '@testing-library/react-native';
import { router } from 'expo-router';
import { AuthService } from '../../api/auth';
import { useVerify } from '../../hooks/useVerify';
import { createWrapper } from '../../test-utils/wrapper';

jest.mock('../../api/auth', () => ({
    AuthService: {
        verify: jest.fn(),
    },
}));

jest.mock('expo-router', () => {
    const router = {
        replace: jest.fn(),
    };
    return {
        useRouter: () => router,
        router,
    };
});

const mockSignIn = jest.fn();
jest.mock('../../ctx', () => ({
    useSession: () => ({
        signIn: mockSignIn,
    }),
}));

describe('useVerify Hook', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should handle successful verification', async () => {
        (AuthService.verify as jest.Mock).mockResolvedValue({ status: 'success', token: 'valid-token' });

        const { result } = renderHook(() => useVerify(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.handleVerify('123456', '654321');
        });

        expect(AuthService.verify).toHaveBeenCalledWith({ phone: '123456', code: '654321' });
        expect(mockSignIn).toHaveBeenCalledWith('valid-token');
        expect(result.current.loading).toBe(false);
    });

    it('should handle verification error', async () => {
        (AuthService.verify as jest.Mock).mockRejectedValue(new Error('Invalid code'));

        const { result } = renderHook(() => useVerify(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.handleVerify('123456', 'wrong');
        });

        expect(result.current.error).toBe('Invalid code');
        expect(router.replace).not.toHaveBeenCalled();
        expect(result.current.loading).toBe(false);
    });
});
