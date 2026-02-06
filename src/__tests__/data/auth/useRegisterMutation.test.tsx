import { act, renderHook, waitFor } from '@testing-library/react-native';
import { AuthService } from '../../../api/auth';
import { useRegisterMutation } from '../../../data/auth/useRegisterMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/auth');

describe('useRegisterMutation', () => {
    it('calls register service successfully', async () => {
        const mockResponse = { message: 'Registered' };
        (AuthService.register as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useRegisterMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync({ name: 'User', phone: '1234567890' });
        });

        expect(AuthService.register).toHaveBeenCalledWith({ name: 'User', phone: '1234567890' });
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
