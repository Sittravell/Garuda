import { act, renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useAddFavoriteMutation } from '../../../data/favorite/useAddFavoriteMutation';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useAddFavoriteMutation', () => {
    it('calls addFavorite service successfully', async () => {
        const mockResponse = { id: 1, name: 'Fav User', phone: '1234567890' };
        (PayService.addFavorite as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useAddFavoriteMutation(), { wrapper: createWrapper() });

        await act(async () => {
            await result.current.mutateAsync('1234567890');
        });

        expect(PayService.addFavorite).toHaveBeenCalledWith('1234567890');
        await waitFor(() => expect(result.current.isSuccess).toBe(true));
    });
});
