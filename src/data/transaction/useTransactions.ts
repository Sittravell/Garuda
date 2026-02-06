import { useQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { GetTransactionsParams, TransactionsResponse } from '../../api/types';

export const TRANSACTIONS_QUERY_KEY = (params: GetTransactionsParams) => ['transactions', params];

export function useTransactions(params: GetTransactionsParams) {
    return useQuery<TransactionsResponse>({
        queryKey: TRANSACTIONS_QUERY_KEY(params),
        queryFn: async () => {
            return await PayService.getTransactions(params);
        },
    });
}
