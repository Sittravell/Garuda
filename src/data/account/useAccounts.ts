import { useQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { AccountsResponse } from '../../api/types';

export const ACCOUNTS_QUERY_KEY = ['accounts'];

export function useAccounts() {
    return useQuery<AccountsResponse>({
        queryKey: ACCOUNTS_QUERY_KEY,
        queryFn: async () => {
            return await PayService.getAccounts();
        },
    });
}
