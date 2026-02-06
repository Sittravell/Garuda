import { useQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { FavoritesResponse } from '../../api/types';

export const FAVORITES_QUERY_KEY = ['favorites'];

export function useFavorites() {
    return useQuery<FavoritesResponse>({
        queryKey: FAVORITES_QUERY_KEY,
        queryFn: async () => {
            return await PayService.getFavorites();
        },
    });
}
