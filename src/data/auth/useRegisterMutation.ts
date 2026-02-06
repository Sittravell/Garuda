import { useMutation } from '@tanstack/react-query';
import { AuthService } from '../../api/auth';
import { ApiResponse, RegisterParams } from '../../api/types';

export function useRegisterMutation() {
    return useMutation<ApiResponse, Error, RegisterParams>({
        mutationFn: (params) => AuthService.register(params),
    });
}
