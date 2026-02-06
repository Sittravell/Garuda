import { act, renderHook, waitFor } from '@testing-library/react-native';
import { AuthService } from '../../../api/auth';
import { useLoginMutation } from '../../../data/auth/useLoginMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/auth');

describe('useLoginMutation', () => {
    it('calls login service successfully', async () => {
        const mockResponse = { message: 'OTP sent' };
        (AuthService.login as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useLoginMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync({ phone: '1234567890' });
        });

        expect(AuthService.login).toHaveBeenCalledWith({ phone: '1234567890' });
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
