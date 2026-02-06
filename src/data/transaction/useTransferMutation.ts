import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { TransferParams, TransferResponse } from '../../api/types';
import { ACCOUNTS_QUERY_KEY } from '../account/useAccounts';
import { BALANCE_QUERY_KEY } from '../account/useBalance';

export function useTransferMutation() {
    const queryClient = useQueryClient();

    return useMutation<TransferResponse, Error, TransferParams>({
        mutationFn: (params) => PayService.transfer(params),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: BALANCE_QUERY_KEY });
            queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        },
    });
}
