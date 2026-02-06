import { useQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { AccountResponse } from '../../api/types';

export const ACCOUNT_QUERY_KEY = (id: number) => ['account', id];

export function useAccount(id: number) {
    return useQuery<AccountResponse>({
        queryKey: ACCOUNT_QUERY_KEY(id),
        queryFn: async () => {
            return await PayService.getAccount(id);
        },
        enabled: !!id,
    });
}
