import { useQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { UserCurrencyResponse } from '../../api/types';

export const USER_CURRENCY_QUERY_KEY = ['userCurrency'];

export function useUserCurrency() {
    return useQuery<UserCurrencyResponse>({
        queryKey: USER_CURRENCY_QUERY_KEY,
        queryFn: async () => {
            return await PayService.getUserCurrency();
        },
    });
}
