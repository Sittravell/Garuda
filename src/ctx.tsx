import React, { createContext, PropsWithChildren, useContext, useEffect, useState } from 'react';
import { getToken, removeToken, setToken } from './utils/token';

type SessionContextType = {
    signIn: (token: string) => void;
    signOut: () => void;
    session?: string | null;
    isLoading: boolean;
};

const SessionContext = createContext<SessionContextType>({
    signIn: () => null,
    signOut: () => null,
    session: null,
    isLoading: false,
});

export function useSession() {
    const value = useContext(SessionContext);
    if (!value) {
        throw new Error('useSession must be wrapped in a <SessionProvider />');
    }
    return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
    const [session, setSessionState] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        getToken().then((token) => {
            setSessionState(token);
            setIsLoading(false);
        });
    }, []);

    const signIn = (token: string) => {
        setSessionState(token);
        setToken(token);
    };

    const signOut = () => {
        setSessionState(null);
        removeToken();
    };

    return (
        <SessionContext.Provider
            value={{
                signIn,
                signOut,
                session,
                isLoading,
            }}>
            {children}
        </SessionContext.Provider>
    );
}
