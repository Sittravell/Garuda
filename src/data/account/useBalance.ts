import { useQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { BalanceResponse } from '../../api/types';

export const BALANCE_QUERY_KEY = ['balance'];

export function useBalance() {
    return useQuery<BalanceResponse>({
        queryKey: BALANCE_QUERY_KEY,
        queryFn: async () => {
            return await PayService.getBalance();
        },
    });
}
