import { router } from 'expo-router';
import { useRegisterMutation } from '../data/auth/useRegisterMutation';

export function useRegister() {
    const mutation = useRegisterMutation();

    const handleRegister = async (name: string, phone: string) => {
        try {
            await mutation.mutateAsync({ name, phone });
            router.push({ pathname: '/verify', params: { phone } });
        } catch (e: any) {
            console.error(e);
        }
    };

    return {
        loading: mutation.isPending,
        error: mutation.error?.message || null,
        handleRegister
    };
}
