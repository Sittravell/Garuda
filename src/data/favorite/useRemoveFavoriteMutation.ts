import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { ApiResponse } from '../../api/types';
import { FAVORITES_QUERY_KEY } from './useFavorites';

export function useRemoveFavoriteMutation() {
    const queryClient = useQueryClient();

    return useMutation<ApiResponse, Error, string>({
        mutationFn: (phone) => PayService.removeFavorite(phone),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: FAVORITES_QUERY_KEY });
        },
    });
}
