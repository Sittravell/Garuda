import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { TransactionResponse } from '../../api/types';
import { ACCOUNTS_QUERY_KEY } from '../account/useAccounts';
import { BALANCE_QUERY_KEY } from '../account/useBalance';

export function useRepeatTransactionMutation() {
    const queryClient = useQueryClient();

    return useMutation<TransactionResponse, Error, number>({
        mutationFn: (transactionId) => PayService.repeatTransaction(transactionId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: BALANCE_QUERY_KEY });
            queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        },
    });
}
