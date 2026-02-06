import { renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useCurrencies } from '../../../data/currency/useCurrencies';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useCurrencies', () => {
    it('fetches currencies successfully', async () => {
        const mockResponse = { currencies: [{ code: 'USD', name: 'US Dollar' }] };
        (PayService.getCurrencies as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useCurrencies(), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getCurrencies).toHaveBeenCalledTimes(1);
        expect(result.current.data).toEqual(mockResponse);
    });
});
