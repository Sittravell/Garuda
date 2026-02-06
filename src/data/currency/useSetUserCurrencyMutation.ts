import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { UserCurrencyResponse } from '../../api/types';

export const USER_CURRENCY_QUERY_KEY = ['userCurrency'];

export function useSetUserCurrencyMutation() {
    const queryClient = useQueryClient();

    return useMutation<UserCurrencyResponse, Error, string>({
        mutationFn: (currencyCode) => PayService.setUserCurrency(currencyCode),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: USER_CURRENCY_QUERY_KEY });
        },
    });
}
