import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PayService } from '../../api/pay';
import { AccountResponse, CreateAccountParams } from '../../api/types';
import { ACCOUNTS_QUERY_KEY } from './useAccounts';

export function useCreateAccountMutation() {
    const queryClient = useQueryClient();

    return useMutation<AccountResponse, Error, CreateAccountParams>({
        mutationFn: (params) => PayService.createAccount(params),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
        },
    });
}
