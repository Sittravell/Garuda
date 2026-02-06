import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { FavoriteResponse } from '../../api/types';
import { FAVORITES_QUERY_KEY } from './useFavorites';

export function useAddFavoriteMutation() {
    const queryClient = useQueryClient();

    return useMutation<FavoriteResponse, Error, string>({
        mutationFn: (phone) => PayService.addFavorite(phone),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: FAVORITES_QUERY_KEY });
        },
    });
}
