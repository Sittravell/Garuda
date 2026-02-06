import { useMutation } from '@tanstack/react-query';
import { AuthService } from '../../api/auth';
import { AuthResponse, VerifyParams } from '../../api/types';

export function useVerifyMutation() {
    return useMutation<AuthResponse, Error, VerifyParams>({
        mutationFn: (params) => AuthService.verify(params),
    });
}
