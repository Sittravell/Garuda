import { useMutation } from '@tanstack/react-query';
import { AuthService } from '../../api/auth';
import { ApiResponse, LoginParams } from '../../api/types';

export function useLoginMutation() {
    return useMutation<ApiResponse, Error, LoginParams>({
        mutationFn: (params) => AuthService.login(params),
    });
}
