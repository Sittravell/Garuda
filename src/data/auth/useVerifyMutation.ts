import { AuthResponse, AuthService, VerifyParams } from '@api';
import { useMutation } from '@tanstack/react-query';

export function useVerifyMutation() {
    return useMutation<AuthResponse, Error, VerifyParams>({
        mutationFn: (params) => AuthService.verify(params),
    });
}
