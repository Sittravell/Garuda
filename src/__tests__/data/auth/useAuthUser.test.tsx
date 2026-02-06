import { renderHook, waitFor } from '@testing-library/react-native';
import { AuthService } from '../../../api/auth';
import { useAuthUser } from '../../../data/auth/useAuthUser';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/auth');

describe('useAuthUser', () => {
    it('fetches user successfully', async () => {
        const mockUser = { id: 1, name: 'Sittravell', phone: '1234567890', email: null };
        (AuthService.getUser as jest.Mock).mockResolvedValue(mockUser);

        const { result } = renderHook(() => useAuthUser(), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data).toEqual(mockUser);
        expect(AuthService.getUser).toHaveBeenCalledTimes(1);
    });
});
