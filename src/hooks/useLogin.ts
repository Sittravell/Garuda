import { router } from 'expo-router';
import { useLoginMutation } from '../data/auth/useLoginMutation';

export function useLogin() {
    const mutation = useLoginMutation();

    const handleLogin = async (phone: string) => {
        try {
            await mutation.mutateAsync({ phone });
            router.push({ pathname: '/verify', params: { phone } });
        } catch (e: any) {
            console.error(e);
        }
    };

    return {
        loading: mutation.isPending,
        error: mutation.error?.message || null,
        handleLogin
    };
}
