import { renderHook, waitFor } from '@testing-library/react-native';
import { PayService } from '../../../api/pay';
import { useBalance } from '../../../data/account/useBalance';
import { createWrapper } from '../../../test-utils/wrapper';

jest.mock('../../../api/pay');

describe('useBalance', () => {
    it('fetches balance successfully', async () => {
        const mockBalance = { total_balance: '100.00', available_balance: '100.00', currency: 'USD' };
        (PayService.getBalance as jest.Mock).mockResolvedValue(mockBalance);

        const { result } = renderHook(() => useBalance(), { wrapper: createWrapper() });

        await waitFor(() => expect(result.current.isSuccess).toBe(true));

        expect(result.current.data).toEqual(mockBalance);
        expect(PayService.getBalance).toHaveBeenCalledTimes(1);
    });
});
