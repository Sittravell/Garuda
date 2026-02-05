import { useRef, useState } from 'react';
import { TextInput } from 'react-native';

export function useCodeInput(length: number = 6) {
    const [digits, setDigits] = useState<string[]>(Array(length).fill(''));
    const inputRefs = useRef<Array<TextInput | null>>([]);

    const handleDigitChange = (text: string, index: number) => {
        if (!/^\d*$/.test(text)) return;

        const newDigits = [...digits];
        newDigits[index] = text;
        setDigits(newDigits);

        if (text && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return {
        digits,
        inputRefs,
        handleDigitChange,
        handleKeyPress,
        code: digits.join(''),
        setDigits
    };
}
