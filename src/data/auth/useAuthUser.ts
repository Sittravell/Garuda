import { useQuery } from '@tanstack/react-query';
import { AuthService } from '../../api/auth';
import { User } from '../../api/types';

export const USER_QUERY_KEY = ['user'];

export function useAuthUser() {
    return useQuery<User>({
        queryKey: USER_QUERY_KEY,
        queryFn: async () => {
            return await AuthService.getUser();
        },
    });
}
