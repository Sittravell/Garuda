import { router } from 'expo-router';
import { useState } from 'react';
import { AuthService } from '../api/auth';

export function useLogin() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (phone: string) => {
        setLoading(true);
        setError(null);
        try {
            await AuthService.login({ phone });
            router.push({ pathname: '/verify', params: { phone } });
        } catch (e: any) {
            setError(e.response.data.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return { loading, error, handleLogin };
}
