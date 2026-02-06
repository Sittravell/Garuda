import React, { createContext, PropsWithChildren, useContext, useState } from 'react';

type PrivacyContextType = {
    isBalanceVisible: boolean;
    toggleBalanceVisibility: () => void;
    hideIfPrivacy: (value: string | number) => string | number;
};

const PrivacyContext = createContext<PrivacyContextType>({
    isBalanceVisible: true,
    toggleBalanceVisibility: () => { },
    hideIfPrivacy: (value) => value,
});

export function usePrivacy() {
    const value = useContext(PrivacyContext);
    if (!value) {
        throw new Error('usePrivacy must be wrapped in a <PrivacyProvider />');
    }
    return value;
}

export function PrivacyProvider({ children }: PropsWithChildren) {
    const [isBalanceVisible, setIsBalanceVisible] = useState(true);

    const toggleBalanceVisibility = () => {
        setIsBalanceVisible((prev) => !prev);
    };

    const hideIfPrivacy = (value: string | number) => {
        return isBalanceVisible ? value : '******';
    };

    return (
        <PrivacyContext.Provider
            value={{
                isBalanceVisible,
                toggleBalanceVisibility,
                hideIfPrivacy,
            }}
        >
            {children}
        </PrivacyContext.Provider>
    );
}
