import { renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useUserCurrency } from '../../../data/currency/useUserCurrency';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useUserCurrency', () => {
    it('fetches user currency successfully', async () => {
        const mockResponse = { currency: { code: 'USD', name: 'US Dollar', symbol: '$' } };
        (PayService.getUserCurrency as jest.Mock).mockResolvedValue(mockResponse);

        const { result } = renderHook(() => useUserCurrency(), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(PayService.getUserCurrency).toHaveBeenCalledTimes(1);
        expect(result.current.data).toEqual(mockResponse);
    });
});
