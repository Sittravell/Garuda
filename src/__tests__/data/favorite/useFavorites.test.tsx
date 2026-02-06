import { renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useFavorites } from '../../../data/favorite/useFavorites';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useFavorites', () => {
    it('fetches favorites successfully', async () => {
        const mockResponse = { favorites: [{ id: 1, name: 'Fav' }] };
        (PayService.getFavorites as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useFavorites(), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getFavorites).toHaveBeenCalledTimes(1);
        expect(result.current.data).toEqual(mockResponse);
    });
});
