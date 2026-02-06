import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { AddFundsParams, AddFundsResponse } from '../../api/types';
import { ACCOUNTS_QUERY_KEY } from './useAccounts';
import { BALANCE_QUERY_KEY } from './useBalance';

export function useAddFundsMutation() {
    const queryClient = useQueryClient();

    return useMutation<AddFundsResponse, Error, AddFundsParams>({
        mutationFn: (params) => PayService.addFunds(params),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: BALANCE_QUERY_KEY });
            queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
        },
    });
}
