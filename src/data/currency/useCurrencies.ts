import { useQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { CurrenciesResponse } from '../../api/types';

export const CURRENCIES_QUERY_KEY = ['currencies'];

export function useCurrencies() {
    return useQuery<CurrenciesResponse>({
        queryKey: CURRENCIES_QUERY_KEY,
        queryFn: async () => {
            return await PayService.getCurrencies();
        },
    });
}
