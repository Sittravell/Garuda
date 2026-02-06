import { AuthService } from '@api';
import { useVerifyMutation } from '@data';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('@api');

describe('useVerifyMutation', () => {
    it('calls verify service successfully', async () => {
        const mockResponse = { token: 'token123', user: { id: 1, name: 'User' } };
        (AuthService.verify as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useVerifyMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync({ phone: '1234567890', code: '123456' });
        });

        expect(AuthService.verify).toHaveBeenCalledWith({ phone: '1234567890', code: '123456' });
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
