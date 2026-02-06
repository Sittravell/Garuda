import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { ApiResponse } from '../../api/types';
import { ACCOUNTS_QUERY_KEY } from './useAccounts';

export function useSetMainAccountMutation() {
    const queryClient = useQueryClient();

    return useMutation<ApiResponse, Error, number>({
        mutationFn: (accountId) => PayService.setMainAccount(accountId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
        },
    });
}
