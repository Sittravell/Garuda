import { useInfiniteQuery } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { GetTransactionsParams, TransactionsResponse } from '../../api/types';

export const TRANSACTIONS_QUERY_KEY = (params: Omit<GetTransactionsParams, 'page'>) => ['transactions', params];

export function useTransactions(params: Omit<GetTransactionsParams, 'page'>) {
    return useInfiniteQuery<TransactionsResponse, Error>({
        queryKey: TRANSACTIONS_QUERY_KEY(params),
        queryFn: async ({ pageParam = 1 }) => {
            return await PayService.getTransactions({ ...params, page: pageParam as number });
        },
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.current_page < lastPage.last_page) {
                return lastPage.current_page + 1;
            }
            return undefined;
        },
    });
}
