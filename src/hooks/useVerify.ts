import { useSession } from '@utils';
import { useVerifyMutation } from '../data/auth/useVerifyMutation';

export function useVerify() {
    const { signIn } = useSession();
    const mutation = useVerifyMutation();

    const handleVerify = async (phone: string, code: string) => {
        try {
            const response = await mutation.mutateAsync({ phone, code });
            signIn(response.token);
        } catch (e: any) {
            console.error(e);
        }
    };

    return {
        loading: mutation.isPending,
        error: mutation.error?.message || null,
        handleVerify
    };
}
