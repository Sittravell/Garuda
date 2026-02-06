import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useRemoveFavoriteMutation } from '../../../data/favorite/useRemoveFavoriteMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useRemoveFavoriteMutation', () => {
    it('calls removeFavorite service successfully', async () => {
        const mockResponse = { message: 'Removed' };
        (PayService.removeFavorite as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useRemoveFavoriteMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync('1234567890');
        });

        expect(PayService.removeFavorite).toHaveBeenCalledWith('1234567890');
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
