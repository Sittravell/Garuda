import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { UserCurrencyResponse } from '../../api/types';

import { USER_CURRENCY_QUERY_KEY } from './useUserCurrency';

export function useSetUserCurrencyMutation() {
    const queryClient = useQueryClient();

    return useMutation<UserCurrencyResponse, Error, string>({
        mutationFn: (currencyCode) => PayService.setUserCurrency(currencyCode),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: USER_CURRENCY_QUERY_KEY });
        },
    });
}
