import { act, renderHook } from '@testing-library/react-native';
import { TextInput } from 'react-native';
import { useCodeInput } from '../../hooks/useCodeInput';

describe('useCodeInput', () => {
    it('should initialize with correct length', () => {
        const { result } = renderHook(() => useCodeInput(6));
        expect(result.current.digits).toHaveLength(6);
        expect(result.current.digits.every(d => d === '')).toBe(true);
    });

    it('should update digit on change', () => {
        const { result } = renderHook(() => useCodeInput(6));
        act(() => {
            result.current.handleDigitChange('5', 0);
        });
        expect(result.current.digits[0]).toBe('5');
        expect(result.current.code).toBe('500000'.replace(/0/g, ''));
    });

    it('should ignore non-numeric input', () => {
        const { result } = renderHook(() => useCodeInput(6));
        act(() => {
            result.current.handleDigitChange('a', 0);
        });
        expect(result.current.digits[0]).toBe('');
    });

    it('should focus next input on digit entry', () => {
        const { result } = renderHook(() => useCodeInput(6));
        const mockFocus = jest.fn();

        result.current.inputRefs.current = [
            { focus: jest.fn() } as unknown as TextInput,
            { focus: mockFocus } as unknown as TextInput,
        ];

        act(() => {
            result.current.handleDigitChange('1', 0);
        });
        expect(mockFocus).toHaveBeenCalled();
    });

    it('should focus previous input on backspace if empty', () => {
        const { result } = renderHook(() => useCodeInput(6));
        const mockFocus = jest.fn();

        result.current.inputRefs.current = [
            { focus: mockFocus } as unknown as TextInput,
            { focus: jest.fn() } as unknown as TextInput
        ];

        act(() => {
            result.current.handleKeyPress({ nativeEvent: { key: 'Backspace' } }, 1);
        });

        expect(mockFocus).toHaveBeenCalled();
    });
});
