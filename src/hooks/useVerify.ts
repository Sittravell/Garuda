import { useState } from 'react';
import { AuthService } from '../api/auth';
import { useSession } from '../ctx';

export function useVerify() {
    const { signIn } = useSession();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleVerify = async (phone: string, code: string) => {
        setLoading(true);
        setError(null);
        try {
            const response = await AuthService.verify({ phone, code });
            signIn(response.token);
        } catch (e: any) {
            setError(e.response.data.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return { loading, error, handleVerify };
}
